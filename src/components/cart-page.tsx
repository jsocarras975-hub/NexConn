"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import type { CartItem } from "@/lib/cart";
import { apiMessage, localizeHref, type Locale } from "@/lib/i18n";
import { STORE_PRODUCTS_ES } from "@/data/store-es";

// The cart itself is language-neutral: one localStorage key
// (nexcon_cart_v1) shared by /cart and /es/cart, so a cart built in
// English shows in Spanish and vice versa. Only the chrome, money
// formatting, product display names, and the checkout locale change.

const KEY = "nexcon_cart_v1";

const STRINGS = {
  en: {
    removed: "One or more items were removed because they are no longer for sale.",
    couponSignIn: "Sign in first — the code will be validated when you check out.",
    couponFailed: "That coupon could not be applied.",
    checkoutFailed: "Checkout could not be started.",
    noUrl: "Payment provider did not return a checkout URL.",
    checkoutError: "Checkout failed.",
    loading: "Loading your cart…",
    emptyTitle: "Your cart is taking a breather.",
    emptyBody: "Browse the store and add something useful.",
    explore: "Explore the store",
    each: "each",
    decrease: (name: string) => `Decrease ${name} quantity`,
    increase: (name: string) => `Increase ${name} quantity`,
    removeItem: (name: string) => `Remove ${name}`,
    summary: "Order summary",
    subtotal: "Subtotal",
    coupon: "Coupon",
    applied: "applied",
    remove: "Remove",
    couponPlaceholder: "Coupon code",
    checking: "Checking…",
    apply: "Apply",
    tax: "Tax",
    taxNote: "Calculated at checkout",
    totalBeforeTax: "Total before tax",
    mixed: "Separate carts are needed for products in different currencies.",
    preparing: "Preparing checkout…",
    continueCheckout: "Continue to secure checkout",
    footnote: "Prices are refreshed from the store and verified on the server before checkout. Payment is processed by Stripe.",
  },
  es: {
    removed: "Uno o más artículos se quitaron porque ya no están a la venta.",
    couponSignIn: "Inicie sesión primero: el código se validará al pagar.",
    couponFailed: "Ese cupón no se pudo aplicar.",
    checkoutFailed: "No se pudo iniciar el pago.",
    noUrl: "El proveedor de pagos no devolvió una URL de pago.",
    checkoutError: "El pago falló.",
    loading: "Cargando su carrito…",
    emptyTitle: "Su carrito está descansando.",
    emptyBody: "Explore la tienda y agregue algo útil.",
    explore: "Explorar la tienda",
    each: "cada uno",
    decrease: (name: string) => `Reducir la cantidad de ${name}`,
    increase: (name: string) => `Aumentar la cantidad de ${name}`,
    removeItem: (name: string) => `Quitar ${name}`,
    summary: "Resumen del pedido",
    subtotal: "Subtotal",
    coupon: "Cupón",
    applied: "aplicado",
    remove: "Quitar",
    couponPlaceholder: "Código de cupón",
    checking: "Verificando…",
    apply: "Aplicar",
    tax: "Impuesto",
    taxNote: "Se calcula al pagar",
    totalBeforeTax: "Total antes de impuestos",
    mixed: "Se necesitan carritos separados para productos en monedas distintas.",
    preparing: "Preparando el pago…",
    continueCheckout: "Continuar al pago seguro",
    footnote: "Los precios se actualizan desde la tienda y se verifican en el servidor antes del pago. El pago lo procesa Stripe.",
  },
} as const;

