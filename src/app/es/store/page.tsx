import { StorePage } from "@/components/store-page";
import { localizedMetadata } from "@/lib/seo";

export const metadata = localizedMetadata("/store", "es", "Tienda", "Productos digitales del estudio: plantillas de bots, kits de interfaz y scripts. Licencia para una producción, descarga inmediata.");

export default function Tienda() {
  return <StorePage locale="es" />;
}
