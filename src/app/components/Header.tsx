import Link from "next/link";
import MobileMenu from "./MobileMenu";

const nav = [
  { href: "#sobre", label: "Sobre" },
  { href: "#skills", label: "Skills" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[rgb(var(--border))] bg-[rgba(10,10,10,0.75)] backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="font-semibold tracking-tight">
          <span className="text-[rgb(var(--fg))]">Rafael</span>
          <span className="text-[rgba(var(--green),0.95)]">.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm text-[rgb(var(--muted))]">
          {nav.map((i) => (
            <a
              key={i.href}
              href={i.href}
              className="hover:text-[rgba(var(--green),0.95)] transition-colors"
            >
              {i.label}
            </a>
          ))}
        </nav>

        <a
          href="#contato"
          className="hidden md:inline-flex items-center rounded-2xl border border-white/20 bg-black/30 px-4 py-2 text-sm text-white/90 backdrop-blur hover:border-white/30"
        >
          Vamos conversar
        </a>

        {/* Mobile */}
        <MobileMenu />
      </div>
    </header>
  );
}
