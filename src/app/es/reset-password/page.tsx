import type { Metadata } from "next";
import { ResetPasswordPage } from "@/components/auth-pages";

export const metadata: Metadata = { title: "Restablecer contraseña | N3xUs Konc3pt'z" };

export default function Pagina() {
  return <ResetPasswordPage locale="es" />;
}
