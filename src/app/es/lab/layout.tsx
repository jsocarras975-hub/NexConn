import { localizedMetadata } from "@/lib/seo";

export const metadata = localizedMetadata("/lab", "es", "Lab", "Pruebe los bots antes de comprarlos. Ledger, Relay y House funcionan aquí mismo, en el navegador: créditos de prueba, superficie de comandos real.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
