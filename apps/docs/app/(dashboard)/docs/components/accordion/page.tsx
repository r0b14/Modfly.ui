import { DocCodeBlock } from "@/components/docs/DocCodeBlock";
import { Callout } from "@/components/docs/Callout";
import { Pager } from "@/components/docs/Pager";
import { RightToc } from "@/components/docs/RightToc";
import { Lang } from "@/lib/i18n";
import { AccordionPCEPreview } from "./AccordionPreview";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accordion",
  description: "Componente de revelação progressiva com cabeçalho visual rico. Usado em módulos de e-learning para organizar seções de conteúdo como \"Para saber mais\",…",
  alternates: { canonical: "/docs/components/accordion" },
};

const PT_TOC_ENTRIES = [
  { id: "visao-geral", label: "Visão geral" },
  { id: "preview", label: "Visualização" },
  { id: "props", label: "Propriedades" },
  { id: "uso", label: "Como usar" },
  { id: "variantes", label: "Variantes" },
  { id: "acessibilidade", label: "Acessibilidade", level: 3 as const },
];

const EN_TOC_ENTRIES = [
  { id: "overview", label: "Overview" },
  { id: "preview", label: "Preview" },
  { id: "props", label: "Props" },
  { id: "usage", label: "Usage" },
  { id: "variants", label: "Variants" },
  { id: "accessibility", label: "Accessibility", level: 3 as const },
];

export default function AccordionPage() {
  return <Lang pt={<PtContent />} en={<EnContent />} />;
}

