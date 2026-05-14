import Link from "next/link";

const navItems = [
  { href: "/guia", label: "Guia" },
  { href: "/padroes", label: "Padrões" },
  { href: "/#checklist", label: "Checklist" },
];

export function TopNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/25 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="group inline-flex items-baseline gap-3 outline-none"
        >
          <span className="font-display text-lg tracking-tight text-[color:var(--fg)]">
            Orquestra
          </span>
          <span className="hidden text-xs text-white/55 sm:block">
            agentes, ferramentas e coordenação
          </span>
          <span className="ml-2 hidden rounded-full border border-white/15 px-2 py-1 text-[11px] text-white/55 sm:inline-flex">
            Next.js
          </span>
          <span className="sr-only">Voltar para a página inicial</span>
        </Link>

        <nav className="flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cyan)]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full border border-white/15 px-3 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cyan)] md:inline-flex"
          >
            Docs
          </a>
        </nav>
      </div>
    </header>
  );
}

