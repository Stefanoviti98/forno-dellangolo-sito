import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pagamento annullato — Il Forno dell'Angolo",
};

export default function AnnullatoPage() {
  return (
    <section className="mx-auto max-w-2xl px-6 lg:px-10 py-32 text-center">
      <h1 className="font-serif text-3xl lg:text-4xl mb-6">
        Pagamento annullato
      </h1>
      <p className="text-muted leading-relaxed mb-10">
        Nessun addebito è stato effettuato. Il tuo carrello è ancora
        disponibile se vuoi completare l&apos;ordine.
      </p>
      <Link
        href="/carrello"
        className="inline-block border border-accent text-accent px-8 py-3 text-sm tracking-wide-cap hover:bg-accent hover:text-[#fbf6ec] transition-colors"
      >
        TORNA AL CARRELLO
      </Link>
    </section>
  );
}
