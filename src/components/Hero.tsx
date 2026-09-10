import Image from "next/image";

export default function Hero({
  image,
  alt,
  eyebrow,
  title,
  subtitle,
  height = "large",
}: {
  image: string;
  alt: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  height?: "large" | "medium";
}) {
  return (
    <section
      className={`relative w-full overflow-hidden ${
        height === "large"
          ? "h-[70vh] sm:h-[80vh] lg:h-[92vh] min-h-[480px]"
          : "h-[50vh] sm:h-[58vh] min-h-[380px]"
      }`}
    >
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

      <div className="relative z-10 h-full flex flex-col justify-end px-6 lg:px-10 pb-16 lg:pb-24">
        <div className="mx-auto w-full max-w-7xl">
          {eyebrow && (
            <p className="text-xs tracking-wide-cap text-accent-soft mb-4 [text-shadow:0_1px_3px_rgba(0,0,0,0.9),0_2px_16px_rgba(0,0,0,0.8)]">
              {eyebrow}
            </p>
          )}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-light text-[#f8f4ec] max-w-3xl text-balance [text-shadow:0_2px_4px_rgba(0,0,0,0.9),0_4px_28px_rgba(0,0,0,0.8)]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 text-base sm:text-lg text-[#d9d0c2] max-w-xl leading-relaxed [text-shadow:0_1px_3px_rgba(0,0,0,0.9),0_2px_16px_rgba(0,0,0,0.8)]">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
