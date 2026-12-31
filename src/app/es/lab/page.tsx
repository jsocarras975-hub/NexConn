"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Bot, Boxes, Workflow } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

export default function Lab() {
  const [mode, setMode] = useState("automation");
  return <main className="container section"><SectionHeading eyebrow="N3xUs Konc3pt'z Lab" title="Bots que se usan, no que se miran." description="Ledger, Relay y House funcionan aquí mismo: créditos de prueba, superficie de comandos real. Actualice la página y el registro se reinicia. Debajo de ellos, el entorno interactivo del lab anterior." />
    <div className="grid gap-4 md:grid-cols-3">
      {[
        { title: "Ledger", desc: "Entorno de prueba de economía en Discord: créditos, trabajos, una tienda, inventario. Los comandos con barra son reales; la persistencia, no.", href: "/es/lab/ledger", Icon: Bot },
        { title: "Relay", desc: "Mostrador de tienda en Telegram: horario, servicios y transferencia a un brief. El mismo cerebro que el Telegram Auto-Responder que entregamos.", href: "/es/lab/relay", Icon: Workflow },
        { title: "House", desc: "Entorno de prueba de casino: tragamonedas, cara o cruz, dados, ruleta, blackjack. Fichas de prueba, ventaja de la casa real.", href: "/es/lab/house", Icon: Boxes },
      ].map(({ title, desc, href, Icon }) => <Link key={href} href={href} className="card group p-6 transition hover:-translate-y-1 hover:border-cyan-300/30"><div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-200"><Icon size={21} /></div><h3 className="text-lg font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{desc}</p><span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-cyan-300">Pruébelo — gratis <ArrowUpRight size={14} /></span></Link>)}
    </div>

    <div className="mt-16 grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
      <div className="card p-6"><p className="text-xs font-bold uppercase tracking-widest text-slate-500">Elija una demo</p>{[["automation", "Motor de flujos de trabajo"], ["community", "Bot de comunidad"], ["commerce", "Lógica de comercio"]].map(([id, label]) => <button key={id} onClick={() => setMode(id)} className={`mt-3 w-full rounded-xl border p-4 text-left text-sm ${mode === id ? "border-cyan-300/50 bg-cyan-400/10 text-white" : "border-white/10 text-slate-400"}`}>{label}</button>)}</div>
      <div className="card min-h-[300px] p-7"><p className="eyebrow">Entorno interactivo</p><h2 className="mt-3 text-2xl font-semibold">{mode === "automation" ? "Motor de flujos de trabajo" : mode === "community" ? "Bot de comunidad" : "Lógica de comercio"}</h2><p className="mt-3 max-w-lg text-sm leading-7 text-slate-400">{mode === "automation" ? "Modele un disparador, aplique reglas de negocio y dirija una tarea al destino correcto." : mode === "community" ? "Vea cómo funciona el flujo de comandos de una comunidad, con respuestas configurables y lógica de moderación." : "Explore conceptos de producto, carrito y estado de pedido sin procesar pagos reales."}</p><div className="mt-8 rounded-xl border border-white/10 bg-[#090e17] p-5 font-mono text-xs leading-7 text-emerald-200">{mode === "automation" ? "> event.received\n> validate_payload()\n> apply_rules()\n> route_to_queue()\n> estado: listo" : mode === "community" ? "> /help\n> /profile\n> /support create\n> moderación: activada\n> estado: listo" : "> product.selected\n> cart.validate()\n> checkout.preview()\n> pago: desactivado\n> estado: entorno de prueba"}</div></div>
    </div>
  </main>;
}
