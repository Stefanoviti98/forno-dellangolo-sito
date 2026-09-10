import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ImageTextRow from "@/components/ImageTextRow";
import PillarList from "@/components/PillarList";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Pizza alla pala — Il Forno dell'Angolo",
  description:
    "Leggerezza, croccantezza e ricerca degli ingredienti di stagione. Alveolatura sviluppata, idratazione e maturazione bilanciate.",
};

export default function PizzaPage() {
  return (
    <>
      <Hero
        image="/images/pizza-pala-mortadella.jpg"
        alt="Pizza alla pala con mortadella, burrata e pistacchio"
        eyebrow="PIZZA ALLA PALA"
        title="Un organismo vivo, non un semplice cibo."
        height="medium"
      />

      <ImageTextRow
        image="/images/pizza-pala-mortadella.jpg"
        alt="Dettaglio della pizza alla pala, alveolatura e ingredienti"
        eyebrow="LA PIZZA COME LA VEDIAMO NOI"
        title="Leggerezza, croccantezza, ricerca"
      >
        <p>
          Per noi la pizza non è un semplice cibo, ma un organismo vivo. La
          nostra idea di pizza alla pala si fonda su tre pilastri:
          leggerezza, croccantezza e ricerca degli ingredienti di stagione.
        </p>
        <p>
          Non cerchiamo scorciatoie industriali; crediamo in un prodotto
          moderno che valorizza la tradizione attraverso un&apos;alveolatura
          sviluppata e un corretto bilanciamento tra idratazione e
          maturazione.
        </p>
      </ImageTextRow>

      <PillarList
        title="LA MATERIA PRIMA"
        items={[
          "Farine di tipo 0, integrali o di orzo",
          "Glutine forte ed elastico per alte idratazioni",
          "Profumi del grano intatti",
          "Ingredienti di stagione, senza scorciatoie",
        ]}
      />

      <CtaBand
        title="Assaggiala in negozio"
        subtitle="La nostra pizza alla pala viene preparata fresca ogni giorno, con farciture stagionali."
        ctaLabel="DOVE SIAMO"
        ctaHref="/contatti"
      />
    </>
  );
}
