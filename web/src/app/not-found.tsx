import Link from "next/link";
import { Footer } from "@/components/Footer";
import { TopNav } from "@/components/TopNav";

export default function NotFound() {
  return (
    <div className="flex min-h-full flex-col">
      <TopNav />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-6 px-5 py-24">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center shadow-[var(--shadow)]">
          <p className="text-xs uppercase tracking-[0.28em] text-white/55">
            404
          </p>
          <p className="mt-4 font-display text-3xl tracking-tight text-white">
            Página não encontrada
          </p>
          <p className="mt-3 text-sm leading-6 text-white/70">
            Volte para o início ou use o guia para navegar pelos conceitos.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-2xl bg-[linear-gradient(90deg,var(--cyan),var(--violet),var(--copper))] bg-[length:160%_100%] px-5 py-3 text-sm font-medium text-black shadow-[0_18px_45px_rgba(119,247,255,.14)] transition hover:animate-[shimmer_900ms_linear_infinite] motion-reduce:hover:animate-none"
            >
              Voltar ao início
            </Link>
            <Link
              href="/guia"
              className="inline-flex items-center justify-center rounded-2xl border border-white/14 bg-white/5 px-5 py-3 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
            >
              Abrir guia
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

