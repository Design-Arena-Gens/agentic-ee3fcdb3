import Link from "next/link";

const links = [
  { href: "#collective", label: "Collective" },
  { href: "#integration", label: "AI Routing" },
  { href: "#evolution", label: "Evolution" },
  { href: "#analytics", label: "Analytics" },
  { href: "#launch", label: "Launch" }
];

export function Navbar() {
  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-6xl">
      <nav className="flex items-center justify-between rounded-full border border-white/10 bg-midnight/80 px-6 py-3 shadow-aurora backdrop-blur">
        <Link href="#" className="text-sm font-semibold uppercase tracking-[0.3em] text-white">
          GenieCode v3.0
        </Link>
        <div className="hidden items-center gap-6 text-sm text-white/60 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>
        <Link
          href="#launch"
          className="hidden rounded-full bg-gradient-to-r from-neon via-plasma to-aurora px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-midnight shadow-glow md:inline-flex"
        >
          Deploy
        </Link>
      </nav>
    </header>
  );
}
