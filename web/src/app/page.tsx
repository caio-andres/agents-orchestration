import Link from "next/link";
import { Footer } from "@/components/Footer";
import { OrchestrationPlayground } from "@/components/OrchestrationPlayground";
import { SectionHeading } from "@/components/SectionHeading";
import { TopNav } from "@/components/TopNav";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col">
      <TopNav />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-20 px-5 pb-24 pt-14 sm:pt-16">
        <section className="relative">
          <div className="absolute -left-10 -top-14 h-48 w-48 rounded-full bg-[color:var(--cyan)]/10 blur-3xl sm:h-72 sm:w-72" />
          <div className="absolute -right-10 top-12 h-56 w-56 rounded-full bg-[color:var(--copper)]/10 blur-3xl sm:h-80 sm:w-80" />

          <div className="relative grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:items-end">
            <div className="flex flex-col gap-7">
              <p className="text-xs uppercase tracking-[0.28em] text-white/55">
                Agentes de IA · Orquestração · Sistemas confiáveis
              </p>
              <h1 className="font-display text-4xl leading-[1.02] tracking-tight text-white sm:text-6xl">
                Da ideia à execução:
                <span className="block bg-[linear-gradient(90deg,var(--cyan),var(--violet),var(--copper))] bg-clip-text text-transparent">
                  orquestre agentes com clareza.
                </span>
              </h1>
              <p className="max-w-2xl text-base leading-7 text-white/72 sm:text-lg">
                Um agente é um modelo com objetivos, ferramentas e memória. A
                orquestração é o que transforma isso em um sistema que não se perde
                no caminho: define papéis, contratos, guardrails e avaliação.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/guia"
                  className="inline-flex items-center justify-center rounded-2xl bg-[linear-gradient(90deg,var(--cyan),var(--violet),var(--copper))] bg-[length:160%_100%] px-5 py-3 text-sm font-medium text-black shadow-[0_18px_45px_rgba(119,247,255,.14)] transition hover:animate-[shimmer_900ms_linear_infinite] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cyan)] motion-reduce:hover:animate-none"
                >
                  Começar pelo guia
                </Link>
                <Link
                  href="/padroes"
                  className="inline-flex items-center justify-center rounded-2xl border border-white/14 bg-white/5 px-5 py-3 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--cyan)]"
                >
                  Ver padrões de arquitetura
                </Link>
                <Link
                  href="/#checklist"
                  className="text-sm text-white/70 underline-offset-4 hover:underline"
                >
                  Checklist de produção
                </Link>
              </div>
            </div>

            <aside className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[var(--shadow)]">
              <p className="text-xs uppercase tracking-[0.22em] text-white/55">
                Modelo mental rápido
              </p>
              <div className="mt-4 space-y-4">
                {[
                  {
                    k: "Agente",
                    v: "Objetivo + estado + ferramentas + política de decisão.",
                  },
                  {
                    k: "Orquestração",
                    v: "Como vários agentes colaboram, com critérios e guardrails.",
                  },
                  {
                    k: "Confiabilidade",
                    v: "Avaliação, logs, limites e reversibilidade de ações.",
                  },
                ].map((row) => (
                  <div
                    key={row.k}
                    className="rounded-2xl border border-white/10 bg-black/30 p-4"
                  >
                    <p className="font-display text-base tracking-tight text-white">
                      {row.k}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/70">
                      {row.v}
                    </p>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <OrchestrationPlayground />

        <section className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-start">
          <SectionHeading
            eyebrow="Componentes"
            title="Os 6 blocos de um sistema de agentes"
          >
            Projetos bons ficam simples porque são explícitos: cada bloco tem um
            contrato de entrada/saída e um critério de “feito”.
          </SectionHeading>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                t: "Objetivo e rubrica",
                d: "Descreva o que é sucesso, formatos e restrições.",
                c: "var(--acid)",
              },
              {
                t: "Ferramentas",
                d: "APIs, buscas, DB, execução de código, navegação.",
                c: "var(--cyan)",
              },
              {
                t: "Memória",
                d: "Curta (contexto) e longa (conhecimento e preferências).",
                c: "var(--violet)",
              },
              {
                t: "Orquestrador",
                d: "Roteia, limita, re-planeja e decide quando parar.",
                c: "var(--copper)",
              },
              {
                t: "Avaliação",
                d: "Testes, verificação factual, validação de formato.",
                c: "rgba(255,184,107,.7)",
              },
              {
                t: "Observabilidade",
                d: "Logs, traces, custos, replays e auditoria.",
                c: "rgba(119,247,255,.7)",
              },
            ].map((card) => (
              <div
                key={card.t}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <div
                  className="h-10 w-10 rounded-2xl"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, ${card.c}, rgba(255,255,255,0) 65%)`,
                  }}
                />
                <p className="mt-4 font-display text-xl tracking-tight text-white">
                  {card.t}
                </p>
                <p className="mt-2 text-sm leading-6 text-white/70">{card.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="checklist" className="scroll-mt-28">
          <div className="rounded-[28px] border border-white/10 bg-black/30 p-7 shadow-[var(--shadow)] sm:p-10">
            <SectionHeading
              eyebrow="Produção"
              title="Checklist de orquestração segura"
            >
              Use como “pré-flight check” antes de ligar integrações reais.
            </SectionHeading>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Cada agente tem papel e entrada/saída padronizados.",
                "Há limite de passos, custo e tempo por execução.",
                "Ferramentas críticas exigem confirmação ou simulação.",
                "Logs registram: objetivo, plano, ações, observações e decisão.",
                "Existe fallback quando a ferramenta falha (retry, circuito, degrade).",
                "Você mede qualidade com rubricas/testes, não “sensação”.",
                "Você consegue reproduzir execuções (seed, versão do prompt, inputs).",
                "Dados sensíveis são redigidos antes de ir para o modelo.",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <span className="mt-1 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs text-white/70">
                    ✓
                  </span>
                  <p className="text-sm leading-6 text-white/75">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/guia#avaliacao"
                className="inline-flex items-center justify-center rounded-2xl border border-white/14 bg-white/5 px-5 py-3 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
              >
                Ir para avaliação
              </Link>
              <Link
                href="/padroes"
                className="inline-flex items-center justify-center rounded-2xl border border-white/14 bg-white/5 px-5 py-3 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-white"
              >
                Explorar padrões
              </Link>
              <p className="text-sm text-white/60">
                Dica: uma rubrica simples + um guardrail forte resolve 80% dos
                problemas.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
