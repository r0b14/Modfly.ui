# Changelog

## 1.1.0 — em preparação

### Biblioteca

- CSS compilado exportado em `@modfly/ui/styles.css` e distribuição com assets incorporados.
- SVGs incorporados como componentes React tipados.
- `PageRenderError` promovido do legado; API de componentes e tipos mantida no índice público.
- Accordion, cartões, glossário, tooltip e modal com melhorias de teclado e identificação acessível.
- `ButtonLink`, `Tooltip`, `Cards`, `CardFlip`, `Quotes` e `Carousel` com visual e API novos; as versões anteriores seguem exportadas com o sufixo `Legacy`.
- Accordion, LearningBlock, Minibanner, Glossary e Container redesenhados.
- Estados iniciais estáveis para SSR e correções de imagens e layouts estreitos.

### Atividades

- Novo `@modfly/ui-avamec`: sete formatos de questão, provider, controlador e adaptadores explícitos.
- Payload binário, respostas detalhadas separadas, persistência ordenada e restauração.
- Proteção contra envios duplicados e bloqueio de resultados incertos.
- Homologação real pendente; migração do progresso legado exige tratamento específico do curso.

### Ferramentas e documentação

- CLI `modfly init/list/add`, catálogo versionado, código editável, assets portáveis e tratamento de conflitos.
- READMEs dos pacotes e documentação técnica atualizados.
- Site em português e inglês e Storybook com apresentação bilíngue.
- Publicação do site e do Storybook em VPS com Docker.
- Aula de exemplo consome os novos pacotes.
- CI com lint, tipos, builds, testes de comportamento, navegador e consumidores externos.

Esta seção não registra uma publicação já realizada. Consulte `docs/projeto/entrega-v1.1.md` para evidências e condições de lançamento.
