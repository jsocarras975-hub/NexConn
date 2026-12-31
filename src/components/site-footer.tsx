import Link from "next/link";
import { headers } from "next/headers";
import { ArrowUpRight, Facebook, MessageCircle, Send, Star } from "lucide-react";
import { STUDIO } from "@/data/studio";
import { getBusinessSetting } from "@/lib/settings";
import { CHROME, localeFromPathname, localizeHref } from "@/lib/i18n";
export async function SiteFooter() {
  // The owner can override the public support email from the admin console;
  // otherwise the studio mailbox is shown.
  const supportEmail = await getBusinessSetting("support_email");
  const primaryEmail = supportEmail || STUDIO.email;
  const locale = localeFromPathname((await headers()).get("x-pathname") ?? "/");
  const t = CHROME[locale];
 return <footer className="border-t border-white/10 bg-[#070a10]">
  <div className="container grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
   <div><div className="flex items-center gap-3 text-lg font-black tracking-[.12em]">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/icons/icon-192.png" alt="" className="h-8 w-8 rounded-lg" /> N3xUs Konc3pt&apos;z</div><p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">{t.footerDescription}</p><p className="mt-4 text-sm leading-6 text-slate-400">{t.footerLocation} · {t.footerDesk} {t.hours} · {t.footerRating}</p><a href="https://g.page/r/CVH3FGIUZjimECE/review" target="_blank" rel="noopener noreferrer" className="btn-secondary mt-5 inline-flex items-center gap-2 text-sm font-semibold"><Star size={15} className="fill-amber-300 text-amber-300" /> {t.reviewGoogle}</a></div>
   <div><p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-200">{t.explore}</p><div className="grid gap-3 text-sm text-slate-400"><Link href={localizeHref("/services", locale)}>{t.navServices}</Link><Link href={localizeHref("/work", locale)}>{t.navWork}</Link><Link href={localizeHref("/store", locale)}>{t.navStore}</Link><Link href={localizeHref("/lab", locale)}>{t.navLab}</Link><Link href="/journal">{t.navJournal}</Link></div></div>
   <div><p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-200">{t.studio}</p><div className="grid gap-3 text-sm text-slate-400"><Link href={localizeHref("/about", locale)}>{t.navAbout}</Link><Link href={localizeHref("/studio", locale)}>{t.howDeskRuns}</Link><Link href={localizeHref("/transmissions", locale)}>{t.transmissions}</Link><Link href={localizeHref("/book", locale)}>{t.openBrief}</Link><Link href={localizeHref("/contact", locale)}>{t.navContact}</Link><Link href="/rss.xml">RSS</Link></div></div>
   <div><p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-200">{t.legal}</p><div className="grid gap-3 text-sm text-slate-400"><Link href={localizeHref("/privacy", locale)}>{t.privacy}</Link><Link href={localizeHref("/terms", locale)}>{t.terms}</Link><Link href={localizeHref("/refund", locale)}>{t.refund}</Link></div></div>
   <div><p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-200">{t.reachDesk}</p><div className="grid gap-3 text-sm text-slate-400"><a href={`mailto:${primaryEmail}`}>{primaryEmail}</a><a href={`mailto:${STUDIO.emailJuan}`}>{STUDIO.emailJuan}</a><a href={STUDIO.phoneHref}>{STUDIO.phone}</a><a href={STUDIO.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2"><MessageCircle size={15}/> WhatsApp</a><a href={STUDIO.telegram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2"><Send size={15}/> Telegram</a><a href={STUDIO.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2"><Facebook size={15}/> Facebook</a><span>{t.firstReply}</span></div><Link href={localizeHref("/book", locale)} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">{t.openBrief} <ArrowUpRight size={15}/></Link></div>
  </div>
  <div className="container flex flex-col justify-between gap-3 border-t border-white/10 py-5 text-xs text-slate-500 sm:flex-row"><span>© {new Date().getFullYear()} {STUDIO.name}. {t.rights}</span><span>{t.tagline}</span></div>
 </footer>;
}
