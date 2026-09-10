import Link from "next/link";
import { business, nav } from "@/lib/content";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 grid gap-12 md:grid-cols-3">
        <div>
          <div className="mb-3">
            <Logo size="lg" />
          </div>
          <p className="text-sm text-muted leading-relaxed max-w-xs">
            {business.foundedNote}
          </p>
        </div>

        <div>
          <p className="text-xs tracking-wide-cap text-accent mb-4">MENU</p>
          <ul className="space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-muted hover:text-foreground transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs tracking-wide-cap text-accent mb-4">CONTATTI</p>
          <ul className="space-y-2 text-sm text-muted">
            <li>{business.address}</li>
            <li>
              <a href={`tel:${business.phone.replace(/\s/g, "")}`} className="hover:text-foreground transition-colors">
                {business.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className="hover:text-foreground transition-colors">
                {business.email}
              </a>
            </li>
            {business.hours.map((h) => (
              <li key={h.day}>
                {h.day}: {h.time}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border py-6 flex flex-col items-center gap-1">
        <p className="text-center text-xs text-muted/70">
          © {new Date().getFullYear()} Il Forno dell&apos;Angolo — {business.piva}
        </p>
        <p className="text-center text-xs text-muted/70">
          Sito web realizzato da{" "}
          <span className="text-muted">Siti Per Tutti</span>
        </p>
      </div>
    </footer>
  );
}
