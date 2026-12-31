"use client";

// Open-a-brief flow, shared by /book (en) and /es/book (es). Both post
// to the same /api/inquiries endpoint. The Spanish flow shows Spanish
// chips/labels but stores the canonical English group/budget/timing
// values (so the CRM stays consistent) and notes the language in the
// details for the reply.

import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Turnstile } from "@/components/turnstile";
import { BRIEF_QUESTIONS } from "@/data/studio";
import type { Locale } from "@/lib/i18n";

const siteKeyConfigured = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

const STRINGS = {
  en: {
    eyebrow: "Start a project",
    title: "Open a brief.",
    description:
      "Four questions. Weekday first response within 24 hours. If we are the wrong studio, we say so.",
    step: (n: number) => `Step ${n} of 4`,
    whatTitle: "What kind of work?",
    whatSub: "Pick every group that applies.",
    whatLabels: ["Build", "Automate", "Host", "Amplify"],
    next: "Next",
    back: "Back",
    budgetTitle: "Budget & timing",
    budgetSub: "Bands, not exact numbers — we scope the price with you.",
    budget: "Budget",
    budgetLabels: ["Under $500", "$500–2k", "$2k–8k", "$8k+", "Not sure"],
    timing: "Timing",
    timingLabels: ["ASAP", "This month", "This quarter", "Exploring"],
    aboutTitle: "About you & the job",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    notes: "Notes",
    notesPlaceholder: "A paragraph: URL, Discord, what is broken, what “done” means.",
    review: "Review",
    reviewTitle: "Review your brief",
    reviewWhat: "What",
    reviewBudget: "Budget",
    reviewTiming: "Timing",
    sending: "Sending…",
    send: "Send brief",
    captcha: "Please complete the security check.",
    received: "Your brief has been received. We reply within one weekday.",
    failed: "Something went wrong.",
    unable: "Unable to submit.",
  },
  es: {
    eyebrow: "Inicie un proyecto",
    title: "Inicie un proyecto.",
    description:
      "Cuatro preguntas. Primera respuesta en 24 horas en días laborables. Si no somos el estudio indicado, se lo decimos.",
    step: (n: number) => `Paso ${n} de 4`,
    whatTitle: "¿Qué tipo de trabajo?",
    whatSub: "Elija todos los grupos que apliquen.",
    whatLabels: ["Construir", "Automatizar", "Alojar", "Impulsar"],
    next: "Siguiente",
    back: "Atrás",
    budgetTitle: "Presupuesto y plazo",
    budgetSub: "Rangos, no números exactos: definimos el precio con usted.",
    budget: "Presupuesto",
    budgetLabels: ["Menos de $500", "$500–2k", "$2k–8k", "$8k+", "No estoy seguro"],
    timing: "Plazo",
    timingLabels: ["Lo antes posible", "Este mes", "Este trimestre", "Explorando"],
    aboutTitle: "Sobre usted y el trabajo",
    name: "Nombre",
    namePlaceholder: "Su nombre",
    email: "Correo electrónico",
    notes: "Notas",
    notesPlaceholder: "Un párrafo: URL, Discord, qué está fallando, qué significa “terminado”.",
    review: "Revisar",
    reviewTitle: "Revise su brief",
    reviewWhat: "Qué",
    reviewBudget: "Presupuesto",
    reviewTiming: "Plazo",
    sending: "Enviando…",
    send: "Enviar brief",
    captcha: "Por favor complete la verificación de seguridad.",
    received: "Recibimos su brief. Respondemos en un día laborable.",
    failed: "Algo salió mal. Inténtelo de nuevo o escríbanos a studio@n3xuskonc3ptz.com.",
    unable: "No se pudo enviar. Inténtelo de nuevo o escríbanos a studio@n3xuskonc3ptz.com.",
  },
} as const;

