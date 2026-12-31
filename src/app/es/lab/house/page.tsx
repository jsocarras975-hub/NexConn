"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

type BjState = { bet: number; player: number[]; dealer: number[]; done: boolean } | null;

const SLOTS = ["🍒", "🔔", "⭐", "🍋", "💎", "7️⃣"];
const rnd = (n: number) => Math.floor(Math.random() * n);
const card = () => Math.min(10, rnd(13) + 1);
const handValue = (hand: number[]) => {
  let v = hand.reduce((a, b) => a + (b === 1 ? 11 : b), 0);
  let aces = hand.filter((c) => c === 1).length;
  while (v > 21 && aces > 0) { v -= 10; aces--; }
  return v;
};

export default function House() {
  const [chips, setChips] = useState(1000);
  const [dailyDone, setDailyDone] = useState(false);
  const [bj, setBj] = useState<BjState>(null);
  const [log, setLog] = useState<string[]>([
    "House — entorno de prueba de casino. Tragamonedas, cara o cruz, dados, ruleta, blackjack.",
    "Fichas de prueba, ventaja de la casa real. Actualizar la página reinicia la caja.",
    "Nota: los comandos y sus opciones se escriben en inglés (heads/tails, high/low, red/black).",
    "Pruebe: /slots 10 · /flip heads 25 · /dice high 20 · /roulette red 20 · /bj 25 · /daily · /balance · /help",
  ]);
  const [input, setInput] = useState("");
  const logRef = useRef<HTMLDivElement>(null);

  function push(lines: string[]) {
    setLog((cur) => [...cur, ...lines].slice(-60));
    window.setTimeout(() => logRef.current?.scrollTo({ top: logRef.current.scrollHeight }), 0);
  }

  function bet(amount: number): number | null {
    if (!Number.isFinite(amount) || amount <= 0) { push(["La apuesta debe ser un número positivo de fichas."]); return null; }
    if (amount > chips) { push([`Fichas insuficientes — tiene ${chips}.`]); return null; }
    return Math.floor(amount);
  }

  function settle(amount: number, mult: number, label: string) {
    const delta = Math.round(amount * mult) - amount;
    setChips((c) => c + delta);
    push([`${label} — ${delta >= 0 ? "+" : ""}${delta} fichas. Saldo: ${chips + delta}.`]);
  }

  function run(raw: string) {
    const cmd = raw.trim();
    if (!cmd) return;
    push([`> ${cmd}`]);
    const [name, ...rest] = cmd.replace(/^\//, "").split(/\s+/);
    switch (name) {
      case "help":
        push(["/slots <apuesta> · /flip heads|tails <apuesta> (1.95×) · /dice high|low <apuesta> (1.9×)", "/roulette red|black <apuesta> (pago parejo) · /bj <apuesta> y luego /hit /stand", "/balance · /daily (+150 una vez)"]);
        break;
      case "balance":
        push([`Tiene ${chips} fichas.`]);
        break;
      case "daily":
        if (dailyDone) push(["Ya reclamó el bono diario en esta sesión."]);
        else { setDailyDone(true); setChips((c) => c + 150); push(["Bono diario: +150 fichas."]); }
        break;
      case "slots": {
        const b = bet(Number(rest[0])); if (b === null) break;
        const reels = [SLOTS[rnd(6)], SLOTS[rnd(6)], SLOTS[rnd(6)]];
        const mult = reels[0] === reels[1] && reels[1] === reels[2] ? 10 : reels[0] === reels[1] || reels[1] === reels[2] || reels[0] === reels[2] ? 2 : 0;
        push([`${reels.join(" ")} — ${mult ? `paga ${mult}×` : "sin coincidencia"}.`]);
        settle(b, mult, "Tragamonedas");
        break;
      }
      case "flip": {
        const b = bet(Number(rest[1])); if (b === null) break;
        const pick = (rest[0] || "").toLowerCase();
        if (pick !== "heads" && pick !== "tails") { push(["Uso: /flip heads|tails <apuesta>"]); break; }
        const result = Math.random() < 0.5 ? "heads" : "tails";
        push([`La moneda cae en ${result === "heads" ? "cara" : "cruz"} — ${result === pick ? "usted gana" : "gana la casa"}.`]);
        settle(b, result === pick ? 1.95 : 0, "Cara o cruz");
        break;
      }
      case "dice": {
        const b = bet(Number(rest[1])); if (b === null) break;
        const pick = (rest[0] || "").toLowerCase();
        if (pick !== "high" && pick !== "low") { push(["Uso: /dice high|low <apuesta> (high = 4–6)"]); break; }
        const roll = rnd(6) + 1;
        const win = pick === "high" ? roll >= 4 : roll <= 3;
        push([`El dado muestra ${roll} — ${win ? "usted gana" : "gana la casa"}.`]);
        settle(b, win ? 1.9 : 0, "Dados");
        break;
      }
      case "roulette": {
        const b = bet(Number(rest[1])); if (b === null) break;
        const pick = (rest[0] || "").toLowerCase();
        if (pick !== "red" && pick !== "black") { push(["Uso: /roulette red|black <apuesta>"]); break; }
        const n = rnd(37);
        const color = n === 0 ? "green" : n % 2 === 1 ? "red" : "black";
        const colorEs = color === "green" ? "verde" : color === "red" ? "rojo" : "negro";
        push([`La bola cae en ${n} ${colorEs} — ${color === pick ? "usted gana" : "gana la casa"}.`]);
        settle(b, color === pick ? 2 : 0, "Ruleta");
        break;
      }
      case "bj": {
        if (bj && !bj.done) { push(["Termine la mano actual primero — /hit o /stand."]); break; }
        const b = bet(Number(rest[0])); if (b === null) break;
        const player = [card(), card()];
        const dealer = [card(), card()];
        setBj({ bet: b, player, dealer, done: false });
        push([`Blackjack — apuesta ${b}. Su mano: ${player.join(" + ")} = ${handValue(player)}. El crupier muestra ${dealer[0]}.`, "¿/hit o /stand?"]);
        break;
      }
      case "hit": {
        if (!bj || bj.done) { push(["No hay mano activa — inicie una con /bj <apuesta>."]); break; }
        const player = [...bj.player, card()];
        const value = handValue(player);
        if (value > 21) {
          setBj({ ...bj, player, done: true });
          setChips((c) => c - bj.bet);
          push([`Pide carta: ${player.join(" + ")} = ${value} — se pasó. La casa se queda con ${bj.bet}. Saldo: ${chips - bj.bet}.`]);
        } else {
          setBj({ ...bj, player });
          push([`Pide carta: ${player.join(" + ")} = ${value}. ¿/hit o /stand?`]);
        }
        break;
      }
      case "stand": {
        if (!bj || bj.done) { push(["No hay mano activa — inicie una con /bj <apuesta>."]); break; }
        const dealer = [...bj.dealer];
        while (handValue(dealer) < 17) dealer.push(card());
        const pv = handValue(bj.player);
        const dv = handValue(dealer);
        let delta = 0;
        let verdict = "";
        if (dv > 21) { delta = bj.bet; verdict = "el crupier se pasa — usted gana"; }
        else if (pv > dv) { delta = bj.bet; verdict = "usted gana"; }
        else if (pv < dv) { delta = -bj.bet; verdict = "gana el crupier"; }
        else verdict = "empate — apuesta devuelta";
        setBj({ ...bj, dealer, done: true });
        setChips((c) => c + delta);
        push([`Crupier: ${dealer.join(" + ")} = ${dv}. Usted: ${pv}. ${verdict}. Saldo: ${chips + delta}.`]);
        break;
      }
      default:
        push([`Comando desconocido "/${name}". Pruebe /help.`]);
    }
  }

  return <main className="container section">
    <Link href="/es/lab" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft size={15} /> Lab</Link>
    <div className="mt-8"><SectionHeading eyebrow="Lab · Discord · Gratis" title="House." description="Tragamonedas, cara o cruz, dados, ruleta, blackjack: la misma superficie de comandos que instalamos en los servidores de nuestros clientes. Fichas de prueba, ventaja de la casa real. En Discord esto escribe en Postgres y paga en una moneda configurada. Los comandos se escriben en inglés." /></div>
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className="card overflow-hidden">
        <div ref={logRef} className="h-[380px] overflow-y-auto bg-[#090e17] p-5 font-mono text-xs leading-7 text-emerald-200">
          {log.map((line, i) => <p key={i} className="whitespace-pre-wrap">{line}</p>)}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); run(input); setInput(""); }} className="flex gap-2 border-t border-white/10 p-4">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="/slots 10, /bj 25, /daily…" className="input flex-1 font-mono" autoFocus />
          <button type="submit" className="btn-primary">Enviar</button>
        </form>
      </div>
      <aside className="space-y-5">
        <div className="card p-6"><p className="text-xs uppercase tracking-widest text-slate-500">Caja</p><p className="mt-2 text-3xl font-semibold">{chips} <span className="text-base text-slate-500">fichas</span></p><p className="mt-3 text-sm text-slate-400">Bono diario: {dailyDone ? "reclamado" : "disponible — /daily +150"}</p>{bj && <p className="mt-3 text-sm text-slate-400">Mano: usted {handValue(bj.player)} contra crupier {bj.dealer[0]}+? · apuesta {bj.bet}{bj.done ? " · terminada" : ""}</p>}</div>
        <div className="card p-6"><p className="text-sm font-semibold">La ventaja de la casa, dicha claramente</p><p className="mt-2 text-sm leading-6 text-slate-400">Cara o cruz paga 1.95×, los dados 1.9× y la ruleta es pago parejo en una rueda de 37 casillas. El entorno de prueba es gratis; las matemáticas son honestas.</p></div>
      </aside>
    </div>
  </main>;
}
