"use client";

// Auth page bodies, shared by the English routes (/login, /register,
// /forgot-password, /reset-password) and their Spanish twins under /es.
// Same APIs, same session/rate-limit/Turnstile behavior; only labels,
// messages, link targets, and the Turnstile language change. Register,
// forgot-password, and verification-resend pass their locale so the
// emailed link lands on the matching-language page (no schema change:
// locale rides in the request body, the token is unchanged).

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Turnstile } from "@/components/turnstile";
import { safeNextParam } from "@/lib/redirect";
import { apiMessage, localizeHref, type Locale } from "@/lib/i18n";

const siteKeyConfigured = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

const STRINGS = {
  en: {
    loading: "Loading…",
    loginEyebrow: "Secure account access",
    loginTitle: "Welcome back.",
    loginBody: "Sign in to access your N3xUs Konc3pt'z workspace.",
    email: "Email",
    password: "Password",
    forgot: "Forgot password?",
    captcha: "Please complete the security check.",
    signingIn: "Signing in…",
    signIn: "Sign in",
    signInFailed: "Sign in failed",
    verifyBeforeSignIn: "Please verify your email before signing in.",
    noLink: "Didn't get the link?",
    resend: "Resend verification email",
    resendFailed: "Unable to resend.",
    resendSent: "Verification link sent.",
    newHere: "New to N3xUs Konc3pt'z?",
    createAccountLink: "Create a client account",
    registerEyebrow: "Client workspace",
    registerTitle: "Create your account.",
    registerBody: "Create a client account to track projects and orders.",
    name: "Name",
    passwordHint: "Use at least 12 characters.",
    creating: "Creating…",
    createAccount: "Create account",
    registerFailed: "Registration failed",
    checkEmailTitle: "Check your email.",
    registeredUnverified:
      "This email is registered but not verified. We just sent a fresh verification link — check your inbox.",
    accountCreated:
      "Account created. Check your email for the verification link — you can sign in once your email is confirmed.",
    goSignIn: "Go to sign in",
    forgotEyebrow: "Account recovery",
    forgotTitle: "Forgot your password?",
    forgotBody:
      "Enter your account email. If it matches an active account, we'll send a time-limited reset link.",
    sending: "Sending…",
    sendReset: "Send reset link",
    forgotFailed: "Unable to submit request.",
    forgotSent: "Check your email for instructions.",
    backSignIn: "Back to sign in",
    resetMissingTitle: "Reset link missing",
    resetMissingBody: "Request a new password-reset link.",
    requestReset: "Request reset link",
    resetTitle: "Choose a new password.",
    resetBody: "Use at least 12 characters. Reset links expire after 30 minutes.",
    newPassword: "New password",
    confirmPassword: "Confirm new password",
    passwordsMismatch: "The passwords do not match.",
    updating: "Updating…",
    updatePassword: "Update password",
    resetFailed: "Unable to reset password.",
  },
  es: {
    loading: "Cargando…",
    loginEyebrow: "Acceso seguro a su cuenta",
    loginTitle: "Bienvenido de nuevo.",
    loginBody: "Inicie sesión para acceder a su espacio de N3xUs Konc3pt'z.",
    email: "Correo electrónico",
    password: "Contraseña",
    forgot: "¿Olvidó su contraseña?",
    captcha: "Complete la verificación de seguridad.",
    signingIn: "Iniciando sesión…",
    signIn: "Iniciar sesión",
    signInFailed: "No se pudo iniciar sesión.",
    verifyBeforeSignIn: "Verifique su correo antes de iniciar sesión.",
    noLink: "¿No recibió el enlace?",
    resend: "Reenviar el correo de verificación",
    resendFailed: "No se pudo reenviar.",
    resendSent: "Enlace de verificación enviado.",
    newHere: "¿Es nuevo en N3xUs Konc3pt'z?",
    createAccountLink: "Crear una cuenta de cliente",
    registerEyebrow: "Espacio del cliente",
    registerTitle: "Cree su cuenta.",
    registerBody: "Cree una cuenta de cliente para seguir sus proyectos y pedidos.",
    name: "Nombre",
    passwordHint: "Use al menos 12 caracteres.",
    creating: "Creando…",
    createAccount: "Crear cuenta",
    registerFailed: "No se pudo crear la cuenta.",
    checkEmailTitle: "Revise su correo.",
    registeredUnverified:
      "Este correo está registrado pero no verificado. Acabamos de enviar un enlace de verificación nuevo: revise su bandeja de entrada.",
    accountCreated:
      "Cuenta creada. Revise su correo para encontrar el enlace de verificación: podrá iniciar sesión cuando confirme su correo.",
    goSignIn: "Ir a iniciar sesión",
    forgotEyebrow: "Recuperación de cuenta",
    forgotTitle: "¿Olvidó su contraseña?",
    forgotBody:
      "Ingrese el correo de su cuenta. Si coincide con una cuenta activa, le enviaremos un enlace de restablecimiento por tiempo limitado.",
    sending: "Enviando…",
    sendReset: "Enviar enlace de restablecimiento",
    forgotFailed: "No se pudo enviar la solicitud.",
    forgotSent: "Revise su correo para ver las instrucciones.",
    backSignIn: "Volver a iniciar sesión",
    resetMissingTitle: "Falta el enlace de restablecimiento",
    resetMissingBody: "Solicite un enlace nuevo para restablecer su contraseña.",
    requestReset: "Solicitar enlace de restablecimiento",
    resetTitle: "Elija una contraseña nueva.",
    resetBody: "Use al menos 12 caracteres. Los enlaces de restablecimiento vencen en 30 minutos.",
    newPassword: "Contraseña nueva",
    confirmPassword: "Confirme la contraseña nueva",
    passwordsMismatch: "Las contraseñas no coinciden.",
    updating: "Actualizando…",
    updatePassword: "Actualizar contraseña",
    resetFailed: "No se pudo restablecer la contraseña.",
  },
} as const;

