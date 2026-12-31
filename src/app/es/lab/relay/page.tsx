"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { STUDIO } from "@/data/studio";

type Msg = { from: "you" | "relay"; text: string };

// Same intent matching as the English demo, plus Spanish keywords so the
// bot answers questions typed in Spanish (English still works too).
function reply(input: string): string {
  const t = input.toLowerCase();
  if (/\b(hour|open|close|when|desk)\b/.test(t) || /\b(horario|hora|abren|abierto|abierta|cierran|cuándo|cuando)/.test(t))
    return `El mostrador está activo ${STUDIO.hours.replace("Mon–Fri", "lun–vie")}, ${STUDIO.timezone}. Primera respuesta en 24 h en días laborables.`;
  if (/\b(price|cost|much|rate|pricing)\b/.test(t) || /\b(precio|cuesta|cuestan|cuánto|cuanto|costo|tarifa)/.test(t))
    return "Precios del catálogo: diseño web $375, desarrollo web $675, un bot a la medida de Discord o Telegram $50, página de aterrizaje $150, hosting de sitio $19.99/mes, hosting de bot $9.99/mes. Catálogo completo en /es/services.";
  if (/\b(service|menu|offer|what.*(do|sell)|bot|website|hosting|seo)\b/.test(t) || /\b(servicio|servicios|menú|menu|ofrecen|venden|hacen|sitio|página|pagina)/.test(t))
    return "Trabajamos en cuatro grupos: Construir (sitios, aplicaciones, API), Automatizar (bots de Discord y Telegram), Hospedar (hosting administrado de sitios y bots), Amplificar (SEO, marketing, foto/video). ¿Qué línea le interesa?";
  if (/\b(human|juan|talk|brief|start|hire|project)\b/.test(t) || /\b(humano|humana|persona|hablar|empezar|contratar|proyecto)/.test(t))
    return "Con gusto le paso con una persona: abra un brief en /es/book y Juan lo responde él mismo. Cuatro preguntas: qué necesita, presupuesto, tiempos y notas.";
  if (/\b(hi|hello|hey|yo)\b/.test(t) || /\b(hola|buenas|qué tal|que tal)/.test(t))
    return "Hola, soy Relay, el mostrador de la tienda. Pregúnteme por el horario, los servicios o los precios, o diga «persona» y le paso a un brief.";
  if (/\b(bye|thanks|thank)\b/.test(t) || /\b(adiós|adios|gracias)/.test(t))
    return "Cuando guste. El mostrador está activo en días laborables 09:00–18:00, o abra un brief y lo retomamos ahí.";
  return "Puedo ayudarle con el horario, los servicios o los precios, o diga «persona» y le paso a un brief con Juan.";
}

export default function Relay() {
  const [messages, setMessages] = useState<Msg[]>([
    { from: "relay", text: "Soy Relay, el mostrador de la tienda. Horario, un menú y una transferencia limpia. Hábleme como a un bot de tienda: horario, servicios, cómo contactar al estudio." },
  ]);
  const [input, setInput] = useState("");
  const logRef = useRef<HTMLDivElement>(null);

  function send(text: string) {
    const clean = text.trim();
    if (!clean) return;
    setMessages((cur) => [...cur, { from: "you", text: clean }, { from: "relay", text: reply(clean) }]);
    setInput("");
    window.setTimeout(() => logRef.current?.scrollTo({ top: logRef.current.scrollHeight }), 0);
  }

  return <main className="container section">
    <Link href="/es/lab" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft size={15} /> Lab</Link>
    <div className="mt-8"><SectionHeading eyebrow="Lab · Telegram · Gratis" title="Relay." description="Horario, un menú y una transferencia limpia. En un Telegram real registraría la conversación y la escalaría. Aquí es el mismo cerebro, dentro del sitio." /></div>
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className="card overflow-hidden">
        <div ref={logRef} className="h-[380px] space-y-3 overflow-y-auto bg-[#090e17] p-5">
          {messages.map((m, i) => <div key={i} className={`flex ${m.from === "you" ? "justify-end" : "justify-start"}`}><p className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-6 ${m.from === "you" ? "bg-cyan-500/25 text-white" : "bg-white/5 text-slate-200"}`}>{m.text}</p></div>)}
        </div>
        <div className="flex flex-wrap gap-2 border-t border-white/10 px-4 pt-4">{["¿Cuándo abren?", "¿Qué venden?", "¿Cuánto cuesta un bot?", "Hablar con una persona"].map((q) => <button key={q} type="button" onClick={() => send(q)} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300 hover:border-cyan-300/40 hover:text-white">{q}</button>)}</div>
        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-2 p-4">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Pregúntele lo que sea a Relay…" className="input flex-1" autoFocus />
          <button type="submit" className="btn-primary">Enviar</button>
        </form>
      </div>
      <aside className="space-y-5">
        <div className="card p-6"><p className="text-sm font-semibold">Intenciones</p><ul className="mt-3 space-y-2 text-sm text-slate-400"><li>• <strong className="text-slate-200">Horario</strong> — cuándo está activo el mostrador</li><li>• <strong className="text-slate-200">Menú</strong> — qué vende el estudio</li><li>• <strong className="text-slate-200">Persona</strong> — transferencia a un brief</li></ul></div>
        <div className="card p-6"><p className="text-sm font-semibold">Se entrega como</p><p className="mt-2 text-sm leading-6 text-slate-400">El Telegram Auto-Responder en la <Link href="/es/store" className="text-cyan-300">tienda</Link> — $9.99, el mismo cerebro.</p><Link href="/es/store" className="btn-secondary mt-4 w-full">Obtener el script</Link></div>
        <Link href="/es/book" className="btn-primary w-full">Hablar con una persona — abrir un brief</Link>
      </aside>
    </div>
  </main>;
}
