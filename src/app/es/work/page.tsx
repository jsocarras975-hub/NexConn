import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { WORK } from "@/data/studio";
import { WORK_ES } from "@/data/studio-es";
import { localizedMetadata } from "@/lib/seo";

export const metadata = localizedMetadata("/work", "es", "Trabajo", "Casos del estudio: tiendas en línea, plataformas para contratistas, bots y hosting: qué se construyó y qué logró.");

export default function Trabajo() {
  return <main className="container section"><SectionHeading eyebrow="Trabajo seleccionado" title="Sistemas en el registro." description="Ocho sistemas, lanzados. Cada uno tiene el problema, el enfoque y el resultado: nada de conceptos." />
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{WORK.map((w) => { const workEs = WORK_ES[w.slug]; return <article key={w.slug} className="card overflow-hidden"><Link href={`/es/work/${w.slug}`} className="block">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={w.image} alt={w.title} className="aspect-[16/10] w-full object-cover" /><div className="p-6"><p className="eyebrow">{workEs?.type ?? w.type} · {w.year}</p><h2 className="mt-3 text-xl font-semibold">{w.title}</h2><p className="mt-1 text-xs text-slate-500">{workEs?.client ?? w.client} · {workEs?.duration ?? w.duration} · {w.stack}</p><p className="mt-3 text-sm leading-6 text-slate-400">{workEs?.summary ?? w.summary}</p></div></Link></article>; })}</div>
  </main>;
}
