import type { Metadata } from "next";
import { CartPage } from "@/components/cart-page";

export const metadata: Metadata = { title: "Su carrito | N3xUs Konc3pt'z" };

export default function Carrito() {
  return (
    <main className="container section">
      <p className="eyebrow">Tienda</p>
      <h1 className="mt-3 mb-8 text-3xl font-semibold">Su carrito.</h1>
      <CartPage locale="es" />
    </main>
  );
}
