"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/CartContext";
import { formatEuro } from "@/lib/format";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(product.minQuantity);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(product.id, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="flex flex-col">
      <div className="relative aspect-square overflow-hidden rounded-sm mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
      <h3 className="font-serif text-xl mb-1">{product.name}</h3>
      <p className="text-sm text-muted leading-relaxed mb-3">
        {product.description}
      </p>
      <p className="text-accent font-medium mb-4">
        {formatEuro(product.pricePerKgCents)} / kg
      </p>

      <div className="mt-auto flex items-center gap-3">
        <div className="flex items-center border border-border rounded-sm">
          <button
            type="button"
            onClick={() =>
              setQuantity((q) => Math.max(product.minQuantity, q - 1))
            }
            className="w-9 h-9 flex items-center justify-center text-foreground hover:text-accent transition-colors"
            aria-label="Diminuisci quantità"
          >
            −
          </button>
          <span className="w-10 text-center text-sm tabular-nums">
            {quantity} kg
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="w-9 h-9 flex items-center justify-center text-foreground hover:text-accent transition-colors"
            aria-label="Aumenta quantità"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="flex-1 border border-accent text-accent text-xs tracking-wide-cap py-2.5 hover:bg-accent hover:text-[#fbf6ec] transition-colors"
        >
          {added ? "AGGIUNTO ✓" : "AGGIUNGI"}
        </button>
      </div>
    </div>
  );
}
