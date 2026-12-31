"use client";
import { useState } from "react";
import { Download } from "lucide-react";
import { apiMessage, type Locale } from "@/lib/i18n";
export function OrderDownloads({orderId,locale="en"}:{orderId:string;locale?:Locale}){
 const es=locale==="es";
 const [busy,setBusy]=useState(false);const [links,setLinks]=useState<{productName:string;url:string}[]>([]);const [error,setError]=useState("");
 async function load(){setBusy(true);setError("");setLinks([]);try{const r=await fetch(`/api/orders/${orderId}/downloads`);const d=await r.json();if(!r.ok)throw new Error(apiMessage(d.error,locale,"Descargas no disponibles."));setLinks(d.downloads);}catch(e){setError(e instanceof Error?e.message:es?"La solicitud de descarga falló.":"Download request failed.");}finally{setBusy(false);}}
 return <div className="mt-3"><button onClick={load} disabled={busy} className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 disabled:opacity-50"><Download size={14}/>{busy?(es?"Preparando enlaces…":"Preparing links…"):es?"Obtener descargas":"Get downloads"}</button>{links.map((l,i)=><a key={i} href={l.url} className="ml-4 text-xs text-cyan-300 underline" target="_blank" rel="noreferrer">{l.productName}</a>)}{error&&<p role="status" className="mt-2 text-xs text-amber-300">{error}</p>}<p className="mt-1 text-[10px] text-slate-600">{es?"Los enlaces de descarga vencen en cinco minutos.":"Download links expire after five minutes."}</p></div>;
}
