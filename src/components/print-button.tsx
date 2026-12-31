"use client";
import type { Locale } from "@/lib/i18n";

export function PrintButton({ locale = "en" }: { locale?: Locale }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn-primary">
      {locale === "es" ? "Imprimir / guardar PDF" : "Print / Save PDF"}
    </button>
  );
}
