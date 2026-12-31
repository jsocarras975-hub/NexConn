import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { SupportCenter } from "@/components/support-center";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Centro de soporte | N3xUs Konc3pt'z" };

export default async function SupportPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/es/login");
  return (
    <main className="container section">
      <p className="eyebrow">Espacio del cliente</p>
      <h1 className="mt-3 mb-3 text-3xl font-semibold">Centro de soporte.</h1>
      <p className="mb-8 text-sm text-slate-400">Abra una solicitud y mantenga la conversación ligada a su cuenta.</p>
      <SupportCenter locale="es" />
    </main>
  );
}
