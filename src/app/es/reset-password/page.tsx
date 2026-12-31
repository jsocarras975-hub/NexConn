import type { Metadata } from "next";
import { ResetPasswordPage } from "@/components/auth-pages";

export const metadata: Metadata = { title: "Restablecer contraseña" };

export default function Pagina() {
  return <ResetPasswordPage locale="es" />;
}
