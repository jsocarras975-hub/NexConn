import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { hashVerificationToken } from "@/lib/email-verification";
import { localizeHref, type Locale } from "@/lib/i18n";

// Verify-email landing body, shared by /verify-email (en) and
// /es/verify-email (es). The token check/consume logic is identical in
// both languages; only the copy and the sign-in link change.

const STRINGS = {
  en: {
    eyebrow: "Account verification",
    goSignIn: "Go to sign in",
    ok: {
      title: "Email verified.",
      body: "Your N3xUs Konc3pt'z account is confirmed. You can sign in now.",
    },
    invalid: {
      title: "This verification link is not valid.",
      body: "It may have already been used. Sign in to request a new link, or register again.",
    },
    expired: {
      title: "This verification link has expired.",
      body: "Verification links last 24 hours. Sign in to request a new one.",
    },
    missing: {
      title: "No verification link was provided.",
      body: "Use the link from your verification email, or sign in to request a new one.",
    },
  },
  es: {
    eyebrow: "Verificación de cuenta",
    goSignIn: "Ir a iniciar sesión",
    ok: {
      title: "Correo verificado.",
      body: "Su cuenta de N3xUs Konc3pt'z está confirmada. Ya puede iniciar sesión.",
    },
    invalid: {
      title: "Este enlace de verificación no es válido.",
      body: "Es posible que ya se haya usado. Inicie sesión para solicitar un enlace nuevo, o regístrese de nuevo.",
    },
    expired: {
      title: "Este enlace de verificación ya venció.",
      body: "Los enlaces de verificación duran 24 horas. Inicie sesión para solicitar uno nuevo.",
    },
    missing: {
      title: "No se proporcionó un enlace de verificación.",
      body: "Use el enlace de su correo de verificación, o inicie sesión para solicitar uno nuevo.",
    },
  },
} as const;

export async function VerifyEmailPage({
  token,
  locale = "en",
}: {
  token?: string;
  locale?: Locale;
}) {
  const t = STRINGS[locale];
  let state: "ok" | "invalid" | "expired" | "missing" = "missing";

  if (token) {
    const record = await prisma.emailVerificationToken.findUnique({
      where: { tokenHash: hashVerificationToken(token) },
      select: { id: true, userId: true, expiresAt: true },
    });

    if (!record) {
      state = "invalid";
    } else if (record.expiresAt < new Date()) {
      await prisma.emailVerificationToken.delete({ where: { id: record.id } });
      state = "expired";
    } else {
      await prisma.$transaction([
        prisma.user.update({
          where: { id: record.userId },
          data: { emailVerified: new Date() },
        }),
        prisma.emailVerificationToken.deleteMany({ where: { userId: record.userId } }),
      ]);
      state = "ok";
    }
  }

  const copy = t[state];

  return (
    <main className="container section max-w-xl">
      <div className="card p-8">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1 className="mt-3 text-3xl font-semibold">{copy.title}</h1>
        <p className="mt-3 text-sm text-slate-400">{copy.body}</p>
        <Link href={localizeHref("/login", locale)} className="btn-primary mt-6 inline-block">
          {t.goSignIn}
        </Link>
      </div>
    </main>
  );
}
