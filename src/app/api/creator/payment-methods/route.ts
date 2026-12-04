import {NextResponse} from "next/server";
import {z} from "zod";
import {currentUser} from "@/lib/session";
import {db} from "@/lib/db";

const schema=z.object({
 paypalMeUrl:z.string().trim().max(300).optional().or(z.literal("")),
 cashAppTag:z.string().trim().max(40).optional().or(z.literal("")),
 venmoUsername:z.string().trim().max(40).optional().or(z.literal(""))
});
function cleanTag(value:string|undefined){
 if(!value)return null;
 return value.replace(/^[@$]+/,"").replace(/[^a-zA-Z0-9_.-]/g,"").slice(0,40)||null;
}
export async function GET(){
 const user=await currentUser();if(!user)return NextResponse.json({error:"Sign in required."},{status:401});
 return NextResponse.json({paypalMeUrl:user.paypalMeUrl??"",cashAppTag:user.cashAppTag??"",venmoUsername:user.venmoUsername??""});
}
export async function POST(req:Request){
 const user=await currentUser();if(!user)return NextResponse.json({error:"Sign in required."},{status:401});
 try{
  const data=schema.parse(await req.json());
  let paypalMeUrl:string|null=null;
  if(data.paypalMeUrl){
   const u=new URL(data.paypalMeUrl);
   if(u.protocol!=="https:"||!["paypal.me","www.paypal.me"].includes(u.hostname.toLowerCase()))return NextResponse.json({error:"Enter your secure PayPal.Me URL, such as https://paypal.me/yourname."},{status:400});
   paypalMeUrl=u.toString();
  }
  const cashAppTag=cleanTag(data.cashAppTag),venmoUsername=cleanTag(data.venmoUsername);
  const updated=await db.user.update({where:{id:user.id},data:{paypalMeUrl,cashAppTag,venmoUsername}});
  return NextResponse.json({ok:true,paypalMeUrl:updated.paypalMeUrl,cashAppTag:updated.cashAppTag,venmoUsername:updated.venmoUsername});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Invalid payment details."},{status:400});}
}
