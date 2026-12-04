import {NextResponse} from "next/server";
import {currentUser,isAdmin} from "@/lib/session";
import {db} from "@/lib/db";
export async function GET(){const u=await currentUser();if(!u||!isAdmin(u.email))return NextResponse.json({error:"Forbidden"},{status:403});const c=await db.platformConfig.upsert({where:{id:"global"},create:{id:"global",feeBps:500},update:{}});return NextResponse.json({feeBps:c.feeBps});}
export async function POST(req:Request){const u=await currentUser();if(!u||!isAdmin(u.email))return NextResponse.json({error:"Forbidden"},{status:403});const feeBps=Number((await req.json()).feeBps);if(!Number.isInteger(feeBps)||feeBps<0||feeBps>1000)return NextResponse.json({error:"Fee must be between 0% and 10%."},{status:400});const c=await db.platformConfig.upsert({where:{id:"global"},create:{id:"global",feeBps},update:{feeBps}});return NextResponse.json({feeBps:c.feeBps});}
