import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Negozio — Il Forno dell'Angolo",
  description:
    "Biscotti artigianali siciliani, venduti al kg e spediti a domicilio.",
};

export default function NegozioPage() {
  return (
    <>
      <Hero
        image="/images/biscotti-regina.jpg"
        alt="Biscotti artigianali confezionati, pronti per la spedizione"
        eyebrow="NEGOZIO ONLINE"
        title="I nostri biscotti, a casa tua."
        subtitle="Venduti al kg, ordine minimo 1 kg. Spediamo in tutta Italia."
        height="medium"
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
