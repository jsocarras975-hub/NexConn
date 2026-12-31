"use client";

// Contact page body, shared by /contact (en) and /es/contact (es).
// Both post to the same /api/inquiries endpoint; the Spanish form keeps
// canonical English service values in the payload (so the CRM stays
// consistent) and notes the language in the details for the reply.

import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Turnstile } from "@/components/turnstile";
import type { Locale } from "@/lib/i18n";

const siteKeyConfigured = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

const STRINGS = {
  en: {
    eyebrow: "Start a conversation",
    title: "Tell us what you're looking to build.",
    description:
      "Share the goal, the challenge, or the idea. A useful first conversation starts with context.",
    reachDesk: "Reach the desk",
    juanAnswers: "Juan answers it himself",
    whatsappNote: "message the desk",
    messengerNote: "message the Page",
    telegramLabel: "Telegram channel",
    telegramNote: "news, tips & offers",
    hours: "Desk Mon–Fri 09:00–18:00, America/Chicago · first reply within 24h on weekdays",
    goodBrief: "A good brief includes",
    goodBriefItems: [
      "What you want to achieve",
      "Who the solution is for",
      "Any systems it needs to connect to",
      "Your preferred timeline and budget",
    ],
    sensitive:
      "Please do not include passwords, payment card details, or other sensitive information in this form.",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    company: "Company",
    optional: "(optional)",
    companyPlaceholder: "Company or organization",
    service: "Service",
    chooseService: "Choose a service",
    serviceOptions: [
      "Website or application",
      "Android app",
      "Automation or integration",
      "Discord or Telegram bot",
      "Hosting or infrastructure",
      "Security or maintenance",
      "Not sure yet",
    ],
    budget: "Budget range",
    budgetPlaceholder: "e.g. $1,000–$3,000",
    timeline: "Timeline",
    timelinePlaceholder: "e.g. 4–6 weeks",
    details: "Project details",
    detailsPlaceholder: "What are you trying to build or improve?",
    sending: "Sending…",
    send: "Send project brief",
    captcha: "Please complete the security check.",
    received: "Your project brief has been received. We'll be in touch.",
    failed: "Something went wrong.",
    unable: "Unable to submit.",
  },
  es: {
    eyebrow: "Inicie una conversación",
    title: "Cuéntenos qué quiere construir.",
    description:
      "Comparta la meta, el problema o la idea. Una primera conversación útil empieza con contexto.",
    reachDesk: "Contacte al estudio",
    juanAnswers: "Juan lo responde personalmente",
    whatsappNote: "escríbale al estudio",
    messengerNote: "escríbale a la página",
    telegramLabel: "Canal de Telegram",
    telegramNote: "noticias, consejos y ofertas",
    hours: "Horario lun–vie 09:00–18:00, America/Chicago · primera respuesta en 24 h en días laborables",
    goodBrief: "Un buen brief incluye",
    goodBriefItems: [
      "Qué quiere lograr",
      "Para quién es la solución",
      "Con qué sistemas necesita conectarse",
      "Su plazo y presupuesto preferidos",
    ],
    sensitive:
      "Por favor no incluya contraseñas, datos de tarjetas de pago ni otra información sensible en este formulario.",
    name: "Nombre",
    namePlaceholder: "Su nombre",
    email: "Correo electrónico",
    company: "Empresa",
    optional: "(opcional)",
    companyPlaceholder: "Empresa u organización",
    service: "Servicio",
    chooseService: "Elija un servicio",
    serviceOptions: [
      "Sitio web o aplicación",
      "Aplicación Android",
      "Automatización o integración",
      "Bot de Discord o Telegram",
      "Hosting o infraestructura",
      "Seguridad o mantenimiento",
      "Todavía no lo sé",
    ],
    budget: "Rango de presupuesto",
    budgetPlaceholder: "p. ej. $1,000–$3,000",
    timeline: "Plazo",
    timelinePlaceholder: "p. ej. 4–6 semanas",
    details: "Detalles del proyecto",
    detailsPlaceholder: "¿Qué quiere construir o mejorar?",
    sending: "Enviando…",
    send: "Enviar el brief del proyecto",
    captcha: "Por favor complete la verificación de seguridad.",
    received: "Recibimos el brief de su proyecto. Nos pondremos en contacto.",
    failed: "Algo salió mal. Inténtelo de nuevo o escríbanos a studio@n3xuskonc3ptz.com.",
    unable: "No se pudo enviar. Inténtelo de nuevo o escríbanos a studio@n3xuskonc3ptz.com.",
  },
} as const;