function PtContent() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px] min-h-screen">
      <div className="min-w-0 px-4 sm:px-6 lg:px-10">
        {/* Cabeçalho */}
        <header className="doc-head">
          <div className="doc-cat">Organismos · Referência</div>
          <h1 className="doc-title">
            Accordion<i>.</i>
          </h1>
          <p className="doc-lead">
            Componente de revelação progressiva com cabeçalho visual rico.
            Usado em módulos de e-learning para organizar seções de conteúdo
            como &quot;Para saber mais&quot;, &quot;Sugestão de resposta&quot; e &quot;Dica de
            aprofundamento&quot; sem sobrecarregar visualmente a página.
          </p>
          <div className="doc-meta">
            <div className="doc-meta-item">
              Pacote <b>@modfly/ui</b>
            </div>
            <div className="doc-meta-item">
              Categoria <b>organismo</b>
            </div>
            <div className="doc-meta-item">
              Props <b>15</b>
            </div>
            <div className="doc-meta-item">
              Status <b style={{ color: "var(--green)" }}>estável</b>
            </div>
          </div>
        </header>

        <article className="doc-prose">
          {/* 01 — Visão geral */}
          <section id="visao-geral">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#visao-geral" aria-hidden="true">#</a>
              <span className="doc-h2-num">01 · Contexto</span>
              Visão geral
            </h2>
            <p className="doc-p">
              O <code>Accordion</code> foi projetado para o contexto de cursos
              online, onde o conteúdo precisa ser hierarquizado sem perder a
              identidade visual de cada produto. Cada variante tem um cabeçalho
              com imagem de fundo própria, definida pela prop <code>bgColor</code>.
            </p>
            <p className="doc-p">
              A partir da prop <code>course</code>, o componente passa a usar um
              sistema de asset maps por curso — o conjunto correto de imagens é
              selecionado automaticamente sem crescer a lógica interna do componente.
            </p>

            <Callout variant="info" label="Quando usar">
              <p>
                Use <code>Accordion</code> para seções opcionais ou complementares
                dentro de um módulo: gabaritos, aprofundamentos, dicas. Para listas
                de itens numerados independentes, prefira <code>StarList</code>.
              </p>
            </Callout>
          </section>

          {/* 02 — Preview */}
          <section id="preview">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#preview" aria-hidden="true">#</a>
              <span className="doc-h2-num">02 · Demo</span>
              Visualização
            </h2>
            <p className="doc-p">
              Clique no cabeçalho para alternar entre aberto e fechado:
            </p>

            {/* Preview PCE — fechado */}
            <div className="my-7 bg-[var(--paper)] border border-rule rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-rule bg-[var(--bg)]">
                <span className="font-jetbrains text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] mono">
                  Prévia · Accordion / course=&quot;pce&quot;
                </span>
                <span className="ml-auto font-jetbrains text-[9px] text-[var(--muted)] bg-[var(--bg-2)] py-[2px] px-[7px] rounded-full border border-rule mono">
                  organismo
                </span>
              </div>
              <div className="p-10 bg-white flex justify-center">
                <AccordionPCEPreview title="Para saber mais" />
              </div>
              <div className="px-4 py-2 border-t border-rule bg-[var(--bg)] font-jetbrains text-[10px] text-[var(--muted)] mono">
                ↑ <span className="text-[var(--ink-2)]">&lt;Accordion course=&quot;pce&quot; /&gt;</span> — clique para abrir/fechar
              </div>
            </div>

            {/* Preview PCE — segundo exemplo com título diferente */}
            <div className="my-7 bg-[var(--paper)] border border-rule rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-rule bg-[var(--bg)]">
                <span className="font-jetbrains text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] mono">
                  Prévia · Accordion / course=&quot;pce&quot; — variação de título
                </span>
              </div>
              <div className="p-10 bg-white flex justify-center">
                <AccordionPCEPreview title="Sugestão de resposta" />
              </div>
              <div className="px-4 py-2 border-t border-rule bg-[var(--bg)] font-jetbrains text-[10px] text-[var(--muted)] mono">
                ↑ <span className="text-[var(--ink-2)]">&lt;Accordion course=&quot;pce&quot; title=&quot;Sugestão de resposta&quot; /&gt;</span>
              </div>
            </div>
          </section>

          {/* 03 — Props */}
          <section id="props">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#props" aria-hidden="true">#</a>
              <span className="doc-h2-num">03 · API</span>
              Propriedades
            </h2>

            <div className="table-wrap">
              <table className="doc-table">
                <thead>
                  <tr>
                    <th>Prop</th>
                    <th>Tipo</th>
                    <th>Padrão</th>
                    <th>Descrição</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>title</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>ReactNode</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Texto ou JSX exibido no cabeçalho do acordeão</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>bgColor</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>BgVariant (1–22)</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Seleciona o conjunto de assets de fundo do cabeçalho. Cada número corresponde a uma identidade visual diferente</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>course</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>&quot;pce&quot;</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Quando informado, usa o layout e as cores do curso correspondente e ignora <code>bgColor</code></td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>children</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>ReactNode</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Conteúdo revelado quando o acordeão está aberto</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>variant</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>&quot;static&quot; | &quot;dynamic&quot; | &quot;borderful&quot;</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>&quot;static&quot;</span></td>
                    <td>Controla a largura máxima: <code>static</code> usa largura de coluna, <code>dynamic</code> expande até 950px</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>titleColor</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>por variante</span></td>
                    <td>Cor do título fechado; o padrão já contrasta com a arte da variante</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>titleColor2</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>por variante</span></td>
                    <td>Cor do título aberto; o padrão já contrasta com a arte da variante</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>bgInsideColor</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>por variante</span></td>
                    <td>Cor de fundo da área de conteúdo; o padrão é um tom claro da variante</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>upArrowColorVariant</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>ArrowVariant (1–12)</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Troca a seta do estado fechado por um dos assets; por padrão ela segue as cores da variante</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>downArrowColorVariant</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>ArrowVariant (1–12)</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Troca a seta do estado aberto por um dos assets; por padrão ela segue as cores da variante</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>headerHeight</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>&quot;92px&quot; / &quot;76px&quot; no celular</span></td>
                    <td>Altura mínima do cabeçalho (ex: &quot;120px&quot;); títulos longos a aumentam</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>iconBackColor</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Cor de fundo circular por trás do ícone de seta</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>defaultOpen</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>boolean</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>false</span></td>
                    <td>Começa com o conteúdo aberto</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>textColor</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>&quot;#333333&quot;</span></td>
                    <td>Cor do texto do conteúdo</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>sidePadding</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>&quot;32px&quot; / &quot;20px&quot; no celular</span></td>
                    <td>Recuo lateral do conteúdo</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <Callout variant="tip" label="bgColor vs course">
              <p>
                Use <code>bgColor</code> (1–23) para os estilos legados baseados em
                assets de fundo fixos. Use <code>course</code> para novos cursos —
                ele aplica o layout e as cores do curso, definidos em{" "}
                <code>accordion/assets.ts</code>.
              </p>
            </Callout>
          </section>

          {/* 04 — Uso */}
          <section id="uso">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#uso" aria-hidden="true">#</a>
              <span className="doc-h2-num">04 · Exemplos</span>
              Como usar
            </h2>

            <h3 className="doc-h3">Uso básico</h3>
            <DocCodeBlock
              filename="Unidade01.tsx"
              raw={`import { Accordion } from '@modfly/ui'\n\nexport function Aula01() {\n  return (\n    <Accordion\n      title="Para saber mais"\n      bgColor={1}\n      bgInsideColor="#FFEDB8"\n      titleColor="#FFFFFF"\n      titleColor2="#FFFFFF"\n      variant="static"\n    >\n      <p>Conteúdo complementar do módulo.</p>\n    </Accordion>\n  )\n}`}
            >
              <pre style={{ margin: 0 }}>
                <span className="tok-key">import</span>{" "}{"{ "}
                <span className="tok-tag">Accordion</span>
                {" }"}{" "}
                <span className="tok-key">from</span>{" "}
                <span className="tok-str">&apos;@modfly/ui&apos;</span>
                {"\n\n"}
                <span className="tok-key">export function</span>{" "}
                <span className="tok-fn">Aula01</span>() {"{"}
                {"\n"}
                {"  "}<span className="tok-key">return</span> ({"\n"}
                {"    "}&lt;<span className="tok-tag">Accordion</span>{"\n"}
                {"      "}<span className="tok-attr">title</span>=<span className="tok-str">&quot;Para saber mais&quot;</span>{"\n"}
                {"      "}<span className="tok-attr">bgColor</span>={"{"}<span className="tok-num">1</span>{"}"}{"\n"}
                {"      "}<span className="tok-attr">titleColor</span>=<span className="tok-str">&quot;#FFFFFF&quot;</span>{"\n"}
                {"    "}&gt;{"\n"}
                {"      "}&lt;<span className="tok-tag">p</span>&gt;Conteúdo complementar.&lt;/<span className="tok-tag">p</span>&gt;{"\n"}
                {"    "}&lt;/<span className="tok-tag">Accordion</span>&gt;{"\n"}
                {"  "}){"\n"}
                {"}"}
              </pre>
            </DocCodeBlock>

            <h3 className="doc-h3">Com a prop course (novo sistema)</h3>
            <p className="doc-p">
              Quando o curso tem seus próprios assets organizados em{" "}
              <code>assets/pce/</code>, use a prop <code>course</code>. O{" "}
              <code>bgColor</code> ainda precisa ser informado por enquanto, mas é
              ignorado quando <code>course</code> está presente.
            </p>
            <DocCodeBlock
              filename="Unidade01.tsx"
              raw={`<Accordion\n  title="Dica de aprofundamento"\n  bgColor={1}\n  course="pce"\n  titleColor="#FFFFFF"\n>\n  <p>Conteúdo do curso PCE.</p>\n</Accordion>`}
            >
              <pre style={{ margin: 0 }}>
                &lt;<span className="tok-tag">Accordion</span>{"\n"}
                {"  "}<span className="tok-attr">title</span>=<span className="tok-str">&quot;Dica de aprofundamento&quot;</span>{"\n"}
                {"  "}<span className="tok-attr">bgColor</span>={"{"}<span className="tok-num">1</span>{"}"}{"\n"}
                {"  "}<span className="tok-attr">course</span>=<span className="tok-str">&quot;pce&quot;</span>{"\n"}
                {"  "}<span className="tok-attr">titleColor</span>=<span className="tok-str">&quot;#FFFFFF&quot;</span>{"\n"}
                &gt;{"\n"}
                {"  "}&lt;<span className="tok-tag">p</span>&gt;Conteúdo do curso PCE.&lt;/<span className="tok-tag">p</span>&gt;{"\n"}
                &lt;/<span className="tok-tag">Accordion</span>&gt;
              </pre>
            </DocCodeBlock>

            <Callout variant="warn" label="CSS global obrigatório">
              <p>
                O componente usa <code>@emotion/css</code> para os estilos de
                container. Certifique-se que a dependência está instalada no projeto
                consumidor: <code>pnpm add @emotion/css</code>.
              </p>
            </Callout>
          </section>

          {/* 05 — Variantes */}
          <section id="variantes">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#variantes" aria-hidden="true">#</a>
              <span className="doc-h2-num">05 · Variações</span>
              Variantes
            </h2>
            <p className="doc-p">
              As 22 variantes de <code>bgColor</code> cobrem as identidades visuais
              dos cursos legados. As variantes 1–8 usam assets de fundo de largura
              total; as variantes 9–12 usam cabeçalhos menores com cores sólidas;
              as variantes 13–22 adicionam numeração incremental ao cabeçalho.
            </p>

            <div className="grid grid-cols-1 gap-5 my-7">
              {/* PCE — fechado */}
              <div className="border border-rule rounded-xl overflow-hidden bg-[var(--paper)]">
                <div className="px-4 py-2.5 border-b border-rule bg-[var(--bg)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#670098]" />
                  <span className="font-jetbrains text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] mono">
                    PCE · course=&quot;pce&quot; — estado fechado
                  </span>
                </div>
                <div className="p-8 bg-white flex justify-center">
                  {/* Replica exata do bgClosed.svg: rect rx=20 fill=#670098 */}
                  <div style={{
                    width: "100%", maxWidth: 860, height: 89,
                    background: "#670098", borderRadius: 20,
                    display: "flex", alignItems: "center",
                    justifyContent: "space-between", padding: "0 32px",
                  }}>
                    <span style={{ fontSize: 20, fontWeight: 600, color: "#F3EBBE" }}>
                      Para saber mais
                    </span>
                    <svg width="32" height="19" viewBox="0 0 50 29" fill="none">
                      <path d="M25 28.3406C22.9809 28.3406 20.9619 27.4506 19.4332 25.7035L0.627345 4.21114C-0.209115 3.25519 -0.209115 1.67292 0.627345 0.716966C1.4638 -0.238989 2.84829 -0.238989 3.68475 0.716966L22.4906 22.2093C23.8751 23.7916 26.1249 23.7916 27.5093 22.2093L46.3153 0.716966C47.1517 -0.238989 48.5362 -0.238989 49.3727 0.716966C50.2091 1.67292 50.2091 3.25519 49.3727 4.21114L30.5667 25.7035C29.038 27.4506 27.019 28.3406 25 28.3406Z" fill="#F3EBBE"/>
                    </svg>
                  </div>
                </div>
                <div className="px-4 py-2 border-t border-rule bg-[var(--bg)] font-jetbrains text-[10px] text-[var(--muted)] mono">
                  ↑ estado fechado — replica <span className="text-[var(--ink-2)]">bgClosed.svg</span>: rect rx=20 fill=#670098
                </div>
              </div>

              {/* PCE — aberto */}
              <div className="border border-rule rounded-xl overflow-hidden bg-[var(--paper)]">
                <div className="px-4 py-2.5 border-b border-rule bg-[var(--bg)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#670098]" />
                  <span className="font-jetbrains text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] mono">
                    PCE · course=&quot;pce&quot; — estado aberto
                  </span>
                </div>
                <div className="p-8 bg-white flex justify-center">
                  {/* Replica exata do bgOpen.svg: roxo externo + rect interno #F6ECBD com sombra */}
                  <div style={{
                    width: "100%", maxWidth: 860,
                    background: "#670098", borderRadius: 20, overflow: "hidden",
                  }}>
                    {/* Header */}
                    <div style={{
                      display: "flex", alignItems: "center",
                      justifyContent: "space-between", padding: "0 32px", height: 89,
                    }}>
                      <span style={{ fontSize: 20, fontWeight: 600, color: "#F3EBBE" }}>
                        Para saber mais
                      </span>
                      <svg width="32" height="19" viewBox="0 0 50 29" fill="none"
                        style={{ transform: "rotate(180deg)" }}>
                        <path d="M25 28.3406C22.9809 28.3406 20.9619 27.4506 19.4332 25.7035L0.627345 4.21114C-0.209115 3.25519 -0.209115 1.67292 0.627345 0.716966C1.4638 -0.238989 2.84829 -0.238989 3.68475 0.716966L22.4906 22.2093C23.8751 23.7916 26.1249 23.7916 27.5093 22.2093L46.3153 0.716966C47.1517 -0.238989 48.5362 -0.238989 49.3727 0.716966C50.2091 1.67292 50.2091 3.25519 49.3727 4.21114L30.5667 25.7035C29.038 27.4506 27.019 28.3406 25 28.3406Z" fill="#F3EBBE"/>
                      </svg>
                    </div>
                    {/* Área interna creme — replica rect x=20 y=23 fill=#F6ECBD com sombra */}
                    <div style={{
                      margin: "0 20px 20px 20px", borderRadius: 20,
                      background: "#F6ECBD", boxShadow: "0 4px 4px rgba(0,0,0,0.25)",
                      padding: "28px 32px", color: "#333", fontSize: 15, lineHeight: 1.7,
                    }}>
                      Aqui ficam textos complementares, links de referência ou materiais
                      de aprofundamento do módulo.
                    </div>
                  </div>
                </div>
                <div className="px-4 py-2 border-t border-rule bg-[var(--bg)] font-jetbrains text-[10px] text-[var(--muted)] mono">
                  ↑ estado aberto — replica <span className="text-[var(--ink-2)]">bgOpen.svg</span>: externo roxo + interno #F6ECBD com sombra
                </div>
              </div>

              {/* Preview interativo */}
              <div className="border border-rule rounded-xl overflow-hidden bg-[var(--paper)]">
                <div className="px-4 py-2.5 border-b border-rule bg-[var(--bg)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#670098]" />
                  <span className="font-jetbrains text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] mono">
                    PCE · interativo — clique para alternar
                  </span>
                </div>
                <div className="p-8 bg-white flex justify-center">
                  <AccordionPCEPreview title="Dica de aprofundamento" />
                </div>
              </div>
            </div>

            {/* Acessibilidade */}
            <h3 id="acessibilidade" className="doc-h3" style={{ scrollMarginTop: "88px" }}>
              Acessibilidade
            </h3>
            <p className="doc-p">
              O cabeçalho clicável deve ser um elemento focável. Na implementação
              atual, o clique está no <code>div</code> — em uma próxima versão ele
              será migrado para <code>button</code> com <code>aria-expanded</code>.
            </p>
            <ul className="prose-ul">
              <li className="prose-li">
                A seta de toggle deve ter <code>alt=&quot;&quot;</code> por ser decorativa —
                o estado aberto/fechado é comunicado pelo <code>aria-expanded</code>.
              </li>
              <li className="prose-li">
                O conteúdo oculto deve ter <code>aria-hidden=&quot;true&quot;</code> quando
                fechado para não ser lido por leitores de tela.
              </li>
              <li className="prose-li">
                A animação usa <code>max-height</code> para compatibilidade máxima.
                Usuários com <code>prefers-reduced-motion</code> devem receber a
                transição desativada via CSS.
              </li>
            </ul>

            <Callout variant="tip" label="Versão com course">
              <p>
                A prop <code>course</code> usa o mesmo cabeçalho com{" "}
                <code>background-image</code> do sistema legado, mas lê os SVGs de
                uma pasta organizada por curso (<code>assets/pce/bgClosed.svg</code>
                ). Para adicionar um novo curso, basta criar a pasta com os três
                arquivos padrão e registrar no <code>assets.ts</code>.
              </p>
            </Callout>
          </section>

          <hr className="doc-hr" />

          <Pager
            prev={{
              href: "/docs/components/referencemodal",
              label: "Anterior",
              title: "ReferenceModal",
            }}
            next={{
              href: "/docs/components/starlist",
              label: "Próximo",
              title: "StarList",
            }}
          />

          <footer className="pg-foot">
            <span>
              Atualizado em <b style={{ color: "var(--ink-2)" }}>08 Jun 2026</b>
            </span>
            <a
              href="https://github.com/r0b14/Modfly.ui/tree/main/packages/ui/src/components/organisms/accordion"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver fonte ↗
            </a>
            <a
              href="https://github.com/r0b14/Modfly.ui/issues"
              target="_blank"
              rel="noopener noreferrer"
            >
              Reportar problema
            </a>
            <span className="right">© Modfly UI · MIT</span>
          </footer>
        </article>
      </div>

      <RightToc
        entries={PT_TOC_ENTRIES}
        readTime="~5 min"
        editHref="https://github.com/r0b14/Modfly.ui"
      />
    </div>
  );
}

