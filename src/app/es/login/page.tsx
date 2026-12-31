import type { Metadata } from "next";
import { LoginPage } from "@/components/auth-pages";

export const metadata: Metadata = { title: "Iniciar sesión | N3xUs Konc3pt'z" };

export default function Pagina() {
  return <LoginPage locale="es" />;
}
