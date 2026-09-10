import Link from "next/link";

export default function CtaBand({
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  ctaLabel: string;
  ctaHref: string;
}) {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-4xl px-6 lg:px-10 py-24 lg:py-32 text-center">
        {eyebrow && (
          <p className="text-xs tracking-wide-cap text-accent mb-6">
            {eyebrow}
          </p>
        )}
        <h2 className="font-serif text-3xl lg:text-5xl font-light mb-6 text-balance">
          {title}
        </h2>
        {subtitle && (
          <p className="text-muted mb-10 max-w-xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
        <Link
          href={ctaHref}
          className="inline-block border border-accent text-accent px-8 py-3 text-sm tracking-wide-cap hover:bg-accent hover:text-[#17140f] transition-colors"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
