import Image from "next/image";

export default function Gallery({
  images,
}: {
  images: { src: string; alt: string; tall?: boolean }[];
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-20 lg:pb-28">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {images.map((img, i) => (
          <div
            key={i}
            className={`relative overflow-hidden rounded-sm ${
              img.tall ? "row-span-2 aspect-[3/4.4]" : "aspect-[3/4]"
            } ${i === 0 ? "col-span-2 row-span-2 aspect-[4/3] lg:aspect-[3/4.4]" : ""}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
