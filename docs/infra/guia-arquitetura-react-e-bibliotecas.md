# Guia de estudo: projetos React e bibliotecas de componentes

Conceitos que embasam a organização do Modfly UI.

## 1. Por que a organização de pastas importa

Estrutura de pastas não é estética — ela comunica **intenção e fronteiras**. Um bom layout de projeto responde, só pelo caminho do arquivo, a três perguntas:

- **O que é isso?** (componente, hook, config, asset, página)
- **Quem pode depender disso?** (é público/exportado ou é detalhe interno?)
- **O que acontece se eu editar isso?** (afeta um app, ou afeta todo mundo que instala o pacote?)

Quando a estrutura não responde a essas perguntas com clareza, o time perde tempo adivinhando, e erros de arquitetura se tornam mais prováveis.

---

## 2. Padrões de organização de componentes

**Atomic Design** (o padrão usado no Modfly UI: `atoms/molecules/organisms/templates`) organiza componentes por **complexidade/composição**:

| Camada | Definição | Exemplo no projeto |
|---|---|---|
| Atoms | Menor unidade, sem composição interna | `Tooltip`, `Check`, `ButtonLink` |
| Molecules | Combinação de poucos atoms com um propósito | `Cards`, `Citation` |
| Organisms | Seções completas, com lógica e estado próprios | `Accordion`, `LearningBlock` |
| Templates | Estruturas de página/layout, sem conteúdo final | `Carousel`, `Pagination` |

**Vantagens:** vocabulário compartilhado com design (Figma costuma usar os mesmos termos), fácil localizar "o quão complexo" é um componente.

**Limitação conhecida:** Atomic Design não diz nada sobre *domínio* — um projeto grande pode acabar com uma pasta `organisms/` gigante misturando componentes de features completamente diferentes. A alternativa comum é a **organização por feature/domínio** (`features/checkout/`, `features/auth/`), que agrupa por *o que o código faz para o negócio*, não por *tamanho técnico*. Para uma **biblioteca de UI genérica** (como é o caso do Modfly UI), Atomic Design costuma ser a escolha certa, porque não há "domínio de negócio" — só componentes visuais reutilizáveis. Já em um curso completo (com módulos, contexto e navegação), uma estrutura por feature tende a escalar melhor no longo prazo.

**Colocation (princípio geral, independente do padrão escolhido):** tudo que só faz sentido junto com um componente deve morar ao lado dele — teste, story, assets, estilos:

```
Cards/
  index.tsx
  Cards.test.tsx
  Cards.stories.tsx
  assets/
    topBlue.svg
```

Isso é o que `packages/ui/src/components/**/assets/` já faz corretamente — evita uma pasta `assets/` global desconectada dos componentes que a usam.

---

## 3. Monorepo: `apps/` vs `packages/`

Um **monorepo** existe para permitir que múltiplos projetos relacionados (apps e libs) compartilhem código, versionamento e ferramentas de build sem precisar publicar cada mudança interna no npm antes de testá-la.

Regra de ouro, universal em qualquer monorepo (pnpm workspaces, Turborepo, Nx, Lerna):

> **A dependência flui em um único sentido: `apps/*` pode depender de `packages/*`, nunca o contrário.**

Se um `package` começar a importar algo de dentro de `apps/`, isso é um sinal de arquitetura invertida — geralmente significa que o código deveria ser promovido para dentro do próprio `package`, não referenciado de fora.

**Por que Turborepo/pnpm importam aqui:** eles fazem *cache de build* baseado em quais arquivos mudaram. Se `packages/ui` muda, o Turborepo sabe que só quem depende dele (`storybook`, `curso-template` e a CLI) precisa rebuildar — o resto do monorepo não é tocado. Esse ganho de performance só existe se o grafo de dependências (`workspace:*`) estiver correto.

---

## 4. Anatomia de uma biblioteca de componentes (npm package) bem feita

Como o propósito final do projeto é publicar `@modfly/ui` no npm, vale destacar os requisitos que diferenciam uma **lib** de uma **aplicação**:

