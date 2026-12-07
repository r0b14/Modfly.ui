import type { Meta, StoryObj } from "@storybook/react";
import { Container } from "./index";
import { Accordion } from "../../organisms/accordion";
import { LearningBlock } from "../../organisms/learningBlock";
import { Glossary } from "../glossary";
import { Minibanner } from "../minibanner";

const meta: Meta<typeof Container> = {
  title: "Templates/Container",
  component: Container,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof Container>;

export const Default: Story = {
  name: "Página de aula",
  args: {
    children: (
      <>
        <Minibanner variant="leitura">Leitura complementar</Minibanner>
        <p>
          O Container define a coluna da aula: largura máxima, respiro nas laterais e espaço entre os
          blocos. Assim, um texto sobre{" "}
          <Glossary
            word="justiça climática"
            definition="Ideia de que os efeitos da crise climática atingem grupos de forma desigual e pedem respostas que reparem essa desigualdade."
            hasBoldTitle
          />{" "}
          fica alinhado aos demais componentes.
        </p>
        <Accordion bgColor={4} title="O que você vai aprender">
          <p>Os conceitos centrais do módulo e como aplicá-los na sua escola.</p>
        </Accordion>
        <LearningBlock variant={1}>
          <p>Como a sua comunidade escolar percebe os efeitos da emergência climática?</p>
        </LearningBlock>
      </>
    ),
  },
};

export const ColunaDeLeitura: Story = {
  name: "Coluna de leitura (maxWidth)",
  args: {
    maxWidth: 720,
    children: (
      <>
        <h3>Uma coluna mais estreita</h3>
        <p>
          Para textos longos, limite a largura: linhas de até 80 caracteres são mais confortáveis de
          ler do que linhas que atravessam a tela inteira.
        </p>
      </>
    ),
  },
};
