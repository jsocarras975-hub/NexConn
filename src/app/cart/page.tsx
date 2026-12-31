import { CartPage } from "@/components/cart-page";

export default function Cart() {
  return (
    <main className="container section">
      <p className="eyebrow">Store</p>
      <h1 className="mt-3 mb-8 text-3xl font-semibold">Your cart.</h1>
      <CartPage locale="en" />
    </main>
  );
}
