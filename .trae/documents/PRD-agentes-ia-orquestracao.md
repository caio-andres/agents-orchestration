## 1. Visão Geral do Produto
Aplicação web didática (Next.js) que ensina, de forma visual e interativa, os conceitos de agentes de IA e orquestração.
- Explica os blocos fundamentais (ferramentas, memória, planejamento, roteamento, execução) e quando usar cada estratégia
- Entrega um “playground” de orquestração para o usuário simular fluxos e ver trade-offs

## 2. Funcionalidades Centrais

### 2.1 Papéis de Usuário (se aplicável)
[Não aplicável. Sem login na V1.]

### 2.2 Módulos por Página
1. **Início**: manifesto/introdução, navegação, visão geral do mapa mental, cards de trilhas
2. **Trilhas**: conteúdo estruturado por tópicos (lições curtas), glossário contextual, exemplos práticos
3. **Playground**: simulador de orquestração (componentes, estratégias, “executar”, logs), cenários prontos, exportar como diagrama/JSON

### 2.3 Detalhes por Página
| Nome da Página | Nome do Módulo | Descrição da Funcionalidade |
|---|---|---|
| Início | Hero/Manifesto | Define o tom e o objetivo; CTA para “começar pela trilha” e “abrir o playground”. |
| Início | Mapa Mental | Visualização estática/animada dos conceitos (Agente, Ferramentas, Memória, Planejamento, Roteamento, Observabilidade). |
| Início | Cards de Trilhas | Lista de trilhas com duração estimada e nível. |
| Trilhas | Navegação | Lista lateral de lições; âncoras e progresso local (apenas no browser). |
| Trilhas | Lição | Conteúdo com exemplos e “perguntas de checagem” (quiz rápido). |
| Trilhas | Glossário | Termos clicáveis com definição curta e links internos. |
| Playground | Montador de Fluxo | UI para escolher objetivo, agentes, ferramentas e estratégia de orquestração. |
| Playground | Execução Simulada | Roda uma simulação determinística (mock) e gera logs por etapa (planejar → selecionar ferramenta → executar → validar). |
| Playground | Visualização de Pipeline | Diagrama do fluxo gerado a partir das escolhas (renderizado com Mermaid). |
| Playground | Cenários Prontos | Botões para carregar exemplos (ex.: “Suporte ao cliente”, “Pesquisa + resumo”, “Agente com checagem”). |
| Playground | Exportar | Exporta o “plano” como JSON para copiar/colar. |

## 3. Processo Central
O usuário aprende em duas rotas principais: (1) consumo guiado pelas Trilhas; (2) aprendizado exploratório via Playground.

```mermaid
flowchart TD
  A["Abrir a aplicação"] --> B["Escolher: Trilhas ou Playground"]
  B --> C["Trilhas: selecionar um tópico"]
  C --> D["Ler lição + exemplos"]
  D --> E["Responder checagem rápida"]
  E --> F["Avançar para próxima lição"]
  B --> G["Playground: escolher cenário ou objetivo"]
  G --> H["Configurar: agentes, ferramentas, estratégia"]
  H --> I["Executar simulação"]
  I --> J["Ver logs + diagrama + recomendações"]
```

## 4. Design da Interface

### 4.1 Estilo Visual
- Direção: “editorial técnico” com estética de pôster (alto contraste), tipografia expressiva e detalhes de grid
- Paleta: carvão/ink como base + acento “cobalto” e “âmbar” (duas cores bem definidas)
- Botões: contorno forte + hover com deslocamento sutil (“print poster feel”)
- Tipografia:
  - Títulos: serifada expressiva (Google Font) para dar personalidade
  - Corpo: sans legível (Google Font) para leitura longa
- Layout: desktop-first; grid editorial (12 colunas), blocos assimétricos, seções com “legendinhas” (labels)
- Ícones: linha simples (lucide-react), usados com parcimônia
- Motion: entrada com stagger leve, hover com micro-interações, transições rápidas e “secas”

### 4.2 Visão Geral de UI por Página
| Nome da Página | Nome do Módulo | Elementos de UI |
|---|---|---|
| Início | Hero/Manifesto | Título grande, subtítulo curto, CTAs, fundo com textura/grain leve e grid. |
| Início | Mapa Mental | Cards conectados e animação sutil de “pulsar” nos nós. |
| Trilhas | Navegação | Sidebar fixa com itens, indicador de progresso, busca simples por termo. |
| Trilhas | Lição | Conteúdo em blocos (definição → exemplo → armadilhas → checklist). |
| Playground | Montador | Controles com chips/toggles, presets, validação de configuração. |
| Playground | Logs/Diagrama | Painel dividido: logs à esquerda, diagrama à direita; sticky header. |

### 4.3 Responsividade
- Desktop-first com adaptação para mobile (sidebar colapsa, painéis viram abas)
- Alvos de toque adequados e tipografia responsiva

### 4.4 Orientação de Cena 3D (se aplicável)
[Não aplicável na V1.]

