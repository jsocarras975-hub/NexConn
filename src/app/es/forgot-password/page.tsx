import type { Metadata } from "next";
import { ForgotPasswordPage } from "@/components/auth-pages";

export const metadata: Metadata = { title: "Olvidó su contraseña | N3xUs Konc3pt'z" };

export default function Pagina() {
  return <ForgotPasswordPage locale="es" />;
}
