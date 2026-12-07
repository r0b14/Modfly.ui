import type { Meta, StoryObj } from "@storybook/react";
import { Minibanner } from "./index";

const meta: Meta<typeof Minibanner> = {
  title: "Templates/Minibanner",
  component: Minibanner,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Minibanner>;

export const Default: Story = {
  args: {
    variant: "ii",
    children: "Atividade",
  },
};

export const Leitura: Story = {
  args: {
    variant: "leitura",
    children: "Leitura complementar",
  },
};

export const FixacaoLaranja: Story = {
  args: {
    variant: "fixacaoLaranja2",
    children: "Fixação",
  },
};

export const Referencias: Story = {
  args: {
    variant: "referencias",
    children: "Referências",
  },
};

export const TituloLongo: Story = {
  name: "Título longo",
  args: { children: null },
  render: () => (
    <div>
      {(["leitura", "minifaixaVerde", "fixacaoCiano", "ii", "parapraticarEDC"] as const).map((variant) => (
        <Minibanner key={variant} variant={variant}>
          Atividade de fixação sobre justiça climática e participação da comunidade escolar
        </Minibanner>
      ))}
    </div>
  ),
};

const todasAsVariantes = [
  "faixaWifi",
  "referencias",
  "minifaixaLaranja",
  "minifaixaLaranjaEscuro",
  "fixacaoLaranja",
  "minifaixaCiano",
  "minifaixaCianoEscuro",
  "minifaixaVerde",
  "minifaixaVerdeEscuro",
  "minifaixaVerde2",
  "minifaixaAzulEscuro",
  "fixacaoAmarelo",
  "fixacaoCiano",
  "fixacaoVerde",
  "fixacaoLaranja2",
  "autoavaliacao",
  "audiovisualLaranja",
  "audiovisualAzul",
  "audiovisualAmarelo",
  "leitura",
  "leituraLaranja",
  "tarefa",
  "tarefaAzul",
  "artigos",
  "minifaixaMarrom",
  "avaliativo",
  "ii",
  "iii",
  "iv",
  "v",
  "vi",
  "minifaixalaranjaEDC",
  "minifaixarosaEDC",
  "minifaixaverdeEDC",
  "minifaixaazulEDC",
  "parapraticarEDC",
  "atividadeavaliativaEDC",
] as const;

export const TodasAsVariantes: Story = {
  name: "Todas as variantes",
  args: { children: null },
  render: () => (
    <div>
      {todasAsVariantes.map((variant) => (
        <Minibanner key={variant} variant={variant}>
          {variant}
        </Minibanner>
      ))}
    </div>
  ),
};
