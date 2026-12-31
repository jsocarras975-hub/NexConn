import type { Metadata } from "next";
import { PortalBillingPage } from "@/components/portal-billing";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Facturación" };

export default function Pagina() {
  return <PortalBillingPage locale="es" />;
}
