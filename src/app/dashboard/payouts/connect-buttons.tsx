"use client";
import {useState} from "react";
export default function ConnectButtons({provider}:{provider:"stripe"|"square"}){
 const [busy,setBusy]=useState(false),[error,setError]=useState("");
 async function connect(){setBusy(true);setError("");try{const r=await fetch(`/api/connect/${provider}`,{method:"POST"});const d=await r.json();if(!r.ok)throw new Error(d.error);location.href=d.url;}catch(e){setError(e instanceof Error?e.message:"Unable to connect account.");setBusy(false);}}
 return <div><button className="btn" onClick={connect} disabled={busy}>{busy?"Redirecting…":provider==="stripe"?"Continue with Stripe":"Connect Square"}</button>{error&&<p style={{color:"#fca5a5"}}>{error}</p>}</div>;
}
