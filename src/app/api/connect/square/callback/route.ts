import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { encryptSecret } from "@/lib/crypto";
export async function GET(req:Request) {
 const url=new URL(req.url), code=url.searchParams.get("code"), state=url.searchParams.get("state");
 const fail=(reason:string)=>NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/dashboard/payouts?error=${encodeURIComponent(reason)}`);
 if(url.searchParams.get("error"))return fail("Square authorization was declined.");
 if(!code||!state)return fail("Missing Square authorization response.");
 const record=await db.oAuthState.findUnique({where:{id:state}});
 if(!record||record.provider!=="SQUARE"||record.expiresAt<new Date())return fail("Square connection request expired. Please try again.");
 await db.oAuthState.delete({where:{id:state}});
 const base=process.env.SQUARE_ENVIRONMENT==="production"?"https://connect.squareup.com":"https://connect.squareupsandbox.com";
 const response=await fetch(`${base}/oauth2/token`,{method:"POST",headers:{"Content-Type":"application/json","Square-Version":"2026-11-18"},body:JSON.stringify({client_id:process.env.SQUARE_APPLICATION_ID,client_secret:process.env.SQUARE_APPLICATION_SECRET,code,grant_type:"authorization_code"})});
 const data=await response.json();
 if(!response.ok||!data.access_token)return fail("Square could not complete authorization.");
 await db.user.update({where:{id:record.userId},data:{squareMerchantId:data.merchant_id,squareAccessEncrypted:encryptSecret(data.access_token),squareRefreshEncrypted:data.refresh_token?encryptSecret(data.refresh_token):null,squareTokenExpiresAt:data.expires_at?new Date(data.expires_at):null,squareConnectedAt:new Date()}});
 return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/dashboard/payouts?square=connected`);
}
