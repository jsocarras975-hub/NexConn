import type { Metadata } from "next";
import { PortalOrdersPage } from "@/components/portal-orders";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sus pedidos" };

export default function Pagina() {
  return <PortalOrdersPage locale="es" />;
}
