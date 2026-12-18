import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ImageTextRow from "@/components/ImageTextRow";
import QuoteBlock from "@/components/QuoteBlock";
import Gallery from "@/components/Gallery";
import CtaBand from "@/components/CtaBand";
import VideoSection from "@/components/VideoSection";

export const metadata: Metadata = {
  title: "Grandi Lievitati — Il Forno dell'Angolo",
  description:
    "Panettoni e grandi lievitati realizzati esclusivamente con pasta madre viva. Oltre 48 ore di lavorazione lenta, in quantità limitata e su prenotazione.",
};

export default function LievitatiPage() {
  return (
    <>
      <Hero
        image="/images/panettone-fetta.jpg"
        alt="Panettone artigianale tagliato, alveolatura e canditi"
        eyebrow="GRANDI LIEVITATI"
        title="Un'ossessione chiamata lievito madre."
        height="medium"
      />

      <section className="mx-auto max-w-3xl px-6 lg:px-10 py-20 lg:py-28 text-center">
        <p className="text-xs tracking-wide-cap text-accent mb-8">
          IL NOSTRO MANIFESTO — SOLO PASTA MADRE
        </p>
        <p className="font-serif text-2xl lg:text-3xl font-light leading-relaxed text-balance mb-8">
          Non usiamo scorciatoie, non usiamo lievito di birra, né
          semilavorati o additivi. La nostra è una scelta radicale, quasi
          ostinata: realizzare ogni singolo lievitato esclusivamente con
          pasta madre viva.
        </p>
        <p className="text-muted leading-relaxed">
          Un ingrediente vivo non si comanda, si ascolta. Ha il suo
          carattere, risente del clima, della farina, dell&apos;umidità.
          Lavorare solo con la pasta madre significa legarsi a un ritmo
          antico, fatto di attesa, rispetto e gesti quotidiani che si
          ripetono sempre uguali e sempre diversi.
        </p>
      </section>

      <ImageTextRow
        image="/images/panettone-misurazione.jpg"
        alt="Controllo qualità di un panettone artigianale"
        eyebrow="OLTRE 48 ORE DI LAVORO"
        title="Non si produce, si accudisce"
      >
        <p>
          Un panettone o un lievitato d&apos;autore non si produce, si
          accudisce. Dietro la morbidezza e i profumi di ogni nostra
          creazione ci sono oltre 48 ore di lavorazione lenta.
        </p>
        <p>
          Scegliere la vera fermentazione naturale non è una moda, è una
          garanzia di eccellenza per chi assaggia.
        </p>
      </ImageTextRow>

      <QuoteBlock
        image="/images/panettone-proofing-produzione.jpg"
        alt="Panettoni in lievitazione, produzione artigianale"
        quote="Quando apri un nostro panettone, non stai solo tagliando un dolce. Stai condividendo il frutto di giorni di lavoro, di notti passate a controllare la lievitazione e di un rispetto profondo per l'arte bianca. Nient'altro che farina, burro, uova, tempo e la nostra pasta madre."
      />

      <section className="mx-auto max-w-3xl px-6 lg:px-10 py-20 lg:py-24 text-center">
        <p className="text-xs tracking-wide-cap text-accent mb-6">
          PRODUZIONE LIMITATA
        </p>
        <p className="text-lg lg:text-xl text-foreground/90 leading-relaxed text-balance">
          I nostri grandi lievitati sono realizzati in quantità limitata,
          nel rispetto dei tempi lenti imposti dalla pasta madre. Per
          questo motivo, ogni produzione viene sfornata ed evasa su
          prenotazione, garantendo la massima freschezza direttamente sulla
          tua tavola.
        </p>
      </section>

      <Gallery
        images={[
          { src: "/images/panettone-spirito-siciliano-1.jpg", alt: "Panettoni Spirito Siciliano confezionati", tall: true },
          { src: "/images/panettone-scaffale-2025.jpg", alt: "Panettoni artigianali appena sfornati" },
          { src: "/images/panettone-glassa-bianca.jpg", alt: "Panettone con glassa e codette" },
          { src: "/images/panettone-regalo-nastro.jpg", alt: "Panettoni confezionati con nastro rosso" },
        ]}
      />

      <VideoSection
        src="/videos/panettone.mp4"
        eyebrow="MAESTRI IN FERMENTO"
        title="Un grande panettone nasce molto prima di Natale"
      >
        <p>
          Gli impasti prendono forma lentamente attraverso rinfreschi,
          lavorazioni e lunghe fermentazioni. Ogni passaggio ha il suo
          tempo, ogni ingrediente ha il suo ruolo, ogni gesto ha la sua
          importanza.
        </p>
        <p>
          Non ci sono scorciatoie, ma esperienza, sensibilità e tanta
          pazienza: è il nostro modo di rispettare la materia prima e
          lasciare che il tempo faccia la sua parte.
        </p>
      </VideoSection>

      <Gallery
        images={[
          { src: "/images/panettone-cioccolato-camino-natale.jpg", alt: "Panettone al cioccolato davanti al camino acceso", tall: true },
          { src: "/images/panettone-glassa-bianca-natale.jpg", alt: "Panettone con glassa bianca e codette tricolore, addobbi natalizi" },
          { src: "/images/panettone-classico-granella-natale.jpg", alt: "Panettone classico con granella di zucchero e mandorle" },
          { src: "/images/panettone-selezione-scatola-regalo.jpg", alt: "Selezione di panettoni con confezione regalo Il Forno dell'Angolo" },
        ]}
      />

      <CtaBand
        eyebrow="PRENOTA IL TUO"
        title="Prenota il tuo grande lievitato"
        subtitle="Panettoni, colombe e lievitati d'autore su prenotazione, sfornati freschi per te."
        ctaLabel="CONTATTACI"
        ctaHref="/contatti"
      />
    </>
  );
}
