import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ImageTextRow from "@/components/ImageTextRow";
import PillarList from "@/components/PillarList";
import Gallery from "@/components/Gallery";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Caffetteria & Colazione — Il Forno dell'Angolo",
  description:
    "Un'esperienza sensoriale pensata come invito alla lentezza, alla condivisione e al piacere autentico. Chicchi selezionati, tostature su misura.",
};

export default function CaffePage() {
  return (
    <>
      <Hero
        image="/images/caffe-latteart-1.jpg"
        alt="Cappuccino con latte art servito al banco"
        eyebrow="CAFFETTERIA"
        title="Un invito alla lentezza e alla condivisione."
        height="medium"
      />

      <ImageTextRow
        image="/images/caffe-schiuma-versata.jpg"
        alt="Schiuma di latte versata su caffè espresso"
        eyebrow="IL NOSTRO CAFFÈ"
        title="Un'esperienza sensoriale"
      >
        <p>
          Il caffè, per noi, è un&apos;esperienza sensoriale pensata come
          invito alla lentezza, alla condivisione e al piacere autentico.
        </p>
        <p>
          Chicchi selezionati con cura, tostature su misura e miscele
          studiate per evocare viaggi lontani, da gustare al banco o seduti
          al tavolo, in compagnia.
        </p>
      </ImageTextRow>

      <PillarList
        title="I NOSTRI PUNTI DI FORZA"
        items={[
          "Chicchi selezionati con cura",
          "Tostature su misura",
          "Miscele studiate",
          "Un invito al piacere autentico",
        ]}
      />

      <ImageTextRow
        image="/images/vetrina-brioche.jpg"
        alt="Vetrina di brioche e pasticceria fresca"
        reverse
        eyebrow="LA COLAZIONE"
        title="Lavorazioni artigianali con maestria"
      >
        <p>
          Impasti lievitati con pazienza, consistenze perfette e profumi
          avvolgenti: questa è la nostra colazione, preparata ogni mattina
          con la stessa cura che dedichiamo al pane e ai grandi lievitati.
        </p>
      </ImageTextRow>

      <Gallery
        images={[
          { src: "/images/caffe-latteart-2.jpg", alt: "Cappuccino con latte art", tall: true },
          { src: "/images/vetrina-brioche.jpg", alt: "Vetrina di brioche e cornetti" },
          { src: "/images/interior-vetrina.jpg", alt: "Banco pasticceria del locale" },
          { src: "/images/interior-tavoli.jpg", alt: "Sala interna con tavoli" },
        ]}
      />

      <CtaBand
        title="Ti aspettiamo per colazione"
        subtitle="Caffè, cornetti e lievitati freschi ogni mattina, da gustare al banco o in sala."
        ctaLabel="DOVE SIAMO"
        ctaHref="/contatti"
      />
    </>
  );
}
