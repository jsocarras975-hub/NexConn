import { localizedMetadata } from "@/lib/seo";

export const metadata = localizedMetadata("/contact", "es", "Contacto", "Contacte al estudio: studio@n3xuskonc3ptz.com, j.socarras@n3xuskonc3ptz.com o 210-275-1837. Horario lun–vie 09:00–18:00, America/Chicago.");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
