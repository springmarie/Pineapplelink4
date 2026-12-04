"use client";
export default function DirectPayOptions({paypalMeUrl,cashAppTag,venmoUsername}:{paypalMeUrl:string|null;cashAppTag:string|null;venmoUsername:string|null}){
 const methods=[
  paypalMeUrl?{name:"PayPal",href:paypalMeUrl}:null,
  cashAppTag?{name:"Cash App",href:`https://cash.app/$${encodeURIComponent(cashAppTag)}`}:null,
  venmoUsername?{name:"Venmo",href:`https://venmo.com/${encodeURIComponent(venmoUsername)}`}:null
 ].filter((x):x is {name:string;href:string}=>!!x);
 if(!methods.length)return null;
 return <section style={{marginTop:24,borderTop:"1px solid #303044",paddingTop:20}}><h3 style={{fontFamily:"Space Grotesk"}}>Pay this creator directly</h3><p className="muted" style={{fontSize:13}}>Choose a payment app. You’ll leave Pineapplelink and complete payment with the creator. Direct-app payments are not automatically confirmed or tracked by Pineapplelink.</p><div style={{display:"grid",gap:10}}>{methods.map(m=><a key={m.name} className="btn secondary" href={m.href} target="_blank" rel="noopener noreferrer" style={{display:"block",textAlign:"center",textDecoration:"none"}}>Continue with {m.name}</a>)}</div></section>;
}
