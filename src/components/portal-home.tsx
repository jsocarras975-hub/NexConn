import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate, money } from "@/lib/format";
import { ArrowUpRight, FolderKanban, Receipt, LifeBuoy, Library } from "lucide-react";
import { OrderDownloads } from "@/components/order-downloads";
import { SignOutForm } from "@/components/sign-out-form";
import { localizeHref, statusLabel, type Locale } from "@/lib/i18n";

// Portal home body, shared by /portal (en) and /es/portal (es). Signed-out
// visitors go to the same-language login; owner/admin still go to /admin
// (English by design).

const STRINGS = {
  en: {
    eyebrow: "Client workspace",
    welcome: (name: string) => `Welcome, ${name}.`,
    body: "Your projects, purchases, and support in one place.",
    projects: "Projects",
    orders: "Orders",
    openSupport: "Open support",
    libraryItems: "Library items",
    accountSettings: "Account settings",
    orderHistory: "Order history ↗",
    digitalLibrary: "Digital library ↗",
    supportCenter: "Open support center ↗",
    viewInvoices: "View invoices ↗",
    browseStore: "Browse the store ↗",
    recentProjects: "Recent projects",
    startProject: "Start a project ↗",
    complete: "complete",
    noProjects: "No projects yet. Your project updates will appear here.",
    recentOrders: "Recent orders",
    viewAll: "View all",
    noOrders: "No orders yet.",
  },
  es: {
    eyebrow: "Espacio del cliente",
    welcome: (name: string) => `Bienvenido, ${name}.`,
    body: "Sus proyectos, compras y soporte en un solo lugar.",
    projects: "Proyectos",
    orders: "Pedidos",
    openSupport: "Soporte abierto",
    libraryItems: "Artículos de la biblioteca",
    accountSettings: "Configuración de la cuenta",
    orderHistory: "Historial de pedidos ↗",
    digitalLibrary: "Biblioteca digital ↗",
    supportCenter: "Abrir centro de soporte ↗",
    viewInvoices: "Ver facturas ↗",
    browseStore: "Explorar la tienda ↗",
    recentProjects: "Proyectos recientes",
    startProject: "Iniciar un proyecto ↗",
    complete: "completado",
    noProjects: "Todavía no hay proyectos. Las novedades de su proyecto aparecerán aquí.",
    recentOrders: "Pedidos recientes",
    viewAll: "Ver todos",
    noOrders: "Todavía no hay pedidos.",
  },
} as const;

export async function PortalHomePage({ locale = "en" }: { locale?: Locale }) {
  const t = STRINGS[locale];
  const user = await getCurrentUser();
  if (!user) redirect(localizeHref("/login", locale));
  if (user.role === "OWNER" || user.role === "ADMIN") redirect("/admin");

  const [projects, orders, tickets, libraryCount] = await Promise.all([
    prisma.project.findMany({ where: { clientId: user.id }, orderBy: { updatedAt: "desc" }, take: 5 }),
    prisma.order.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 5, include: { items: { include: { product: true } } } }),
    prisma.ticket.count({ where: { userId: user.id, status: { in: ["OPEN", "IN_PROGRESS", "WAITING"] } } }),
    prisma.orderItem.count({
      where: {
        order: { userId: user.id, status: { in: ["PAID", "FULFILLED"] } },
        product: { downloadKey: { not: null } },
      },
    }),
  ]);

  return (
    <main className="container section">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="mt-3 text-3xl font-semibold">{t.welcome(user.name.split(" ")[0])}</h1>
          <p className="mt-2 text-sm text-slate-400">{t.body}</p>
        </div>
        <SignOutForm locale={locale} />
      </div>

      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          [FolderKanban, t.projects, projects.length],
          [Receipt, t.orders, orders.length],
          [LifeBuoy, t.openSupport, tickets],
          [Library, t.libraryItems, libraryCount],
        ].map(([Icon, label, value]: any) => (
          <div key={label} className="card p-5">
            <Icon className="text-cyan-300" />
            <p className="mt-5 text-2xl font-semibold">{value}</p>
            <p className="mt-1 text-sm text-slate-400">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 mb-5 flex flex-wrap gap-3">
        <Link href={localizeHref("/portal/settings", locale)} className="btn-secondary">{t.accountSettings}</Link>
        <Link href={localizeHref("/portal/orders", locale)} className="btn-secondary">{t.orderHistory}</Link>
        <Link href={localizeHref("/portal/library", locale)} className="btn-secondary">{t.digitalLibrary}</Link>
        <Link href={localizeHref("/portal/support", locale)} className="btn-secondary">{t.supportCenter}</Link>
        <Link href={localizeHref("/portal/invoices", locale)} className="btn-secondary">{t.viewInvoices}</Link>
        <Link href={localizeHref("/store", locale)} className="btn-secondary">{t.browseStore}</Link>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <section className="card p-6">
          <div className="flex justify-between">
            <h2 className="font-semibold">{t.recentProjects}</h2>
            <Link href={localizeHref("/contact", locale)} className="text-xs text-cyan-300">{t.startProject}</Link>
          </div>
          {projects.length ? projects.map((project) => (
            <div key={project.id} className="mt-5 border-t border-white/10 pt-4">
              <div className="flex justify-between gap-3">
                <p className="text-sm font-medium">{project.title}</p>
                <span className="text-xs text-cyan-300">{statusLabel(project.status, locale)}</span>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-white/10">
                <div className="h-full rounded-full bg-cyan-400" style={{ width: `${project.progress}%` }} />
              </div>
              <p className="mt-2 text-xs text-slate-500">{project.progress}% {t.complete}</p>
            </div>
          )) : <p className="mt-6 text-sm text-slate-500">{t.noProjects}</p>}
        </section>

        <section className="card p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-semibold">{t.recentOrders}</h2>
            <Link href={localizeHref("/portal/settings", locale)} className="btn-secondary">{t.accountSettings}</Link>
            <Link href={localizeHref("/portal/orders", locale)} className="text-xs text-cyan-300">{t.viewAll} <ArrowUpRight className="inline" size={13} /></Link>
          </div>
          {orders.length ? orders.map((order) => (
            <div key={order.id} className="mt-5 flex justify-between border-t border-white/10 pt-4">
              <div>
                <p className="text-sm">{order.items.map((item) => item.product.name).join(", ")}</p>
                <p className="mt-1 text-xs text-slate-500">{statusLabel(order.status, locale)} · {formatDate(order.createdAt, locale)}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold">{money(order.totalCents, order.currency, locale)}</p>
                {(order.status === "PAID" || order.status === "FULFILLED") && <OrderDownloads orderId={order.id} locale={locale} />}
              </div>
            </div>
          )) : <p className="mt-6 text-sm text-slate-500">{t.noOrders}</p>}
        </section>
      </div>
    </main>
  );
}
