import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, type BgVariant } from "./index";

const meta: Meta<typeof Accordion> = {
  title: "Organisms/Accordion",
  component: Accordion,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  args: {
    title: "O que é Justiça Restaurativa?",
    bgColor: 1,
    children: (
      <p>
        Um processo colaborativo que reúne todas as partes afetadas por uma ofensa para decidir
        coletivamente como lidar com suas consequências.
      </p>
    ),
  },
};

export const VarianteSol: Story = {
  name: "Variante sol (bgColor 7)",
  args: {
    title: "Para refletir",
    bgColor: 7,
    children: <p>Layout especial com o ícone de sol animado ao abrir/fechar.</p>,
  },
};

export const VarianteValeAPena: Story = {
  name: "Variante vale a pena explicar (bgColor 23)",
  args: {
    title: "Vale a pena explicar",
    bgColor: 23,
    children: (
      <ul>
        <li>Conhecer o projeto de pesquisa que originou este curso;</li>
        <li>Entender o que são gases de efeito estufa e suas principais causas;</li>
        <li>Refletir sobre como os impactos da emergência climática afetam de maneira desigual grupos e comunidades já historicamente mais vulnerabilizados.</li>
      </ul>
    ),
  },
};

export const VarianteCompacta: Story = {
  name: "Variante compacta (bgColor 9)",
  args: {
    title: "Pergunta rápida",
    bgColor: 9,
    children: <p>Cabeçalho menor, usado para blocos de pergunta e resposta curtos.</p>,
  },
};

export const TituloLongo: Story = {
  name: "Título longo, aberto por padrão",
  args: { title: "", bgColor: 4, children: null },
  render: () => (
    <div>
      {([1, 2, 4, 7, 8, 13, 23] as const).map((bgColor) => (
        <Accordion
          key={bgColor}
          bgColor={bgColor}
          defaultOpen
          title="Como a comunidade escolar pode participar das decisões sobre o clima"
        >
          <p>O conteúdo tem altura livre: textos longos não são cortados.</p>
        </Accordion>
      ))}
    </div>
  ),
};

export const PorCurso: Story = {
  name: "Assets por curso (course)",
  args: {
    title: "Módulo 1 · PCE",
    bgColor: 1,
    course: "pce",
    children: <p>Quando `course` é informado, os assets do curso substituem `bgColor`.</p>,
  },
};

const todasAsVariantes = Array.from({ length: 23 }, (_, i) => (i + 1) as BgVariant);

function Galeria({ defaultOpen }: { defaultOpen?: boolean }) {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto" }}>
      {todasAsVariantes.map((bgColor) => (
        <Accordion key={bgColor} bgColor={bgColor} defaultOpen={defaultOpen} title={`Título da seção ${bgColor}`}>
          <p>
            Um processo colaborativo que reúne todas as partes afetadas por uma ofensa para decidir
            coletivamente como lidar com suas consequências e implicações para o futuro.
          </p>
        </Accordion>
      ))}
      <Accordion bgColor={1} course="pce" defaultOpen={defaultOpen} title="Apresentação (curso PCE)">
        <p>Layout próprio do curso de Pensamento Computacional, com moldura roxa e miolo creme.</p>
      </Accordion>
    </div>
  );
}

export const TodasAsVariantes: Story = {
  name: "Todas as variantes",
  args: { title: "", bgColor: 1, children: null },
  render: () => <Galeria />,
};

export const TodasAbertas: Story = {
  name: "Todas as variantes, abertas",
  args: { title: "", bgColor: 1, children: null },
  render: () => <Galeria defaultOpen />,
};
