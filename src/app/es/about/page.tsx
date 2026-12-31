import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { STUDIO, WORK } from "@/data/studio";
import { WORK_ES } from "@/data/studio-es";
import { BILLING_ES, PRINCIPLES_ES, STACK_ES } from "@/data/studio-pages-es";
import { localizedMetadata } from "@/lib/seo";

export const metadata = localizedMetadata("/about", "es", "Acerca de", "Juan Socarras fundó N3xUs Konc3pt'z en el sur de Texas y todavía hace el trabajo: sitios web a la medida, aplicaciones, bots de Discord y Telegram, SEO y hosting administrado.");

const onRecord = WORK.filter((w) => ["elite-crete-systems-south-tx-web-platform", "nexus-moderation-bot", "wicked-smokes"].includes(w.slug));

export default function AcercaDe() {
  return <main className="container section">
    <SectionHeading eyebrow={`Acerca de ${STUDIO.name}`} title="La persona, no la presentación." description={`${STUDIO.founder} fundó ${STUDIO.name} en el sur de Texas y todavía hace el trabajo: tipografía, React, Postgres, Discord.js e implementación. Escribe el diario, opera Lab (Ledger y Relay) y responde ${STUDIO.email} él mismo.`} />
    <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/studio-desk.jpg" alt="Juan Socarras en el escritorio del estudio" className="aspect-[4/3] w-full rounded-[20px] border border-white/10 object-cover" />
        <div className="card mt-5 p-6"><p className="text-sm font-semibold">{STUDIO.founder} — Fundador y principal</p><p className="mt-2 text-sm leading-6 text-slate-400">Escritorio lun–vie 09:00–18:00, {STUDIO.timezone}. Primera respuesta en 24h en días laborables. Remoto por defecto; fotografía en sitio o un apretón de manos, con cita.</p></div>
      </div>
      <div>
        <h2 className="text-xl font-semibold">Por qué existe el estudio</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">N3xUs Konc3pt&apos;z nació porque la división habitual falla: un diseñador que nunca implementa, un ingeniero que hereda un tablero de inspiración y un hosting que nadie se encarga de operar. Tomamos las 3 D como un solo trabajo —diseño, desarrollo e implementación— desde un solo escritorio en el sur de Texas.</p>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">En alcance: tiendas de comercio electrónico, plataformas para contratistas, aplicaciones Android nativas, bots de Discord.js con un registro real, mostradores de tienda en Telegram, CRM y APIs. Fuera de alcance: iOS nativo, impresión y administrar el gasto en medios pagados de otra persona.</p>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">Empieza con un brief de cuatro preguntas. Precios del catálogo hoy: diseño web $375, desarrollo web $675, un bot de Discord o Telegram a la medida $50, hosting administrado del sitio $19.99/mes. Respondemos en un día laborable. Si no somos el estudio indicado, se lo decimos.</p>
        <h2 className="mt-10 text-xl font-semibold">Cómo decidimos</h2>
        <div className="mt-5 grid gap-4">{PRINCIPLES_ES.map((p) => <div key={p.n} className="card p-6"><p className="text-xs font-bold text-cyan-300">{p.n}</p><h3 className="mt-2 font-semibold">{p.title}</h3><p className="mt-2 text-sm leading-7 text-slate-400">{p.body}</p></div>)}</div>
      </div>
    </div>

    <section className="mt-16"><SectionHeading eyebrow="En el registro" title="Tres sistemas con nombre." description="El resto está en la página de trabajo." /><div className="grid gap-5 md:grid-cols-3">{onRecord.map((w) => { const workEs = WORK_ES[w.slug]; return <Link key={w.slug} href={`/es/work/${w.slug}`} className="card group overflow-hidden transition hover:-translate-y-1 hover:border-cyan-300/30">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={w.image} alt={w.title} className="aspect-[16/10] w-full object-cover" /><div className="p-6"><p className="eyebrow">{workEs?.type ?? w.type} · {w.year} · {workEs?.duration ?? w.duration}</p><h3 className="mt-2 font-semibold">{w.title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{workEs?.summary ?? w.summary}</p></div></Link>; })}</div></section>

    <section className="mt-16"><SectionHeading eyebrow="Cómo se cobra un trabajo" title="Tres modelos. Sin facturas sorpresa." /><div className="grid gap-4 md:grid-cols-3">{BILLING_ES.map((b) => <div key={b.title} className="card p-7"><p className="eyebrow">{b.tag}</p><h3 className="mt-3 text-xl font-semibold">{b.title}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{b.body}</p><ul className="mt-5 space-y-2 text-sm text-slate-300">{b.includes.map((i) => <li key={i}>• {i}</li>)}</ul></div>)}</div></section>

    <section className="mt-16"><SectionHeading eyebrow="Stack" title="Lo que realmente usamos." /><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{STACK_ES.map((s) => <div key={s.name} className="card p-5"><p className="font-semibold">{s.name}</p><p className="mt-1 text-sm text-slate-500">{s.note}</p></div>)}</div></section>

    <div className="glass mt-16 rounded-[28px] p-8 sm:p-10"><p className="eyebrow">Un brief son cuatro preguntas</p><h2 className="mt-4 text-2xl font-semibold">Qué, presupuesto, plazo y notas.</h2><p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">Qué: Construir, Automatizar, Alojar, Impulsar. Presupuesto: menos de $500 a $8k+ o no está seguro. Plazo: lo antes posible a explorando. Notas: un párrafo: URL, Discord, qué está fallando y qué significa «terminado».</p><Link href="/es/book" className="btn-primary mt-6">Iniciar un proyecto <ArrowUpRight size={16} /></Link></div>
    <p className="mt-8 text-xs text-slate-500">El proceso, el trabajo en alcance y las preguntas frecuentes viven en <Link href="/es/studio" className="text-cyan-300">Estudio</Link>. Esta página es la persona y los números.</p>
  </main>;
}
