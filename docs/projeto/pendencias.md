# Pendências e publicação da v1.1

Lista única do que falta. Conferida em 7 de dezembro de 2026. Ao concluir um item, apague-o daqui.

## Pendências

| Item | Situação | O que falta |
|---|---|---|
| Pacotes no npm | `@modfly/ui`, `@modfly/ui-avamec` e `modfly` ainda não existem no registro | Criar a organização `@modfly`, cadastrar o secret `NPM_TOKEN` e rodar o workflow Release |
| Homologação AVAMEC | Testada só com simulador | Acesso ao ambiente de homologação e o roteiro de [avamec-v1.1.md](../integracoes/avamec-v1.1.md#homologação-obrigatória) |
| Domínio do site e do Storybook | `modfly.design` e `storybook.modfly.design` sem DNS; os containers rodam só em localhost na VPS | Seguir [deploy/README.md](../../deploy/README.md#migrar-da-vercel) e depois remover os arquivos da Vercel |
| Página do `PageRenderError` | Componente exportado e com story, sem página no portal | Criar a página conforme o [padrão](../front/padrao-documentacao-componentes.md) |

## Publicar no npm

1. Rode `pnpm install --frozen-lockfile`, `pnpm check`, `pnpm test:e2e` e `pnpm test:packages`.
2. Execute o workflow Release no canal `next`. Ele publica uma candidata com sufixo `-rc.<execução>`.
3. Homologue a candidata no AVAMEC e guarde o endereço da evidência.
4. Execute o workflow no canal `latest`, informando esse endereço.
5. Instale os três pacotes a partir do registro em um projeto novo e confira.

Se a publicação parar entre pacotes, consulte as versões já publicadas antes de retomar: versões do npm são imutáveis. Em caso de regressão, volte a dist-tag para a versão anterior e corrija em uma nova versão.

## Limites conhecidos

- A resposta escrita é comparada como texto, sem avaliação semântica.
- Um envio AVAMEC sem confirmação fica bloqueado até ser reconciliado na plataforma.
- O progresso de alunos em cursos antigos não é migrado automaticamente.
