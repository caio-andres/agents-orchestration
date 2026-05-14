export type Pattern = {
  name: string;
  when: string;
  sketch: string[];
  cautions: string[];
};

export const patterns: Pattern[] = [
  {
    name: "ReAct (Raciocina + Age)",
    when: "Você precisa alternar pensamento, chamada de ferramenta e observação.",
    sketch: [
      "Pensamento → Ação(tool) → Observação",
      "Repetir até alcançar objetivo ou limite",
      "Responder com evidências (citações/outputs)",
    ],
    cautions: [
      "Defina limites de passos e custo.",
      "Registre observações para auditoria.",
    ],
  },
  {
    name: "Plan & Execute",
    when: "Tarefas longas com dependências claras e checkpoints.",
    sketch: [
      "Planner cria plano com etapas e critérios",
      "Executor cumpre etapa por etapa",
      "Re-planejar quando falhar ou mudar contexto",
    ],
    cautions: [
      "Planos longos demais degradam; quebre em blocos.",
      "Crie checkpoints verificáveis (tests/validações).",
    ],
  },
  {
    name: "Supervisor + Especialistas",
    when: "Há sub-tarefas heterogêneas (pesquisa, escrita, código, QA).",
    sketch: [
      "Supervisor entende objetivo e roteia",
      "Especialistas produzem artefatos",
      "Verificador consolida e aprova",
    ],
    cautions: [
      "Evite loops de delegação sem critério de parada.",
      "Padronize formatos de entrada/saída entre agentes.",
    ],
  },
  {
    name: "Swarm (mercado de trabalho)",
    when: "Você quer diversidade de soluções e votação/seleção.",
    sketch: [
      "Gerar N propostas em paralelo",
      "Avaliar por critérios objetivos",
      "Mesclar ou escolher a melhor",
    ],
    cautions: [
      "Pode aumentar custo sem aumentar qualidade.",
      "Avaliação precisa ser forte (testes, rubricas).",
    ],
  },
];

