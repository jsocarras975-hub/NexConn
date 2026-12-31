import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { AccountProfile } from "@/components/account-profile";
import { DataControls } from "@/components/data-controls";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Configuración de la cuenta | N3xUs Konc3pt'z" };

export const dynamic = "force-dynamic";

export default async function AccountSettingsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/es/login?next=/es/portal/settings");

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-12">
      <div className="mb-8">
        <p className="text-sm font-medium text-cyan-300">Portal del cliente</p>
        <h1 className="mt-2 text-3xl font-semibold">Configuración de la cuenta</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
          Mantenga sus datos de contacto actualizados. Su contraseña es necesaria antes de cambiar su correo de inicio de sesión.
        </p>
      </div>
      <AccountProfile initialName={user.name} initialEmail={user.email} role={user.role} locale="es" />
      <DataControls locale="es" />
    </main>
  );
}