export function CartPage({ locale = "en" }: { locale?: Locale }) {
  const t = STRINGS[locale];
  const format = (cents: number, currency: string) =>
    new Intl.NumberFormat(locale === "es" ? "es-US" : "en-US", {
      style: "currency",
      currency: currency.toUpperCase(),
    }).format(cents / 100);
  const displayName = (item: CartItem) =>
    locale === "es" ? (STORE_PRODUCTS_ES[item.slug]?.name ?? item.name) : item.name;
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<{ code: string; discountCents: number } | null>(null);
  const [couponError, setCouponError] = useState("");
  const [couponBusy, setCouponBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = () => {
      try { setItems(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { setItems([]); }
    };
    load();
    // Refresh prices from the server: the cart must show the database price
    // that will actually be charged, not the snapshot saved when the item
    // was added. Items that are no longer for sale are removed.
    fetch("/api/products")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data?.products) return;
        const byId = new Map<string, { name: string; priceCents: number; currency: string }>(
          data.products.map((p: { id: string; name: string; priceCents: number; currency: string }) => [p.id, p]),
        );
        setItems((current) => {
          const refreshed: CartItem[] = [];
          let removed = 0;
          for (const item of current) {
            const live = byId.get(item.productId);
            if (!live) { removed++; continue; }
            refreshed.push({ ...item, name: live.name, priceCents: live.priceCents, currency: live.currency });
          }
          if (removed > 0) setNotice(t.removed);
          if (removed > 0 || refreshed.some((item, i) => item.priceCents !== current[i]?.priceCents)) {
            localStorage.setItem(KEY, JSON.stringify(refreshed));
            window.dispatchEvent(new Event("nexcon-cart-updated"));
          }
          return refreshed;
        });
      })
      .catch(() => {
        // Server unreachable: keep the saved cart; the server still verifies
        // prices at checkout, so a stale display cannot change the charge.
      })
      .finally(() => { if (!cancelled) setReady(true); });
    const refresh = () => { try { setItems(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { setItems([]); } };
    window.addEventListener("nexcon-cart-updated", refresh);
    window.addEventListener("storage", refresh);
    return () => { cancelled = true; window.removeEventListener("nexcon-cart-updated", refresh); window.removeEventListener("storage", refresh); };
    // t.removed is fixed per locale; the effect runs once per mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function save(next: CartItem[]) { setItems(next); setCoupon(null); setCouponError(""); localStorage.setItem(KEY, JSON.stringify(next)); window.dispatchEvent(new Event("nexcon-cart-updated")); }
  const total = useMemo(() => items.reduce((sum, item) => sum + item.priceCents * item.quantity, 0), [items]);
  const currency = items[0]?.currency || "usd";
  const mixed = items.some((item) => item.currency.toLowerCase() !== currency.toLowerCase());
  const discount = coupon ? Math.min(coupon.discountCents, total) : 0;

  async function applyCoupon() {
    const code = couponInput.trim();
    if (!code) return;
    setCouponBusy(true); setCouponError("");
    try {
      const response = await fetch("/api/coupons/preview", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, items: items.map((item) => ({ productId: item.productId, quantity: item.quantity })) }) });
      const data = await response.json().catch(() => ({}));
      if (response.status === 401) { setCouponError(t.couponSignIn); return; }
      if (!response.ok) throw new Error(apiMessage(data.error, locale, t.couponFailed));
      setCoupon({ code: data.code, discountCents: data.discountCents });
    } catch (err) { setCouponError(err instanceof Error ? err.message : t.couponFailed); }
    finally { setCouponBusy(false); }
  }

  async function checkout() {
    setBusy(true); setError("");
    try {
      const response = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: items.map((item) => ({ productId: item.productId, quantity: item.quantity })), couponCode: coupon?.code || couponInput.trim() || undefined, locale }) });
      const data = await response.json();
      if (response.status === 401) { window.location.assign(locale === "es" ? "/es/login?next=/es/cart" : "/login?next=/cart"); return; }
      if (!response.ok) throw new Error(apiMessage(data.error, locale, t.checkoutFailed));
      if (!data.url) throw new Error(t.noUrl);
      window.location.assign(data.url);
    } catch (err) { setError(err instanceof Error ? err.message : t.checkoutError); setBusy(false); }
  }

  if (!ready) return <div className="card p-8 text-sm text-slate-400">{t.loading}</div>;
  if (!items.length) return <div className="card px-6 py-14 text-center"><ShoppingBag className="mx-auto text-cyan-300" size={34} /><h2 className="mt-5 text-xl font-semibold">{t.emptyTitle}</h2><p className="mt-2 text-sm text-slate-400">{t.emptyBody}</p><Link href={localizeHref("/store", locale)} className="btn-primary mt-6">{t.explore}</Link></div>;

  return <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
    <div className="space-y-3">{items.map((item) => <article key={item.productId} className="card flex flex-wrap items-center justify-between gap-4 p-5">
      <div className="min-w-[180px] flex-1"><p className="font-semibold">{displayName(item)}</p><p className="mt-1 text-sm text-slate-400">{format(item.priceCents, item.currency)} {t.each}</p></div>
      <div className="flex items-center gap-2"><button aria-label={t.decrease(displayName(item))} onClick={() => save(items.map((x) => x.productId === item.productId ? { ...x, quantity: Math.max(1, x.quantity - 1) } : x))} className="rounded-lg border border-white/10 p-2"><Minus size={14} /></button><span className="w-6 text-center text-sm tabular-nums">{item.quantity}</span><button aria-label={t.increase(displayName(item))} onClick={() => save(items.map((x) => x.productId === item.productId ? { ...x, quantity: Math.min(10, x.quantity + 1) } : x))} className="rounded-lg border border-white/10 p-2"><Plus size={14} /></button><button aria-label={t.removeItem(displayName(item))} onClick={() => save(items.filter((x) => x.productId !== item.productId))} className="ml-2 rounded-lg border border-rose-400/20 p-2 text-rose-300"><Trash2 size={14} /></button></div>
      <p className="w-full text-right text-sm font-semibold">{format(item.priceCents * item.quantity, item.currency)}</p>
    </article>)}</div>
    <aside className="card h-fit p-6"><h2 className="text-lg font-semibold">{t.summary}</h2><div className="mt-5 flex justify-between text-sm text-slate-400"><span>{t.subtotal}</span><span>{format(total, currency)}</span></div>
      {coupon && <div className="mt-3 flex justify-between text-sm text-emerald-300"><span>{t.coupon} {coupon.code}</span><span>−{format(discount, currency)}</span></div>}
      <div className="mt-4">
        {coupon ? <div className="flex items-center justify-between gap-2 text-sm"><span className="text-slate-300">{t.coupon} <span className="font-mono font-semibold">{coupon.code}</span> {t.applied}</span><button type="button" className="text-xs text-slate-400 underline" onClick={() => { setCoupon(null); setCouponInput(""); }}>{t.remove}</button></div>
          : <div className="flex gap-2"><input value={couponInput} onChange={(e) => setCouponInput(e.target.value)} placeholder={t.couponPlaceholder} aria-label={t.couponPlaceholder} className="input min-w-0 flex-1" /><button type="button" disabled={couponBusy || !couponInput.trim()} onClick={applyCoupon} className="btn-secondary shrink-0 disabled:opacity-50">{couponBusy ? t.checking : t.apply}</button></div>}
        {couponError && <p role="alert" className="mt-2 text-xs text-rose-300">{couponError}</p>}
      </div>
      <div className="mt-3 flex justify-between text-sm text-slate-400"><span>{t.tax}</span><span>{t.taxNote}</span></div><div className="my-5 border-t border-white/10" /><div className="flex justify-between font-semibold"><span>{t.totalBeforeTax}</span><span>{format(total - discount, currency)}</span></div>
      {mixed ? <p className="mt-4 text-xs text-amber-300">{t.mixed}</p> : <button disabled={busy} onClick={checkout} className="btn-primary mt-6 w-full disabled:opacity-50">{busy ? t.preparing : t.continueCheckout}</button>}
      {error && <p role="alert" className="mt-3 text-xs text-rose-300">{error}</p>}
      {notice && <p role="status" className="mt-3 text-xs text-amber-300">{notice}</p>}
      <p className="mt-4 text-xs leading-5 text-slate-500">{t.footnote}</p>
    </aside>
  </div>;
}
