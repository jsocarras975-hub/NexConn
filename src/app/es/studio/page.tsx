import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { STUDIO } from "@/data/studio";
import { PIPELINE_ES } from "@/data/studio-es";
import { BILLING_ES, FAQS_ES, IN_SCOPE_ES, OUT_OF_SCOPE_ES, PRINCIPLES_ES, STACK_ES } from "@/data/studio-pages-es";
import { localizedMetadata } from "@/lib/seo";

export const metadata = localizedMetadata("/studio", "es", "Cómo funciona el escritorio", "Cómo trabaja N3xUs Konc3pt'z: un solo escritorio, tres trabajos, sin costo de traspaso. El proceso, los precios y las promesas.");

export default function Estudio() {
  return <main className="container section">
    <SectionHeading eyebrow="Estudio" title="Cómo funciona el escritorio." description="El panorama operativo: cómo decidimos, cómo nos contratamos, el proceso, qué está en alcance, el stack y las preguntas que todos hacen." />

    <section><h2 className="mb-6 text-xl font-semibold">Cómo decidimos</h2><div className="grid gap-4 md:grid-cols-3">{PRINCIPLES_ES.map((p) => <div key={p.n} className="card p-6"><p className="text-xs font-bold text-cyan-300">{p.n}</p><h3 className="mt-2 font-semibold">{p.title}</h3><p className="mt-2 text-sm leading-7 text-slate-400">{p.body}</p></div>)}</div></section>

    <section className="mt-16"><h2 className="mb-6 text-xl font-semibold">Cómo nos contratamos</h2><div className="grid gap-4 md:grid-cols-3">{BILLING_ES.map((b) => <div key={b.title} className="card p-7"><p className="eyebrow">{b.tag}</p><h3 className="mt-3 text-xl font-semibold">{b.title}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{b.body}</p><ul className="mt-5 space-y-2 text-sm text-slate-300">{b.includes.map((i) => <li key={i}>• {i}</li>)}</ul></div>)}</div></section>

    <section className="mt-16"><h2 className="mb-6 text-xl font-semibold">Proceso: cuatro fases, sin teatro</h2><div className="grid gap-3 md:grid-cols-4">{PIPELINE_ES.map((p) => <div key={p.n} className="relative rounded-2xl border border-white/10 p-6"><p className="text-3xl font-light text-cyan-300/70">{p.n}</p><h3 className="mt-8 text-base font-semibold">{p.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{p.body}</p></div>)}</div></section>

    <section className="mt-16 grid gap-8 lg:grid-cols-2">
      <div className="card p-7"><h2 className="text-lg font-semibold">En alcance</h2><ul className="mt-4 space-y-2 text-sm leading-6 text-slate-300">{IN_SCOPE_ES.map((s) => <li key={s}>• {s}</li>)}</ul></div>
      <div className="card p-7"><h2 className="text-lg font-semibold">Fuera de alcance</h2><ul className="mt-4 space-y-2 text-sm leading-6 text-slate-300">{OUT_OF_SCOPE_ES.map((s) => <li key={s}>• {s}</li>)}</ul></div>
    </section>

    <section className="mt-16"><h2 className="mb-6 text-xl font-semibold">El stack que realmente usamos</h2><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{STACK_ES.map((s) => <div key={s.name} className="card p-5"><p className="font-semibold">{s.name}</p><p className="mt-1 text-sm text-slate-500">{s.note}</p></div>)}</div></section>

    <section className="mt-16"><h2 className="mb-6 text-xl font-semibold">Preguntas, respondidas</h2><div className="grid gap-4 md:grid-cols-2">{FAQS_ES.map((f) => <div key={f.q} className="card p-7"><h3 className="font-semibold">{f.q}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{f.a}</p></div>)}</div></section>

    <div className="glass mt-16 rounded-[28px] p-8 sm:p-10"><p className="eyebrow">¿Listo?</p><h2 className="mt-4 text-2xl font-semibold">Inicie un proyecto: cuatro preguntas, respuesta en un día laborable.</h2><p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">{STUDIO.name} · Sur de Texas · Escritorio lun–vie 09:00–18:00 · {STUDIO.email}</p><Link href="/es/book" className="btn-primary mt-6">Iniciar un proyecto <ArrowUpRight size={16} /></Link></div>
  </main>;
}
