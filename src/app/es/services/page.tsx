import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { SERVICE_GROUPS } from "@/data/studio";
import { SERVICE_GROUPS_ES, SERVICES_ES } from "@/data/studio-es";
import { getServices } from "@/lib/services";
import { localizedMetadata } from "@/lib/seo";
import { priceEs } from "@/lib/i18n";

export const metadata = localizedMetadata("/services", "es", "Servicios", "Precios finales del catálogo, sin juegos de «desde». Diseño web $375, desarrollo web $675, página de aterrizaje $150, bots a la medida $50, hosting desde $19.99/mes.");

export const dynamic = "force-dynamic";

export default async function Servicios() {
  const services = await getServices();
  return <main className="container section"><SectionHeading eyebrow="Servicios" title="Un catálogo, no un misterio." description={`${services.length} líneas en cuatro grupos. Cada precio está en la página: precios finales para un trabajo definido. Cuentas de usuario, migraciones o un segundo idioma se cotizan aparte.`} />
    {SERVICE_GROUPS.map((g) => {
      const items = services.filter((s) => s.group === g.name);
      const groupEs = SERVICE_GROUPS_ES[g.name];
      return <section key={g.name} className="mb-14">
        <div className="mb-6 flex items-baseline gap-4"><h2 className="text-2xl font-semibold">{groupEs?.name ?? g.name}</h2><p className="text-sm text-slate-500">{groupEs?.blurb ?? g.blurb}</p></div>
        <div className="grid gap-4 md:grid-cols-2">{items.map((s, i) => { const serviceEs = SERVICES_ES[s.slug]; return <article key={s.slug} className="card p-7"><div className="flex items-start justify-between"><span className="rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200">{priceEs(s.price)}</span><span className="text-xs text-slate-600">0{i + 1}</span></div><h3 className="mt-6 text-xl font-semibold">{serviceEs?.name ?? s.name}</h3><p className="mt-3 text-sm leading-7 text-slate-400">{serviceEs?.pitch ?? s.pitch}</p><Link href={`/es/services/${s.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">Detalles y entregables <ArrowUpRight size={15} /></Link></article>; })}</div>
      </section>;
    })}
    <div className="glass rounded-[28px] p-8 sm:p-10"><p className="eyebrow">¿No sabe qué línea necesita?</p><h2 className="mt-4 text-2xl font-semibold">Inicie un proyecto y lo definimos con usted.</h2><p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">Cuatro preguntas: qué, presupuesto, plazo, notas. Si no somos el estudio indicado, se lo decimos.</p><Link href="/es/book" className="btn-primary mt-6">Iniciar un proyecto <ArrowUpRight size={16} /></Link></div>
  </main>;
}
