import { Brain, Wrench, Database, Route, Telescope, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

type Node = {
  title: string;
  desc: string;
  icon: ReactNode;
  tone: "cobalt" | "amber" | "paper";
};

function nodeTone(tone: Node["tone"]) {
  if (tone === "cobalt") return "border-[color:rgba(47,93,255,0.55)] bg-[color:rgba(47,93,255,0.14)]";
  if (tone === "amber") return "border-[color:rgba(255,183,3,0.55)] bg-[color:rgba(255,183,3,0.12)]";
  return "border-[color:rgba(245,240,230,0.18)] bg-[color:rgba(245,240,230,0.06)]";
}

export function ConceptMap() {
  const nodes: Node[] = [
    {
      title: "Agente",
      desc: "Um loop que decide e age para atingir um objetivo.",
      icon: <Brain className="w-4 h-4" />,
      tone: "paper",
    },
    {
      title: "Ferramentas",
      desc: "Ações externas (busca, APIs, cálculo, escrita).",
      icon: <Wrench className="w-4 h-4" />,
      tone: "cobalt",
    },
    {
      title: "Memória",
      desc: "Contexto curto + base de conhecimento persistente.",
      icon: <Database className="w-4 h-4" />,
      tone: "paper",
    },
    {
      title: "Roteamento",
      desc: "Escolher o caminho: qual agente? qual ferramenta? quando parar?",
      icon: <Route className="w-4 h-4" />,
      tone: "amber",
    },
    {
      title: "Observabilidade",
      desc: "Logs, métricas, traces e avaliação contínua.",
      icon: <Telescope className="w-4 h-4" />,
      tone: "paper",
    },
    {
      title: "Proteções",
      desc: "Verificações, limites e políticas: segurança e qualidade.",
      icon: <ShieldCheck className="w-4 h-4" />,
      tone: "paper",
    },
  ];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[color:rgba(245,240,230,0.16)] bg-[color:rgba(11,14,20,0.58)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_260px_at_20%_15%,rgba(47,93,255,0.22),transparent_60%),radial-gradient(700px_260px_at_80%_30%,rgba(255,183,3,0.16),transparent_62%)]" />
      <div className="relative p-6 md:p-8">
        <div className="grid gap-4 md:grid-cols-3">
          {nodes.map((n, idx) => (
            <div
              key={n.title}
              className={[
                "rounded-2xl border p-4 transition",
                nodeTone(n.tone),
                idx === 0 ? "md:col-span-3" : "",
              ].join(" ")}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 text-[color:var(--paper)]">
                  <span className="opacity-90">{n.icon}</span>
                  <div className="font-display tracking-tight">{n.title}</div>
                </div>
                <div className="text-[10px] tracking-[0.22em] uppercase text-[color:rgba(245,240,230,0.55)]">
                  nó
                </div>
              </div>
              <div className="mt-2 text-sm leading-relaxed text-[color:rgba(245,240,230,0.72)]">
                {n.desc}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-[color:rgba(245,240,230,0.12)] bg-[color:rgba(245,240,230,0.04)] p-4 text-sm text-[color:rgba(245,240,230,0.72)]">
            Orquestração é o desenho desse sistema: regras, papéis, fluxos e observabilidade.
          </div>
          <div className="rounded-2xl border border-[color:rgba(245,240,230,0.12)] bg-[color:rgba(245,240,230,0.04)] p-4 text-sm text-[color:rgba(245,240,230,0.72)]">
            Um agente “sem ferramentas” vira apenas conversa; “com ferramentas” vira software.
          </div>
          <div className="rounded-2xl border border-[color:rgba(245,240,230,0.12)] bg-[color:rgba(245,240,230,0.04)] p-4 text-sm text-[color:rgba(245,240,230,0.72)]">
            O desafio real: reduzir erro e custo mantendo utilidade e previsibilidade.
          </div>
        </div>
      </div>
    </div>
  );
}
