"use client";

import { useState } from "react";
import { apiMessage, type Locale } from "@/lib/i18n";

// Opens Stripe's hosted billing portal (update card, view subscription
// invoices, cancel) in the current tab.
export function ManageBillingButton({ locale = "en" }: { locale?: Locale }) {
  const es = locale === "es";
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  return (
    <span className="inline-flex flex-col items-start gap-2">
      <button
        type="button"
        disabled={busy}
        className="btn-secondary"
        onClick={async () => {
          setBusy(true);
          setError("");
          try {
            const response = await fetch("/api/subscriptions/portal", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ locale }) });
            const data = await response.json().catch(() => ({}));
            if (!response.ok || !data.url) throw new Error(apiMessage(data.error, locale, "No se pudo abrir el portal de facturación."));
            window.location.href = data.url;
          } catch (e) {
            setError(e instanceof Error ? e.message : es ? "No se pudo abrir el portal de facturación." : "Could not open the billing portal.");
            setBusy(false);
          }
        }}
      >
        {busy ? (es ? "Abriendo…" : "Opening…") : es ? "Administrar facturación" : "Manage billing"}
      </button>
      {error && <span className="text-xs text-rose-300">{error}</span>}
    </span>
  );
}
