import {NextResponse} from "next/server";
import {z} from "zod";
import {currentUser} from "@/lib/session";
import {db} from "@/lib/db";
const schema=z.object({
 name:z.string().trim().min(1).max(80),
 bio:z.string().trim().max(500).optional().or(z.literal("")),
 tagline:z.string().trim().max(120).optional().or(z.literal("")),
 brandColor:z.string().regex(/^#[0-9a-fA-F]{6}$/),
 avatarUrl:z.string().trim().max(500).optional().or(z.literal(""))
});
export async function POST(req:Request){
 const user=await currentUser();if(!user)return NextResponse.json({error:"Sign in required."},{status:401});
 try{
  const d=schema.parse(await req.json());
  let avatarUrl:string|null=null;
  if(d.avatarUrl){const u=new URL(d.avatarUrl);if(u.protocol!=="https:")return NextResponse.json({error:"Avatar URL must use HTTPS."},{status:400});avatarUrl=u.toString();}
  const updated=await db.user.update({where:{id:user.id},data:{name:d.name,bio:d.bio||null,tagline:d.tagline||null,brandColor:d.brandColor,avatarUrl}});
  return NextResponse.json({ok:true,name:updated.name});
 }catch(e){return NextResponse.json({error:e instanceof Error?e.message:"Unable to save profile."},{status:400});}
}
