import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate, money } from "@/lib/format";
import { getPlan } from "@/lib/plans";
import { ManageBillingButton } from "@/components/manage-billing-button";
import { localizeHref, statusLabel, type Locale } from "@/lib/i18n";

// Portal billing body, shared by /portal/billing (en) and
// /es/portal/billing (es). Plan names come from src/lib/plans.ts; the two
// hosting plans get Spanish display names here, amounts unchanged.

const PLAN_NAME_ES: Record<string, string> = {
  "cloud-hosting": "Hosting en la nube administrado",
  "bot-hosting": "Hosting de bots administrado",
};

const STRINGS = {
  en: {
    eyebrow: "Client workspace",
    title: "Billing & payment history",
    body: "Your invoices and store payment records, kept separate.",
    back: "Back to portal",
    subscriptions: "Subscriptions",
    canceled: "Canceled",
    cancels: (date: string) => `Cancels ${date}`,
    cancelsAtEnd: "Cancels at period end",
    renews: (date: string) => `Renews ${date}`,
    active: "Active",
    perMonth: "/mo",
    noSubscriptions: "No subscriptions yet. Hosting plans are on the",
    servicesPage: "services page",
    invoices: "Invoices",
    created: "Created",
    due: "Due",
    notSet: "Not set",
    recordedPaid: "Recorded paid",
    noInvoices: "No invoices have been issued to this account.",
    storePayments: "Store payments",
    order: "Order",
    orderDate: "Order date",
    refunded: "Refunded",
    net: "Net",
    noPayments: "No completed store payments yet.",
    footnote:
      "Order dates show when the order was created, not a verified payment settlement timestamp. Invoice payment dates show the date recorded by N3xUs Konc3pt'z. For bank settlement confirmation, use your payment provider's records.",
  },
  es: {
    eyebrow: "Espacio del cliente",
    title: "Facturación e historial de pagos",
    body: "Sus facturas y registros de pago de la tienda, por separado.",
    back: "Volver al portal",
    subscriptions: "Suscripciones",
    canceled: "Cancelada",
    cancels: (date: string) => `Se cancela el ${date}`,
    cancelsAtEnd: "Se cancela al final del período",
    renews: (date: string) => `Se renueva el ${date}`,
    active: "Activa",
    perMonth: "/mes",
    noSubscriptions: "Todavía no hay suscripciones. Los planes de hosting están en la",
    servicesPage: "página de servicios",
    invoices: "Facturas",
    created: "Creada",
    due: "Vence",
    notSet: "Sin fecha",
    recordedPaid: "Pago registrado",
    noInvoices: "No se han emitido facturas a esta cuenta.",
    storePayments: "Pagos de la tienda",
    order: "Pedido",
    orderDate: "Fecha del pedido",
    refunded: "Reembolsado",
    net: "Neto",
    noPayments: "Todavía no hay pagos completados de la tienda.",
    footnote:
      "Las fechas de pedido muestran cuándo se creó el pedido, no una marca verificada de liquidación del pago. Las fechas de pago de facturas muestran la fecha registrada por N3xUs Konc3pt'z. Para confirmar la liquidación bancaria, use los registros de su proveedor de pagos.",
  },
} as const;