function LoginForm({ locale }: { locale: Locale }) {
  const t = STRINGS[locale];
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [turnstileKey, setTurnstileKey] = useState(0);
  const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawNext = searchParams.get("next");
  // No explicit next: land in the portal in the same language.
  const next = rawNext ? safeNextParam(rawNext) : localizeHref("/portal", locale);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    setUnverifiedEmail(null);
    if (siteKeyConfigured && !captchaToken) {
      setError(t.captcha);
      setBusy(false);
      return;
    }
    const f = new FormData(e.currentTarget);
    try {
      const r = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: f.get("email"), password: f.get("password"), captchaToken }),
      });
      const d = await r.json();
      if (!r.ok) {
        if (d.requiresVerification) {
          setUnverifiedEmail(d.email || String(f.get("email") || ""));
          throw new Error(apiMessage(d.error, locale, t.verifyBeforeSignIn));
        }
        throw new Error(apiMessage(d.error, locale, t.signInFailed));
      }
      router.push(next);
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : t.signInFailed);
    } finally {
      setBusy(false);
      setCaptchaToken(null);
      setTurnstileKey((k) => k + 1);
    }
  }

  async function resendVerification() {
    if (!unverifiedEmail) return;
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/auth/verify-email/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: unverifiedEmail, locale }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(apiMessage(d.error, locale, t.resendFailed));
      setNotice(apiMessage(d.message, locale, t.resendSent));
      setUnverifiedEmail(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : t.resendFailed);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="container section max-w-xl">
      <div className="card p-8">
        <p className="eyebrow">{t.loginEyebrow}</p>
        <h1 className="mt-3 text-3xl font-semibold">{t.loginTitle}</h1>
        <p className="mt-3 text-sm text-slate-400">{t.loginBody}</p>
        <form onSubmit={submit} className="mt-8 grid gap-4">
          <label className="text-sm">{t.email}<input className="input mt-2" name="email" type="email" required /></label>
          <label className="text-sm">{t.password}<input className="input mt-2" name="password" type="password" required /></label>
          <div className="text-right"><Link className="text-sm text-cyan-300 hover:text-white" href={localizeHref("/forgot-password", locale)}>{t.forgot}</Link></div>
          <Turnstile key={turnstileKey} onVerify={setCaptchaToken} onExpire={() => setCaptchaToken(null)} language={locale} />
          <button disabled={busy} className="btn-primary mt-2">{busy ? t.signingIn : t.signIn}</button>
          {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
          {notice && <p role="status" className="text-sm text-emerald-300">{notice}</p>}
          {unverifiedEmail && (
            <p className="text-sm text-slate-400">
              {t.noLink}{" "}
              <button type="button" disabled={busy} onClick={resendVerification} className="text-cyan-300 underline">
                {t.resend}
              </button>
            </p>
          )}
        </form>
        <p className="mt-6 text-sm text-slate-400">{t.newHere} <Link className="text-cyan-300" href={localizeHref("/register", locale)}>{t.createAccountLink}</Link></p>
      </div>
    </main>
  );
}