export function BriefPage({ locale }: { locale: Locale }) {
  const t = STRINGS[locale];
  const [step, setStep] = useState(1);
  const [what, setWhat] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [timing, setTiming] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [turnstileKey, setTurnstileKey] = useState(0);

  function toggleWhat(v: string) {
    setWhat((cur) => (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]));
  }

  // Display label for a canonical stored value.
  const label = (values: readonly string[], labels: readonly string[], value: string) =>
    labels[values.indexOf(value)] ?? value;

  async function submit() {
    setBusy(true);
    setResult("");
    if (siteKeyConfigured && !captchaToken) {
      setResult(t.captcha);
      setBusy(false);
      return;
    }
    const payload = {
      name,
      email,
      service: `Project brief — ${what.join(", ") || "General"}`,
      budget,
      timeline: timing,
      details:
        `Brief: what=${what.join(", ") || "—"}; budget=${budget || "—"}; timing=${timing || "—"}.` +
        (locale === "es" ? " [Enviado desde la versión en español del sitio.]" : "") +
        `\n\n${notes}`,
      captchaToken,
    };
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(locale === "es" ? t.unable : data.error || t.unable);
      setResult(t.received);
    } catch (err) {
      setResult(err instanceof Error ? err.message : t.failed);
    } finally {
      setBusy(false);
      setCaptchaToken(null);
      setTurnstileKey((k) => k + 1);
    }
  }

  const chip = (selected: boolean) =>
    `rounded-full border px-4 py-2.5 text-sm font-semibold ${selected ? "border-cyan-300/60 bg-cyan-400/15 text-white" : "border-white/10 text-slate-300 hover:border-white/25"}`;

  return <main className="container section">
    <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />
    <div className="mx-auto max-w-2xl">
      <p className="mb-6 text-xs font-bold uppercase tracking-widest text-slate-500">{t.step(step)}</p>

      {step === 1 && <div className="card p-7"><h2 className="text-lg font-semibold">{t.whatTitle}</h2><p className="mt-2 text-sm text-slate-400">{t.whatSub}</p><div className="mt-6 flex flex-wrap gap-3">{BRIEF_QUESTIONS.what.map((v, i) => <button key={v} type="button" onClick={() => toggleWhat(v)} className={chip(what.includes(v))}>{t.whatLabels[i]}</button>)}</div><div className="mt-8 flex justify-end"><button type="button" disabled={what.length === 0} onClick={() => setStep(2)} className="btn-primary disabled:opacity-50">{t.next} <ArrowRight size={15} /></button></div></div>}

      {step === 2 && <div className="card p-7"><h2 className="text-lg font-semibold">{t.budgetTitle}</h2><p className="mt-2 text-sm text-slate-400">{t.budgetSub}</p><p className="mt-6 text-sm font-semibold">{t.budget}</p><div className="mt-3 flex flex-wrap gap-3">{BRIEF_QUESTIONS.budget.map((v, i) => <button key={v} type="button" onClick={() => setBudget(v)} className={chip(budget === v)}>{t.budgetLabels[i]}</button>)}</div><p className="mt-6 text-sm font-semibold">{t.timing}</p><div className="mt-3 flex flex-wrap gap-3">{BRIEF_QUESTIONS.timing.map((v, i) => <button key={v} type="button" onClick={() => setTiming(v)} className={chip(timing === v)}>{t.timingLabels[i]}</button>)}</div><div className="mt-8 flex justify-between"><button type="button" onClick={() => setStep(1)} className="btn-secondary"><ArrowLeft size={15} /> {t.back}</button><button type="button" disabled={!budget || !timing} onClick={() => setStep(3)} className="btn-primary disabled:opacity-50">{t.next} <ArrowRight size={15} /></button></div></div>}

      {step === 3 && <div className="card grid gap-4 p-7"><h2 className="text-lg font-semibold">{t.aboutTitle}</h2><label className="text-sm text-slate-300">{t.name}<input required value={name} onChange={(e) => setName(e.target.value)} className="input mt-2" placeholder={t.namePlaceholder} /></label><label className="text-sm text-slate-300">{t.email}<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input mt-2" placeholder={locale === "es" ? "usted@empresa.com" : "you@company.com"} /></label><label className="text-sm text-slate-300">{t.notes}<textarea required value={notes} onChange={(e) => setNotes(e.target.value)} rows={5} minLength={20} maxLength={5000} className="input mt-2" placeholder={t.notesPlaceholder} /></label><div className="flex justify-between"><button type="button" onClick={() => setStep(2)} className="btn-secondary"><ArrowLeft size={15} /> {t.back}</button><button type="button" disabled={name.trim().length < 2 || !email.includes("@") || notes.trim().length < 20} onClick={() => setStep(4)} className="btn-primary disabled:opacity-50">{t.review} <ArrowRight size={15} /></button></div></div>}

      {step === 4 && <div className="card p-7"><h2 className="text-lg font-semibold">{t.reviewTitle}</h2><dl className="mt-5 space-y-3 text-sm"><div className="flex justify-between gap-4"><dt className="text-slate-500">{t.reviewWhat}</dt><dd>{what.map((v) => label(BRIEF_QUESTIONS.what, t.whatLabels, v)).join(", ")}</dd></div><div className="flex justify-between gap-4"><dt className="text-slate-500">{t.reviewBudget}</dt><dd>{label(BRIEF_QUESTIONS.budget, t.budgetLabels, budget)}</dd></div><div className="flex justify-between gap-4"><dt className="text-slate-500">{t.reviewTiming}</dt><dd>{label(BRIEF_QUESTIONS.timing, t.timingLabels, timing)}</dd></div><div className="flex justify-between gap-4"><dt className="text-slate-500">{t.name}</dt><dd>{name}</dd></div><div className="flex justify-between gap-4"><dt className="text-slate-500">{t.email}</dt><dd>{email}</dd></div><div><dt className="text-slate-500">{t.notes}</dt><dd className="mt-1 whitespace-pre-wrap leading-6 text-slate-300">{notes}</dd></div></dl><div className="mt-6"><Turnstile key={turnstileKey} onVerify={setCaptchaToken} onExpire={() => setCaptchaToken(null)} language={locale} /><div className="flex justify-between"><button type="button" onClick={() => setStep(3)} className="btn-secondary"><ArrowLeft size={15} /> {t.back}</button><button type="button" disabled={busy} onClick={submit} className="btn-primary disabled:opacity-50">{busy ? t.sending : t.send}</button></div>{result && <p role="status" className="mt-4 flex items-start gap-2 text-sm text-emerald-300"><CheckCircle2 size={16} className="mt-0.5 shrink-0" />{result}</p>}</div></div>}
    </div>
  </main>;
}
