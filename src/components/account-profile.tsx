"use client";

import { useState } from "react";
import { apiMessage, localizeHref, type Locale } from "@/lib/i18n";

export function AccountProfile({ initialName, initialEmail, role, locale = "en" }: {
  initialName: string; initialEmail: string; role: string; locale?: Locale;
}) {
  const es = locale === "es";
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [currentPassword, setCurrentPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true); setError(""); setNotice("");
    try {
      const response = await fetch("/api/account/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, locale, ...(email.trim().toLowerCase() !== initialEmail.toLowerCase() ? { currentPassword } : {}) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(apiMessage(data.error, locale, "No se pudieron actualizar sus datos."));
      setName(data.user.name); setEmail(data.user.email); setCurrentPassword("");
      if (data.requiresVerification) {
        // The email change revoked this session, so show the notice and send
        // the user to sign in after they verify the new address.
        setNotice(es ? "Correo actualizado. Enviamos un enlace de verificación a su dirección nueva: verifíquelo y luego inicie sesión de nuevo." : "Email updated. We've sent a verification link to your new address — verify it, then sign in again.");
        window.setTimeout(() => { window.location.href = localizeHref("/login", locale); }, 4000);
        return;
      }
      setNotice(es ? "Los datos de su cuenta se actualizaron." : "Your account details have been updated.");
    } catch (e) {
      setError(e instanceof Error ? e.message : es ? "No se pudieron actualizar sus datos." : "Unable to update profile.");
    } finally { setBusy(false); }
  }

  const emailChanged = email.trim().toLowerCase() !== initialEmail.toLowerCase();

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_0.7fr]">
      <form onSubmit={save} className="card p-6">
        <h2 className="text-lg font-semibold">{es ? "Datos personales" : "Personal details"}</h2>
        <label className="mt-5 block text-sm">{es ? "Nombre completo" : "Full name"}
          <input className="input mt-2" value={name} onChange={(e) => setName(e.target.value)} minLength={2} maxLength={80} required/>
        </label>
        <label className="mt-4 block text-sm">{es ? "Correo electrónico" : "Email address"}
          <input className="input mt-2" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={254} required/>
        </label>
        {emailChanged && <label className="mt-4 block text-sm">{es ? "Contraseña actual" : "Current password"}
          <input className="input mt-2" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} autoComplete="current-password" required/>
          <span className="mt-1 block text-xs text-slate-500">{es ? "Necesaria para cambiar su correo de inicio de sesión." : "Required to change your sign-in email."}</span>
        </label>}
        <button className="btn-primary mt-6 w-full" disabled={busy}>{busy ? (es ? "Guardando…" : "Saving…") : es ? "Guardar datos de la cuenta" : "Save account details"}</button>
        {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}
        {notice && <p role="status" className="mt-3 text-sm text-emerald-300">{notice}</p>}
      </form>
      <aside className="card h-fit p-6">
        <h2 className="font-semibold">{es ? "Seguridad de la cuenta" : "Account security"}</h2>
        <p className="mt-3 text-sm leading-6 text-slate-400">{es ? "Use la opción de recuperación de contraseña en la página de inicio de sesión para cambiar una contraseña olvidada. Nunca comparta su contraseña ni su enlace de recuperación." : "Use the password recovery option from the sign-in page to change a forgotten password. Never share your password or recovery link."}</p>
        <a className="btn-secondary mt-5 inline-flex" href={localizeHref("/forgot-password", locale)}>{es ? "Restablecer contraseña" : "Reset password"}</a>
        <p className="mt-6 text-xs text-slate-500">{es ? "Tipo de cuenta" : "Account type"}: {role}</p>
      </aside>
    </div>
  );
}
