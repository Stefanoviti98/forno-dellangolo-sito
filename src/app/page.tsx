import Hero from "@/components/Hero";
import ImageTextRow from "@/components/ImageTextRow";
import ProductGrid from "@/components/ProductGrid";
import QuoteBlock from "@/components/QuoteBlock";
import VideoSection from "@/components/VideoSection";
import CtaBand from "@/components/CtaBand";

export default function Home() {
  return (
    <>
      <Hero
        image="/images/hero-valentina-panettoni.jpg"
        alt="Valentina con una produzione di panettoni artigianali a Il Forno dell'Angolo"
        eyebrow="PANIFICIO & BAKERY"
        title="Lavorazioni artigianali con maestria, impasti lievitati con pazienza."
        subtitle="Consistenze perfette, profumi avvolgenti. Questa è la nostra colazione — e la nostra idea di panificio."
      />

      <ImageTextRow
        image="/images/interior-tavoli.jpg"
        alt="L'interno de Il Forno dell'Angolo, banco pasticceria e sala"
        eyebrow="LA NOSTRA STORIA"
        title="Da panificio a bakery"
      >
        <p>
          Nasciamo come panificio, ma i nostri prodotti non avevano la
          giusta visibilità. Nel 2021 abbiamo rinnovato, aggiungendo
          l&apos;angolo bar: da lì è nata la bakery che siamo oggi, un luogo
          dove pane, pasticceria e caffetteria condividono la stessa cura
          artigianale.
        </p>
        <p>
          Oltre trent&apos;anni di esperienza tra mani in pasta, studio
          continuo e passione per l&apos;arte bianca guidano ogni gesto: dal
          pane del mattino ai grandi lievitati, dalla pizza alla pala al
          caffè, fino a granite e gelati fatti come si faceva una volta.
        </p>
      </ImageTextRow>

      <ProductGrid />

      <QuoteBlock
        image="/images/process-formatura-collage.jpg"
        alt="Lavorazione a mano dell'impasto per il pane"
        eyebrow="IL NOSTRO MANIFESTO"
        quote="Non usiamo scorciatoie, non usiamo lievito di birra, né semilavorati o additivi. La nostra è una scelta radicale: ogni singolo lievitato è realizzato esclusivamente con pasta madre viva."
      />

      <VideoSection eyebrow="DIETRO LE QUINTE" title="Un momento del nostro laboratorio">
        <p>
          Un piccolo sguardo su come nascono i nostri lievitati, tra impasti,
          attesa e gesti ripetuti ogni giorno con la stessa cura.
        </p>
      </VideoSection>

      <ImageTextRow
        image="/images/team-valentina-salvatore.jpg"
        alt="Valentina e Salvatore, Il Forno dell'Angolo"
        reverse
        eyebrow="CHI SIAMO"
        title="Valentina e Salvatore"
      >
        <p>
          Il nostro percorso nasce nel cuore della produzione artigianale,
          dove la cura per le materie prime e il rispetto dei tempi
          biologici sono una regola di vita, non una scelta. Oggi portiamo
          questa filosofia in ogni prodotto che esce dal nostro forno.
        </p>
      </ImageTextRow>

      <CtaBand
        eyebrow="PRENOTAZIONI"
        title="I grandi lievitati si prenotano"
        subtitle="Realizzati in quantità limitata, nel rispetto dei tempi lenti della pasta madre. Ogni produzione viene sfornata ed evasa su prenotazione, per garantire la massima freschezza sulla tua tavola."
        ctaLabel="CONTATTACI"
        ctaHref="/contatti"
      />
    </>
  );
}
