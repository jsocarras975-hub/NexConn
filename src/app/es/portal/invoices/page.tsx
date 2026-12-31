import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { InvoiceList } from "@/components/invoice-list";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Sus facturas | N3xUs Konc3pt'z" };

export default async function PortalInvoices() {
  const u = await getCurrentUser();
  if (!u) redirect("/es/login");
  return (
    <main className="container section">
      <p className="eyebrow">Espacio del cliente</p>
      <h1 className="mt-3 mb-8 text-3xl font-semibold">Sus facturas.</h1>
      <InvoiceList locale="es" />
    </main>
  );
}
