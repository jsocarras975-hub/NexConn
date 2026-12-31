import type { Metadata } from "next";
import { PortalLibraryPage } from "@/components/portal-library";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Biblioteca digital | N3xUs Konc3pt'z" };

export default function Pagina() {
  return <PortalLibraryPage locale="es" />;
}
