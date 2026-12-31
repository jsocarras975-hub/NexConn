"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiMessage, type Locale } from "@/lib/i18n";

export function CheckoutButton({ productId, locale = "en" }: { productId: string; locale?: Locale }) {
  const es = locale === "es";
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function checkout() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: [{ productId, quantity: 1 }], locale })
      });
      const data = await response.json();
      if (response.status === 401) {
        router.push(es ? "/es/login?next=/es/store" : "/login?next=/store");
        return;
      }
      if (!response.ok) throw new Error(apiMessage(data.error, locale, "No se pudo iniciar el pago."));
      if (!data.url) throw new Error(es ? "El proveedor de pagos no devolvió una URL de pago." : "Payment provider did not return a checkout URL.");
      window.location.assign(data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : es ? "El pago falló." : "Checkout failed.");
      setBusy(false);
    }
  }

  return <div>
    <button onClick={checkout} disabled={busy} className="mt-6 w-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50">
      {busy ? (es ? "Preparando el pago seguro…" : "Preparing secure checkout…") : es ? "Comprar ahora" : "Buy now"}
    </button>
    {error && <p role="alert" className="mt-3 text-xs text-rose-300">{error}</p>}
  </div>;
}
