import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/format";
import { OrderDownloads } from "@/components/order-downloads";
import { localizeHref, type Locale } from "@/lib/i18n";
import { STORE_PRODUCTS_ES } from "@/data/store-es";

// Portal library body, shared by /portal/library (en) and
// /es/portal/library (es). Product names/summaries come from the DB;
// Spanish copy is mapped by slug where known (needs the slug selected).

const STRINGS = {
  en: {
    eyebrow: "Client workspace",
    title: "Digital library",
    body: "Your digital purchases, license keys, and downloads in one place.",
    back: "Back to portal",
    includedWith: (name: string) => `Included with ${name}`,
    purchased: "Purchased",
    revoked: "Revoked",
    unavailable: "Product currently unavailable",
    waiting: "Your library is waiting",
    waitingBody: "Digital purchases will appear here after payment is confirmed.",
    exploreStore: "Explore the store",
    footnote:
      "Download links are generated fresh for each order and expire after five minutes. License keys are issued per purchased copy — keep yours with the product files.",
  },
  es: {
    eyebrow: "Espacio del cliente",
    title: "Biblioteca digital",
    body: "Sus compras digitales, claves de licencia y descargas en un solo lugar.",
    back: "Volver al portal",
    includedWith: (name: string) => `Incluido con ${name}`,
    purchased: "Comprado el",
    revoked: "Revocada",
    unavailable: "Producto no disponible por ahora",
    waiting: "Su biblioteca le espera",
    waitingBody: "Las compras digitales aparecerán aquí cuando se confirme el pago.",
    exploreStore: "Explorar la tienda",
    footnote:
      "Los enlaces de descarga se generan nuevos para cada pedido y vencen en cinco minutos. Las claves de licencia se emiten por copia comprada: guarde la suya con los archivos del producto.",
  },
} as const;

export async function PortalLibraryPage({ locale = "en" }: { locale?: Locale }) {
  const t = STRINGS[locale];
  const user = await getCurrentUser();
  if (!user) redirect(localizeHref("/login", locale));
  if (user.role === "OWNER" || user.role === "ADMIN") redirect("/admin");

  const purchases = await prisma.orderItem.findMany({
    where: {
      order: { userId: user.id, status: { in: ["PAID", "FULFILLED"] } },
    },
    orderBy: { order: { createdAt: "desc" } },
    select: {
      id: true,
      order: { select: { id: true, createdAt: true, status: true } },
      product: {
        select: {
          id: true, slug: true, name: true, summary: true, imageUrl: true, active: true, downloadKey: true,
          bundleComponents: {
            select: {
              product: { select: { id: true, slug: true, name: true, summary: true, imageUrl: true, active: true, downloadKey: true } },
            },
          },
        },
      },
      licenses: { select: { key: true, revoked: true }, orderBy: { createdAt: "asc" } },
    },
    take: 200,
  });

  // Expand purchases into library entries: the product itself when it has a
  // file, plus each filed component of a bundle purchase (one level deep).
  type Entry = {
    key: string;
    orderId: string;
    purchasedAt: Date;
    viaBundle: string | null;
    licenses: { key: string; revoked: boolean }[];
    product: { id: string; slug: string; name: string; summary: string; imageUrl: string | null; active: boolean };
  };
  const items: Entry[] = [];
  for (const purchase of purchases) {
    const productView = (p: Entry["product"]) => ({
      id: p.id, slug: p.slug, name: p.name, summary: p.summary, imageUrl: p.imageUrl, active: p.active,
    });
    if (purchase.product.downloadKey) {
      items.push({
        key: `${purchase.id}-${purchase.product.id}`,
        orderId: purchase.order.id,
        purchasedAt: purchase.order.createdAt,
        viaBundle: null,
        licenses: purchase.licenses,
        product: productView(purchase.product),
      });
    }
    let licensesPlaced = Boolean(purchase.product.downloadKey);
    for (const component of purchase.product.bundleComponents) {
      if (!component.product.downloadKey) continue;
      items.push({
        key: `${purchase.id}-${component.product.id}`,
        orderId: purchase.order.id,
        purchasedAt: purchase.order.createdAt,
        viaBundle: purchase.product.name,
        licenses: licensesPlaced ? [] : purchase.licenses,
        product: productView(component.product),
      });
      licensesPlaced = true;
    }
  }

  const display = (p: Entry["product"]) => {
    const es = locale === "es" ? STORE_PRODUCTS_ES[p.slug] : undefined;
    return { name: es?.name ?? p.name, summary: es?.summary ?? p.summary };
  };

  return (
    <main className="container section">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="mt-3 text-3xl font-semibold">{t.title}</h1>
          <p className="mt-2 text-sm text-slate-400">{t.body}</p>
        </div>
        <Link href={localizeHref("/portal", locale)} className="btn-secondary">{t.back}</Link>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article key={item.key} className="card overflow-hidden">
            {item.product.imageUrl ? (
              // Product artwork is display-only; no private storage URL is exposed here.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.product.imageUrl} alt="" className="h-40 w-full object-cover" />
            ) : (
              <div className="grid h-40 place-items-center bg-white/[0.03] text-3xl text-cyan-300">◇</div>
            )}
            <div className="p-5">
              <h2 className="font-semibold">{display(item.product).name}</h2>
              <p className="mt-2 min-h-10 text-sm text-slate-400">{display(item.product).summary}</p>
              {item.viaBundle && <p className="mt-2 text-xs text-cyan-300">{t.includedWith(item.viaBundle)}</p>}
              <p className="mt-3 text-xs text-slate-500">
                {t.purchased} {formatDate(item.purchasedAt, locale)}
              </p>
              {item.licenses.length > 0 && (
                <div className="mt-3 space-y-1">
                  {item.licenses.map((license) => (
                    <p key={license.key} className="break-all font-mono text-xs text-slate-300">
                      {license.key}
                      {license.revoked && <span className="ml-2 font-sans text-rose-300">{t.revoked}</span>}
                    </p>
                  ))}
                </div>
              )}
              <div className="mt-4 border-t border-white/10 pt-3">
                {item.product.active ? (
                  <OrderDownloads orderId={item.orderId} locale={locale} />
                ) : (
                  <span className="text-xs text-amber-300">{t.unavailable}</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {!items.length && (
        <section className="card mt-8 p-10 text-center">
          <p className="font-semibold">{t.waiting}</p>
          <p className="mt-2 text-sm text-slate-400">{t.waitingBody}</p>
          <Link href={localizeHref("/store", locale)} className="btn-primary mt-5">{t.exploreStore}</Link>
        </section>
      )}

      <p className="mt-6 text-xs leading-6 text-slate-500">{t.footnote}</p>
    </main>
  );
}
