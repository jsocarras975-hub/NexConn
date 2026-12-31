import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/section-heading";
import { WORK } from "@/data/studio";
import { WORK_ES } from "@/data/studio-es";
import { localizedMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = WORK.find((w) => w.slug === slug);
  if (!item) return undefined;
  const workEs = WORK_ES[slug];
  return localizedMetadata(`/work/${slug}`, "es", item.title, workEs?.summary ?? item.summary);
}

// Nonce CSP requires per-request rendering (see middleware.ts);
// prerendered HTML would carry no nonce and its inline scripts would
// be blocked. Content is static data, so SSR is cheap.
export const dynamic = "force-dynamic";

export default async function DetalleTrabajo({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = WORK.find((w) => w.slug === slug);
  if (!item) notFound();
  const workEs = WORK_ES[slug];
  const others = WORK.filter((w) => w.slug !== slug).slice(0, 3);
  return <main className="container section">
    <Link href="/es/work" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft size={15} /> Todo el trabajo</Link>
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.image} alt={item.title} className="aspect-[16/9] w-full rounded-[20px] border border-white/10 object-cover" />
        <div className="mt-8"><SectionHeading eyebrow={`${workEs?.type ?? item.type} · ${item.year}`} title={item.title} description={workEs?.summary ?? item.summary} /></div>
        <div className="space-y-8">{[["El problema", workEs?.problem ?? item.problem], ["El enfoque", workEs?.approach ?? item.approach], ["El resultado", workEs?.outcome ?? item.outcome]].map(([t, b]) => <section key={t}><h2 className="text-lg font-semibold">{t}</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">{b}</p></section>)}</div>
      </div>
      <aside className="space-y-5">
        <div className="card h-fit p-7">
          <p className="text-xs uppercase tracking-widest text-slate-500">Cliente</p><p className="mt-2 font-semibold">{workEs?.client ?? item.client}</p>
          <div className="mt-5 space-y-3 text-sm"><p className="flex justify-between"><span className="text-slate-500">Año</span><span>{item.year}</span></p><p className="flex justify-between"><span className="text-slate-500">Duración</span><span>{workEs?.duration ?? item.duration}</span></p><p className="flex justify-between"><span className="text-slate-500">Stack</span><span>{item.stack}</span></p></div>
          <Link href="/es/book" className="btn-primary mt-6 w-full">Iniciar algo así <ArrowUpRight size={15} /></Link>
        </div>
      </aside>
    </div>
    <section className="mt-14"><h2 className="mb-6 text-xl font-semibold">Más en el registro</h2><div className="grid gap-4 md:grid-cols-3">{others.map((w) => <Link key={w.slug} href={`/es/work/${w.slug}`} className="card group overflow-hidden transition hover:-translate-y-1 hover:border-cyan-300/30">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={w.image} alt={w.title} className="aspect-[16/10] w-full object-cover" /><div className="p-5"><p className="eyebrow">{WORK_ES[w.slug]?.type ?? w.type} · {w.year}</p><h3 className="mt-2 font-semibold">{w.title}</h3></div></Link>)}</div></section>
  </main>;
}
