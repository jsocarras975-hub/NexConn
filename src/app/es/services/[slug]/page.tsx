import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/section-heading";
import { SubscribeButton } from "@/components/subscribe-button";
import { SERVICE_GROUPS_ES, SERVICES_ES } from "@/data/studio-es";
import { getServiceBySlug, getServices } from "@/lib/services";
import { localizedMetadata } from "@/lib/seo";
import { priceEs } from "@/lib/i18n";
import { getPlanByServiceSlug } from "@/lib/plans";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return undefined;
  const serviceEs = SERVICES_ES[slug];
  return localizedMetadata(
    `/services/${slug}`,
    "es",
    serviceEs?.name ?? service.name,
    serviceEs?.pitch ?? service.pitch,
  );
}

export default async function DetalleServicio({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();
  const serviceEs = SERVICES_ES[slug];
  const name = serviceEs?.name ?? service.name;
  const pitch = serviceEs?.pitch ?? service.pitch;
  const deliverables = serviceEs?.deliverables ?? service.deliverables;
  const groupName = SERVICE_GROUPS_ES[service.group]?.name ?? service.group;
  const plan = getPlanByServiceSlug(slug);
  const siblings = (await getServices()).filter((s) => s.group === service.group && s.slug !== slug);
  return <main className="container section">
    <Link href="/es/services" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft size={15} /> Todos los servicios</Link>
    <div className="mt-8"><SectionHeading eyebrow={`${groupName} · ${priceEs(service.price)}`} title={name} description={pitch} /></div>
    <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="card p-7">
        <h2 className="text-lg font-semibold">Qué incluye</h2>
        <ul className="mt-5 space-y-3">{deliverables.map((d) => <li key={d} className="flex items-start gap-3 text-sm leading-6 text-slate-300"><Check size={16} className="mt-1 shrink-0 text-emerald-300" />{d}</li>)}</ul>
      </div>
      <aside className="card h-fit p-7">
        <p className="text-xs uppercase tracking-widest text-slate-500">Precio</p>
        <p className="mt-3 text-3xl font-semibold">{priceEs(service.price)}</p>
        <p className="mt-4 text-sm leading-6 text-slate-400">{plan ? "Cobro mensual. Cancele cuando quiera desde su cuenta: sin permanencia y sin cargo por cancelación." : "Precio final para un trabajo definido. Cuentas a la medida, migraciones de datos o un segundo idioma se cotizan aparte como líneas separadas, nunca como una factura sorpresa por el trabajo anunciado."}</p>
        {plan ? (
          <SubscribeButton plan={plan.slug} serviceSlug={slug} locale="es" />
        ) : (
          <>
            <Link href="/es/book" className="btn-primary mt-6 w-full">Iniciar un proyecto <ArrowUpRight size={15} /></Link>
            <Link href="/es/contact" className="btn-secondary mt-3 w-full">Preguntar por este servicio</Link>
          </>
        )}
      </aside>
    </div>
    {siblings.length > 0 && <section className="mt-14"><h2 className="mb-6 text-xl font-semibold">También en {groupName}</h2><div className="grid gap-4 md:grid-cols-3">{siblings.map((s) => { const siblingEs = SERVICES_ES[s.slug]; return <Link key={s.slug} href={`/es/services/${s.slug}`} className="card group p-6 transition hover:-translate-y-1 hover:border-cyan-300/30"><p className="text-xs font-semibold text-cyan-300">{priceEs(s.price)}</p><h3 className="mt-3 font-semibold">{siblingEs?.name ?? s.name}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{siblingEs?.pitch ?? s.pitch}</p></Link>; })}</div></section>}
  </main>;
}
