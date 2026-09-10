import Image from "next/image";
import type { ReactNode } from "react";

export default function ImageTextRow({
  image,
  alt,
  reverse = false,
  eyebrow,
  title,
  children,
}: {
  image: string;
  alt: string;
  reverse?: boolean;
  eyebrow?: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
      <div
        className={`grid lg:grid-cols-2 gap-10 lg:gap-20 items-center ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div className="relative w-full aspect-[4/5] overflow-hidden rounded-sm">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          {eyebrow && (
            <p className="text-xs tracking-wide-cap text-accent mb-4">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="font-serif text-3xl lg:text-4xl font-light mb-6 text-balance">
              {title}
            </h2>
          )}
          <div className="text-muted leading-relaxed space-y-4 text-[15px] lg:text-base">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
