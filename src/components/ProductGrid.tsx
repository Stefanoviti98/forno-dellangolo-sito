import Image from "next/image";
import Link from "next/link";

const items = [
  {
    href: "/pane",
    label: "Pane",
    text: "Fermentazioni lente, lievito madre, farine nobili.",
    image: "/images/pane-alveolatura-macro.jpg",
  },
  {
    href: "/pizza",
    label: "Pizza alla pala",
    text: "Leggerezza, croccantezza, ingredienti di stagione.",
    image: "/images/pizza-pala-mortadella.jpg",
  },
  {
    href: "/lievitati",
    label: "Grandi lievitati",
    text: "Panettoni e colombe. Solo pasta madre, nient'altro.",
    image: "/images/panettone-festa.jpg",
  },
  {
    href: "/caffe",
    label: "Caffetteria",
    text: "Chicchi selezionati, tostature su misura.",
    image: "/images/caffe-latteart-1.jpg",
  },
  {
    href: "/gelateria",
    label: "Gelateria",
    text: "Granite e gelati d'autore, dalla materia prima pura.",
    image: "/images/granita-mandorla-brioche.jpg",
  },
];

export default function ProductGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
      <p className="text-xs tracking-wide-cap text-accent mb-4 text-center">
        LE NOSTRE LAVORAZIONI
      </p>
      <h2 className="font-serif text-3xl lg:text-4xl font-light text-center mb-16 text-balance">
        Ogni prodotto, un gesto quotidiano
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group relative aspect-[3/4] overflow-hidden rounded-sm block"
          >
            <Image
              src={item.image}
              alt={item.label}
              fill
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h3 className="font-serif text-xl text-[#f8f4ec] mb-2">
                {item.label}
              </h3>
              <p className="text-sm text-[#d9d0c2] leading-relaxed">{item.text}</p>
              <span className="inline-block mt-4 text-xs tracking-wide-cap text-accent-soft group-hover:translate-x-1 transition-transform">
                SCOPRI →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