export async function PortalBillingPage({ locale = "en" }: { locale?: Locale }) {
  const t = STRINGS[locale];
  const user = await getCurrentUser();
  if (!user) redirect(localizeHref("/login", locale));
  if (user.role === "OWNER" || user.role === "ADMIN") redirect("/admin");

  const [invoices, orders, subscriptions] = await Promise.all([
    prisma.invoice.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 100,
      select: {
        id: true, invoiceNumber: true, status: true, totalCents: true,
        currency: true, createdAt: true, dueAt: true, paidAt: true,
      },
    }),
    prisma.order.findMany({
      where: { userId: user.id, status: { in: ["PAID", "FULFILLED", "REFUNDED"] } },
      orderBy: { createdAt: "desc" },
      take: 100,
      select: {
        id: true, status: true, totalCents: true, refundedCents: true,
        currency: true, createdAt: true,
      },
    }),
    prisma.subscription.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
  ]);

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

      <section className="mt-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">{t.subscriptions}</h2>
          {subscriptions.length > 0 && <ManageBillingButton locale={locale} />}
        </div>
        <div className="card divide-y divide-white/10 p-5 sm:p-7">
          {subscriptions.length ? subscriptions.map((sub) => {
            const plan = getPlan(sub.plan);
            const planName = locale === "es" ? (PLAN_NAME_ES[sub.plan] ?? plan?.name ?? sub.plan) : (plan?.name ?? sub.plan);
            return (
              <article key={sub.id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
                <div>
                  <p className="font-medium">{planName}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {sub.status === "canceled"
                      ? t.canceled
                      : sub.cancelAtPeriodEnd
                        ? sub.currentPeriodEnd
                          ? t.cancels(formatDate(sub.currentPeriodEnd, locale))
                          : t.cancelsAtEnd
                        : sub.currentPeriodEnd
                          ? t.renews(formatDate(sub.currentPeriodEnd, locale))
                          : t.active}
                  </p>
                </div>
                <div className="text-right">
                  {plan && <p className="font-semibold">{money(plan.priceCents, plan.currency, locale)}{t.perMonth}</p>}
                  <p className="mt-1 text-xs text-slate-400">{statusLabel(sub.status, locale)}</p>
                </div>
              </article>
            );
          }) : (
            <p className="py-6 text-sm text-slate-500">
              {t.noSubscriptions}{" "}
              <Link href={localizeHref("/services", locale)} className="text-cyan-300">{t.servicesPage}</Link>.
            </p>
          )}
        </div>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-xl font-semibold">{t.invoices}</h2>
        <div className="card divide-y divide-white/10 p-5 sm:p-7">
          {invoices.length ? invoices.map((invoice) => (
            <article key={invoice.id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
              <div>
                <Link href={localizeHref(`/portal/invoices/${invoice.id}`, locale)} className="font-medium text-cyan-300">{invoice.invoiceNumber}</Link>
                <p className="mt-1 text-xs text-slate-500">
                  {t.created} {formatDate(invoice.createdAt, locale)} · {t.due} {invoice.dueAt ? formatDate(invoice.dueAt, locale) : t.notSet}
                </p>
                {invoice.paidAt && <p className="mt-1 text-xs text-emerald-300">{t.recordedPaid} {formatDate(invoice.paidAt, locale)}</p>}
              </div>
              <div className="text-right">
                <p className="font-semibold">{money(invoice.totalCents, invoice.currency, locale)}</p>
                <p className="mt-1 text-xs text-slate-400">{statusLabel(invoice.status, locale)}</p>
              </div>
            </article>
          )) : <p className="py-6 text-sm text-slate-500">{t.noInvoices}</p>}
        </div>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-xl font-semibold">{t.storePayments}</h2>
        <div className="card divide-y divide-white/10 p-5 sm:p-7">
          {orders.length ? orders.map((order) => (
            <article key={order.id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
              <div>
                <p className="font-medium">{t.order} {order.id.slice(-8).toUpperCase()}</p>
                <p className="mt-1 text-xs text-slate-500">{t.orderDate} {formatDate(order.createdAt, locale)}</p>
                {order.refundedCents > 0 && (
                  <p className="mt-1 text-xs text-amber-300">
                    {t.refunded}: {money(order.refundedCents, order.currency, locale)} · {t.net}: {money(Math.max(0, order.totalCents - order.refundedCents), order.currency, locale)}
                  </p>
                )}
              </div>
              <div className="text-right">
                <p className="font-semibold">{money(order.totalCents, order.currency, locale)}</p>
                <p className="mt-1 text-xs text-slate-400">{statusLabel(order.status, locale)}</p>
              </div>
            </article>
          )) : <p className="py-6 text-sm text-slate-500">{t.noPayments}</p>}
        </div>
      </section>
      <p className="mt-5 text-xs leading-6 text-slate-500">{t.footnote}</p>
    </main>
  );
}
