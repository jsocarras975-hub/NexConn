import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { money } from "@/lib/format";
import { SectionHeading } from "@/components/section-heading";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { localizedMetadata } from "@/lib/seo";
import { STORE_CATEGORY_ES, STORE_PRODUCTS_ES } from "@/data/store-es";
import type { Locale } from "@/lib/i18n";

// Product detail body + metadata, shared by /store/<slug> (en) and
// /es/store/<slug> (es). Price/name/summary/description come from the
// database; Spanish copy is mapped by slug in src/data/store-es.ts with
// English fallback. Inactive products 404 in both languages, as before.

const STRINGS = {
  en: {
    overview: "Product overview",
    oneTime: "One-time price",
    addNote: "Add this product to your cart. Checkout uses server-verified product prices and Stripe.",
  },
  es: {
    overview: "Descripción del producto",
    oneTime: "Precio único",
    addNote: "Agregue este producto a su carrito. El pago usa precios verificados en el servidor y Stripe.",
  },
} as const;

export async function productMetadata(slug: string, locale: Locale): Promise<Metadata | undefined> {
  const p = await prisma.product.findUnique({ where: { slug } });
  if (!p || !p.active) return undefined;
  const es = locale === "es" ? STORE_PRODUCTS_ES[slug] : undefined;
  return localizedMetadata(`/store/${slug}`, locale, es?.name ?? p.name, es?.description ?? p.description);
}

export async function ProductPage({ slug, locale = "en" }: { slug: string; locale?: Locale }) {
  const t = STRINGS[locale];
  const p = await prisma.product.findUnique({ where: { slug } });
  if (!p || !p.active) notFound();
  const es = locale === "es" ? STORE_PRODUCTS_ES[slug] : undefined;
  const category = locale === "es" ? (STORE_CATEGORY_ES[p.category] ?? p.category) : p.category;
  return (
    <main className="container section">
      <SectionHeading eyebrow={category} title={es?.name ?? p.name} description={es?.summary ?? p.summary} />
      <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
        <article className="card p-7">
          <h2 className="text-lg font-semibold">{t.overview}</h2>
          <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-400">{es?.description ?? p.description}</p>
        </article>
        <aside className="card h-fit p-7">
          <p className="text-xs uppercase tracking-widest text-slate-500">{t.oneTime}</p>
          <p className="mt-3 text-3xl font-semibold">{money(p.priceCents, p.currency, locale)}</p>
          <p className="mt-4 text-sm leading-6 text-slate-400">{t.addNote}</p>
          <AddToCartButton
            locale={locale}
            product={{ productId: p.id, slug: p.slug, name: p.name, priceCents: p.priceCents, currency: p.currency }}
          />
        </aside>
      </div>
    </main>
  );
}
