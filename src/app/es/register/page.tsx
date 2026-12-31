import type { Metadata } from "next";
import { RegisterPage } from "@/components/auth-pages";

export const metadata: Metadata = { title: "Crear cuenta | N3xUs Konc3pt'z" };

export default function Pagina() {
  return <RegisterPage locale="es" />;
}
