import Link from "next/link";
import { headers } from "next/headers";
import { ArrowUpRight, ShoppingCart } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { MobileNav } from "@/components/mobile-nav";
import { LanguageToggle } from "@/components/language-toggle";
import { CHROME, localeFromPathname, localizeHref } from "@/lib/i18n";

export async function SiteHeader() {
  const locale = localeFromPathname((await headers()).get("x-pathname") ?? "/");
  const t = CHROME[locale];
  const user = await getCurrentUser();
  const accountHref = user
    ? user.role === "OWNER" || user.role === "ADMIN"
      ? "/admin"
      : localizeHref("/portal", locale)
    : localizeHref("/login", locale);
  const accountLabel = user
    ? user.role === "OWNER" || user.role === "ADMIN"
      ? t.controlCenter
      : t.myPortal
    : t.signIn;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080b12]/85 backdrop-blur-xl">
      <div className="container flex h-[76px] items-center justify-between gap-3">
        <Link href={localizeHref("/", locale)} className="flex shrink-0 items-center gap-3" aria-label={t.home}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icons/icon-192.png" alt="" className="h-9 w-9 rounded-[10px]" />
          <span className="hidden text-[17px] font-black tracking-[.12em] min-[480px]:inline">
            N3xUs Konc3pt&apos;z
          </span>
        </Link>

        <nav aria-label={t.mainNav} className="hidden items-center gap-6 text-[13px] text-slate-300 lg:flex">
          <Link href={localizeHref("/services", locale)} className="hover:text-white">{t.navServices}</Link>
          <Link href={localizeHref("/work", locale)} className="hover:text-white">{t.navWork}</Link>
          <Link href={localizeHref("/store", locale)} className="hover:text-white">{t.navStore}</Link>
          <Link href={localizeHref("/lab", locale)} className="hover:text-white">{t.navLab}</Link>
          <Link href="/journal" className="hover:text-white">{t.navJournal}</Link>
          <Link href={localizeHref("/contact", locale)} className="hover:text-white">{t.navContact}</Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <LanguageToggle />

          <Link
            href={localizeHref("/cart", locale)}
            aria-label={t.cart}
            className="rounded-full border border-white/10 p-2 text-slate-300 hover:text-white"
          >
            <ShoppingCart size={17} />
          </Link>

          <div className="hidden sm:block">
            {user ? (
              <Link href={accountHref} className="btn-secondary">
                {accountLabel}
              </Link>
            ) : (
              <Link href={localizeHref("/login", locale)} className="text-sm text-slate-300 hover:text-white">
                {t.signIn}
              </Link>
            )}
          </div>

          <Link href={localizeHref("/book", locale)} className="btn-primary">
            <span className="hidden sm:inline">{t.openBrief}</span>
            <span className="sm:hidden">{t.openBriefShort}</span>
            <ArrowUpRight size={15} />
          </Link>

          <MobileNav accountHref={accountHref} accountLabel={accountLabel} locale={locale} />
        </div>
      </div>
    </header>
  );
}
