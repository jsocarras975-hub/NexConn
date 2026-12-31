"use client";

import type { Locale } from "@/lib/i18n";

export function OfflineRetry({ locale = "en" }: { locale?: Locale }) {
  return (
    <button type="button" className="btn-primary" onClick={() => window.location.reload()}>
      {locale === "es" ? "Intentar de nuevo" : "Try again"}
    </button>
  );
}
