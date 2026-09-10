"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart, resolveCartProducts } from "@/lib/CartContext";
import { formatEuro } from "@/lib/format";
import { SHIPPING_FLAT_RATE_CENTS } from "@/lib/products";

export default function CarrelloPage() {
  const { items, updateQuantity, removeItem, totalCents } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const cartProducts = resolveCartProducts(items);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Errore durante il pagamento");
      }
      window.location.href = data.url;
    } catch {
      setError(
        "Non è stato possibile avviare il pagamento. Riprova tra poco."
      );
      setLoading(false);
    }
  }

  if (cartProducts.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-6 lg:px-10 py-32 text-center">
        <h1 className="font-serif text-3xl mb-4">Il tuo carrello è vuoto</h1>
        <p className="text-muted mb-8">
          Dai un&apos;occhiata al nostro negozio per scoprire i biscotti
          artigianali disponibili.
        </p>
        <Link
          href="/negozio"
          className="inline-block border border-accent text-accent px-8 py-3 text-sm tracking-wide-cap hover:bg-accent hover:text-[#fbf6ec] transition-colors"
        >
          VAI AL NEGOZIO
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-6 lg:px-10 py-16 lg:py-24">
      <h1 className="font-serif text-3xl lg:text-4xl mb-10">Il tuo carrello</h1>

      <div className="divide-y divide-border border-t border-b border-border">
        {cartProducts.map(({ product, quantity }) => (
          <div key={product.id} className="py-6 flex items-center gap-4">
            <div className="relative w-20 h-20 shrink-0 overflow-hidden rounded-sm">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-serif text-lg">{product.name}</p>
              <p className="text-sm text-muted">
                {formatEuro(product.pricePerKgCents)} / kg
              </p>
            </div>
            <div className="flex items-center border border-border rounded-sm">
              <button
                type="button"
                onClick={() =>
                  updateQuantity(product.id, quantity - 1)
                }
                className="w-9 h-9 flex items-center justify-center hover:text-accent transition-colors"
                aria-label="Diminuisci quantità"
              >
                −
              </button>
              <span className="w-10 text-center text-sm tabular-nums">
                {quantity} kg
              </span>
              <button
                type="button"
                onClick={() => updateQuantity(product.id, quantity + 1)}
                className="w-9 h-9 flex items-center justify-center hover:text-accent transition-colors"
                aria-label="Aumenta quantità"
              >
                +
              </button>
            </div>
            <p className="w-20 text-right text-sm">
              {formatEuro(product.pricePerKgCents * quantity)}
            </p>
            <button
              type="button"
              onClick={() => removeItem(product.id)}
              className="text-muted hover:text-accent transition-colors text-sm"
              aria-label={`Rimuovi ${product.name}`}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 space-y-2 text-sm">
        <div className="flex justify-between text-muted">
          <span>Subtotale</span>
          <span>{formatEuro(totalCents)}</span>
        </div>
        <div className="flex justify-between text-muted">
          <span>Spedizione</span>
          <span>{formatEuro(SHIPPING_FLAT_RATE_CENTS)}</span>
        </div>
        <div className="flex justify-between text-lg font-medium pt-2 border-t border-border">
          <span>Totale</span>
          <span>{formatEuro(totalCents + SHIPPING_FLAT_RATE_CENTS)}</span>
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-red-700">{error}</p>}

      <button
        type="button"
        onClick={handleCheckout}
        disabled={loading}
        className="mt-8 w-full border border-accent bg-accent text-[#fbf6ec] py-4 text-sm tracking-wide-cap hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        {loading ? "ATTENDI…" : "VAI AL PAGAMENTO"}
      </button>
    </section>
  );
}
