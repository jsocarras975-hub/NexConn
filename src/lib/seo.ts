// Shared SEO helpers — one canonical base URL, one social image, per-page
// title/description/canonical. The canonical domain is n3xuskonc3ptz.com;
// APP_URL is set to it in Vercel Production, with the same value as fallback
// so previews and local builds still canonicalize to the live domain.
import type { Metadata } from "next";

export const SITE_URL = (process.env.APP_URL || "https://n3xuskonc3ptz.com").replace(/\/$/, "");
export const SITE_NAME = "N3xUs Konc3pt'z";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

// Serialize JSON-LD for a <script> tag. Plain JSON.stringify is unsafe here:
// a value containing "</script>" (or "<!--") would break out of the script
// element. Escaping "<" as \u003c keeps the JSON valid while making the
// output inert inside HTML.
export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}

// Metadata for a page that exists in both languages: canonical for this
// locale plus hreflang alternates (en / es / x-default) so Google can
// serve the right version. enPath is the English path ("/", "/services",
// "/services/web-design", ...); the Spanish twin is /es + enPath.
export function localizedMetadata(
  enPath: string,
  locale: "en" | "es",
  title: string,
  description: string,
): Metadata {
  const esPath = enPath === "/" ? "/es" : `/es${enPath}`;
  const path = locale === "es" ? esPath : enPath;
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_URL}${enPath === "/" ? "" : enPath}`,
        es: `${SITE_URL}${esPath}`,
        "x-default": `${SITE_URL}${enPath === "/" ? "" : enPath}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: locale === "es" ? "es_US" : "en_US",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
