import type { NextConfig } from "next";

// Content Security Policy is NOT set here anymore: middleware.ts mints a
// per-request nonce CSP (script-src without 'unsafe-inline') and is the
// single owner of that header. A static CSP here would be enforced
// alongside it and, having no nonce, would block Next.js inline scripts.
// The remaining static security headers live below.

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  // HSTS: the site is HTTPS-only in production. Vercel does not add this
  // for custom domains, so set it here. (upgrade-insecure-requests was
  // removed: it breaks localhost in Safari and the site serves no HTTP
  // resources in production anyway.)
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: { serverActions: { bodySizeLimit: "5mb" } },
  // The marketplace was retired on 2026-11-27 — the store is the only
  // shop. Permanent redirects keep old links, bookmarks, and any printed
  // or emailed URLs working.
  async redirects() {
    return [
      { source: "/marketplace", destination: "/store", permanent: true },
      { source: "/marketplace/:slug", destination: "/store/:slug", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      // These URLs carry bearer tokens. Next.js applies config headers
      // after middleware, so the no-referrer/no-store treatment has to live
      // here too — the middleware sets the same values as defense in depth.
      // When two rules match, the later rule wins for a duplicate key, so
      // these specific rules come after the general one.
      {
        source: "/reset-password",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "Cache-Control", value: "no-store, max-age=0" },
        ],
      },
      {
        source: "/verify-email",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "Cache-Control", value: "no-store, max-age=0" },
        ],
      },
      // The service worker must always be revalidated so app updates reach
      // installed devices. Browsers already cap SW caching at 24h; this
      // makes it immediate.
      {
        source: "/sw.js",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
    ];
  },
};

export default nextConfig;
