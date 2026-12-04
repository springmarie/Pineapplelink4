"use client";
import {useState} from "react";
const presets=[1,3,5,10,25];
export default function Checkout({creator,link,fixed}:{creator:string;link:string;fixed:number|null}){
 const [amount,setAmount]=useState(fixed?String((fixed/100).toFixed(2)):"5.00");
 const [email,setEmail]=useState(""),[anonymous,setAnonymous]=useState(false),[provider,setProvider]=useState("STRIPE"),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 async function pay(){
  setBusy(true);setError("");
  try{
   const r=await fetch("/api/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({creatorSlug:creator,linkSlug:link,provider,amount:Math.round(Number(amount)*100),email:anonymous?undefined:(email||undefined),anonymous})});
   const d=await r.json();if(!r.ok)throw new Error(d.error||"Unable to start checkout.");location.href=d.url;
  }catch(e){setError(e instanceof Error?e.message:"Unable to start checkout.");setBusy(false);}
 }
 return <div>
  {fixed===null&&<div style={{display:"flex",gap:8,flexWrap:"wrap",margin:"12px 0 16px"}}>{presets.map(v=><button type="button" key={v} className={Number(amount)===v?"btn":"btn secondary"} onClick={()=>setAmount(v.toFixed(2))}>${v}</button>)}</div>}
  <div className="field"><label>Amount (USD)</label><input type="number" min="1" max="1000000" step=".01" disabled={fixed!==null} value={amount} onChange={e=>setAmount(e.target.value)}/></div>
  <div className="field"><label>Email for receipt (optional)</label><input type="email" placeholder="you@example.com" value={email} disabled={anonymous} onChange={e=>setEmail(e.target.value)}/></div>
  <label style={{display:"flex",alignItems:"center",gap:9,margin:"10px 0 18px"}}><input type="checkbox" checked={anonymous} onChange={e=>setAnonymous(e.target.checked)}/> Make my support anonymous to the creator</label>
  <div className="field"><label>Payment provider</label><select value={provider} onChange={e=>setProvider(e.target.value)}><option value="STRIPE">Stripe</option><option value="SQUARE" disabled>Square (creator payouts pending approval)</option></select></div>
  {error&&<p style={{color:"#fca5a5"}}>{error}</p>}
  <button className="btn" style={{width:"100%"}} onClick={pay} disabled={busy||!Number.isFinite(Number(amount))||Number(amount)<1}>{busy?"Preparing secure checkout…":"Continue to secure checkout"}</button>
 </div>;
}
