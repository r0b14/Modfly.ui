# Padrão de Integração API AVAMEC - Questões

Este documento descreve o padrão de payload JSON utilizado para submissão de respostas de atividades avaliativas para a API do AVAMEC no projeto EDC-SEB.

## 1. Visão Geral

O sistema utiliza uma abordagem de **validação no frontend**. O cliente (aplicação React) é responsável por determinar se a resposta do usuário está correta ou incorreta. O payload enviado para a API reflete apenas o status de acerto ou erro, abstraindo a lógica específica de cada tipo de questão (múltipla escolha, correlação, drag & drop, etc.).

## 2. Estrutura do Payload

O envio é feito através de um objeto JSON contendo o identificador da atividade e uma lista de questões com seus respectivos gabaritos binários.

```json
{
  "identificador": "string",
  "nomeAtividade": "string",
  "questoes": [
    {
      "identificador": "string",
      "gabaritos": [
        { "chave": "string", "valor": "string" },
        { "chave": "string", "valor": "string" }
      ]
    }
  ]
}
```

## 3. Detalhamento dos Campos

### 3.1. Cabeçalho da Atividade

| Campo | Formato | Descrição | Exemplo |
| :--- | :--- | :--- | :--- |
| `identificador` | `moduloAvaliativo_S{slide}M{modulo}` | ID único da atividade avaliativa. | `moduloAvaliativo_S12M2` |
| `nomeAtividade` | `MA_S{slide}M{modulo}` | Nome curto da atividade. | `MA_S12M2` |

* **{slide}**: Número do slide/página onde a atividade se encontra.
* **{modulo}**: Número do módulo atual.

### 3.2. Lista de Questões (`questoes`)

Array de objetos representando cada questão respondida na atividade.

| Campo | Formato | Descrição | Exemplo |
| :--- | :--- | :--- | :--- |
| `identificador` | `S{slide}M{modulo}_{numero}` | ID único da questão. Deve corresponder ao ID da atividade com sufixo numérico. | `S12M2_1` |
| `gabaritos` | `Array<{chave, valor}>` | Representação binária do resultado (Acerto/Erro). | Ver abaixo |

## 4. Padrão de Gabarito Binário

Para garantir compatibilidade e simplificar a validação no backend, utilizamos um padrão fixo de chaves e valores para indicar sucesso ou falha.

### ✅ Resposta Correta (Acerto)

Quando o usuário acerta a questão, o sistema envia:

```json
"gabaritos": [
  { "chave": "1", "valor": "1" },
  { "chave": "2", "valor": "0" }
]
```

### ❌ Resposta Incorreta (Erro)

Quando o usuário erra a questão, o sistema envia:

```json
"gabaritos": [
  { "chave": "1", "valor": "0" },
  { "chave": "2", "valor": "1" }
]
```

> **Nota:** A lógica de "chave 1" representar acertos e "chave 2" representar erros é uma convenção adotada para este projeto para mapear booleanos em uma estrutura de chave-valor esperada pela API.

## 5. Exemplo Completo

Exemplo de payload para uma atividade no **Módulo 2**, **Slide 12**, contendo **1 questão** que foi respondida **corretamente**:

```json
{
  "identificador": "moduloAvaliativo_S12M2",
  "nomeAtividade": "MA_S12M2",
  "questoes": [
    {
      "identificador": "S12M2_1",
      "gabaritos": [
        {
          "chave": "1",
          "valor": "1"
        },
        {
          "chave": "2",
          "valor": "0"
        }
      ]
    }
  ]
}
```

## 6. Pontos de Atenção para Desenvolvedores

1. **Consistência de IDs**: É crucial que o `identificador` da questão (`S12M2_1`) coincida com o `identificador` da atividade (`moduloAvaliativo_S12M2`) em seus prefixos. IDs órfãos (ex: questão `S11M1_1` dentro da atividade `S12M2`) causam erro 500 ou rejeição silenciosa na API.
2. **Validação Local**: Como o payload envia apenas o resultado final, toda a lógica de validação (qual alternativa é a correta, quantas seleções são permitidas, etc.) deve estar implementada e testada no componente React antes do envio.
3. **Payload centralizado**: o `@modfly/ui-avamec` monta este payload a partir da `ActivityDefinition`. Não o construa manualmente nos componentes.

## 7. Respostas detalhadas

O payload binário garante nota e tentativas, mas não guarda o que o aluno marcou. Esse estado vai em um canal separado, com `registrarDadosGenericos` e `obterDadosGenericos`. A chave e o fluxo estão em [avamec-v1.1.md](avamec-v1.1.md#persistência-e-tentativas).

## 8. Leitura do resultado

`obterRespostaAtividade(identificador)` devolve a avaliação registrada. O pacote usa `situacao` e `nota` para saber se a atividade já foi avaliada. Formato conforme a seção 5.5.6 do documento técnico do AVAMEC:

```json
{
  "status": 200,
  "data": {
    "nota": 10,
    "situacao": "AVALIADA",
    "mapaAtributos": { "quantidadeRespostasResgistradas": 1 },
    "questoesUsuario": [
      {
        "questao": { "identificador": "S12M2_1", "tipoQuestao": "INTEGRAL" },
        "respostas": [{ "chave": "1", "valor": "1" }]
      }
    ]
  }
}
```
