import type { Metadata } from "next";
import Hero from "@/components/Hero";
import { business } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contatti — Il Forno dell'Angolo",
  description: "Dove siamo, orari e contatti de Il Forno dell'Angolo.",
};

export default function ContattiPage() {
  return (
    <>
      <Hero
        image="/images/interior-hero.jpg"
        alt="Ingresso e banco de Il Forno dell'Angolo"
        eyebrow="CONTATTI"
        title="Vieni a trovarci"
        height="medium"
      />

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <p className="text-xs tracking-wide-cap text-accent mb-4">
              INDIRIZZO
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                business.address
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground/90 leading-relaxed hover:text-accent transition-colors underline decoration-border underline-offset-4"
            >
              {business.address}
            </a>
          </div>

          <div>
            <p className="text-xs tracking-wide-cap text-accent mb-4">
              ORARI
            </p>
            <ul className="space-y-1">
              {business.hours.map((h) => (
                <li key={h.day} className="text-foreground/90 leading-relaxed">
                  {h.day}: {h.time}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs tracking-wide-cap text-accent mb-4">
              CONTATTI
            </p>
            <ul className="space-y-1 text-foreground/90 leading-relaxed">
              <li>
                <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="hover:text-accent transition-colors">
                  {business.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${business.email}`} className="hover:text-accent transition-colors">
                  {business.email}
                </a>
              </li>
              <li>{business.instagram}</li>
              <li>{business.facebook}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-16 border-t border-border">
          <p className="text-xs tracking-wide-cap text-accent mb-4">
            PRENOTAZIONI GRANDI LIEVITATI
          </p>
          <p className="text-foreground/90 leading-relaxed max-w-2xl">
            Panettoni, colombe e lievitati d&apos;autore vengono realizzati
            in quantità limitata e sfornati su prenotazione. Contattaci per
            telefono, email o social per prenotare il tuo.
          </p>
        </div>
      </section>
    </>
  );
}
