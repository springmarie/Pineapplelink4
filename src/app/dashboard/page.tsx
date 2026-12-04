import Link from "next/link";import {redirect} from "next/navigation";import {currentUser} from "@/lib/session";import {db} from "@/lib/db";import ProfileEditor from "./profile-editor";import LinkQr from "./qr-code";
export default async function Dashboard(){
 const user=await currentUser();if(!user)redirect("/login");
 const [links,payments]=await Promise.all([
  db.paymentLink.findMany({where:{creatorId:user.id},orderBy:{createdAt:"desc"}}),
  db.payment.findMany({where:{creatorId:user.id},orderBy:{createdAt:"desc"},take:10})
 ]);
 const total=await db.payment.aggregate({where:{creatorId:user.id,status:"PAID"},_sum:{amountCents:true}});
 return <main>
  <div className="row"><div><div className="eyebrow">Creator dashboard</div><h1 style={{font:"700 36px Space Grotesk"}}>Hey, {user.name}</h1><p className="muted">Manage your links and keep track of support.</p></div><div style={{display:"flex",gap:10,flexWrap:"wrap"}}><Link className="btn secondary" href="/dashboard/payouts">Payout accounts</Link><Link className="btn" href="/dashboard/links/new">＋ New payment link</Link></div></div>
  <div className="cards"><div className="card"><p className="muted">Paid volume</p><div className="stat">${((total._sum.amountCents||0)/100).toFixed(2)}</div></div><div className="card"><p className="muted">Payment links</p><div className="stat">{links.length}</div></div><div className="card"><p className="muted">Recent payments</p><div className="stat">{payments.length}</div></div></div>
  <ProfileEditor initial={{name:user.name,bio:user.bio??"",tagline:user.tagline??"",brandColor:user.brandColor??"#7C3AED",avatarUrl:user.avatarUrl??""}}/>
  <section className="section"><h2>Your payment links</h2>{links.length===0?<p className="muted">You haven't created a payment link yet.</p>:<div className="card">{links.map(l=><div key={l.id} style={{padding:"14px 0",borderBottom:"1px solid #252b3d"}}><div className="row"><div><b>{l.title}</b><p className="muted" style={{margin:"5px 0",fontSize:12}}>{process.env.NEXT_PUBLIC_APP_URL}/p/{user.slug}/{l.slug}</p></div><span className="pill">{l.amountCents===null?"Flexible":`$${(l.amountCents/100).toFixed(2)}`}</span></div><LinkQr title={l.title} url={`${process.env.NEXT_PUBLIC_APP_URL}/p/${user.slug}/${l.slug}`}/></div>)}</div>}</section>
  <section className="section"><h2>Recent payments</h2><div className="card"><table className="table"><thead><tr><th>Date</th><th>Amount</th><th>Provider</th><th>Supporter</th><th>Status</th></tr></thead><tbody>{payments.map(p=><tr key={p.id}><td>{p.createdAt.toLocaleDateString()}</td><td>${(p.amountCents/100).toFixed(2)}</td><td>{p.provider}</td><td>{p.anonymous?"Anonymous":(p.customerEmail||"—")}</td><td>{p.status}</td></tr>)}</tbody></table></div></section>
  <p className="muted">Your public creator page: <Link href={`/creator/${user.slug}`}>View profile →</Link></p>
 </main>;
}
