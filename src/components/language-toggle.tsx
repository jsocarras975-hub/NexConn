"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CHROME, localeFromPathname, toEnPath, toEsPath } from "@/lib/i18n";

// EN | ES pill in the header (visible at every width) and in the mobile
// menu. On translated pages it links to the same page in the other
// language; on English-only pages (journal, store, admin, auth) ES links
// to the Spanish home instead of a page that does not exist yet.
export function LanguageToggle({ className = "" }: { className?: string }) {
  const pathname = usePathname() ?? "/";
  const locale = localeFromPathname(pathname);
  const enHref = locale === "es" ? toEnPath(pathname) : pathname;
  const esHref = locale === "es" ? pathname : toEsPath(pathname);
  const base =
    "rounded-full px-2 py-1 text-[11px] font-bold tracking-wider transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300";
  const active = "bg-cyan-400/15 text-cyan-200";
  const idle = "text-slate-400 hover:text-white";
  return (
    <div
      role="group"
      aria-label={CHROME[locale].language}
      className={`flex shrink-0 items-center rounded-full border border-white/10 p-0.5 ${className}`}
    >
      <Link
        href={enHref}
        hrefLang="en"
        aria-current={locale === "en" ? "true" : undefined}
        aria-label="English"
        className={`${base} ${locale === "en" ? active : idle}`}
      >
        EN
      </Link>
      <Link
        href={esHref}
        hrefLang="es"
        aria-current={locale === "es" ? "true" : undefined}
        aria-label="Español"
        className={`${base} ${locale === "es" ? active : idle}`}
      >
        ES
      </Link>
    </div>
  );
}
