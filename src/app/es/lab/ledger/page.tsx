"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

// Item names stay in English: they are the argument typed after /buy.
const SHOP: [string, number, string][] = [
  ["coffee", 25, "Un café caliente. +0 de energía, +100% de ánimo."],
  ["sticker", 40, "Una calcomanía troquelada de N3xUs."],
  ["badge", 120, "Una insignia de cliente frecuente de Ledger."],
  ["theme", 200, "El tema CSS N3xUs Dark."],
];
const JOBS: [string, number][] = [
  ["procesó la cola de tickets", 18],
  ["clasificó la bandeja de entrada", 22],
  ["escribió el manual de procedimientos", 35],
  ["corrigió el despliegue de staging", 28],
  ["atendió el mostrador de la tienda", 15],
];

export default function Ledger() {
  const [credits, setCredits] = useState(100);
  const [inventory, setInventory] = useState<string[]>([]);
  const [dailyDone, setDailyDone] = useState(false);
  const [lastWork, setLastWork] = useState(0);
  const [log, setLog] = useState<string[]>([
    "Ledger — entorno de prueba de economía. Créditos, trabajos, una tienda, inventario.",
    "Los comandos con barra son reales. La persistencia, no: actualice la página y el registro se reinicia.",
    "Nota: los comandos se escriben en inglés, igual que los nombres de los artículos.",
    "Pruebe: /work · /balance · /daily · /shop · /buy coffee · /inv · /help",
  ]);
  const [input, setInput] = useState("");
  const logRef = useRef<HTMLDivElement>(null);

  function push(lines: string[]) {
    setLog((cur) => [...cur, ...lines].slice(-60));
    window.setTimeout(() => logRef.current?.scrollTo({ top: logRef.current.scrollHeight }), 0);
  }

  function run(raw: string) {
    const cmd = raw.trim();
    if (!cmd) return;
    push([`> ${cmd}`]);
    const [name, ...rest] = cmd.replace(/^\//, "").split(/\s+/);
    const arg = rest.join(" ").toLowerCase();
    switch (name) {
      case "help":
        push(["/work — trabajo ocasional (espera de 8s) · /balance · /daily — bono de la sesión", "/shop — catálogo · /buy <artículo> — gastar créditos · /inv — su inventario"]);
        break;
      case "balance":
        push([`Tiene ${credits} créditos.`]);
        break;
      case "daily":
        if (dailyDone) push(["Ya reclamó el bono diario en esta sesión. Vuelva después de actualizar la página."]);
        else { setDailyDone(true); setCredits((c) => c + 100); push(["Bono diario: +100 créditos."]); }
        break;
      case "work": {
        const now = Date.now();
        const wait = Math.ceil((8000 - (now - lastWork)) / 1000);
        if (now - lastWork < 8000) { push([`Espera: aguarde ${wait}s antes del siguiente trabajo.` ]); break; }
        const [job, pay] = JOBS[Math.floor(Math.random() * JOBS.length)];
        setLastWork(now);
        setCredits((c) => c + pay);
        push([`Usted ${job} — ganó ${pay} créditos. Saldo: ${credits + pay}.`]);
        break;
      }
      case "shop":
        push(["— Tienda —", ...SHOP.map(([item, price, desc]) => `${item} — ${price}c · ${desc}`), "Compre con: /buy <artículo>"]);
        break;
      case "buy": {
        const item = SHOP.find(([n]) => n === arg);
        if (!item) { push([`No hay ningún artículo llamado "${arg}". Vea /shop.`]); break; }
        if (credits < item[1]) { push([`Créditos insuficientes — ${item[0]} cuesta ${item[1]}c y usted tiene ${credits}c.`]); break; }
        setCredits((c) => c - item[1]);
        setInventory((inv) => [...inv, item[0]]);
        push([`Compró ${item[0]} por ${item[1]}c. Saldo: ${credits - item[1]}c.`]);
        break;
      }
      case "inv":
        push([inventory.length ? `Inventario: ${inventory.join(", ")}` : "El inventario está vacío. Pruebe /buy coffee."]);
        break;
      default:
        push([`Comando desconocido "/${name}". Pruebe /help.`]);
    }
  }

  return <main className="container section">
    <Link href="/es/lab" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft size={15} /> Lab</Link>
    <div className="mt-8"><SectionHeading eyebrow="Lab · Discord · Gratis" title="Ledger." description="El patrón detrás de la plantilla Economy Bot, funcionando aquí como entorno de prueba: créditos, trabajos, una tienda, inventario. En el servidor de un cliente, esto escribe en Postgres. Los comandos se escriben en inglés." /></div>
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className="card overflow-hidden">
        <div ref={logRef} className="h-[380px] overflow-y-auto bg-[#090e17] p-5 font-mono text-xs leading-7 text-emerald-200">
          {log.map((line, i) => <p key={i} className="whitespace-pre-wrap">{line}</p>)}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); run(input); setInput(""); }} className="flex gap-2 border-t border-white/10 p-4">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="/work, /balance, /shop…" className="input flex-1 font-mono" autoFocus />
          <button type="submit" className="btn-primary">Enviar</button>
        </form>
      </div>
      <aside className="space-y-5">
        <div className="card p-6"><p className="text-xs uppercase tracking-widest text-slate-500">Saldo</p><p className="mt-2 text-3xl font-semibold">{credits} <span className="text-base text-slate-500">créditos</span></p><p className="mt-3 text-sm text-slate-400">Inventario: {inventory.length ? inventory.join(", ") : "vacío"}</p><p className="mt-1 text-sm text-slate-400">Bono diario: {dailyDone ? "reclamado" : "disponible — /daily"}</p></div>
        <div className="card p-6"><p className="text-sm font-semibold">Se entrega como</p><p className="mt-2 text-sm leading-6 text-slate-400">La plantilla Discord Economy Bot en la <Link href="/es/store" className="text-cyan-300">tienda</Link> — $49.99, el mismo patrón respaldado por Postgres.</p><Link href="/es/store" className="btn-secondary mt-4 w-full">Obtener la plantilla</Link></div>
      </aside>
    </div>
  </main>;
}
