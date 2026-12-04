import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { createCheckout } from "@/lib/payments";
const schema=z.object({creatorSlug:z.string(),linkSlug:z.string(),provider:z.enum(["STRIPE","SQUARE"]),amount:z.number().int().min(100).max(100000000),email:z.string().email().optional(),anonymous:z.boolean().default(false)});
export async function POST(req:Request){
 try{
  const d=schema.parse(await req.json());
  const link=await db.paymentLink.findFirst({where:{slug:d.linkSlug,active:true,creator:{slug:d.creatorSlug}},include:{creator:true}});
  if(!link)return NextResponse.json({error:"Payment link not found."},{status:404});
  if(d.provider==="SQUARE")return NextResponse.json({error:"Square creator payouts are not enabled until marketplace approval and seller-payment routing are completed."},{status:409});
  if(!link?.creator.stripeAccountId||!link.creator.stripeChargesEnabled||!link.creator.stripePayoutsEnabled)return NextResponse.json({error:"This creator has not completed Stripe onboarding and verification."},{status:409});
  if(link.amountCents!==null&&link.amountCents!==d.amount)return NextResponse.json({error:"This link has a fixed amount."},{status:400});
  const payment=await db.payment.create({data:{amountCents:d.amount,currency:link.currency,provider:d.provider,creatorId:link.creatorId,paymentLinkId:link.id,customerEmail:d.anonymous?null:d.email,anonymous:d.anonymous}});
  try{
   const checkout=await createCheckout({provider:d.provider,amountCents:d.amount,currency:link.currency,title:link.title,paymentId:payment.id,creatorSlug:d.creatorSlug,linkSlug:d.linkSlug,stripeConnectedAccountId:link.creator.stripeAccountId,platformFeeBps:(await db.platformConfig.findUnique({where:{id:"global"}}))?.feeBps??500,customerEmail:d.anonymous?undefined:d.email});
   await db.payment.update({where:{id:payment.id},data:{checkoutUrl:checkout.url,providerPaymentId:checkout.providerId}});
   return NextResponse.json({url:checkout.url});
  }catch(e){await db.payment.update({where:{id:payment.id},data:{status:"FAILED"}});throw e;}
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Unable to start checkout."},{status:400});}
}