function EnContent() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px] min-h-screen">
      <div className="min-w-0 px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <header className="doc-head">
          <div className="doc-cat">Organisms · Reference</div>
          <h1 className="doc-title">
            Accordion<i>.</i>
          </h1>
          <p className="doc-lead">
            Progressive disclosure component with a rich visual header. Used in
            e-learning modules to organize content sections such as &quot;Learn
            more&quot;, &quot;Suggested answer&quot;, and &quot;Deep dive tip&quot;
            without visually overloading the page.
          </p>
          <div className="doc-meta">
            <div className="doc-meta-item">
              Package <b>@modfly/ui</b>
            </div>
            <div className="doc-meta-item">
              Category <b>organism</b>
            </div>
            <div className="doc-meta-item">
              Props <b>15</b>
            </div>
            <div className="doc-meta-item">
              Status <b style={{ color: "var(--green)" }}>stable</b>
            </div>
          </div>
        </header>

        <article className="doc-prose">
          {/* 01 — Overview */}
          <section id="overview">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#overview" aria-hidden="true">#</a>
              <span className="doc-h2-num">01 · Context</span>
              Overview
            </h2>
            <p className="doc-p">
              <code>Accordion</code> was designed for online courses, where content
              needs to be hierarchically structured without losing each product&apos;s
              visual identity. Each variant has a header with its own background
              image, defined by the <code>bgColor</code> prop.
            </p>
            <p className="doc-p">
              With the <code>course</code> prop, the component uses a per-course
              asset map system — the right set of images is selected automatically
              without growing the component&apos;s internal logic.
            </p>

            <Callout variant="info" label="When to use">
              <p>
                Use <code>Accordion</code> for optional or supplementary sections
                inside a module: answer keys, deep dives, tips. For independent
                numbered item lists, prefer <code>StarList</code>.
              </p>
            </Callout>
          </section>

          {/* 02 — Preview */}
          <section id="preview">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#preview" aria-hidden="true">#</a>
              <span className="doc-h2-num">02 · Demo</span>
              Preview
            </h2>
            <p className="doc-p">
              Click the header to toggle between open and closed:
            </p>

            {/* Preview PCE — closed */}
            <div className="my-7 bg-[var(--paper)] border border-rule rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-rule bg-[var(--bg)]">
                <span className="font-jetbrains text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] mono">
                  Preview · Accordion / course=&quot;pce&quot;
                </span>
                <span className="ml-auto font-jetbrains text-[9px] text-[var(--muted)] bg-[var(--bg-2)] py-[2px] px-[7px] rounded-full border border-rule mono">
                  organism
                </span>
              </div>
              <div className="p-10 bg-white flex justify-center">
                <AccordionPCEPreview
                  title="Learn more"
                  body="Supplementary texts, reference links, or in-depth module materials go here."
                />
              </div>
              <div className="px-4 py-2 border-t border-rule bg-[var(--bg)] font-jetbrains text-[10px] text-[var(--muted)] mono">
                ↑ <span className="text-[var(--ink-2)]">&lt;Accordion course=&quot;pce&quot; /&gt;</span> — click to open/close
              </div>
            </div>

            {/* Preview PCE — second example with different title */}
            <div className="my-7 bg-[var(--paper)] border border-rule rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-rule bg-[var(--bg)]">
                <span className="font-jetbrains text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] mono">
                  Preview · Accordion / course=&quot;pce&quot; — title variation
                </span>
              </div>
              <div className="p-10 bg-white flex justify-center">
                <AccordionPCEPreview
                  title="Suggested answer"
                  body="Supplementary texts, reference links, or in-depth module materials go here."
                />
              </div>
              <div className="px-4 py-2 border-t border-rule bg-[var(--bg)] font-jetbrains text-[10px] text-[var(--muted)] mono">
                ↑ <span className="text-[var(--ink-2)]">&lt;Accordion course=&quot;pce&quot; title=&quot;Suggested answer&quot; /&gt;</span>
              </div>
            </div>
          </section>

          {/* 03 — Props */}
          <section id="props">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#props" aria-hidden="true">#</a>
              <span className="doc-h2-num">03 · API</span>
              Props
            </h2>

            <div className="table-wrap">
              <table className="doc-table">
                <thead>
                  <tr>
                    <th>Prop</th>
                    <th>Type</th>
                    <th>Default</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>title</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>ReactNode</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Text or JSX displayed in the accordion header</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>bgColor</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>BgVariant (1–22)</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Selects the header background asset set. Each number corresponds to a different visual identity</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>course</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>&quot;pce&quot;</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>When provided, uses the layout and colors of the corresponding course and ignores <code>bgColor</code></td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>children</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>ReactNode</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Content revealed when the accordion is open</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>variant</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>&quot;static&quot; | &quot;dynamic&quot; | &quot;borderful&quot;</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>&quot;static&quot;</span></td>
                    <td>Controls maximum width: <code>static</code> uses column width, <code>dynamic</code> expands up to 950px</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>titleColor</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>per variant</span></td>
                    <td>Closed title color; the default already contrasts with the variant artwork</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>titleColor2</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>per variant</span></td>
                    <td>Open title color; the default already contrasts with the variant artwork</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>bgInsideColor</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>per variant</span></td>
                    <td>Content area background color; defaults to a light tone of the variant</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>upArrowColorVariant</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>ArrowVariant (1–12)</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Replaces the closed-state arrow with one of the assets; by default it follows the variant colors</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>downArrowColorVariant</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>ArrowVariant (1–12)</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Replaces the open-state arrow with one of the assets; by default it follows the variant colors</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>headerHeight</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>&quot;92px&quot; / &quot;76px&quot; on mobile</span></td>
                    <td>Minimum header height (e.g. &quot;120px&quot;); long titles increase it</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>iconBackColor</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Circular background color behind the arrow icon</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>defaultOpen</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>boolean</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>false</span></td>
                    <td>Starts with the content open</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>textColor</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>&quot;#333333&quot;</span></td>
                    <td>Content text color</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>sidePadding</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>&quot;32px&quot; / &quot;20px&quot; on mobile</span></td>
                    <td>Horizontal padding for the content</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <Callout variant="tip" label="bgColor vs course">
              <p>
                Use <code>bgColor</code> (1–23) for legacy styles based on fixed
                background assets. Use <code>course</code> for new courses — it
                applies the course&apos;s layout and colors defined in{" "}
                <code>accordion/assets.ts</code>.
              </p>
            </Callout>
          </section>

          {/* 04 — Usage */}
          <section id="usage">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#usage" aria-hidden="true">#</a>
              <span className="doc-h2-num">04 · Examples</span>
              Usage
            </h2>

            <h3 className="doc-h3">Basic usage</h3>
            <DocCodeBlock
              filename="Unit01.tsx"
              raw={`import { Accordion } from '@modfly/ui'\n\nexport function Lesson01() {\n  return (\n    <Accordion\n      title="Learn more"\n      bgColor={1}\n      titleColor="#FFFFFF"\n    >\n      <p>Supplementary content.</p>\n    </Accordion>\n  )\n}`}
            >
              <pre style={{ margin: 0 }}>
                <span className="tok-key">import</span>{" "}{"{ "}
                <span className="tok-tag">Accordion</span>
                {" }"}{" "}
                <span className="tok-key">from</span>{" "}
                <span className="tok-str">&apos;@modfly/ui&apos;</span>
                {"\n\n"}
                <span className="tok-key">export function</span>{" "}
                <span className="tok-fn">Lesson01</span>() {"{"}
                {"\n"}
                {"  "}<span className="tok-key">return</span> ({"\n"}
                {"    "}&lt;<span className="tok-tag">Accordion</span>{"\n"}
                {"      "}<span className="tok-attr">title</span>=<span className="tok-str">&quot;Learn more&quot;</span>{"\n"}
                {"      "}<span className="tok-attr">bgColor</span>={"{"}<span className="tok-num">1</span>{"}"}{"\n"}
                {"      "}<span className="tok-attr">titleColor</span>=<span className="tok-str">&quot;#FFFFFF&quot;</span>{"\n"}
                {"    "}&gt;{"\n"}
                {"      "}&lt;<span className="tok-tag">p</span>&gt;Supplementary content.&lt;/<span className="tok-tag">p</span>&gt;{"\n"}
                {"    "}&lt;/<span className="tok-tag">Accordion</span>&gt;{"\n"}
                {"  "}){"\n"}
                {"}"}
              </pre>
            </DocCodeBlock>

            <h3 className="doc-h3">With the course prop (new system)</h3>
            <p className="doc-p">
              When the course has its own assets organized under{" "}
              <code>assets/pce/</code>, use the <code>course</code> prop.{" "}
              <code>bgColor</code> still needs to be passed for now, but it is
              ignored when <code>course</code> is present.
            </p>
            <DocCodeBlock
              filename="Unit01.tsx"
              raw={`<Accordion\n  title="Deep dive tip"\n  bgColor={1}\n  course="pce"\n  titleColor="#FFFFFF"\n>\n  <p>PCE course content.</p>\n</Accordion>`}
            >
              <pre style={{ margin: 0 }}>
                &lt;<span className="tok-tag">Accordion</span>{"\n"}
                {"  "}<span className="tok-attr">title</span>=<span className="tok-str">&quot;Deep dive tip&quot;</span>{"\n"}
                {"  "}<span className="tok-attr">bgColor</span>={"{"}<span className="tok-num">1</span>{"}"}{"\n"}
                {"  "}<span className="tok-attr">course</span>=<span className="tok-str">&quot;pce&quot;</span>{"\n"}
                {"  "}<span className="tok-attr">titleColor</span>=<span className="tok-str">&quot;#FFFFFF&quot;</span>{"\n"}
                &gt;{"\n"}
                {"  "}&lt;<span className="tok-tag">p</span>&gt;PCE course content.&lt;/<span className="tok-tag">p</span>&gt;{"\n"}
                &lt;/<span className="tok-tag">Accordion</span>&gt;
              </pre>
            </DocCodeBlock>

            <Callout variant="warn" label="Global CSS required">
              <p>
                The component uses <code>@emotion/css</code> for container
                styles. Make sure the dependency is installed in the consuming
                project: <code>pnpm add @emotion/css</code>.
              </p>
            </Callout>
          </section>

          {/* 05 — Variants */}
          <section id="variants">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#variants" aria-hidden="true">#</a>
              <span className="doc-h2-num">05 · Variations</span>
              Variants
            </h2>
            <p className="doc-p">
              The 22 <code>bgColor</code> variants cover the visual identities of
              legacy courses. Variants 1–8 use full-width background assets;
              variants 9–12 use smaller headers with solid colors; variants
              13–22 add incremental numbering to the header.
            </p>

            <div className="grid grid-cols-1 gap-5 my-7">
              {/* PCE — closed */}
              <div className="border border-rule rounded-xl overflow-hidden bg-[var(--paper)]">
                <div className="px-4 py-2.5 border-b border-rule bg-[var(--bg)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#670098]" />
                  <span className="font-jetbrains text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] mono">
                    PCE · course=&quot;pce&quot; — closed state
                  </span>
                </div>
                <div className="p-8 bg-white flex justify-center">
                  {/* Exact replica of bgClosed.svg: rect rx=20 fill=#670098 */}
                  <div style={{
                    width: "100%", maxWidth: 860, height: 89,
                    background: "#670098", borderRadius: 20,
                    display: "flex", alignItems: "center",
                    justifyContent: "space-between", padding: "0 32px",
                  }}>
                    <span style={{ fontSize: 20, fontWeight: 600, color: "#F3EBBE" }}>
                      Learn more
                    </span>
                    <svg width="32" height="19" viewBox="0 0 50 29" fill="none">
                      <path d="M25 28.3406C22.9809 28.3406 20.9619 27.4506 19.4332 25.7035L0.627345 4.21114C-0.209115 3.25519 -0.209115 1.67292 0.627345 0.716966C1.4638 -0.238989 2.84829 -0.238989 3.68475 0.716966L22.4906 22.2093C23.8751 23.7916 26.1249 23.7916 27.5093 22.2093L46.3153 0.716966C47.1517 -0.238989 48.5362 -0.238989 49.3727 0.716966C50.2091 1.67292 50.2091 3.25519 49.3727 4.21114L30.5667 25.7035C29.038 27.4506 27.019 28.3406 25 28.3406Z" fill="#F3EBBE"/>
                    </svg>
                  </div>
                </div>
                <div className="px-4 py-2 border-t border-rule bg-[var(--bg)] font-jetbrains text-[10px] text-[var(--muted)] mono">
                  ↑ closed state — replicates <span className="text-[var(--ink-2)]">bgClosed.svg</span>: rect rx=20 fill=#670098
                </div>
              </div>

              {/* PCE — open */}
              <div className="border border-rule rounded-xl overflow-hidden bg-[var(--paper)]">
                <div className="px-4 py-2.5 border-b border-rule bg-[var(--bg)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#670098]" />
                  <span className="font-jetbrains text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] mono">
                    PCE · course=&quot;pce&quot; — open state
                  </span>
                </div>
                <div className="p-8 bg-white flex justify-center">
                  {/* Exact replica of bgOpen.svg: outer purple + inner rect #F6ECBD with shadow */}
                  <div style={{
                    width: "100%", maxWidth: 860,
                    background: "#670098", borderRadius: 20, overflow: "hidden",
                  }}>
                    {/* Header */}
                    <div style={{
                      display: "flex", alignItems: "center",
                      justifyContent: "space-between", padding: "0 32px", height: 89,
                    }}>
                      <span style={{ fontSize: 20, fontWeight: 600, color: "#F3EBBE" }}>
                        Learn more
                      </span>
                      <svg width="32" height="19" viewBox="0 0 50 29" fill="none"
                        style={{ transform: "rotate(180deg)" }}>
                        <path d="M25 28.3406C22.9809 28.3406 20.9619 27.4506 19.4332 25.7035L0.627345 4.21114C-0.209115 3.25519 -0.209115 1.67292 0.627345 0.716966C1.4638 -0.238989 2.84829 -0.238989 3.68475 0.716966L22.4906 22.2093C23.8751 23.7916 26.1249 23.7916 27.5093 22.2093L46.3153 0.716966C47.1517 -0.238989 48.5362 -0.238989 49.3727 0.716966C50.2091 1.67292 50.2091 3.25519 49.3727 4.21114L30.5667 25.7035C29.038 27.4506 27.019 28.3406 25 28.3406Z" fill="#F3EBBE"/>
                      </svg>
                    </div>
                    {/* Inner cream area — replicates rect x=20 y=23 fill=#F6ECBD with shadow */}
                    <div style={{
                      margin: "0 20px 20px 20px", borderRadius: 20,
                      background: "#F6ECBD", boxShadow: "0 4px 4px rgba(0,0,0,0.25)",
                      padding: "28px 32px", color: "#333", fontSize: 15, lineHeight: 1.7,
                    }}>
                      Supplementary texts, reference links, or in-depth module
                      materials go here.
                    </div>
                  </div>
                </div>
                <div className="px-4 py-2 border-t border-rule bg-[var(--bg)] font-jetbrains text-[10px] text-[var(--muted)] mono">
                  ↑ open state — replicates <span className="text-[var(--ink-2)]">bgOpen.svg</span>: outer purple + inner #F6ECBD with drop-shadow
                </div>
              </div>

              {/* Interactive preview */}
              <div className="border border-rule rounded-xl overflow-hidden bg-[var(--paper)]">
                <div className="px-4 py-2.5 border-b border-rule bg-[var(--bg)] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#670098]" />
                  <span className="font-jetbrains text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] mono">
                    PCE · interactive — click to toggle
                  </span>
                </div>
                <div className="p-8 bg-white flex justify-center">
                  <AccordionPCEPreview
                    title="Deep dive tip"
                    body="Supplementary texts, reference links, or in-depth module materials go here."
                  />
                </div>
              </div>
            </div>

            {/* Accessibility */}
            <h3 id="accessibility" className="doc-h3" style={{ scrollMarginTop: "88px" }}>
              Accessibility
            </h3>
            <p className="doc-p">
              The clickable header must be a focusable element. In the current
              implementation, the click handler is on a <code>div</code> — in a
              future version it will be migrated to a <code>button</code> with{" "}
              <code>aria-expanded</code>.
            </p>
            <ul className="prose-ul">
              <li className="prose-li">
                The toggle arrow should have <code>alt=&quot;&quot;</code> since
                it is decorative — the open/closed state is communicated via{" "}
                <code>aria-expanded</code>.
              </li>
              <li className="prose-li">
                Hidden content should have <code>aria-hidden=&quot;true&quot;</code>{" "}
                when closed so it is not read by screen readers.
              </li>
              <li className="prose-li">
                The animation uses <code>max-height</code> for maximum
                compatibility. Users with <code>prefers-reduced-motion</code>{" "}
                should have the transition disabled via CSS.
              </li>
            </ul>

            <Callout variant="tip" label="Using the course prop">
              <p>
                The <code>course</code> prop uses the same{" "}
                <code>background-image</code> header as the legacy system, but
                reads SVGs from a per-course folder (
                <code>assets/pce/bgClosed.svg</code>). To add a new course,
                create the folder with the three standard files and register it
                in <code>assets.ts</code>.
              </p>
            </Callout>
          </section>

          <hr className="doc-hr" />

          <Pager
            prev={{
              href: "/docs/components/referencemodal",
              label: "Previous",
              title: "ReferenceModal",
            }}
            next={{
              href: "/docs/components/starlist",
              label: "Next",
              title: "StarList",
            }}
          />

          <footer className="pg-foot">
            <span>
              Last updated <b style={{ color: "var(--ink-2)" }}>Jun 08, 2026</b>
            </span>
            <a
              href="https://github.com/r0b14/Modfly.ui/tree/main/packages/ui/src/components/organisms/accordion"
              target="_blank"
              rel="noopener noreferrer"
            >
              View source ↗
            </a>
            <a
              href="https://github.com/r0b14/Modfly.ui/issues"
              target="_blank"
              rel="noopener noreferrer"
            >
              Report an issue
            </a>
            <span className="right">© Modfly UI · MIT</span>
          </footer>
        </article>
      </div>

      <RightToc
        entries={EN_TOC_ENTRIES}
        readTime="~5 min"
        editHref="https://github.com/r0b14/Modfly.ui"
      />
    </div>
  );
}
