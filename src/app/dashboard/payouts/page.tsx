import {redirect} from "next/navigation";
import {currentUser} from "@/lib/session";
import {db} from "@/lib/db";
import ConnectButtons from "./connect-buttons";
import ExternalMethods from "./external-methods";
export default async function Payouts({searchParams}:{searchParams:Promise<{connected?:string;square?:string;error?:string}>}){
 const user=await currentUser();if(!user)redirect("/login");const q=await searchParams;
 let charges=user.stripeChargesEnabled,payouts=user.stripePayoutsEnabled;
 if(user.stripeAccountId&&process.env.STRIPE_SECRET_KEY){try{const Stripe=(await import("stripe")).default;const stripe=new Stripe(process.env.STRIPE_SECRET_KEY);const a=await stripe.accounts.retrieve(user.stripeAccountId);charges=!!a.charges_enabled;payouts=!!a.payouts_enabled;await db.user.update({where:{id:user.id},data:{stripeChargesEnabled:charges,stripePayoutsEnabled:payouts}});}catch{}}
 const recent=await db.payment.findMany({where:{creatorId:user.id},orderBy:{createdAt:"desc"},take:20});
 return <main><div className="eyebrow">Creator settings</div><h1 style={{font:"700 36px Space Grotesk"}}>Payout accounts</h1><p className="muted">Connect a supported provider to receive eligible creator payments.</p>
 {q.error&&<div className="notice">{q.error}</div>}{q.connected&&<p style={{color:"#86efac"}}>Stripe onboarding returned. Verification may still be in progress.</p>}{q.square&&<p style={{color:"#86efac"}}>Square account connected. Marketplace payment routing remains subject to Square approval.</p>}
 <div className="cards"><div className="card"><div className="row"><h3>Stripe Connect</h3><span className="pill">{user.stripeAccountId?"Account created":"Not connected"}</span></div><p className="muted">Stripe-hosted onboarding and identity verification.</p><p>Charges: <b>{charges?"Enabled":"Pending / disabled"}</b></p><p>Payouts: <b>{payouts?"Enabled":"Pending / disabled"}</b></p><ConnectButtons provider="stripe"/></div>
 <div className="card"><div className="row"><h3>Square</h3><span className="pill">{user.squareMerchantId?"Authorized":"Not connected"}</span></div><p className="muted">Authorize Pineapplelink to access your Square seller account. OAuth does not itself authorize marketplace payment routing or fees.</p><p>Seller ID: <span className="muted">{user.squareMerchantId?user.squareMerchantId.slice(0,10)+"…":"—"}</span></p><ConnectButtons provider="square"/></div></div>
 <ExternalMethods initial={{paypalMeUrl:user.paypalMeUrl??"",cashAppTag:user.cashAppTag??"",venmoUsername:user.venmoUsername??""}}/>\n <section className="section"><h2>Recent creator payments</h2><div className="card"><table className="table"><thead><tr><th>Date</th><th>Gross</th><th>Provider</th><th>Status</th></tr></thead><tbody>{recent.map(p=><tr key={p.id}><td>{p.createdAt.toLocaleDateString()}</td><td>${(p.amountCents/100).toFixed(2)}</td><td>{p.provider}</td><td>{p.status}</td></tr>)}</tbody></table></div></section></main>;
}
