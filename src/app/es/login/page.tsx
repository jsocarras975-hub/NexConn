import type { Metadata } from "next";
import { LoginPage } from "@/components/auth-pages";

export const metadata: Metadata = { title: "Iniciar sesión" };

export default function Pagina() {
  return <LoginPage locale="es" />;
}
