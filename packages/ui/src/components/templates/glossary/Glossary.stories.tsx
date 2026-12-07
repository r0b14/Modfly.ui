import type { Meta, StoryObj } from "@storybook/react";
import { Glossary } from "./index";

const meta: Meta<typeof Glossary> = {
  title: "Templates/Glossary",
  component: Glossary,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <p style={{ maxWidth: 640, margin: "0 auto", padding: "24px 0 200px", lineHeight: 1.7 }}>
        Nas escolas, a prática de <Story /> convida estudantes, famílias e educadores a construir
        juntos uma resposta para o conflito.
      </p>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Glossary>;

export const Default: Story = {
  args: {
    word: "Justiça Restaurativa",
    definition:
      "Uma abordagem de resolução de conflitos que se concentra em reparar o dano causado às pessoas e relacionamentos, em vez de focar apenas na punição do infrator.",
    hasBoldTitle: true,
  },
};

export const SemTituloEmNegrito: Story = {
  name: "Sem título em negrito",
  args: {
    word: "Mediação",
    definition: "Processo de facilitação de diálogo entre partes em conflito, conduzido por um terceiro neutro.",
    hasBoldTitle: false,
  },
};