// useSearchParams needs a Suspense boundary in the App Router, otherwise
// the page fails to prerender.
export function LoginPage({ locale = "en" }: { locale?: Locale }) {
  const t = STRINGS[locale];
  return (
    <Suspense fallback={<main className="container section max-w-xl"><div className="card p-8"><p className="text-sm text-slate-400">{t.loading}</p></div></main>}>
      <LoginForm locale={locale} />
    </Suspense>
  );
}

export function RegisterPage({ locale = "en" }: { locale?: Locale }) {
  const t = STRINGS[locale];
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [busy, setBusy] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [turnstileKey, setTurnstileKey] = useState(0);
  const router = useRouter();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setDone("");
    if (siteKeyConfigured && !captchaToken) {
      setError(t.captcha);
      setBusy(false);
      return;
    }
    const f = new FormData(e.currentTarget);
    try {
      const r = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"),
          email: f.get("email"),
          password: f.get("password"),
          captchaToken,
          locale,
        }),
      });
      const d = await r.json();
      if (!r.ok) {
        if (d.requiresVerification) {
          setDone(t.registeredUnverified);
          return;
        }
        throw new Error(apiMessage(d.error, locale, t.registerFailed));
      }
      setDone(apiMessage(d.message, locale, t.accountCreated));
    } catch (e) {
      setError(e instanceof Error ? e.message : t.registerFailed);
    } finally {
      setBusy(false);
      setCaptchaToken(null);
      setTurnstileKey((k) => k + 1);
    }
  }

  if (done) {
    return (
      <main className="container section max-w-xl">
        <div className="card p-8">
          <p className="eyebrow">{t.registerEyebrow}</p>
          <h1 className="mt-3 text-3xl font-semibold">{t.checkEmailTitle}</h1>
          <p className="mt-3 text-sm text-slate-400">{done}</p>
          <button className="btn-primary mt-6" onClick={() => router.push(localizeHref("/login", locale))}>{t.goSignIn}</button>
        </div>
      </main>
    );
  }

  return (
    <main className="container section max-w-xl">
      <div className="card p-8">
        <p className="eyebrow">{t.registerEyebrow}</p>
        <h1 className="mt-3 text-3xl font-semibold">{t.registerTitle}</h1>
        <p className="mt-3 text-sm text-slate-400">{t.registerBody}</p>
        <form onSubmit={submit} className="mt-8 grid gap-4">
          <label className="text-sm">{t.name}<input className="input mt-2" name="name" required minLength={2} /></label>
          <label className="text-sm">{t.email}<input className="input mt-2" name="email" type="email" required /></label>
          <label className="text-sm">{t.password}<input className="input mt-2" name="password" type="password" required minLength={12} /><span className="mt-1 block text-xs text-slate-500">{t.passwordHint}</span></label>
          <Turnstile key={turnstileKey} onVerify={setCaptchaToken} onExpire={() => setCaptchaToken(null)} language={locale} />
          <button disabled={busy} className="btn-primary mt-2">{busy ? t.creating : t.createAccount}</button>
          {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
        </form>
      </div>
    </main>
  );
}

