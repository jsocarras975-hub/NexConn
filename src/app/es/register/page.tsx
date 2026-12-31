import type { Metadata } from "next";
import { RegisterPage } from "@/components/auth-pages";

export const metadata: Metadata = { title: "Crear cuenta" };

export default function Pagina() {
  return <RegisterPage locale="es" />;
}
