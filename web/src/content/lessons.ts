export type LessonLevel = "iniciante" | "intermediário";

export type LessonBlock =
  | { kind: "p"; text: string }
  | { kind: "h"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "code"; lang: "pseudo" | "ts"; code: string }
  | { kind: "callout"; tone: "cobalt" | "amber" | "danger"; title: string; text: string };

export type LessonQuiz = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type Lesson = {
  id: string;
  title: string;
  level: LessonLevel;
  minutes: number;
  blocks: LessonBlock[];
  glossaryTerms: string[];
  quiz: LessonQuiz;
};

export const lessons: Lesson[] = [
  {
    id: "agente-na-pratica",
    title: "Agente, na prática",
    level: "iniciante",
    minutes: 6,
    glossaryTerms: ["Agente", "Critério de parada"],
    blocks: [
      {
        kind: "p",
        text: "Pense em um agente como um loop com objetivo. Ele observa o estado, decide o próximo passo, age (talvez com ferramentas) e avalia se já pode parar.",
      },
      { kind: "h", text: "Por que isso importa" },
      {
        kind: "ul",
        items: [
          "Se não existe critério de parada, você não tem sistema: tem um loop.",
          "Se não existe ação real, você tem conversa; não tem automação.",
          "Se não existe observabilidade, você não consegue depurar nem melhorar.",
        ],
      },
      {
        kind: "code",
        lang: "pseudo",
        code: [
          "objetivo = 'resolver o pedido do usuário'",
          "enquanto nao_atingiu(objetivo) e dentro_do_orcamento():",
          "  estado = observar()",
          "  decisao = decidir(estado, objetivo)",
          "  resultado = agir(decisao)",
          "  registrar(estado, decisao, resultado)",
          "  verificar_parada()",
        ].join("\n"),
      },
      {
        kind: "callout",
        tone: "amber",
        title: "Regra de ouro",
        text: "Agente é arquitetura, não feitiço. Defina entradas, saídas, critérios de parada e evidências.",
      },
    ],
    quiz: {
      question: "O que diferencia um agente de um chat simples?",
      options: [
        "Ter uma persona bem escrita",
        "Ter um loop com critério de parada e capacidade de agir (ferramentas/efeitos)",
        "Responder rápido",
      ],
      correctIndex: 1,
      explanation:
        "Persona ajuda a UX, mas o que define um agente é o ciclo decisão→ação com parada explícita e efeitos no mundo (mesmo que seja apenas gerar um artefato).",
    },
  },
  {
    id: "ferramentas-e-efeito",
    title: "Ferramentas: texto vira efeito",
    level: "iniciante",
    minutes: 7,
    glossaryTerms: ["Ferramenta", "ReAct"],
    blocks: [
      {
        kind: "p",
        text: "Ferramentas são o ponto em que a IA deixa de ser opinião e vira ação: buscar, consultar, calcular, escrever, chamar APIs.",
      },
      { kind: "h", text: "Padrão ReAct (visão simples)" },
      {
        kind: "ul",
        items: [
          "Decidir uma ferramenta é escolher qual evidência buscar.",
          "Observar o resultado da ferramenta é atualizar o estado do mundo.",
          "O loop termina quando a evidência é suficiente.",
        ],
      },
      {
        kind: "code",
        lang: "pseudo",
        code: [
          "decisao: 'buscar documentação da API X'",
          "acao: tool.web_search('API X rate limit')",
          "observacao: resultados + fontes",
          "decisao: 'escrever resposta com citações'",
        ].join("\n"),
      },
      {
        kind: "callout",
        tone: "cobalt",
        title: "Anti-padrão",
        text: "‘Vou verificar’ sem ferramenta é só texto. Se precisa de evidência, planeje uma ferramenta.",
      },
    ],
    quiz: {
      question: "Qual é a função das ferramentas em um sistema de agentes?",
      options: [
        "Deixar o prompt maior",
        "Transformar decisões em ações externas e produzir evidências",
        "Aumentar a criatividade",
      ],
      correctIndex: 1,
      explanation:
        "Ferramentas conectam o agente ao mundo: dados, cálculos, sistemas e efeitos. Isso melhora confiabilidade quando a resposta depende de evidência.",
    },
  },
  {
    id: "memoria-e-estado",
    title: "Memória: curto, longo e estado",
    level: "iniciante",
    minutes: 8,
    glossaryTerms: ["Memória", "Observabilidade"],
    blocks: [
      {
        kind: "p",
        text: "Memória não é só ‘histórico de chat’. Em orquestração, você separa o que precisa durar, o que é transitório e o que é estado de execução.",
      },
      { kind: "h", text: "Três camadas úteis" },
      {
        kind: "ul",
        items: [
          "Curto prazo: contexto imediato (mensagens recentes).",
          "Longo prazo: conhecimento recuperável (notas, embeddings, bases).",
          "Estado: o que já foi feito (passos, decisões, erros, custos).",
        ],
      },
      {
        kind: "callout",
        tone: "amber",
        title: "Prática recomendada",
        text: "Guarde estado como estrutura (JSON), não como parágrafos soltos. Isso facilita retries, auditoria e avaliação.",
      },
    ],
    quiz: {
      question: "Qual memória é mais útil para evitar repetir ações na execução?",
      options: ["Curto prazo", "Longo prazo", "Estado de execução"],
      correctIndex: 2,
      explanation:
        "O estado registra passos realizados e decisões. Isso evita loops (repetir a mesma ferramenta) e facilita replays/depuração.",
    },
  },
  {
    id: "planejamento",
    title: "Planejamento e decomposição",
    level: "intermediário",
    minutes: 9,
    glossaryTerms: ["Planner/Executor", "Critério de parada"],
    blocks: [
      {
        kind: "p",
        text: "Planejar é reduzir ambiguidade: transformar um objetivo em passos verificáveis com evidências. Orquestração define quando planejar e quanto detalhar.",
      },
      { kind: "h", text: "Planner/Executor" },
      {
        kind: "ul",
        items: [
          "Planner propõe passos e checa se há evidência suficiente.",
          "Executor roda passos, chama ferramentas e registra resultados.",
          "Você ganha controle: pode limitar passos, custo, e validar cada etapa.",
        ],
      },
      {
        kind: "callout",
        tone: "cobalt",
        title: "Sinal de que você precisa de Planner",
        text: "Se a tarefa envolve múltiplas fontes, dependências ou validação, separar Planejar e Executar aumenta previsibilidade.",
      },
    ],
    quiz: {
      question: "Por que separar Planner e Executor ajuda?",
      options: [
        "Deixa o texto mais bonito",
        "Permite controlar passos, custo e validação por etapa",
        "Evita usar ferramentas",
      ],
      correctIndex: 1,
      explanation:
        "A separação cria checkpoints naturais e reduz o risco de ‘pular’ evidências ou entrar em loops sem controle.",
    },
  },
  {
    id: "roteamento",
    title: "Roteamento: escolher o caminho certo",
    level: "intermediário",
    minutes: 8,
    glossaryTerms: ["Roteamento", "Orquestração"],
    blocks: [
      {
        kind: "p",
        text: "Roteamento é a decisão mais subestimada: qual estratégia usar para este pedido? qual agente? qual ferramenta? Sem roteamento, tudo vira o mesmo martelo.",
      },
      { kind: "h", text: "Exemplos de roteadores" },
      {
        kind: "ul",
        items: [
          "Heurístico: regras simples (se tem ‘erro’, vai para ‘debug’).",
          "Classificador: modelo decide a categoria.",
          "Score: compara custo/risco/benefício e escolhe.",
        ],
      },
      {
        kind: "callout",
        tone: "amber",
        title: "Cuidado",
        text: "Roteamento errado custa caro: pode acionar ferramentas desnecessárias ou usar estratégia fraca para problema complexo.",
      },
    ],
    quiz: {
      question: "O objetivo do roteamento é…",
      options: [
        "Escolher o melhor caminho (agente/estratégia/ferramenta) para o pedido",
        "Deixar a UI mais bonita",
        "Aumentar o tamanho da memória",
      ],
      correctIndex: 0,
      explanation:
        "Roteamento é governança do fluxo: aloca o problema ao mecanismo certo, reduzindo custo e aumentando previsibilidade.",
    },
  },
  {
    id: "observabilidade-e-avaliacao",
    title: "Observabilidade e avaliação contínua",
    level: "intermediário",
    minutes: 10,
    glossaryTerms: ["Observabilidade", "Guardrails"],
    blocks: [
      {
        kind: "p",
        text: "Você não melhora o que não mede. Observabilidade transforma um agente de ‘mágica’ em engenharia: você vê o que aconteceu, por que aconteceu, e como ajustar.",
      },
      { kind: "h", text: "O mínimo viável" },
      {
        kind: "ul",
        items: [
          "Logs estruturados por etapa (planejar, agir, verificar).",
          "Registro de ferramentas (inputs/outputs relevantes).",
          "Orçamento (tokens/tempo) e critérios de parada.",
          "Avaliação: testes com casos reais + métricas de qualidade.",
        ],
      },
      {
        kind: "callout",
        tone: "cobalt",
        title: "Dica de design",
        text: "Mostre no produto: ‘o que eu tentei’ + ‘evidências coletadas’ + ‘por que parei’. Usuários confiam mais.",
      },
    ],
    quiz: {
      question: "Qual é a primeira coisa a instrumentar?",
      options: ["Cor do botão", "Logs estruturados por etapa", "Animações"],
      correctIndex: 1,
      explanation:
        "Logs por etapa viram a espinha dorsal da depuração e da avaliação. Sem eles, qualquer melhoria vira tentativa e erro.",
    },
  },
  {
    id: "guardrails",
    title: "Guardrails: qualidade, segurança e custo",
    level: "intermediário",
    minutes: 9,
    glossaryTerms: ["Guardrails", "Critério de parada"],
    blocks: [
      {
        kind: "p",
        text: "Guardrails são o conjunto de limites e verificações para manter o agente dentro do que é seguro e útil. Eles não são ‘opcionais’ em produção.",
      },
      { kind: "h", text: "Três categorias comuns" },
      {
        kind: "ul",
        items: [
          "Qualidade: checagem de fatos, validação de schema, revisão por outro agente.",
          "Segurança: políticas, filtro de dados sensíveis, listas de ferramentas permitidas.",
          "Custo: limite de passos, tempo, chamadas de ferramenta e orçamento.",
        ],
      },
      {
        kind: "callout",
        tone: "danger",
        title: "Armadilha frequente",
        text: "Sem limites explícitos, o sistema falha de forma cara: loops, chamadas repetidas, e ‘conclusões’ sem evidência.",
      },
    ],
    quiz: {
      question: "Guardrails servem principalmente para…",
      options: [
        "Aumentar a criatividade do modelo",
        "Controlar qualidade, segurança e custo da execução",
        "Evitar usar roteamento",
      ],
      correctIndex: 1,
      explanation:
        "Guardrails são governança. Eles tornam o sistema confiável e economicamente sustentável.",
    },
  },
];