export function ForgotPasswordPage({ locale = "en" }: { locale?: Locale }) {
  const t = STRINGS[locale];
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [turnstileKey, setTurnstileKey] = useState(0);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    if (siteKeyConfigured && !captchaToken) {
      setError(t.captcha);
      setBusy(false);
      return;
    }
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/auth/password-reset/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.get("email"), captchaToken, locale }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(apiMessage(data.error, locale, t.forgotFailed));
      setMessage(apiMessage(data.message, locale, t.forgotSent));
    } catch (err) {
      setError(err instanceof Error ? err.message : t.forgotFailed);
    } finally {
      setBusy(false);
      setCaptchaToken(null);
      setTurnstileKey((k) => k + 1);
    }
  }

  return (
    <main className="container section max-w-xl">
      <div className="card p-8">
        <p className="eyebrow">{t.forgotEyebrow}</p>
        <h1 className="mt-3 text-3xl font-semibold">{t.forgotTitle}</h1>
        <p className="mt-3 text-sm text-slate-400">{t.forgotBody}</p>
        <form onSubmit={submit} className="mt-8 grid gap-4">
          <label className="text-sm">{t.email}<input className="input mt-2" name="email" type="email" required autoComplete="email" /></label>
          <Turnstile key={turnstileKey} onVerify={setCaptchaToken} onExpire={() => setCaptchaToken(null)} language={locale} />
          <button disabled={busy} className="btn-primary mt-2">{busy ? t.sending : t.sendReset}</button>
          {message && <p role="status" className="text-sm text-emerald-300">{message}</p>}
          {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
        </form>
        <p className="mt-6 text-sm text-slate-400"><Link className="text-cyan-300" href={localizeHref("/login", locale)}>{t.backSignIn}</Link></p>
      </div>
    </main>
  );
}

function ResetPasswordForm({ locale }: { locale: Locale }) {
  const t = STRINGS[locale];
  const params = useSearchParams();
  const router = useRouter();
  const token = params.get("token") || "";
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") || "");
    const confirmation = String(form.get("confirmPassword") || "");
    if (password !== confirmation) {
      setError(t.passwordsMismatch);
      setBusy(false);
      return;
    }
    try {
      const response = await fetch("/api/auth/password-reset/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(apiMessage(data.error, locale, t.resetFailed));
      router.replace(`${localizeHref("/login", locale)}?password-reset=success`);
    } catch (err) {
      setError(err instanceof Error ? err.message : t.resetFailed);
    } finally {
      setBusy(false);
    }
  }

  if (!token) {
    return <main className="container section max-w-xl"><div className="card p-8"><h1 className="text-2xl font-semibold">{t.resetMissingTitle}</h1><p className="mt-3 text-sm text-slate-400">{t.resetMissingBody}</p><Link className="btn-primary mt-6" href={localizeHref("/forgot-password", locale)}>{t.requestReset}</Link></div></main>;
  }

  return (
    <main className="container section max-w-xl">
      <div className="card p-8">
        <p className="eyebrow">{t.forgotEyebrow}</p>
        <h1 className="mt-3 text-3xl font-semibold">{t.resetTitle}</h1>
        <p className="mt-3 text-sm text-slate-400">{t.resetBody}</p>
        <form onSubmit={submit} className="mt-8 grid gap-4">
          <label className="text-sm">{t.newPassword}<input className="input mt-2" name="password" type="password" required minLength={12} maxLength={128} autoComplete="new-password" /></label>
          <label className="text-sm">{t.confirmPassword}<input className="input mt-2" name="confirmPassword" type="password" required minLength={12} maxLength={128} autoComplete="new-password" /></label>
          <button disabled={busy} className="btn-primary mt-2">{busy ? t.updating : t.updatePassword}</button>
          {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
        </form>
      </div>
    </main>
  );
}

export function ResetPasswordPage({ locale = "en" }: { locale?: Locale }) {
  const t = STRINGS[locale];
  return (
    <Suspense fallback={<main className="container section max-w-xl"><div className="card p-8"><p className="text-sm text-slate-400">{t.loading}</p></div></main>}>
      <ResetPasswordForm locale={locale} />
    </Suspense>
  );
}
