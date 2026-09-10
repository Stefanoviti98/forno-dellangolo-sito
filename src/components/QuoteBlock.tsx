import Image from "next/image";

export default function QuoteBlock({
  image,
  alt,
  eyebrow,
  quote,
}: {
  image: string;
  alt: string;
  eyebrow?: string;
  quote: string;
}) {
  return (
    <section className="relative w-full py-28 lg:py-40 overflow-hidden">
      <Image
        src={image}
        alt={alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-10 text-center">
        {eyebrow && (
          <p className="text-xs tracking-wide-cap text-accent-soft mb-8">
            {eyebrow}
          </p>
        )}
        <p className="font-serif italic text-2xl sm:text-3xl lg:text-4xl font-light leading-snug text-balance text-[#f8f4ec]">
          {quote}
        </p>
      </div>
    </section>
  );
}
