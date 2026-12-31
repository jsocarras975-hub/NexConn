// EN/ES language support (added 2026-12-31 on Juan's approval).
//
// URL scheme: English stays at the root (/, /services, /work, /contact,
// /book, /services/<slug>); Spanish mirrors it under an /es prefix with
// the same slugs (/es, /es/services, /es/work, /es/contact, /es/book,
// /es/services/<slug>). Same slugs keep the toggle a simple prefix
// add/strip and keep service URLs stable across languages.
//
// Translated surfaces: phase 1 (2026-12-31) home, services index +
// service detail, work index, contact, open-a-brief; phase 2 (same day,
// Juan: "Translate the rest of the site too") work detail, about, studio,
// transmissions, lab (+ ledger/relay/house), privacy/terms/refund, plus
// header/footer/mobile-nav/cookie chrome. Journal, store/checkout, auth,
// portal and admin stay English (separate decision); the toggle on those
// pages links to the Spanish home (/es) instead of a page that does not
// exist, and the toggle on a Spanish page always links back to its
// English twin.

export type Locale = "en" | "es";

const TRANSLATED_EXACT = new Set([
  "/",
  "/services",
  "/work",
  "/contact",
  "/book",
  "/about",
  "/studio",
  "/transmissions",
  "/lab",
  "/lab/ledger",
  "/lab/relay",
  "/lab/house",
  "/privacy",
  "/terms",
  "/refund",
]);

export function isTranslatedPath(pathname: string): boolean {
  return TRANSLATED_EXACT.has(pathname) || pathname.startsWith("/services/") || pathname.startsWith("/work/");
}

export function localeFromPathname(pathname: string): Locale {
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
}

/** Spanish twin of an English path; /es home when no translation exists. */
export function toEsPath(pathname: string): string {
  if (!isTranslatedPath(pathname)) return "/es";
  return pathname === "/" ? "/es" : `/es${pathname}`;
}

/** English twin of a Spanish path; / when there is no English twin. */
export function toEnPath(pathname: string): string {
  if (pathname === "/es") return "/";
  if (pathname.startsWith("/es/")) {
    const rest = pathname.slice(3);
    return isTranslatedPath(rest) ? rest : "/";
  }
  return pathname;
}

/** Localize an internal href for the given locale (translated pages only). */
export function localizeHref(href: string, locale: Locale): string {
  return locale === "es" ? toEsPath(href) : href;
}

/** "$9.99/mo" -> "$9.99/mes" for Spanish pages; other prices unchanged. */
export function priceEs(price: string): string {
  return price.replace(/\/mo$/, "/mes");
}

// Header / footer / mobile-nav / cookie chrome strings.
export const CHROME = {
  en: {
    navServices: "Services",
    navWork: "Work",
    navStore: "Store",
    navLab: "Lab",
    navJournal: "Journal",
    navAbout: "About",
    navContact: "Contact",
    cart: "Shopping cart",
    signIn: "Sign in",
    controlCenter: "Control center",
    myPortal: "My portal",
    openBrief: "Open a brief",
    openBriefShort: "Brief",
    home: "N3xUs Konc3pt'z home",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    language: "Language / Idioma",
    footerDescription:
      "South Texas digital studio for custom websites, apps, Discord and Telegram bots, SEO, and managed hosting. Design, development, and deployment from one desk.",
    footerLocation: "South Texas",
    footerDesk: "Desk",
    hours: "Mon–Fri 09:00–18:00",
    footerRating: "5.0/5 (2 reviews)",
    reviewGoogle: "Review us on Google",
    explore: "Explore",
    studio: "Studio",
    howDeskRuns: "How the desk runs",
    transmissions: "Transmissions",
    legal: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    refund: "Refund Policy",
    reachDesk: "Reach the desk",
    firstReply: "First reply within 24h on weekdays",
    rights: "All rights reserved.",
    tagline: "Design. Development. Deployment.",
    cookieText:
      "We measure visits with our own anonymous analytics — no cookies, no third parties. Accept to help us see which pages are useful, or decline and nothing is recorded.",
    cookieAccept: "Accept",
    cookieDecline: "Decline",
  },
  es: {
    navServices: "Servicios",
    navWork: "Trabajo",
    navStore: "Tienda",
    navLab: "Lab",
    navJournal: "Diario",
    navAbout: "Nosotros",
    navContact: "Contacto",
    cart: "Carrito de compras",
    signIn: "Iniciar sesión",
    controlCenter: "Centro de control",
    myPortal: "Mi portal",
    openBrief: "Iniciar un proyecto",
    openBriefShort: "Proyecto",
    home: "Inicio de N3xUs Konc3pt'z",
    mainNav: "Navegación principal",
    mobileNav: "Navegación móvil",
    openMenu: "Abrir menú de navegación",
    closeMenu: "Cerrar menú de navegación",
    language: "Idioma / Language",
    footerDescription:
      "Estudio digital del sur de Texas: sitios web a la medida, aplicaciones, bots de Discord y Telegram, SEO y hosting administrado. Diseño, desarrollo e implementación desde un solo escritorio.",
    footerLocation: "Sur de Texas",
    footerDesk: "Horario",
    hours: "lun–vie 09:00–18:00",
    footerRating: "5.0/5 (2 reseñas)",
    reviewGoogle: "Déjenos una reseña en Google",
    explore: "Explorar",
    studio: "Estudio",
    howDeskRuns: "Cómo trabaja el estudio",
    transmissions: "Transmisiones",
    legal: "Legal",
    privacy: "Política de privacidad",
    terms: "Términos del servicio",
    refund: "Política de reembolsos",
    reachDesk: "Contacte al estudio",
    firstReply: "Primera respuesta en 24 h en días laborables",
    rights: "Todos los derechos reservados.",
    tagline: "Diseño. Desarrollo. Implementación.",
    cookieText:
      "Medimos las visitas con nuestra propia analítica anónima: sin cookies y sin terceros. Acepte para ayudarnos a ver qué páginas son útiles, o rechace y no se registrará nada.",
    cookieAccept: "Aceptar",
    cookieDecline: "Rechazar",
  },
} as const;
