"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Scenario = {
  id: string;
  goal: string;
  steps: { role: string; action: string; output: string }[];
};

const scenarios: Scenario[] = [
  {
    id: "pesquisa",
    goal: "Pesquisar concorrentes e montar um resumo executivo.",
    steps: [
      {
        role: "Supervisor",
        action: "Interpretar o objetivo e definir critérios de qualidade.",
        output: "Escopo + entregáveis + restrições.",
      },
      {
        role: "Agente Pesquisador",
        action: "Coletar fontes e extrair fatos verificáveis.",
        output: "Lista de fontes + pontos-chave.",
      },
      {
        role: "Agente Sintetizador",
        action: "Agrupar, comparar e escrever o resumo.",
        output: "Resumo executivo estruturado.",
      },
      {
        role: "Verificador",
        action: "Checar consistência, lacunas e possíveis alucinações.",
        output: "Correções + flags + perguntas pendentes.",
      },
    ],
  },
  {
    id: "suporte",
    goal: "Responder tickets com base em uma base de conhecimento.",
    steps: [
      {
        role: "Supervisor",
        action: "Classificar o ticket e decidir fluxo (simples vs. escalonar).",
        output: "Roteamento + severidade.",
      },
      {
        role: "Agente de Recuperação",
        action: "Buscar artigos relevantes e citar trechos.",
        output: "Trechos + links + confiança.",
      },
      {
        role: "Agente Redator",
        action: "Montar resposta com passos claros e tom apropriado.",
        output: "Resposta pronta para envio.",
      },
      {
        role: "Guardrail",
        action: "Bloquear conteúdo sensível e exigir confirmação em ações.",
        output: "Aprovado / precisa revisão.",
      },
    ],
  },
  {
    id: "automacao",
    goal: "Orquestrar uma automação: gerar relatório semanal e abrir PR.",
    steps: [
      {
        role: "Supervisor",
        action: "Planejar a sequência (coleta → análise → escrita → PR).",
        output: "Plano com checkpoints.",
      },
      {
        role: "Agente de Dados",
        action: "Consultar APIs e normalizar métricas.",
        output: "Tabela limpa + anomalias.",
      },
      {
        role: "Agente de Código",
        action: "Gerar mudanças com diff mínimo e mensagens claras.",
        output: "Patch + justificativa.",
      },
      {
        role: "Avaliador",
        action: "Rodar testes, validar formato e aprovar merge.",
        output: "Sinal verde com evidências.",
      },
    ],
  },
];

function nowStamp() {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

export function OrchestrationPlayground() {
  const [scenarioId, setScenarioId] = useState(scenarios[0]?.id ?? "");
  const scenario = useMemo(
    () => scenarios.find((s) => s.id === scenarioId) ?? scenarios[0],
    [scenarioId],
  );
  const [running, setRunning] = useState(false);
  const [lines, setLines] = useState<string[]>([]);
  const timeouts = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timeouts.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  function run() {
    if (!scenario || running) return;

    timeouts.current.forEach((t) => window.clearTimeout(t));
    timeouts.current = [];
    setRunning(true);
    setLines([`[${nowStamp()}] Objetivo: ${scenario.goal}`]);

    scenario.steps.forEach((step, idx) => {
      const t = window.setTimeout(() => {
        setLines((prev) => [
          ...prev,
          `[${nowStamp()}] ${step.role} → ${step.action}`,
          `           ↳ saída: ${step.output}`,
        ]);
        if (idx === scenario.steps.length - 1) setRunning(false);
      }, 500 + idx * 650);
      timeouts.current.push(t);
    });
  }

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-[var(--shadow)]">
      <div className="absolute inset-0 bg-[radial-gradient(700px_360px_at_10%_0%,rgba(119,247,255,.14),transparent_70%),radial-gradient(540px_360px_at_88%_30%,rgba(255,184,107,.12),transparent_65%)]" />
      <div className="relative flex flex-col gap-6 p-6 sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-2">
            <p className="text-xs uppercase tracking-[0.22em] text-white/55">
              Mini orquestrador
            </p>
            <h3 className="font-display text-2xl tracking-tight text-white">
              Trace de execução (simulado)
            </h3>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="text-sm text-white/70">
              <span className="sr-only">Escolher cenário</span>
              <select
                value={scenarioId}
                onChange={(e) => setScenarioId(e.target.value)}
                className="mt-1 w-full rounded-2xl border border-white/12 bg-black/30 px-4 py-3 text-sm text-white outline-none transition focus-visible:border-[color:var(--cyan)] sm:w-[320px]"
              >
                {scenarios.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.goal}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={run}
              disabled={running}
              className="inline-flex items-center justify-center rounded-2xl bg-[linear-gradient(90deg,var(--cyan),var(--violet),var(--copper))] bg-[length:160%_100%] px-5 py-3 text-sm font-medium text-black shadow-[0_10px_30px_rgba(119,247,255,.12)] transition hover:animate-[shimmer_900ms_linear_infinite] disabled:cursor-not-allowed disabled:opacity-70 motion-reduce:hover:animate-none"
            >
              {running ? "Executando..." : "Executar"}
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-[1.2fr_.8fr]">
          <div className="rounded-2xl border border-white/10 bg-black/25 p-5">
            <p className="text-sm text-white/70">
              Pense em orquestração como coreografia: cada agente é bom em uma
              habilidade específica e o supervisor decide ordem, critérios e
              quando parar.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {scenario.steps.map((s) => (
                <div
                  key={s.role}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <p className="font-display text-sm tracking-tight text-white">
                    {s.role}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-white/65">
                    {s.action}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/35 p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.22em] text-white/55">
                Execução
              </p>
              <span className="rounded-full border border-white/12 px-2 py-1 text-[11px] text-white/55">
                sem chamadas externas
              </span>
            </div>
            <pre className="mt-3 max-h-[340px] overflow-auto whitespace-pre-wrap break-words rounded-xl bg-black/40 p-4 font-mono text-[12px] leading-5 text-white/80">
              {lines.length ? lines.join("\n") : "Clique em “Executar” para ver o trace."}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

