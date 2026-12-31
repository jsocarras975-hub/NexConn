import { localizedMetadata } from "@/lib/seo";

export const metadata = localizedMetadata("/lab/ledger", "es", "Ledger — Entorno de prueba de economía en Discord", "El patrón de economía de Discord funcionando en su navegador: créditos, trabajos, una tienda, inventario. El mismo patrón respaldado por Postgres que la plantilla.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
