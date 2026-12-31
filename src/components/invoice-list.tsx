"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { localizeHref, statusLabel, type Locale } from "@/lib/i18n";
import { formatDate, money } from "@/lib/format";
type Invoice = { id: string; invoiceNumber: string; status: string; totalCents: number; currency: string; createdAt: string; dueAt: string | null; items: { id: string; description: string; quantity: number; unitPriceCents: number }[] };
export function InvoiceList({ locale = "en" }: { locale?: Locale }) {
  const es = locale === "es";
  const [items, setItems] = useState<Invoice[]>([]);
  useEffect(() => { fetch("/api/invoices", { cache: "no-store" }).then(r => r.ok ? r.json() : { invoices: [] }).then(d => setItems(d.invoices)); }, []);
  return <div className="grid gap-3">
    {items.map(i => <article key={i.id} className="card p-6">
      <div className="flex flex-wrap justify-between gap-3">
        <div><h2 className="font-semibold">{i.invoiceNumber}</h2><p className="mt-1 text-xs text-slate-500">{es ? "Emitida" : "Issued"} {formatDate(i.createdAt, locale)} {i.dueAt ? `· ${es ? "Vence" : "Due"} ${formatDate(i.dueAt, locale)}` : ""}</p></div>
        <div className="text-right"><p className="font-semibold">{money(i.totalCents, i.currency, locale)}</p><p className="mt-1 text-xs text-cyan-300">{statusLabel(i.status, locale)}</p></div>
      </div>
      <div className="mt-4 border-t border-white/10 pt-3 text-sm text-slate-400">{i.items.map(x => <p key={x.id}>{x.quantity} × {x.description}</p>)}</div>
      <Link href={localizeHref(`/portal/invoices/${i.id}`, locale)} className="btn-secondary mt-4 inline-flex">{es ? "Ver / imprimir factura" : "View / print invoice"}</Link>
    </article>)}
    {!items.length && <div className="card p-8 text-sm text-slate-500">{es ? "No se han emitido facturas a su cuenta." : "No invoices have been issued to your account."}</div>}
  </div>;
}
