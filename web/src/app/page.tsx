import Link from "next/link";
import { ArrowRight, FlaskConical, Layers } from "lucide-react";
import { ConceptMap } from "@/components/ConceptMap";
import { Section } from "@/components/Section";

export default function Home() {
  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-6xl px-6 pt-12 pb-10 md:pt-16">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[color:rgba(245,240,230,0.18)] bg-[color:rgba(245,240,230,0.06)] px-3 py-1 text-xs tracking-[0.18em] uppercase text-[color:rgba(245,240,230,0.74)]">
              campo de aprendizado
              <span className="h-1 w-1 rounded-full bg-[color:var(--amber)]" />
              agentes de IA
              <span className="h-1 w-1 rounded-full bg-[color:var(--cobalt)]" />
              orquestração
            </div>
            <h1 className="mt-5 font-display text-4xl md:text-6xl tracking-tight leading-[0.98] text-[color:var(--paper)]">
              Entenda agentes.
              <br />
              Desenhe orquestração.
            </h1>
            <p className="mt-4 text-base md:text-lg leading-relaxed text-[color:rgba(245,240,230,0.78)] max-w-2xl">
              Um agente não é “um modelo com prompt”. É um sistema de decisões e ações. A
              orquestração é o que torna esse sistema previsível, observável e útil.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/trilhas"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[color:rgba(245,240,230,0.22)] bg-[color:rgba(245,240,230,0.06)] px-5 py-3 text-sm tracking-wide hover:bg-[color:rgba(245,240,230,0.1)] transition"
              >
                <Layers className="w-4 h-4 text-[color:var(--amber)]" />
                Começar pelas trilhas
                <ArrowRight className="w-4 h-4 opacity-80" />
              </Link>
              <Link
                href="/playground"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[color:rgba(47,93,255,0.55)] bg-[color:rgba(47,93,255,0.12)] px-5 py-3 text-sm tracking-wide hover:bg-[color:rgba(47,93,255,0.18)] transition"
              >
                <FlaskConical className="w-4 h-4 text-[color:var(--cobalt)]" />
                Abrir o playground
                <ArrowRight className="w-4 h-4 opacity-80" />
              </Link>
            </div>
          </div>
          <div className="md:col-span-5">
            <div className="rounded-3xl border border-[color:rgba(245,240,230,0.16)] bg-[color:rgba(11,14,20,0.58)] p-6">
              <div className="text-xs tracking-[0.22em] uppercase text-[color:rgba(245,240,230,0.58)]">
                o que é um agente
              </div>
              <div className="mt-3 font-display text-2xl tracking-tight">
                Loop: observar → decidir → agir → avaliar
              </div>
              <div className="mt-3 text-sm leading-relaxed text-[color:rgba(245,240,230,0.74)]">
                Orquestrar é escolher como esse loop acontece: com quais ferramentas, quais
                guardrails e quais critérios de parada.
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 text-xs">
                {[
                  { k: "planejar", v: "estratégia" },
                  { k: "agir", v: "tools" },
                  { k: "verificar", v: "qualidade" },
                ].map((x) => (
                  <div
                    key={x.k}
                    className="rounded-2xl border border-[color:rgba(245,240,230,0.14)] bg-[color:rgba(245,240,230,0.04)] px-3 py-2"
                  >
                    <div className="tracking-[0.18em] uppercase text-[color:rgba(245,240,230,0.55)]">
                      {x.k}
                    </div>
                    <div className="mt-1 text-[color:rgba(245,240,230,0.8)]">
                      {x.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Section kicker="mapa" title="Os blocos que se repetem em qualquer agente">
        <ConceptMap />
      </Section>

      <Section kicker="como usar" title="O que você vai levar daqui">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Vocabulário certo",
              desc: "Agente, ferramenta, memória, roteamento, avaliação e guardrails — com exemplos.",
              tone: "border-[color:rgba(245,240,230,0.16)]",
            },
            {
              title: "Estratégias de orquestração",
              desc: "ReAct, Planner/Executor, roteadores, e multi-agente — quando usar e por quê.",
              tone: "border-[color:rgba(47,93,255,0.55)]",
            },
            {
              title: "Diagnóstico de falhas",
              desc: "Como observar o sistema e reduzir alucinação, custo e loops infinitos.",
              tone: "border-[color:rgba(255,183,3,0.55)]",
            },
          ].map((c) => (
            <div
              key={c.title}
              className={[
                "rounded-3xl border bg-[color:rgba(11,14,20,0.58)] p-6",
                c.tone,
              ].join(" ")}
            >
              <div className="font-display text-xl tracking-tight">{c.title}</div>
              <div className="mt-2 text-sm leading-relaxed text-[color:rgba(245,240,230,0.74)]">
                {c.desc}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}
