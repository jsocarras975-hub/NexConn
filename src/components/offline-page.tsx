import Link from "next/link";
import { WifiOff } from "lucide-react";
import { OfflineRetry } from "@/components/offline-retry";
import { localizeHref, type Locale } from "@/lib/i18n";

// Offline (PWA fallback) body, shared by /offline (en) and /es/offline (es).

const STRINGS = {
  en: {
    title: "You’re offline",
    body: "N3xUs Konc3pt'z needs a connection to load fresh content. Pages you’ve already visited are saved on this device — try one of them, or check your connection and try again.",
    browseStore: "Browse the store",
    note: "This page works without a connection.",
  },
  es: {
    title: "Sin conexión",
    body: "N3xUs Konc3pt'z necesita una conexión para cargar contenido nuevo. Las páginas que ya visitó están guardadas en este dispositivo: pruebe una de ellas, o revise su conexión e inténtelo de nuevo.",
    browseStore: "Explorar la tienda",
    note: "Esta página funciona sin conexión.",
  },
} as const;

export function OfflinePage({ locale = "en" }: { locale?: Locale }) {
  const t = STRINGS[locale];
  return (
    <main className="container flex min-h-[70vh] flex-col items-center justify-center py-16 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/icons/icon-192.png" alt="N3xUs Konc3pt'z" className="h-16 w-16 rounded-2xl" />
      <h1 className="mt-8 text-3xl font-bold">{t.title}</h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">{t.body}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <OfflineRetry locale={locale} />
        <Link href={localizeHref("/store", locale)} className="btn-secondary">
          {t.browseStore}
        </Link>
      </div>
      <p className="mt-8 flex items-center gap-2 text-xs text-slate-500">
        <WifiOff size={13} /> {t.note}
      </p>
    </main>
  );
}
