export default function VideoSection({
  eyebrow,
  title,
  children,
  src = "/videos/laboratorio.mp4",
}: {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  src?: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
        <div className="relative mx-auto w-full max-w-sm aspect-[9/16] overflow-hidden rounded-sm shadow-xl">
          <video
            src={src}
            autoPlay
            muted
            loop
            playsInline
            controls
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          {eyebrow && (
            <p className="text-xs tracking-wide-cap text-accent mb-4">
              {eyebrow}
            </p>
          )}
          <h2 className="font-serif text-3xl lg:text-4xl font-light mb-6 text-balance">
            {title}
          </h2>
          <div className="text-muted leading-relaxed space-y-4 text-[15px] lg:text-base">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
