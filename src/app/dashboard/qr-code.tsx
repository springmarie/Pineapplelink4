"use client";
import {useEffect,useState} from "react";
import QRCode from "qrcode";
export default function LinkQr({url,title}:{url:string;title:string}){
 const [src,setSrc]=useState("");
 useEffect(()=>{let live=true;QRCode.toDataURL(url,{width:280,margin:2,errorCorrectionLevel:"H",color:{dark:"#171326",light:"#FFFFFF"}}).then(v=>{if(live)setSrc(v);});return()=>{live=false;};},[url]);
 return <div style={{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap",marginTop:8}}>
  {src?<img src={src} alt={`QR code for ${title}`} width={112} height={112} style={{background:"white",padding:5,borderRadius:8}}/>:<span className="muted">Preparing QR…</span>}
  <div><a className="btn secondary" href={src||undefined} download={`${title.toLowerCase().replace(/[^a-z0-9]+/g,"-")}-qr.png`} style={{pointerEvents:src?"auto":"none"}}>Download QR code</a><p className="muted" style={{fontSize:12}}>Print it, share it, or add it to your stream overlay.</p></div>
 </div>;
}