1. **Ponto de entrada único (`index.ts`)** — tudo que é público passa por ali com `export`. Ninguém importa `@modfly/ui/dist/components/Cards/Cards.tsx` diretamente; a estrutura de pastas interna pode mudar livremente sem quebrar quem consome a lib, desde que o `index.ts` mantenha os mesmos exports.
2. **Sem efeitos colaterais no ambiente do consumidor** — nada de `import './global.css'` que vaze estilos para o app que instala a lib, nada de depender de `react-router-dom` internamente (por isso a `Pagination` recebe callbacks injetados em vez de chamar `useNavigate()` direto).
3. **`peerDependencies`, não `dependencies`, para o framework host** — `react`/`react-dom` ficam como peer para não duplicar o React na árvore de `node_modules` do consumidor (já está correto em `packages/ui/package.json`).
4. **Build gerando múltiplos formatos** — `dist/index.mjs` (ESM, para bundlers modernos), `dist/index.js` (CJS, para Node antigo), `dist/index.d.ts` (tipos). É o que `tsup` já entrega aqui.
5. **Assets bundlados, não referenciados por caminho relativo do projeto-fonte** — um PNG/SVG usado internamente pelo componente precisa ser resolvido pelo bundler da lib (loader `.png`/`.svg` do `tsup`), nunca por um path que só existe dentro do monorepo (esse é o motivo de existir `docs/front/guia-assets-png-svg.md`).
6. **Versionamento semântico com cada mudança rastreada** — ferramentas como *Changesets* existem para que cada PR declare se a mudança é `patch`/`minor`/`major`, gerando changelog e bump de versão automaticamente. Sem isso, publicar no npm vira um processo manual propenso a erro de versão.
7. **Tree-shaking** — exports nomeados (`export { Cards }`, não `export default`) e a flag `sideEffects` no `package.json` (aqui, só os arquivos CSS) permitem que bundlers do consumidor removam componentes não usados do bundle final.

---

## 5. Como evitar duplicação em migrações de monorepo

Quando se está migrando um app legado para uma lib nova, é comum sentir a tentação de "congelar uma cópia de segurança" antes de mexer. Formas mais seguras de fazer isso **sem duplicar arquivos fisicamente**:

- **Git como memória, não o filesystem.** Uma tag (`git tag pre-migration-ui`) ou branch (`legacy/pre-migration`) preserva o estado exato de qualquer commit para sempre, sem ocupar espaço na árvore de trabalho nem exigir manutenção.
- **Uma fonte, um destino.** Migrar deveria ser: ler do curso, escrever em `packages/ui`, apagar o componente antigo assim que a versão nova estiver validada — nunca manter as duas versões "vivas" ao mesmo tempo por tempo indefinido.
- **Se uma cópia de referência for mesmo necessária**, ela deve ficar **fora** do glob de workspaces (ex: `_archive/`) e ter um `README.md` explícito dizendo "não editar, não importar, será removido em X".
- **Checklist de saúde de migração:** se depois de X meses uma pasta "temporária" ainda existe e ninguém tem certeza se pode apagar, vale revisar migrações em andamento periodicamente com uma pergunta simples: *"o que trava a exclusão desta pasta hoje?"*.

---

## 6. Checklist rápido para avaliar a saúde de uma arquitetura de monorepo

- Toda pasta em `packages/*` é realmente buildável e importada por pelo menos um outro workspace?
- Nenhum `package` importa de dentro de `apps/`?
- Existe apenas **uma** fonte de verdade para cada componente/lógica (nenhuma cópia "congelada" sem dono)?
- A lib publicável tem ponto de entrada único, sem vazamento de CSS/assets/roteamento para o consumidor?
- Pastas temporárias/transitórias têm um critério explícito e datado de quando deixam de existir?

---

## Referências para aprofundar

- [Turborepo — Structuring a repository](https://turbo.build/repo/docs/crafting-your-repository/structuring-a-repository)
- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Atomic Design (Brad Frost)](https://atomicdesign.bradfrost.com/)
- [Changesets](https://github.com/changesets/changesets) — versionamento semântico em monorepos
- [tsup](https://tsup.egoist.dev/) — bundler usado em `packages/ui`
- Ver também: [`fluxo-saudavel-componentes.md`](../projeto/fluxo-saudavel-componentes.md)
