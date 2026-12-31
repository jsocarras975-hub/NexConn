import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { money } from "@/lib/format";
import { SectionHeading } from "@/components/section-heading";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { STORE_PRODUCTS } from "@/data/studio";
import { STORE_PRODUCTS_ES } from "@/data/store-es";
import { localizeHref, type Locale } from "@/lib/i18n";

// Store index body, shared by /store (en) and /es/store (es). Prices come
// from the database (static catalog price only as display fallback, same
// as before); Spanish product copy comes from src/data/store-es.ts with
// English fallback for products not mapped there yet.

const STRINGS = {
  en: {
    eyebrow: "Store",
    title: "Digital goods — bots, kits & themes.",
    description:
      "One-production license, not a partnership. Instant download after checkout; the same patterns we run on client servers.",
    availableSoon: "Available soon — ask the studio",
    footnote: "Store products are sold through the store checkout (Stripe, server-verified prices).",
  },
  es: {
    eyebrow: "Tienda",
    title: "Productos digitales: bots, kits y temas.",
    description:
      "Licencia para una producción, no una sociedad. Descarga inmediata después del pago; los mismos patrones que usamos en servidores de clientes.",
    availableSoon: "Disponible pronto: pregunte al estudio",
    footnote: "Los productos de la tienda se venden mediante el pago de la tienda (Stripe, precios verificados en el servidor).",
  },
} as const;

export async function StorePage({ locale = "en" }: { locale?: Locale }) {
  const t = STRINGS[locale];
  const slugs = STORE_PRODUCTS.map((p) => p.slug);
  const dbProducts = await prisma.product.findMany({
    where: { slug: { in: slugs }, active: true },
    include: { bundleComponents: { select: { product: { select: { downloadKey: true } } } } },
  });
  const bySlug = new Map(dbProducts.map((p) => [p.slug, p]));
  // Sellable = has its own file, or is a bundle with at least one filed
  // component (mirrors the checkout route's rule).
  const sellable = (db: (typeof dbProducts)[number] | undefined) =>
    Boolean(db && (db.downloadKey || db.bundleComponents.some((c) => Boolean(c.product.downloadKey))));

  return (
    <main className="container section">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />
      <div className="grid gap-5 md:grid-cols-2">
        {STORE_PRODUCTS.map((s) => {
          const db = bySlug.get(s.slug);
          const es = locale === "es" ? STORE_PRODUCTS_ES[s.slug] : undefined;
          return (
            <article key={s.slug} className="card p-7">
              <div className="flex items-start justify-between">
                <p className="eyebrow">{s.stack}</p>
                <span className="text-lg font-semibold">
                  {db ? money(db.priceCents, db.currency, locale) : money(s.priceCents, "usd", locale)}
                </span>
              </div>
              <h2 className="mt-4 text-xl font-semibold">{es?.name ?? s.name}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">{es?.summary ?? s.summary}</p>
              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {(es?.includes ?? s.includes).map((i) => (
                  <li key={i}>• {i}</li>
                ))}
              </ul>
              {sellable(db) && db ? (
                <AddToCartButton
                  locale={locale}
                  product={{ productId: db.id, slug: db.slug, name: db.name, priceCents: db.priceCents, currency: db.currency }}
                />
              ) : (
                <Link href={localizeHref("/contact", locale)} className="btn-secondary mt-5 w-full">
                  {t.availableSoon} <ArrowUpRight size={15} />
                </Link>
              )}
            </article>
          );
        })}
      </div>
      <p className="mt-8 text-xs leading-6 text-slate-500">{t.footnote}</p>
    </main>
  );
}
