"use client";

import { useState } from "react";

// Subscribe button for the hosting services. Starts a subscription-mode
// Stripe Checkout; a signed-out visitor is sent to login first and comes
// back to the service page afterwards.
export function SubscribeButton({ plan, serviceSlug, locale = "en" }: { plan: string; serviceSlug: string; locale?: "en" | "es" }) {
  const es = locale === "es";
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  return (
    <div className="mt-6">
      <button
        type="button"
        disabled={busy}
        className="btn-primary w-full"
        onClick={async () => {
          setBusy(true);
          setError("");
          try {
            const response = await fetch("/api/subscriptions/checkout", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ plan, locale }),
            });
            if (response.status === 401) {
              window.location.href = `${es ? "/es" : ""}/login?next=${es ? "/es" : ""}/services/${serviceSlug}`;
              return;
            }
            const data = await response.json().catch(() => ({}));
            if (!response.ok || !data.url) throw new Error(es ? "No se pudo iniciar el pago." : data.error || "Could not start checkout.");
            window.location.href = data.url;
          } catch (e) {
            setError(e instanceof Error ? e.message : es ? "No se pudo iniciar el pago." : "Could not start checkout.");
            setBusy(false);
          }
        }}
      >
        {busy ? (es ? "Iniciando el pago…" : "Starting checkout…") : es ? "Suscribirse — cobro mensual" : "Subscribe — billed monthly"}
      </button>
      {error && <p className="mt-3 text-sm text-rose-300">{error}</p>}
      <p className="mt-3 text-xs text-slate-500">{es ? "Cobro mensual recurrente a través de Stripe. Cancele cuando quiera desde su cuenta." : "Recurring monthly billing through Stripe. Cancel any time from your account."}</p>
    </div>
  );
}
