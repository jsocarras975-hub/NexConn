import { NextRequest, NextResponse } from "next/server";

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);
const WEBHOOK_PATHS = new Set(["/api/webhooks/stripe"]);
// Pages whose URLs carry a bearer <redacted> Prevent browser referrer leakage
// and caching while they are being viewed.
const TOKEN_PAGES = new Set(["/reset-password", "/verify-email"]);

// Content Security Policy, minted per request with a fresh nonce
// (Next.js 15 nonce guidance: middleware generates the nonce, forwards it
// on the request headers so Next.js stamps it onto framework/RSC inline
// scripts during SSR, and sets the same policy on the response).
//
// script-src: 'nonce-...' + 'strict-dynamic' is the security-critical
// part -- no 'unsafe-inline', so injected inline scripts cannot run.
// Trust propagates from nonce-stamped scripts to scripts they create,
// which is how Next.js chunk loading and the Turnstile loader (a trusted
// bundle creating a <script> for challenges.cloudflare.com) keep working.
// The explicit Turnstile host is kept for browsers without
// strict-dynamic support; supporting browsers ignore host allowlists
// when strict-dynamic is present. Stripe checkout is a server redirect
// (no Stripe.js), Resend is server-side only, product images come from
// the S3 public base URL over HTTPS (img-src https:).
//
// Styles: style-src-elem carries the nonce (Next.js stamps its inline
// <style> elements); style-src-attr keeps 'unsafe-inline' because a
// handful of dashboard/portal bars set dynamic width/height via React
// style attributes, which nonces cannot authorize. Style attributes are
// a far smaller injection surface than scripts. If those bars are ever
// refactored to classes/SVG, drop style-src-attr entirely.
//
// This middleware is the single owner of the CSP header; next.config.ts
// keeps the other security headers and must not re-add a static CSP
// (two CSP headers would both be enforced, and the static one has no
// nonce). Pages must render dynamically for nonces to exist -- the root
// layout opts in via connection()/headers().
function contentSecurityPolicy(nonce: string): string {
  const dev = process.env.NODE_ENV === "development";
  return [
    "default-src 'self'",
    // 'unsafe-eval' is development-only: Next.js HMR/React Refresh need
    // it locally; production builds never include it.
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https://challenges.cloudflare.com${dev ? " 'unsafe-eval'" : ""}`,
    "script-src-attr 'none'",
    `style-src-elem 'self' 'nonce-${nonce}'`,
    "style-src-attr 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self' data:",
    "connect-src 'self' https://challenges.cloudflare.com",
    "frame-src https://challenges.cloudflare.com",
    "worker-src 'self'",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

function allowedOrigins(request: NextRequest): Set<string> {
  const origins = new Set<string>();

  // The configured canonical URL is the production source of truth.
  if (process.env.APP_URL) {
    try {
      origins.add(new URL(process.env.APP_URL).origin);
    } catch {
      // An invalid APP_URL is handled by deployment configuration checks.
    }
  }

  // Include the actual host receiving this request for Vercel preview deployments.
  // Only the origin is compared; arbitrary Origin values are never reflected.
  origins.add(request.nextUrl.origin);
  return origins;
}

export function middleware(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = contentSecurityPolicy(nonce);

  // Forward the nonce to the renderer: Next.js parses the CSP request
  // header for 'nonce-...' and stamps framework scripts/styles with it;
  // x-nonce lets server components (JSON-LD) read it via headers().
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  // Lets server components (root layout lang, header/footer chrome) know
  // which locale a route is in. Additive only: CSP/CSRF logic below is
  // unchanged, and no locale redirects happen here.
  requestHeaders.set("x-pathname", request.nextUrl.pathname);
  requestHeaders.set("Content-Security-Policy", csp);

  const next = () => {
    const response = NextResponse.next({ request: { headers: requestHeaders } });
    response.headers.set("Content-Security-Policy", csp);
    return response;
  };

  if (TOKEN_PAGES.has(request.nextUrl.pathname)) {
    const response = next();
    response.headers.set("Referrer-Policy", "no-referrer");
    response.headers.set("Cache-Control", "no-store, max-age=0");
    return response;
  }

  if (!MUTATING_METHODS.has(request.method)) return next();
  if (WEBHOOK_PATHS.has(request.nextUrl.pathname)) return next();

  const reject = (error: string) => {
    const response = NextResponse.json({ error }, { status: 403 });
    response.headers.set("Content-Security-Policy", csp);
    return response;
  };

  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") {
    return reject("Cross-site request rejected.");
  }

  const origin = request.headers.get("origin");
  if (!origin) {
    return reject("Origin header required.");
  }

  let normalizedOrigin: string;
  try {
    normalizedOrigin = new URL(origin).origin;
  } catch {
    return reject("Invalid request origin.");
  }

  if (!allowedOrigins(request).has(normalizedOrigin)) {
    return reject("Request origin is not allowed.");
  }

  return next();
}

export const config = {
  matcher: [
    "/api/:path*",
    // Next.js Server Actions use POST requests to page routes.
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
