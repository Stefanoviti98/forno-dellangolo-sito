"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/lib/CartContext";

export default function SuccessoPage() {
  const { clear } = useCart();

  useEffect(() => {
    clear();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="mx-auto max-w-2xl px-6 lg:px-10 py-32 text-center">
      <p className="text-xs tracking-wide-cap text-accent mb-6">
        ORDINE CONFERMATO
      </p>
      <h1 className="font-serif text-3xl lg:text-4xl mb-6">
        Grazie per il tuo ordine!
      </h1>
      <p className="text-muted leading-relaxed mb-10">
        Abbiamo ricevuto il pagamento con successo. Prepareremo i tuoi
        biscotti con cura e ti contatteremo per la spedizione.
      </p>
      <Link
        href="/"
        className="inline-block border border-accent text-accent px-8 py-3 text-sm tracking-wide-cap hover:bg-accent hover:text-[#fbf6ec] transition-colors"
      >
        TORNA ALLA HOME
      </Link>
    </section>
  );
}
