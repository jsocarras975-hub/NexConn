import type { Metadata } from "next";
import { PortalHomePage } from "@/components/portal-home";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Mi portal | N3xUs Konc3pt'z" };

export default function Pagina() {
  return <PortalHomePage locale="es" />;
}