// Canonical values stored with the inquiry, whatever language the form
// was filled in.
const SERVICE_VALUES = STRINGS.en.serviceOptions;

export function ContactPage({ locale }: { locale: Locale }) {
  const t = STRINGS[locale];
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState("");
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [turnstileKey, setTurnstileKey] = useState(0);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setResult("");
    if (siteKeyConfigured && !captchaToken) {
      setResult(t.captcha);
      setBusy(false);
      return;
    }
    const form = new FormData(e.currentTarget);
    const fields = Object.fromEntries(form.entries());
    if (locale === "es" && typeof fields.details === "string") {
      fields.details = `${fields.details}\n\n[Mensaje enviado desde la versión en español del sitio.]`;
    }
    const payload = { ...fields, captchaToken };
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(locale === "es" ? t.unable : data.error || t.unable);
      setResult(t.received);
      e.currentTarget.reset();
    } catch (err) {
      setResult(err instanceof Error ? err.message : t.failed);
    } finally {
      setBusy(false);
      setCaptchaToken(null);
      setTurnstileKey((k) => k + 1);
    }
  }

  return (
    <main className="container section">
      <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />
      <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
        <div className="space-y-5">
          <div className="card p-6">
            <p className="text-sm font-semibold">{t.reachDesk}</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-400">
              <li><a href="mailto:studio@n3xuskonc3ptz.com" className="text-cyan-300">studio@n3xuskonc3ptz.com</a> — {t.juanAnswers}</li>
              <li><a href="mailto:j.socarras@n3xuskonc3ptz.com" className="text-cyan-300">j.socarras@n3xuskonc3ptz.com</a></li>
              <li><a href="tel:+12102751837" className="text-cyan-300">210-275-1837</a></li>
              <li><a href="https://wa.me/12102751837" target="_blank" rel="noopener noreferrer" className="text-cyan-300">WhatsApp</a> — {t.whatsappNote}</li>
              <li><a href="https://m.me/61597111826579" target="_blank" rel="noopener noreferrer" className="text-cyan-300">Facebook Messenger</a> — {t.messengerNote}</li>
              <li><a href="https://t.me/N3xUsKonc3ptzOfficial" target="_blank" rel="noopener noreferrer" className="text-cyan-300">{t.telegramLabel}</a> — {t.telegramNote}</li>
              <li>{t.hours}</li>
            </ul>
          </div>
          <div className="card p-6">
            <p className="text-sm font-semibold">{t.goodBrief}</p>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-400">
              {t.goodBriefItems.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <p className="text-xs leading-6 text-slate-500">{t.sensitive}</p>
        </div>
        <form onSubmit={submit} className="card grid gap-4 p-6 sm:grid-cols-2">
          <label className="text-sm text-slate-300">{t.name}<input required name="name" minLength={2} maxLength={100} className="input mt-2" placeholder={t.namePlaceholder} /></label>
          <label className="text-sm text-slate-300">{t.email}<input required type="email" name="email" maxLength={254} className="input mt-2" placeholder={locale === "es" ? "usted@empresa.com" : "you@company.com"} /></label>
          <label className="text-sm text-slate-300">{t.company} <span className="text-slate-500">{t.optional}</span><input name="company" maxLength={120} className="input mt-2" placeholder={t.companyPlaceholder} /></label>
          <label className="text-sm text-slate-300">{t.service}<select name="service" required className="input mt-2"><option value="">{t.chooseService}</option>{t.serviceOptions.map((label, i) => <option key={label} value={SERVICE_VALUES[i]}>{label}</option>)}</select></label>
          <label className="text-sm text-slate-300">{t.budget}<input name="budget" maxLength={80} className="input mt-2" placeholder={t.budgetPlaceholder} /></label>
          <label className="text-sm text-slate-300">{t.timeline}<input name="timeline" maxLength={80} className="input mt-2" placeholder={t.timelinePlaceholder} /></label>
          <label className="text-sm text-slate-300 sm:col-span-2">{t.details}<textarea required name="details" minLength={20} maxLength={5000} rows={6} className="input mt-2" placeholder={t.detailsPlaceholder} /></label>
          <div className="sm:col-span-2">
            <Turnstile key={turnstileKey} onVerify={setCaptchaToken} onExpire={() => setCaptchaToken(null)} language={locale} />
            <button disabled={busy} className="btn-primary disabled:opacity-50">{busy ? t.sending : t.send} <ArrowUpRight size={15} /></button>
            {result && <p role="status" className="mt-4 flex items-center gap-2 text-sm text-emerald-300"><CheckCircle2 size={16} />{result}</p>}
          </div>
        </form>
      </div>
    </main>
  );
}
