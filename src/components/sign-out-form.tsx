"use client";

// Sign-out form. Before the POST navigates away, it tells the service worker
// to drop the cached pages, so nothing from the signed-in session lingers on
// a shared device after logout. Fire and forget — the form POST proceeds
// regardless of whether a worker is controlling the page.
import type { Locale } from "@/lib/i18n";

export function SignOutForm({ locale = "en" }: { locale?: Locale }) {
  const handleSubmit = () => {
    if ("serviceWorker" in navigator && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({ type: "CLEAR_PAGE_CACHE" });
    }
  };

  return (
    <form action="/api/auth/logout" method="post" onSubmit={handleSubmit}>
      <button className="btn-secondary">{locale === "es" ? "Cerrar sesión" : "Sign out"}</button>
    </form>
  );
}
