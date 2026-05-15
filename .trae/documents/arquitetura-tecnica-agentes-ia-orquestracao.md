## 1. Desenho de Arquitetura

```mermaid
flowchart TB
  U["Usuário"] --> FE["Next.js (App Router)"]
  FE --> UI["UI (React)"]
  UI --> MDX["Conteúdo (MDX/JSON local)"]
  UI --> SIM["Simulador (engine local)"]
  UI --> MER["Render de Mermaid"]
  UI --> ST["Estado local (React hooks)"]
```

## 2. Descrição de Tecnologia
- Frontend: Next.js (React) + TypeScript
- Estilização: Tailwind CSS
- Conteúdo: arquivos locais em JSON/MDX (sem CMS na V1)
- Diagramas: Mermaid (render no cliente)
- Build/Deploy: scripts padrão do Next.js
- Backend: Nenhum na V1 (tudo local e determinístico)

## 3. Definições de Rotas
| Rota | Propósito |
|---|---|
| / | Início com visão geral e atalhos |
| /trilhas | Conteúdo didático estruturado |
| /playground | Simulador de orquestração com logs e diagrama |

## 4. Definições de API (se existir backend)
[Não aplicável na V1.]

## 5. Diagrama de Arquitetura de Servidor (se existir backend)
[Não aplicável na V1.]

## 6. Modelo de Dados (se aplicável)

### 6.1 Definição de Modelo
O produto é essencialmente “conteúdo + simulação”, com estruturas de dados locais:
- Lição: id, título, nível, duração, corpo (MDX), termos do glossário, perguntas de checagem
- Glossário: termo, definição curta, links internos
- Cenário do Playground: id, objetivo, ferramentas disponíveis, estratégia, saídas esperadas
- Execução Simulada: etapas (planejar, decidir, agir, verificar), logs, recomendações

### 6.2 DDL (se aplicável)
[Não aplicável na V1.]

