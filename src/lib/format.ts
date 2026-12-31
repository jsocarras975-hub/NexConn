import type { Locale } from "@/lib/i18n";

// Money and dates follow the page language: en-US on English pages,
// es-US on Spanish pages (same USD amounts, Spanish formatting).
export function money(cents: number, currency = "usd", locale: Locale = "en") {
  return new Intl.NumberFormat(locale === "es" ? "es-US" : "en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(cents / 100);
}

export function formatDate(date: Date | string, locale: Locale = "en") {
  return new Intl.DateTimeFormat(locale === "es" ? "es-US" : "en-US", {
    dateStyle: "medium",
  }).format(new Date(date));
}

export function formatDateTime(date: Date | string, locale: Locale = "en") {
  return new Intl.DateTimeFormat(locale === "es" ? "es-US" : "en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));
}
