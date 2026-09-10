import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ImageTextRow from "@/components/ImageTextRow";
import PillarList from "@/components/PillarList";
import Gallery from "@/components/Gallery";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Pane d'autore — Il Forno dell'Angolo",
  description:
    "Pagnotte rustiche, baguette di tumminia e pani speciali. Fermentazioni lente, lievito madre, farine nobili.",
};

export default function PanePage() {
  return (
    <>
      <Hero
        image="/images/pane-alveolatura-macro.jpg"
        alt="Alveolatura di pane a lievitazione naturale"
        eyebrow="PANE D'AUTORE"
        title="Il cuore della nostra filosofia."
        subtitle="Legato al ricordo, alla famiglia, al territorio."
        height="medium"
      />

      <ImageTextRow
        image="/images/pane-pagnotte-tagliate.jpg"
        alt="Pagnotte di pane rustico tagliate"
        eyebrow="LA NOSTRA IDEA DI PANE"
        title="Pagnotte rustiche, baguette di tumminia, pani speciali"
      >
        <p>
          Il pane rappresenta il cuore della filosofia del nostro locale.
          Ogni pagnotta nasce da fermentazioni lente, dall&apos;uso del
          lievito madre e da farine nobili, seguendo i gesti della
          tradizione antica.
        </p>
        <p>
          Nessuna scorciatoia: solo tempo, ascolto dell&apos;impasto e
          rispetto dei tempi biologici della lievitazione naturale.
        </p>
      </ImageTextRow>

      <PillarList
        title="I NOSTRI PUNTI DI FORZA"
        items={[
          "Fermentazioni lente",
          "Lievito madre vivo",
          "Farine nobili",
          "Gesti della tradizione antica",
        ]}
      />

      <Gallery
        images={[
          { src: "/images/pane-mollica.jpg", alt: "Mollica di pane a lievitazione naturale", tall: true },
          { src: "/images/pane-alveolatura-1.jpg", alt: "Pane con alveolatura irregolare" },
          { src: "/images/pane-pagnotte-rustiche.jpg", alt: "Pagnotte di pane rustico" },
          { src: "/images/pane-baguette-assortimento.jpg", alt: "Baguette e pagnotte artigianali" },
        ]}
      />

      <CtaBand
        title="Pane fresco, ogni giorno"
        subtitle="Vieni a trovarci in negozio: pagnotte, baguette di tumminia e pani speciali sfornati con cura ogni giorno."
        ctaLabel="DOVE SIAMO"
        ctaHref="/contatti"
      />
    </>
  );
}
