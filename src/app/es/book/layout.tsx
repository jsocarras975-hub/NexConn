import { localizedMetadata } from "@/lib/seo";

export const metadata = localizedMetadata("/book", "es", "Inicie un proyecto", "Cuatro preguntas. Primera respuesta en 24 horas en días laborables. Cuéntenos qué quiere construir.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
