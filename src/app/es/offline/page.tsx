import type { Metadata } from "next";
import { OfflinePage } from "@/components/offline-page";

export const metadata: Metadata = { title: "Sin conexión" };

export default function SinConexion() {
  return <OfflinePage locale="es" />;
}
