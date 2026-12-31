import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate, money } from "@/lib/format";
import { InvoicePayButton } from "@/components/invoice-pay-button";
import { AcceptQuoteButton } from "@/components/accept-quote-button";
import { PrintButton } from "@/components/print-button";
import { localizeHref, statusLabel, type Locale } from "@/lib/i18n";

// Invoice/quote detail body, shared by /portal/invoices/<id> (en) and
// /es/portal/invoices/<id> (es). Same ownership check and payment rules;
// line-item descriptions and notes are user/studio data and stay as-is.

const STRINGS = {
  en: {
    back: "← Back to invoices",
    paymentSubmitted: "Payment submitted. Invoice status updates after Stripe confirms payment.",
    checkoutCancelled: "Checkout was cancelled. No payment was recorded.",
    quoteAccepted: "Quote accepted",
    depositInvoice: "Deposit invoice:",
    quote: "QUOTE",
    invoice: "INVOICE",
    issued: "Issued",
    due: "Due",
    billedTo: "Billed to",
    deletedAccount: "Deleted account",
    project: "Project",
    description: "Description",
    qty: "Qty",
    unitPrice: "Unit price",
    total: "Total",
    totalDue: "Total due",
    paid: "Paid",
    notes: "Notes",
    thanks: "Thank you for your business.",
  },
  es: {
    back: "← Volver a facturas",
    paymentSubmitted: "Pago enviado. El estado de la factura se actualiza cuando Stripe confirme el pago.",
    checkoutCancelled: "El pago se canceló. No se registró ningún pago.",
    quoteAccepted: "Cotización aceptada",
    depositInvoice: "Factura de anticipo:",
    quote: "COTIZACIÓN",
    invoice: "FACTURA",
    issued: "Emitida",
    due: "Vence",
    billedTo: "Facturado a",
    deletedAccount: "Cuenta eliminada",
    project: "Proyecto",
    description: "Descripción",
    qty: "Cant.",
    unitPrice: "Precio unitario",
    total: "Total",
    totalDue: "Total a pagar",
    paid: "Pagado",
    notes: "Notas",
    thanks: "Gracias por su confianza.",
  },
} as const;

export async function PortalInvoiceDetailPage({
  id,
  payment,
  locale = "en",
}: {
  id: string;
  payment?: string;
  locale?: Locale;
}) {
  const t = STRINGS[locale];
  const user = await getCurrentUser();
  if (!user) redirect(localizeHref("/login", locale));
  const invoice = await prisma.invoice.findFirst({
    where: { id, ...(["OWNER", "ADMIN"].includes(user.role) ? {} : { userId: user.id }) },
    include: { user: { select: { name: true, email: true } }, items: true, project: { select: { title: true } }, deposit: { select: { id: true, invoiceNumber: true } } },
  });
  if (!invoice) notFound();
  const isQuote = invoice.status === "DRAFT" && Boolean(invoice.projectId);
  const isClientViewer = invoice.userId === user.id;

  return (
    <main className="container section">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link href={localizeHref("/portal/invoices", locale)} className="btn-secondary">{t.back}</Link>
        <div className="flex gap-2">
          {invoice.status !== "PAID" && invoice.status !== "VOID" && ["SENT", "OVERDUE"].includes(invoice.status) && (
            <InvoicePayButton invoiceId={invoice.id} locale={locale} />
          )}
          <PrintButton locale={locale} />
        </div>
      </div>
      {payment === "success" && invoice.status !== "PAID" && <p className="no-print mb-4 text-sm text-amber-300">{t.paymentSubmitted}</p>}
      {payment === "cancelled" && <p className="no-print mb-4 text-sm text-slate-400">{t.checkoutCancelled}</p>}
      {isQuote && isClientViewer && !invoice.acceptedAt && <div className="mx-auto mb-4 max-w-3xl"><AcceptQuoteButton invoiceId={invoice.id} locale={locale} /></div>}
      {invoice.acceptedAt && (
        <p className="no-print mx-auto mb-4 max-w-3xl rounded-xl border border-emerald-300/30 bg-emerald-400/10 p-4 text-sm text-emerald-200">
          {t.quoteAccepted} {formatDate(invoice.acceptedAt, locale)}.
          {invoice.deposit ? (
            <> {t.depositInvoice}{" "}
              <Link href={localizeHref(`/portal/invoices/${invoice.deposit.id}`, locale)} className="font-semibold underline">
                {invoice.deposit.invoiceNumber}
              </Link>
            </>
          ) : ""}
        </p>
      )}
      <article className="mx-auto max-w-3xl rounded-2xl bg-white p-8 text-slate-900 shadow-xl print:rounded-none print:p-0 print:shadow-none sm:p-12">
        <div className="flex flex-wrap justify-between gap-8 border-b border-slate-200 pb-8">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] text-cyan-700">N3xUs Konc3pt&apos;z</p>
            <h1 className="mt-3 text-3xl font-bold">{isQuote ? t.quote : t.invoice}</h1>
            <p className="mt-2 text-sm text-slate-500">{invoice.invoiceNumber}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold">{statusLabel(invoice.status, locale)}</p>
            <p className="mt-2 text-sm text-slate-500">{t.issued} {formatDate(invoice.createdAt, locale)}</p>
            {invoice.dueAt && <p className="mt-1 text-sm text-slate-500">{t.due} {formatDate(invoice.dueAt, locale)}</p>}
          </div>
        </div>
        <div className="grid gap-8 py-8 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{t.billedTo}</p>
            <p className="mt-2 font-semibold">{invoice.user?.name ?? t.deletedAccount}</p>
            <p className="text-sm text-slate-600">{invoice.user?.email ?? ""}</p>
          </div>
          {invoice.project && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{t.project}</p>
              <p className="mt-2 font-semibold">{invoice.project.title}</p>
            </div>
          )}
        </div>
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-y border-slate-200 text-xs uppercase text-slate-500">
              <th className="py-3">{t.description}</th>
              <th className="py-3 text-right">{t.qty}</th>
              <th className="py-3 text-right">{t.unitPrice}</th>
              <th className="py-3 text-right">{t.total}</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map((item) => (
              <tr key={item.id} className="border-b border-slate-100">
                <td className="py-4">{item.description}</td>
                <td className="py-4 text-right">{item.quantity}</td>
                <td className="py-4 text-right">{money(item.unitPriceCents, invoice.currency, locale)}</td>
                <td className="py-4 text-right">{money(item.quantity * item.unitPriceCents, invoice.currency, locale)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="ml-auto mt-6 max-w-xs border-t border-slate-200 pt-4">
          <div className="flex justify-between text-lg font-bold"><span>{t.totalDue}</span><span>{money(invoice.totalCents, invoice.currency, locale)}</span></div>
          {invoice.paidAt && <p className="mt-2 text-right text-sm text-emerald-700">{t.paid} {formatDate(invoice.paidAt, locale)}</p>}
        </div>
        {invoice.notes && (
          <div className="mt-10 border-t border-slate-200 pt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{t.notes}</p>
            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{invoice.notes}</p>
          </div>
        )}
        <p className="mt-12 border-t border-slate-200 pt-5 text-xs text-slate-500">{t.thanks}</p>
      </article>
    </main>
  );
}
