import { NextResponse } from "next/server";
import crypto from "crypto";
import { currentUser } from "@/lib/session";
import { db } from "@/lib/db";
export async function POST() {
 const user=await currentUser(); if(!user)return NextResponse.json({error:"Sign in required."},{status:401});
 const appId=process.env.SQUARE_APPLICATION_ID;
 if(!appId)return NextResponse.json({error:"Square OAuth is not configured."},{status:503});
 const state=crypto.randomBytes(32).toString("hex");
 await db.oAuthState.create({data:{id:state,userId:user.id,provider:"SQUARE",expiresAt:new Date(Date.now()+600000)}});
 const base=process.env.SQUARE_ENVIRONMENT==="production"?"https://connect.squareup.com":"https://connect.squareupsandbox.com";
 const url=new URL("/oauth2/authorize",base);
 url.searchParams.set("client_id",appId);
 url.searchParams.set("scope","MERCHANT_PROFILE_READ PAYMENTS_READ PAYMENTS_WRITE ORDERS_READ");
 url.searchParams.set("session","false");
 url.searchParams.set("state",state);
 url.searchParams.set("redirect_uri",`${process.env.NEXT_PUBLIC_APP_URL}/api/connect/square/callback`);
 return NextResponse.json({url:url.toString()});
}
