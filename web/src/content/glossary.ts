export type GlossaryTerm = {
  term: string;
  meaning: string;
  seeAlso?: string[];
};

export const glossary: GlossaryTerm[] = [
  {
    term: "Agente",
    meaning:
      "Sistema que executa um loop de observação → decisão → ação para atingir um objetivo, possivelmente usando ferramentas e memória.",
    seeAlso: ["Orquestração", "Ferramenta", "Critério de parada"],
  },
  {
    term: "Orquestração",
    meaning:
      "Conjunto de regras, papéis e fluxos que coordenam como o(s) agente(s) planejam, escolhem ferramentas, registram evidências e encerram a tarefa.",
    seeAlso: ["Roteamento", "Observabilidade", "Guardrails"],
  },
  {
    term: "Ferramenta",
    meaning:
      "Ação externa acionável pelo agente (ex.: buscar, consultar banco, chamar API, escrever arquivo). Ferramentas transformam texto em efeito.",
    seeAlso: ["ReAct"],
  },
  {
    term: "Memória",
    meaning:
      "Camadas de contexto: curto prazo (conversa), longo prazo (notas, embeddings, base de conhecimento) e estado de execução (o que já foi feito).",
    seeAlso: ["Observabilidade"],
  },
  {
    term: "Roteamento",
    meaning:
      "Decisão de qual caminho seguir: qual agente, qual ferramenta, qual estratégia. Pode ser heurístico ou baseado em classificação/score.",
    seeAlso: ["Multi-agente", "Planner/Executor"],
  },
  {
    term: "Guardrails",
    meaning:
      "Restrições e verificações para reduzir risco: validação de saída, limites de custo/tempo, checagem de fatos, políticas de segurança.",
    seeAlso: ["Observabilidade", "Critério de parada"],
  },
  {
    term: "Critério de parada",
    meaning:
      "Regra explícita que encerra o loop do agente (ex.: evidência suficiente, erro repetido, orçamento atingido). Sem isso, o agente pode ‘rodar em círculos’.",
    seeAlso: ["Orquestração"],
  },
  {
    term: "ReAct",
    meaning:
      "Padrão em que o agente alterna raciocínio/decisão e ações com ferramentas, registrando observações e iterando até concluir.",
    seeAlso: ["Ferramenta", "Critério de parada"],
  },
  {
    term: "Planner/Executor",
    meaning:
      "Separação de responsabilidades: um componente planeja passos e outro executa. Ajuda a controlar complexidade e custo.",
    seeAlso: ["Orquestração"],
  },
  {
    term: "Observabilidade",
    meaning:
      "Capacidade de entender o que aconteceu: logs estruturados, traces, métricas, avaliações e replays de execução.",
    seeAlso: ["Guardrails"],
  },
];

