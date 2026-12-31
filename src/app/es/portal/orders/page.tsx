import type { Metadata } from "next";
import { PortalOrdersPage } from "@/components/portal-orders";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sus pedidos | N3xUs Konc3pt'z" };

export default function Pagina() {
  return <PortalOrdersPage locale="es" />;
}
