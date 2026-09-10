import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ImageTextRow from "@/components/ImageTextRow";
import PillarList from "@/components/PillarList";
import Gallery from "@/components/Gallery";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Granite e Gelati Artigianali — Il Forno dell'Angolo",
  description:
    "La stessa ossessione per la purezza che mettiamo nei lievitati la ritroviamo nella nostra gelateria. Solo materie prime pure, nessun semilavorato.",
};

export default function GelateriaPage() {
  return (
    <>
      <Hero
        image="/images/granita-mandorla-brioche.jpg"
        alt="Granita di mandorla con brioche col tuppo"
        eyebrow="GRANITE E GELATI ARTIGIANALI"
        title="La stessa ossessione per la purezza."
        height="medium"
      />

      <section className="mx-auto max-w-3xl px-6 lg:px-10 py-20 lg:py-24 text-center">
        <p className="text-lg lg:text-xl text-foreground/90 leading-relaxed text-balance">
          Per noi fare gelato e granita non significa sciogliere basi
          industriali o semilavorati pronti, ma lavorare le materie prime
          dal loro stato puro.
        </p>
      </section>

      <ImageTextRow
        image="/images/granita-fico.jpg"
        alt="Granita di fico servita con fichi freschi"
        eyebrow="GRANITE TRADIZIONALI"
        title="Solo acqua, zucchero e ingredienti veri"
      >
        <p>
          Dalla mandorla intera pelata e lavorata a freddo ai succhi di
          frutta fresca e di stagione. Nessun aroma artificiale, nessun
          colorante: solo la consistenza mantecata a regola d&apos;arte e il
          sapore autentico della nostra terra.
        </p>
      </ImageTextRow>

      <ImageTextRow
        image="/images/gelato-fragola.jpg"
        alt="Gelato artigianale alla fragola"
        reverse
        eyebrow="GELATO D'AUTORE"
        title="Ogni ingrediente, bilanciato da zero"
      >
        <p>
          Formuliamo le nostre ricette bilanciando ogni singolo ingrediente
          da zero. Utilizziamo solo latte fresco, panna di qualità e
          addensanti 100% naturali. Il risultato è un gelato denso, pulito
          al palato, che non appesantisce e lascia emergere la vera essenza
          della materia prima.
        </p>
      </ImageTextRow>

      <PillarList
        items={[
          "Mandorla pelata, lavorata a freddo",
          "Succhi di frutta fresca e di stagione",
          "Latte fresco e panna di qualità",
          "Addensanti 100% naturali",
        ]}
      />

      <Gallery
        images={[
          { src: "/images/granita-mandorla-brioche.jpg", alt: "Granita di mandorla con brioche", tall: true },
          { src: "/images/granita-fico.jpg", alt: "Granita di fico" },
          { src: "/images/gelato-fragola.jpg", alt: "Gelato artigianale alla fragola" },
          { src: "/images/vetrina-brioche.jpg", alt: "Brioche col tuppo" },
        ]}
      />

      <CtaBand
        title="Il gusto autentico della nostra terra"
        subtitle="Granite e gelati preparati ogni giorno, con la stessa cura artigianale dei nostri lievitati."
        ctaLabel="DOVE SIAMO"
        ctaHref="/contatti"
      />
    </>
  );
}
