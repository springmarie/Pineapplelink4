import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { currentUser } from "@/lib/session";
const schema=z.object({title:z.string().min(2).max(80),description:z.string().max(500).optional(),amount:z.string().optional(),slug:z.string().min(3).max(40).regex(/^[a-z0-9-]+$/)});
export async function POST(req:Request){
 const user=await currentUser();if(!user)return NextResponse.json({error:"Sign in required."},{status:401});
 try{const d=schema.parse(await req.json());const amount=d.amount?.trim()?Math.round(Number(d.amount)*100):null;if(amount!==null&&(!Number.isSafeInteger(amount)||amount<100||amount>100000000))return NextResponse.json({error:"Amount must be between $1 and $1,000,000."},{status:400});
 const exists=await db.paymentLink.findUnique({where:{slug:d.slug}});if(exists)return NextResponse.json({error:"That link slug is already taken."},{status:409});
 const link=await db.paymentLink.create({data:{title:d.title,description:d.description,amountCents:amount,slug:d.slug,creatorId:user.id}});
 return NextResponse.json({link});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Invalid details."},{status:400});}
}
