import type { Metadata } from "next";
import { VerifyEmailPage } from "@/components/verify-email-page";

// The URL carries a bearer token, so this page is never cached.
export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Verificar correo | N3xUs Konc3pt'z" };

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  return <VerifyEmailPage token={token} locale="es" />;
}
