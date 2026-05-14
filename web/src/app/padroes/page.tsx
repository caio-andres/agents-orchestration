import Link from "next/link";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { TopNav } from "@/components/TopNav";
import { patterns } from "@/lib/patterns";

function Chip({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/12 bg-white/5 px-3 py-1 text-xs text-white/70">
      {children}
    </span>
  );
}

export default function PadroesPage() {
  return (
    <div className="flex min-h-full flex-col">
      <TopNav />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-24 pt-12">
        <section className="rounded-3xl border border-white/10 bg-black/25 p-8 shadow-[var(--shadow)]">
          <SectionHeading
            eyebrow="Arquiteturas"
            title="Padrões de orquestração"
          >
            Padrões são “formas de coordenação” que você pode combinar. A maioria
            dos sistemas reais mistura 2–3 padrões e reforça com guardrails.
          </SectionHeading>

          <div className="mt-8 flex flex-wrap gap-2">
            <Chip>limites</Chip>
            <Chip>traces</Chip>
            <Chip>rubricas</Chip>
            <Chip>reprodutibilidade</Chip>
            <Chip>observabilidade</Chip>
          </div>
        </section>

        <section className="mt-12 grid gap-4 lg:grid-cols-2">
          {patterns.map((p) => (
            <article
              key={p.name}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7"
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-[color:var(--cyan)]/10 blur-3xl" />
                <div className="absolute -right-24 top-10 h-64 w-64 rounded-full bg-[color:var(--copper)]/10 blur-3xl" />
              </div>
              <div className="relative">
                <p className="font-display text-2xl tracking-tight text-white">
                  {p.name}
                </p>
                <p className="mt-2 text-sm leading-6 text-white/70">{p.when}</p>

                <div className="mt-5 grid gap-3">
                  <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/55">
                      Esboço
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-white/75">
                      {p.sketch.map((s) => (
                        <li key={s} className="flex items-start gap-3">
                          <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs text-white/70">
                            →
                          </span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/35 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/55">
                      Cuidados
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-white/75">
                      {p.cautions.map((c) => (
                        <li key={c} className="flex items-start gap-3">
                          <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs text-white/70">
                            !
                          </span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="mt-14 rounded-3xl border border-white/10 bg-black/30 p-8">
          <SectionHeading
            eyebrow="Combinações"
            title="Uma receita simples para começar"
          >
            Comece com Supervisor + Especialistas e adicione Plan & Execute
            quando a tarefa ficar grande. Use avaliação para “fechar o loop”.
          </SectionHeading>

          <pre className="mt-6 overflow-auto rounded-2xl border border-white/10 bg-black/45 p-5 font-mono text-[12px] leading-5 text-white/80">
            {[
              "supervisor(goal):",
              "  plan = outline(goal)",
              "  for step in plan:",
              "    agent = route(step)",
              "    artifact = agent.run(step)",
              "    assert validate(artifact)",
              "  return reviewer.merge_and_score(artifacts)",
            ].join("\n")}
          </pre>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/guia#avaliacao"
              className="inline-flex items-center justify-center rounded-2xl bg-[linear-gradient(90deg,var(--cyan),var(--violet),var(--copper))] bg-[length:160%_100%] px-5 py-3 text-sm font-medium text-black shadow-[0_18px_45px_rgba(119,247,255,.14)] transition hover:animate-[shimmer_900ms_linear_infinite] motion-reduce:hover:animate-none"
            >
              Ver avaliação no guia
            </Link>
            <Link
              href="/"
              className="text-sm text-white/70 underline-offset-4 hover:underline"
            >
              Voltar ao início
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

