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
// header/footer/mobile-nav/cookie chrome; phase 3 (same day, Juan:
// "Translate store, login, and portal too") store index + product detail,
// cart, login/register/forgot/reset/verify-email, the client portal
// (home, orders, invoices + detail, library, billing, settings, support)
// and the offline page. Journal and admin stay English (separate
// decision); the toggle on those pages links to the Spanish home (/es)
// instead of a page that does not exist, and the toggle on a Spanish page
// always links back to its English twin.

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
  "/store",
  "/cart",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/portal",
  "/offline",
]);

export function isTranslatedPath(pathname: string): boolean {
  return (
    TRANSLATED_EXACT.has(pathname) ||
    pathname.startsWith("/services/") ||
    pathname.startsWith("/work/") ||
    pathname.startsWith("/store/") ||
    pathname.startsWith("/portal/")
  );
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

// Order / invoice / project / ticket / subscription statuses as stored in
// the database (English enum values) shown in Spanish on /es pages. Unknown
// values fall back to the stored value with underscores spaced out, same
// as the English pages render them.
const STATUS_ES: Record<string, string> = {
  PENDING: "Pendiente",
  PAID: "Pagado",
  FULFILLED: "Entregado",
  CANCELLED: "Cancelado",
  REFUNDED: "Reembolsado",
  PARTIALLY_REFUNDED: "Reembolsado parcialmente",
  FAILED: "Fallido",
  DRAFT: "Borrador",
  SENT: "Enviada",
  OVERDUE: "Vencida",
  VOID: "Anulada",
  OPEN: "Abierto",
  IN_PROGRESS: "En curso",
  WAITING: "En espera",
  RESOLVED: "Resuelto",
  CLOSED: "Cerrado",
  ACTIVE: "Activo",
  COMPLETED: "Completado",
  ON_HOLD: "En pausa",
  DISCOVERY: "Descubrimiento",
  DESIGN: "Diseño",
  DEVELOPMENT: "Desarrollo",
  REVIEW: "Revisión",
  LAUNCHED: "Publicado",
  active: "Activa",
  trialing: "En prueba",
  past_due: "Pago vencido",
  canceled: "Cancelada",
  cancelled: "Cancelada",
  incomplete: "Incompleta",
  incomplete_expired: "Incompleta (vencida)",
  unpaid: "Sin pagar",
  paused: "En pausa",
};

export function statusLabel(status: string, locale: Locale): string {
  if (locale === "es") return STATUS_ES[status] ?? status.replaceAll("_", " ");
  return status.replaceAll("_", " ");
}

export function priorityLabel(priority: string, locale: Locale): string {
  if (locale !== "es") return priority;
  return { LOW: "Baja", NORMAL: "Normal", HIGH: "Alta", URGENT: "Urgente" }[priority] ?? priority;
}

// Known English API error/message strings mapped to Spanish for /es forms.
// Anything unmapped falls back to the caller's Spanish generic message, so
// raw English API strings never leak into the Spanish UI.
const API_MESSAGE_ES: Record<string, string> = {
  "Invalid email or password.": "Correo o contraseña incorrectos.",
  "Too many sign-in attempts. Please try again later.": "Demasiados intentos de inicio de sesión. Inténtelo de nuevo más tarde.",
  "Too many sign-in attempts for this account. Please try again later.": "Demasiados intentos de inicio de sesión para esta cuenta. Inténtelo de nuevo más tarde.",
  "Please verify your email before signing in. Check your inbox for the verification link.": "Verifique su correo antes de iniciar sesión. Revise su bandeja de entrada para encontrar el enlace de verificación.",
  "Unable to sign in.": "No se pudo iniciar sesión.",
  "Sign in failed": "No se pudo iniciar sesión.",
  "Too many account-creation attempts. Please try again later.": "Demasiados intentos de crear una cuenta. Inténtelo de nuevo más tarde.",
  "Please check your details.": "Revise sus datos.",
  "This email is registered but not verified. Check your inbox for the verification link.": "Este correo está registrado pero no verificado. Revise su bandeja de entrada para encontrar el enlace de verificación.",
  "Unable to create account.": "No se pudo crear la cuenta.",
  "Registration failed": "No se pudo crear la cuenta.",
  "Too many requests. Please try again later.": "Demasiadas solicitudes. Inténtelo de nuevo más tarde.",
  "Enter a valid email address.": "Ingrese un correo electrónico válido.",
  "Unable to submit request.": "No se pudo enviar la solicitud.",
  "If an account exists for that email, password-reset instructions will be sent.": "Si existe una cuenta con ese correo, se enviarán las instrucciones para restablecer la contraseña.",
  "Too many attempts. Please try again later.": "Demasiados intentos. Inténtelo de nuevo más tarde.",
  "Invalid reset request.": "Solicitud de restablecimiento no válida.",
  "This reset link is invalid or expired. Request a new one.": "Este enlace de restablecimiento no es válido o ya venció. Solicite uno nuevo.",
  "Unable to reset password. Please request a new link.": "No se pudo restablecer la contraseña. Solicite un enlace nuevo.",
  "Unable to resend.": "No se pudo reenviar.",
  "Verification link sent.": "Enlace de verificación enviado.",
  "Please complete the security check.": "Complete la verificación de seguridad.",
  "Security check failed. Please try again.": "La verificación de seguridad falló. Inténtelo de nuevo.",
  "That coupon could not be applied.": "Ese cupón no se pudo aplicar.",
  "Checkout could not be started.": "No se pudo iniciar el pago.",
  "Checkout failed.": "El pago falló.",
  "Downloads unavailable.": "Descargas no disponibles.",
  "Download request failed.": "La solicitud de descarga falló.",
  "Unable to start payment.": "No se pudo iniciar el pago.",
  "Could not accept this quote.": "No se pudo aceptar esta cotización.",
  "Could not open the billing portal.": "No se pudo abrir el portal de facturación.",
  "Unable to create ticket.": "No se pudo crear el ticket.",
  "Request failed.": "La solicitud falló.",
  "Unable to update profile.": "No se pudieron actualizar sus datos.",
  "Enter a valid name and email address.": "Ingrese un nombre y un correo válidos.",
  "Enter your current password to change your email address.": "Ingrese su contraseña actual para cambiar su correo.",
  "Your current password is incorrect.": "Su contraseña actual es incorrecta.",
  "That email address is already in use.": "Ese correo ya está en uso.",
  "Unable to update your account details.": "No se pudieron actualizar los datos de su cuenta.",
  "Too many changes. Please try again later.": "Demasiados cambios. Inténtelo de nuevo más tarde.",
  "Could not delete your account.": "No se pudo eliminar su cuenta.",
  "Unauthorized": "No autorizado.",
  "Invalid request.": "Solicitud no válida.",
  "Security check is not configured. Please try again later.": "La verificación de seguridad no está configurada. Inténtelo de nuevo más tarde.",
  "Security check could not be completed. Please try again.": "La verificación de seguridad no se pudo completar. Inténtelo de nuevo.",
  "If this email is not already registered, a verification link has been sent — check your inbox.": "Si este correo no está registrado aún, se envió un enlace de verificación: revise su bandeja de entrada.",
  "Account created. Check your email for the verification link — you can sign in once your email is confirmed.": "Cuenta creada. Revise su correo para encontrar el enlace de verificación: podrá iniciar sesión cuando confirme su correo.",
  "If that email belongs to an unverified account, a new verification link is on its way.": "Si ese correo pertenece a una cuenta sin verificar, un enlace de verificación nuevo va en camino.",
};

export function apiMessage(message: string | undefined, locale: Locale, fallbackEs: string): string {
  if (locale !== "es") return message ?? fallbackEs;
  return (message && API_MESSAGE_ES[message]) || fallbackEs;
}
