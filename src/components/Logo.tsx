export default function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const scale = size === "lg" ? "text-lg" : "text-sm";
  const scaleBold = size === "lg" ? "text-2xl" : "text-lg";

  return (
    <span className="leading-none">
      <span className={`block font-serif italic text-accent ${scale}`}>
        il forno
      </span>
      <span
        className={`block font-condensed font-bold uppercase tracking-wide text-accent -mt-1 ${scaleBold}`}
      >
        dell&apos;angolo
      </span>
    </span>
  );
}
