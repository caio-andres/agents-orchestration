import Link from "next/link";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { TopNav } from "@/components/TopNav";

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="mt-4 overflow-auto rounded-2xl border border-white/10 bg-black/45 p-5 font-mono text-[12px] leading-5 text-white/80">
      {children}
    </pre>
  );
}

export default function GuiaPage() {
  return (
    <div className="flex min-h-full flex-col">
      <TopNav />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-24 pt-12">
        <div className="grid gap-12 lg:grid-cols-[.82fr_1.18fr] lg:items-start">
          <aside className="rounded-3xl border border-white/10 bg-white/5 p-6 lg:sticky lg:top-24">
            <p className="text-xs uppercase tracking-[0.22em] text-white/55">
              Sumário
            </p>
            <nav className="mt-4 flex flex-col gap-2 text-sm text-white/75">
              {[
                ["#definicao", "O que é um agente"],
                ["#ferramentas", "Ferramentas e ações"],
                ["#memoria", "Memória (curta e longa)"],
                ["#orquestracao", "Orquestração"],
                ["#avaliacao", "Avaliação e guardrails"],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-xl px-3 py-2 transition hover:bg-white/10 hover:text-white"
                >
                  {label}
                </a>
              ))}
            </nav>

            <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-4">
              <p className="text-sm text-white/70">
                Regrinha prática: se não dá para verificar, você ainda está no
                modo “demo”.
              </p>
            </div>
          </aside>

          <div className="flex flex-col gap-14">
            <section className="rounded-3xl border border-white/10 bg-black/25 p-8 shadow-[var(--shadow)]">
              <p className="text-xs uppercase tracking-[0.28em] text-white/55">
                Guia
              </p>
              <h1 className="mt-4 font-display text-4xl tracking-tight text-white sm:text-5xl">
                Como pensar agentes de IA (sem magia)
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/72">
                Um agente não é “um prompt grande”. Ele é um loop controlado de
                decisão: observar → pensar → agir → registrar → repetir, com
                critérios de parada e verificação.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/padroes"
                  className="inline-flex items-center justify-center rounded-2xl bg-[linear-gradient(90deg,var(--cyan),var(--violet),var(--copper))] bg-[length:160%_100%] px-5 py-3 text-sm font-medium text-black shadow-[0_18px_45px_rgba(119,247,255,.14)] transition hover:animate-[shimmer_900ms_linear_infinite] motion-reduce:hover:animate-none"
                >
                  Ver padrões
                </Link>
                <Link
                  href="/"
                  className="text-sm text-white/70 underline-offset-4 hover:underline"
                >
                  Voltar ao início
                </Link>
              </div>
            </section>

            <section id="definicao" className="scroll-mt-28">
              <SectionHeading
                eyebrow="Definição"
                title="Agente = política de decisão + estado + ferramentas"
              >
                Em vez de “gerar texto”, um agente escolhe próximas ações. Isso
                exige estado (o que já foi feito), observações (outputs de
                ferramentas) e uma política (o que fazer a seguir).
              </SectionHeading>

              <CodeBlock>
                {[
                  "while not done:",
                  "  obs = observe(context, memory, tool_outputs)",
                  "  plan = decide(obs, goal, constraints)",
                  "  action = select_tool_or_response(plan)",
                  "  result = execute(action)  # ou responder",
                  "  log(obs, plan, action, result)",
                ].join("\n")}
              </CodeBlock>
            </section>

            <section id="ferramentas" className="scroll-mt-28">
              <SectionHeading
                eyebrow="Ferramentas"
                title="Ferramentas viram o modelo “operável”"
              >
                Ferramentas transformam texto em impacto: buscar, consultar um
                banco, chamar uma API, criar um arquivo, abrir um PR. Orquestração
                é decidir quando usar, com quais parâmetros, e como validar o
                retorno.
              </SectionHeading>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    t: "Contrato",
                    d: "Entrada/saída explícitas e formato verificável.",
                  },
                  {
                    t: "Idempotência",
                    d: "A mesma ação repetida não pode “dobrar” o dano.",
                  },
                  {
                    t: "Sandbox",
                    d: "Teste em ambiente isolado antes de produção.",
                  },
                  {
                    t: "Fallback",
                    d: "Retry e caminhos alternativos quando falhar.",
                  },
                ].map((x) => (
                  <div
                    key={x.t}
                    className="rounded-3xl border border-white/10 bg-white/5 p-6"
                  >
                    <p className="font-display text-xl tracking-tight text-white">
                      {x.t}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/70">{x.d}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="memoria" className="scroll-mt-28">
              <SectionHeading
                eyebrow="Memória"
                title="Curta: contexto. Longa: conhecimento e preferências."
              >
                Memória curta é o que cabe na janela de contexto. Memória longa é
                externa: um índice vetorial, um banco relacional, um log de
                decisões. Orquestração é garantir que a memória certa aparece no
                momento certo (e não tudo sempre).
              </SectionHeading>

              <div className="mt-6 rounded-3xl border border-white/10 bg-black/25 p-6">
                <p className="text-sm leading-6 text-white/70">
                  Uma boa heurística: recupere pouco, mas com alta precisão. Use
                  re-ranking, filtros e cite os trechos usados para produzir a
                  resposta.
                </p>
                <CodeBlock>
                  {[
                    "query = embed(user_question)",
                    "candidates = vector_search(query, k=20, filters={...})",
                    "top = rerank(candidates, k=5)",
                    "answer = synthesize(question, top, citations=True)",
                  ].join("\n")}
                </CodeBlock>
              </div>
            </section>

            <section id="orquestracao" className="scroll-mt-28">
              <SectionHeading
                eyebrow="Orquestração"
                title="Coordenação é um produto: fluxo + limites + critérios"
              >
                Orquestrar é desenhar como o trabalho se move. Um supervisor pode
                delegar, mas também deve parar, pedir confirmação e rejeitar saídas
                fracas.
              </SectionHeading>

              <div className="mt-6 grid gap-4 lg:grid-cols-3">
                {[
                  {
                    t: "Roteamento",
                    d: "Quem faz o quê? Por quais sinais? Com qual fallback?",
                  },
                  {
                    t: "Checkpoints",
                    d: "Cada etapa gera um artefato verificável.",
                  },
                  {
                    t: "Critério de parada",
                    d: "Quando o sistema diz “feito” com confiança?",
                  },
                ].map((x) => (
                  <div
                    key={x.t}
                    className="rounded-3xl border border-white/10 bg-white/5 p-6"
                  >
                    <p className="font-display text-xl tracking-tight text-white">
                      {x.t}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-white/70">{x.d}</p>
                  </div>
                ))}
              </div>
            </section>

            <section id="avaliacao" className="scroll-mt-28">
              <SectionHeading
                eyebrow="Avaliação"
                title="Guardrails e avaliação são parte do fluxo"
              >
                A pergunta central é: como você sabe que a saída é boa? Em
                produção, isso vira rubrica + validação de formato + verificações
                automáticas (e, quando necessário, revisão humana).
              </SectionHeading>

              <CodeBlock>
                {[
                  "rubrica:",
                  "  - formato: segue o schema?",
                  "  - factual: cita fontes / outputs das ferramentas?",
                  "  - segurança: não expõe dados sensíveis?",
                  "  - ação: é reversível? exige confirmação?",
                ].join("\n")}
              </CodeBlock>

              <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm leading-6 text-white/70">
                  Se quiser um ponto de partida prático: implemente primeiro
                  observabilidade (logs + trace). Depois, adicione guardrails. Só
                  então conecte ferramentas “perigosas”.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

