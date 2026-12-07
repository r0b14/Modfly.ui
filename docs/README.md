# Documentação — Modfly UI

Índice central de toda a documentação interna do monorepo. Cada subpasta agrupa documentos por tema; os nomes de arquivo são descritivos para facilitar a busca.

> Isto é documentação **interna** do repositório (decisões técnicas, padrões e pendências). O site público de docs dos componentes é o app `apps/docs` (Next.js) — não confunda os dois.

---

## `infra/` — Arquitetura

| Documento | Conteúdo |
|---|---|
| [`guia-arquitetura-react-e-bibliotecas.md`](infra/guia-arquitetura-react-e-bibliotecas.md) | Guia de estudo sobre organização de projetos React, monorepos e bibliotecas de componentes. |

## `front/` — Padrões de frontend e assets

| Documento | Conteúdo |
|---|---|
| [`padrao-documentacao-componentes.md`](front/padrao-documentacao-componentes.md) | Padrão obrigatório para criar páginas de documentação de componentes em `apps/docs` (estrutura, seções, classes CSS). |
| [`guia-assets-png-svg.md`](front/guia-assets-png-svg.md) | Qual formato usar e como importar PNG e SVG em `packages/ui`. |
| [`assets-multi-curso.md`](front/assets-multi-curso.md) | Como organizar cores e artes por curso e exportá-las do Figma. |

## `projeto/` — Pendências, fluxo e FAQ

| Documento | Conteúdo |
|---|---|
| [`fluxo-saudavel-componentes.md`](projeto/fluxo-saudavel-componentes.md) | Decisão de arquitetura sobre o fluxo correto entre curso, Storybook, `packages/ui` e site público de docs. |
| [`pendencias.md`](projeto/pendencias.md) | O que falta para a v1.1, passos de publicação no npm e limites conhecidos. |
| [`migracao-v1.1.md`](projeto/migracao-v1.1.md) | Mudanças de API e de consumo para cursos existentes. |
| [`faq-basic-projetestack.md`](projeto/faq-basic-projetestack.md) | Perguntas frequentes sobre o funcionamento da lib e do processo de migração. |

## `integracoes/` — Integração com a API AVAMEC

| Documento | Conteúdo |
|---|---|
| [`avamec-v1.1.md`](integracoes/avamec-v1.1.md) | Contrato atual do `@modfly/ui-avamec`: adaptadores, persistência, falhas e homologação. |
| [`avamec-padrao-payload-api-questoes.md`](integracoes/avamec-padrao-payload-api-questoes.md) | Padrão de payload JSON para submissão de respostas de atividades à API AVAMEC. |

## `copyright/` — Licenciamento

| Documento | Conteúdo |
|---|---|
| [`licenca-mit.md`](copyright/licenca-mit.md) | Explicação da licença MIT aplicada ao projeto e orientação sobre atribuição. Texto legal completo em [`LICENSE`](../LICENSE) na raiz. |

