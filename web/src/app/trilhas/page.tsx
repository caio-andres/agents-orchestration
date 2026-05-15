import { lessons } from "@/content/lessons";
import { glossary } from "@/content/glossary";
import { TrilhasClient } from "@/app/trilhas/trilhas-client";

export default function TrilhasPage() {
  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-6xl px-6 py-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="text-xs tracking-[0.22em] uppercase text-[color:rgba(245,240,230,0.58)]">
              trilhas
            </div>
            <h1 className="mt-3 font-display text-3xl md:text-4xl tracking-tight">
              Conteúdo direto ao ponto
            </h1>
            <p className="mt-2 max-w-2xl text-sm md:text-base leading-relaxed text-[color:rgba(245,240,230,0.74)]">
              Lições curtas com vocabulário consistente, exemplos e checagem rápida.
            </p>
          </div>
        </div>
        <div className="mt-8">
          <TrilhasClient lessons={lessons} glossary={glossary} />
        </div>
      </div>
    </main>
  );
}

