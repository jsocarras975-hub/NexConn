"use client";
import { useState } from "react";
import { apiMessage, type Locale } from "@/lib/i18n";
export function InvoicePayButton({ invoiceId, locale = "en" }: { invoiceId: string; locale?: Locale }) {
  const es = locale === "es";
  const [busy, setBusy] = useState(false), [error, setError] = useState("");
  async function pay() {
    setBusy(true); setError("");
    try {
      const r = await fetch(`/api/invoices/${invoiceId}/checkout`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ locale }) });
      const d = await r.json();
      if (!r.ok || !d.url) throw new Error(apiMessage(d.error, locale, "No se pudo iniciar el pago."));
      window.location.assign(d.url);
    } catch (e) { setError(e instanceof Error ? e.message : es ? "No se pudo iniciar el pago." : "Unable to start payment."); setBusy(false); }
  }
  return <div><button type="button" onClick={() => void pay()} disabled={busy} className="btn-primary">{busy ? (es ? "Abriendo el pago seguro…" : "Opening secure checkout…") : es ? "Pagar factura" : "Pay invoice"}</button>{error && <p role="alert" className="mt-2 text-xs text-rose-300">{error}</p>}</div>;
}
