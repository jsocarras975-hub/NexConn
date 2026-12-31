import { SectionHeading } from "@/components/section-heading";
import { TESTIMONIALS_ES } from "@/data/studio-es";
import { localizedMetadata } from "@/lib/seo";

export const metadata = localizedMetadata("/transmissions", "es", "Transmisiones", "Novedades breves del estudio: trabajo lanzado, servicios nuevos y notas del laboratorio.");

export default function Transmisiones() {
  return <main className="container section"><SectionHeading eyebrow="Transmisiones" title="Reseñas de clientes y transmisiones." description={`${TESTIMONIALS_ES.length} reseñas, todas 5/5. 5.0/5 (2 reseñas).`} />
    <div className="grid gap-5 md:grid-cols-2">{TESTIMONIALS_ES.map((t) => <blockquote key={t.name} className="card p-8"><p className="text-sm leading-7 text-slate-300">“{t.quote}”</p><footer className="mt-6"><p className="text-sm font-semibold">{t.name} — {t.role}</p><p className="mt-1 text-xs text-slate-500">{t.date} · ★★★★★</p></footer></blockquote>)}</div>
  </main>;
}
