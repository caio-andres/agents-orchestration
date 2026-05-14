import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <p className="font-display text-base tracking-tight">Orquestra</p>
          <p className="max-w-md text-sm text-white/60">
            Um site compacto para aprender agentes de IA e padrões de orquestração
            com foco em confiabilidade.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/70">
          <Link
            href="/guia"
            className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cyan)]"
          >
            Guia
          </Link>
          <Link
            href="/padroes"
            className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cyan)]"
          >
            Padrões
          </Link>
          <a
            href="https://www.promptingguide.ai"
            target="_blank"
            rel="noreferrer"
            className="underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cyan)]"
          >
            Referências
          </a>
        </div>
      </div>
    </footer>
  );
}

