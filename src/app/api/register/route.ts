import { NextResponse } from "next/server";
import { z } from "zod";
import { hash } from "bcryptjs";
import { db } from "@/lib/db";
const schema=z.object({name:z.string().min(2).max(60),email:z.string().email(),password:z.string().min(10).max(100),slug:z.string().min(3).max(30).regex(/^[a-z0-9-]+$/)});
export async function POST(req:Request){
 try{
  const data=schema.parse(await req.json());
  const email=data.email.toLowerCase();
  const exists=await db.user.findFirst({where:{OR:[{email},{slug:data.slug}]}});
  if(exists)return NextResponse.json({error:"Email or creator URL is already in use."},{status:409});
  const {password,...rest}=data;
  const user=await db.user.create({data:{...rest,email,passwordHash:await hash(password,12)}});
  return NextResponse.json({id:user.id});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Invalid details."},{status:400});}
}
