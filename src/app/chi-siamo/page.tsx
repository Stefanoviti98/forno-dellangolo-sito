import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ImageTextRow from "@/components/ImageTextRow";
import Gallery from "@/components/Gallery";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Chi siamo — Il Forno dell'Angolo",
  description:
    "Valentina e Salvatore, oltre trent'anni di esperienza tra mani in pasta, studio continuo e passione per l'arte bianca.",
};

export default function ChiSiamoPage() {
  return (
    <>
      <Hero
        image="/images/team-valentina-salvatore.jpg"
        alt="Valentina e Salvatore nel laboratorio de Il Forno dell'Angolo"
        eyebrow="CHI SIAMO"
        title="Valentina e Salvatore"
        subtitle="Il Forno dell'Angolo"
        height="medium"
      />

      <ImageTextRow
        image="/images/panettone-incarto.jpg"
        alt="Panettoni artigianali confezionati a mano"
        title="Oltre trent'anni di arte bianca"
      >
        <p>
          Oltre trent&apos;anni di esperienza tra mani in pasta, studio
          continuo e passione per l&apos;arte bianca. Il nostro percorso
          nasce nel cuore della produzione artigianale, dove la cura per le
          materie prime e il rispetto dei tempi biologici sono una regola
          di vita, non una scelta.
        </p>
        <p>
          Oggi portiamo questa filosofia in ogni prodotto che esce dal
          nostro forno, guidando chi ci sceglie alla scoperta della pizza
          alla pala, del pane e dei grandi lievitati, trasformando la
          teoria scientifica in sensibilità manuale.
        </p>
      </ImageTextRow>

      <ImageTextRow
        image="/images/process-impasto-canditi.jpg"
        alt="Lavorazione a mano dell'impasto con canditi"
        reverse
        eyebrow="IL NOSTRO LAVORO"
        title="Gesti che si ripetono, sempre uguali e sempre diversi"
      >
        <p>
          Un ingrediente vivo come la pasta madre non si comanda, si
          ascolta. Lavorarci ogni giorno significa legarsi a un ritmo
          antico, fatto di attesa, rispetto e gesti quotidiani — dalla
          formatura del pane alla cura di ogni singolo panettone.
        </p>
      </ImageTextRow>

      <Gallery
        images={[
          { src: "/images/process-formatura-collage.jpg", alt: "Formatura a mano dell'impasto", tall: true },
          { src: "/images/process-impasto-cioccolato.jpg", alt: "Lavorazione dell'impasto con cioccolato" },
          { src: "/images/panettone-misurazione.jpg", alt: "Controllo qualità di un panettone" },
          { src: "/images/pane-mollica.jpg", alt: "Mollica di pane fresco" },
        ]}
      />

      <CtaBand
        title="Vieni a conoscerci"
        subtitle="Ti aspettiamo nel nostro laboratorio-bottega, tra il profumo del pane appena sfornato e quello del caffè."
        ctaLabel="DOVE SIAMO"
        ctaHref="/contatti"
      />
    </>
  );
}
