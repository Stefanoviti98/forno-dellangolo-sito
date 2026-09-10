export default function PillarList({
  title,
  items,
}: {
  title?: string;
  items: string[];
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16 lg:py-24">
      {title && (
        <p className="text-xs tracking-wide-cap text-accent mb-10 text-center">
          {title}
        </p>
      )}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
        {items.map((item, i) => (
          <div
            key={i}
            className="bg-background p-8 flex items-center justify-center text-center"
          >
            <p className="text-sm lg:text-[15px] text-foreground/90 leading-relaxed">
              {item}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
