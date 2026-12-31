import { localizedMetadata } from "@/lib/seo";

export const metadata = localizedMetadata("/lab/relay", "es", "Relay — Mostrador de tienda en Telegram", "Horario, un menú y una transferencia limpia: el cerebro del Telegram Auto-Responder, funcionando aquí en el sitio.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
