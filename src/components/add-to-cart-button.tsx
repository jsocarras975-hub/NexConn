"use client";
import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import type { CartItem } from "@/lib/cart";
import type { Locale } from "@/lib/i18n";

export function AddToCartButton({ product, locale = "en" }: { product: Omit<CartItem, "quantity">; locale?: Locale }) {
  const es = locale === "es";
  const [added, setAdded] = useState(false);
  function add() {
    try {
      const current: CartItem[] = JSON.parse(localStorage.getItem("nexcon_cart_v1") || "[]");
      const found = current.find(item => item.productId === product.productId);
      if (found) found.quantity = Math.min(10, found.quantity + 1);
      else current.push({ ...product, quantity: 1 });
      localStorage.setItem("nexcon_cart_v1", JSON.stringify(current));
      window.dispatchEvent(new Event("nexcon-cart-updated"));
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1400);
    } catch {
      setAdded(false);
    }
  }
  return <button onClick={add} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-200 hover:bg-cyan-400/20">
    {added ? <><Check size={16}/> {es ? "Agregado al carrito" : "Added to cart"}</> : <><ShoppingCart size={16}/> {es ? "Agregar al carrito" : "Add to cart"}</>}
  </button>;
}
