import { DocCodeBlock } from "@/components/docs/DocCodeBlock";
import { Callout } from "@/components/docs/Callout";
import { Pager } from "@/components/docs/Pager";
import { RightToc } from "@/components/docs/RightToc";
import { Lang } from "@/lib/i18n";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Glossary",
  description: "Palavra com sublinhado pontilhado que revela uma definição em um popover ao passar o mouse, tocar ou clicar — posicionado automaticamente acima ou abaixo…",
  alternates: { canonical: "/docs/components/glossary" },
};

const TOC_ENTRIES_PT = [
  { id: "visao-geral", label: "Visão geral" },
  { id: "preview", label: "Visualização" },
  { id: "props", label: "Propriedades" },
  { id: "uso", label: "Como usar" },
  { id: "variantes", label: "Variantes" },
  { id: "acessibilidade", label: "Acessibilidade", level: 3 as const },
];

const TOC_ENTRIES_EN = [
  { id: "overview", label: "Overview" },
  { id: "preview", label: "Preview" },
  { id: "props", label: "Props" },
  { id: "usage", label: "Usage" },
  { id: "variants", label: "Variants" },
  { id: "accessibility", label: "Accessibility", level: 3 as const },
];

export default function GlossaryPage() {
  return <Lang pt={<PtContent />} en={<EnContent />} />;
}

function PtContent() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px] min-h-screen">
      <div className="min-w-0 px-4 sm:px-6 lg:px-10">
        <header className="doc-head">
          <div className="doc-cat">Templates · Referência</div>
          <h1 className="doc-title">
            Glossary<i>.</i>
          </h1>
          <p className="doc-lead">
            Palavra com sublinhado pontilhado que revela uma definição em um popover ao passar o
            mouse, tocar ou clicar — posicionado automaticamente acima ou abaixo conforme o
            espaço disponível.
          </p>
          <div className="doc-meta">
            <div className="doc-meta-item">Pacote <b>@modfly/ui</b></div>
            <div className="doc-meta-item">Categoria <b>template</b></div>
            <div className="doc-meta-item">Props <b>4</b></div>
            <div className="doc-meta-item">Status <b style={{ color: "var(--green)" }}>estável</b></div>
          </div>
        </header>

        <article className="doc-prose">
          <section id="visao-geral">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#visao-geral" aria-hidden="true">#</a>
              <span className="doc-h2-num">01 · Contexto</span>
              Visão geral
            </h2>
            <p className="doc-p">
              O <code>Glossary</code> é pensado para uso inline, no meio de um parágrafo: envolve
              a palavra (<code>word</code>) e mostra a <code>definition</code> num popover ao
              interagir. O popover abre abaixo ou acima conforme o espaço e nunca sai da tela.
            </p>
            <Callout variant="info" label="Quando usar">
              <p>
                Use para termos técnicos que merecem uma explicação rápida sem interromper a
                leitura do texto corrido.
              </p>
            </Callout>
          </section>

          <section id="preview">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#preview" aria-hidden="true">#</a>
              <span className="doc-h2-num">02 · Demo</span>
              Visualização
            </h2>
            <div className="my-7 bg-[var(--paper)] border border-rule rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-rule bg-[var(--bg)]">
                <span className="font-jetbrains text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] mono">
                  Prévia · Glossary / inline
                </span>
                <span className="ml-auto font-jetbrains text-[9px] text-[var(--muted)] bg-[var(--bg-2)] py-[2px] px-[7px] rounded-full border border-rule mono">
                  template
                </span>
              </div>
              <div className="p-10 bg-white">
                <p style={{ fontSize: 14, color: "#333", lineHeight: 1.7 }}>
                  A abordagem trabalha o conceito de{" "}
                  <GlossaryPreview word="Justiça Restaurativa" definition="Abordagem de resolução de conflitos focada em reparar o dano causado às pessoas e relacionamentos." />{" "}
                  como alternativa ao modelo puramente punitivo.
                </p>
              </div>
              <div className="px-4 py-2 border-t border-rule bg-[var(--bg)] font-jetbrains text-[10px] text-[var(--muted)] mono">
                ↑ <span className="text-[var(--ink-2)]">&lt;Glossary /&gt;</span> — props: word, definition, hasBoldTitle
              </div>
            </div>
          </section>

          <section id="props">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#props" aria-hidden="true">#</a>
              <span className="doc-h2-num">03 · API</span>
              Propriedades
            </h2>
            <div className="table-wrap">
              <table className="doc-table">
                <thead>
                  <tr><th>Prop</th><th>Tipo</th><th>Padrão</th><th>Descrição</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>word</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>ReactNode</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Termo exibido inline, com sublinhado pontilhado</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>definition</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>ReactNode</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Conteúdo do popover</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>hasBoldTitle</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>boolean</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>false</span></td>
                    <td>Repete <code>word</code> como título da definição</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>className</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>&quot;&quot;</span></td>
                    <td>Classes extras no termo</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <Callout variant="info" label="Renderizado no body">
              <p>
                A definição é renderizada no <code>body</code>, então não é cortada dentro de um{" "}
                <code>Accordion</code> ou <code>Carousel</code>. Ela fecha com Esc, ao sair do
                termo ou ao clicar fora.
              </p>
            </Callout>
          </section>

          <section id="uso">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#uso" aria-hidden="true">#</a>
              <span className="doc-h2-num">04 · Exemplos</span>
              Como usar
            </h2>
            <DocCodeBlock
              filename="Unidade01.tsx"
              raw={`import { Glossary } from '@modfly/ui'\n\nexport function Aula01() {\n  return (\n    <p>\n      O conceito de{' '}\n      <Glossary\n        word="Justiça Restaurativa"\n        definition="Abordagem focada em reparar o dano causado."\n      />{' '}\n      é central neste módulo.\n    </p>\n  )\n}`}
            >
              <pre style={{ margin: 0 }}>
                <span className="tok-key">import</span>{" "}{"{ "}
                <span className="tok-tag">Glossary</span>
                {" }"}{" "}
                <span className="tok-key">from</span>{" "}
                <span className="tok-str">&apos;@modfly/ui&apos;</span>
                {"\n\n"}
                <span className="tok-key">export function</span>{" "}
                <span className="tok-fn">Aula01</span>() {"{"}
                {"\n"}
                {"  "}<span className="tok-key">return</span> ({"\n"}
                {"    "}&lt;p&gt;{"\n"}
                {"      "}O conceito de{"\n"}
                {"      "}&lt;<span className="tok-tag">Glossary</span>{"\n"}
                {"        "}<span className="tok-attr">word</span>=<span className="tok-str">&quot;Justiça Restaurativa&quot;</span>{"\n"}
                {"        "}<span className="tok-attr">definition</span>=<span className="tok-str">&quot;Abordagem focada em reparar o dano causado.&quot;</span>{"\n"}
                {"      "}/&gt;{"\n"}
                {"      "}é central neste módulo.{"\n"}
                {"    "}&lt;/p&gt;{"\n"}
                {"  "}){"\n"}
                {"}"}
              </pre>
            </DocCodeBlock>
          </section>

          <section id="variantes">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#variantes" aria-hidden="true">#</a>
              <span className="doc-h2-num">05 · Variações</span>
              Variantes
            </h2>
            <p className="doc-p">Com <code>hasBoldTitle</code>, o termo é repetido em destaque:</p>
            <div className="my-7">
              <p style={{ fontSize: 14, color: "#333" }}>
                Veja também{" "}
                <GlossaryPreview word="Mediação" definition="Facilitação de diálogo entre partes em conflito, por um terceiro neutro." boldTitle />.
              </p>
            </div>

            <h3 id="acessibilidade" className="doc-h3" style={{ scrollMarginTop: "88px" }}>
              Acessibilidade
            </h3>
            <ul className="prose-ul">
              <li className="prose-li">
                O termo recebe foco por teclado: Tab abre a definição e Esc a fecha.
              </li>
              <li className="prose-li">
                A definição é associada ao termo com <code>aria-describedby</code> e continua
                aberta enquanto o mouse estiver sobre ela.
              </li>
            </ul>
          </section>

          <hr className="doc-hr" />

          <Pager
            prev={{ href: "/docs/components/unitybanner", label: "Anterior", title: "UnityBanner" }}
            next={{ href: "/docs/components/container", label: "Próximo", title: "Container" }}
          />

          <footer className="pg-foot">
            <span>Atualizado em <b style={{ color: "var(--ink-2)" }}>24 Jul 2026</b></span>
            <a href="https://github.com/r0b14/Modfly.ui/tree/main/packages/ui/src/components/templates/glossary" target="_blank" rel="noopener noreferrer">Ver fonte ↗</a>
            <a href="https://github.com/r0b14/Modfly.ui/issues" target="_blank" rel="noopener noreferrer">Reportar problema</a>
            <span className="right">© Modfly UI · MIT</span>
          </footer>
        </article>
      </div>

      <RightToc entries={TOC_ENTRIES_PT} readTime="~3 min" editHref="https://github.com/r0b14/Modfly.ui" />
    </div>
  );
}

function EnContent() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px] min-h-screen">
      <div className="min-w-0 px-4 sm:px-6 lg:px-10">
        <header className="doc-head">
          <div className="doc-cat">Templates · Reference</div>
          <h1 className="doc-title">
            Glossary<i>.</i>
          </h1>
          <p className="doc-lead">
            Word with a dotted underline that reveals a definition in a popover on hover, touch,
            or click — automatically positioned above or below depending on available space.
          </p>
          <div className="doc-meta">
            <div className="doc-meta-item">Package <b>@modfly/ui</b></div>
            <div className="doc-meta-item">Category <b>template</b></div>
            <div className="doc-meta-item">Props <b>4</b></div>
            <div className="doc-meta-item">Status <b style={{ color: "var(--green)" }}>stable</b></div>
          </div>
        </header>

        <article className="doc-prose">
          <section id="overview">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#overview" aria-hidden="true">#</a>
              <span className="doc-h2-num">01 · Context</span>
              Overview
            </h2>
            <p className="doc-p">
              <code>Glossary</code> is designed for inline use in the middle of a paragraph: it
              wraps the word (<code>word</code>) and shows the <code>definition</code> in a popover
              on interaction. The popover opens below or above depending on available space and
              never overflows the viewport.
            </p>
            <Callout variant="info" label="When to use">
              <p>
                Use for technical terms that deserve a quick explanation without interrupting the
                flow of running text.
              </p>
            </Callout>
          </section>

          <section id="preview">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#preview" aria-hidden="true">#</a>
              <span className="doc-h2-num">02 · Demo</span>
              Preview
            </h2>
            <div className="my-7 bg-[var(--paper)] border border-rule rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-rule bg-[var(--bg)]">
                <span className="font-jetbrains text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] mono">
                  Preview · Glossary / inline
                </span>
                <span className="ml-auto font-jetbrains text-[9px] text-[var(--muted)] bg-[var(--bg-2)] py-[2px] px-[7px] rounded-full border border-rule mono">
                  template
                </span>
              </div>
              <div className="p-10 bg-white">
                <p style={{ fontSize: 14, color: "#333", lineHeight: 1.7 }}>
                  The approach explores the concept of{" "}
                  <GlossaryPreview word="Restorative Justice" definition="A conflict resolution approach focused on repairing the harm caused to people and relationships." />{" "}
                  as an alternative to a purely punitive model.
                </p>
              </div>
              <div className="px-4 py-2 border-t border-rule bg-[var(--bg)] font-jetbrains text-[10px] text-[var(--muted)] mono">
                ↑ <span className="text-[var(--ink-2)]">&lt;Glossary /&gt;</span> — props: word, definition, hasBoldTitle
              </div>
            </div>
          </section>

          <section id="props">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#props" aria-hidden="true">#</a>
              <span className="doc-h2-num">03 · API</span>
              Props
            </h2>
            <div className="table-wrap">
              <table className="doc-table">
                <thead>
                  <tr><th>Prop</th><th>Type</th><th>Default</th><th>Description</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>word</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>ReactNode</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Term displayed inline with a dotted underline</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>definition</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>ReactNode</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Popover content</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>hasBoldTitle</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>boolean</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>false</span></td>
                    <td>Repeats <code>word</code> as the definition title</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>className</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>&quot;&quot;</span></td>
                    <td>Extra classes on the term</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <Callout variant="info" label="Rendered in body">
              <p>
                The definition is rendered in <code>body</code>, so it is not clipped inside an{" "}
                <code>Accordion</code> or <code>Carousel</code>. It closes with Esc, when leaving
                the term, or when clicking outside.
              </p>
            </Callout>
          </section>

          <section id="usage">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#usage" aria-hidden="true">#</a>
              <span className="doc-h2-num">04 · Examples</span>
              Usage
            </h2>
            <DocCodeBlock
              filename="Unit01.tsx"
              raw={`import { Glossary } from '@modfly/ui'\n\nexport function Lesson01() {\n  return (\n    <p>\n      The concept of{' '}\n      <Glossary\n        word="Restorative Justice"\n        definition="An approach focused on repairing the harm caused."\n      />{' '}\n      is central to this module.\n    </p>\n  )\n}`}
            >
              <pre style={{ margin: 0 }}>
                <span className="tok-key">import</span>{" "}{"{ "}
                <span className="tok-tag">Glossary</span>
                {" }"}{" "}
                <span className="tok-key">from</span>{" "}
                <span className="tok-str">&apos;@modfly/ui&apos;</span>
                {"\n\n"}
                <span className="tok-key">export function</span>{" "}
                <span className="tok-fn">Lesson01</span>() {"{"}
                {"\n"}
                {"  "}<span className="tok-key">return</span> ({"\n"}
                {"    "}&lt;p&gt;{"\n"}
                {"      "}The concept of{"{' '}"}{"\n"}
                {"      "}&lt;<span className="tok-tag">Glossary</span>{"\n"}
                {"        "}<span className="tok-attr">word</span>=<span className="tok-str">&quot;Restorative Justice&quot;</span>{"\n"}
                {"        "}<span className="tok-attr">definition</span>=<span className="tok-str">&quot;An approach focused on repairing the harm caused.&quot;</span>{"\n"}
                {"      "}/&gt;{"{' '}"}{"\n"}
                {"      "}is central to this module.{"\n"}
                {"    "}&lt;/p&gt;{"\n"}
                {"  "}){"\n"}
                {"}"}
              </pre>
            </DocCodeBlock>
          </section>

          <section id="variants">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#variants" aria-hidden="true">#</a>
              <span className="doc-h2-num">05 · Variations</span>
              Variants
            </h2>
            <p className="doc-p">With <code>hasBoldTitle</code>, the term is repeated in bold:</p>
            <div className="my-7">
              <p style={{ fontSize: 14, color: "#333" }}>
                See also{" "}
                <GlossaryPreview word="Mediation" definition="Facilitation of dialogue between conflicting parties by a neutral third party." boldTitle />.
              </p>
            </div>

            <h3 id="accessibility" className="doc-h3" style={{ scrollMarginTop: "88px" }}>
              Accessibility
            </h3>
            <ul className="prose-ul">
              <li className="prose-li">
                The term receives keyboard focus: Tab opens the definition and Esc closes it.
              </li>
              <li className="prose-li">
                The definition is associated with the term via <code>aria-describedby</code> and
                remains open while the mouse hovers over it.
              </li>
            </ul>
          </section>

          <hr className="doc-hr" />

          <Pager
            prev={{ href: "/docs/components/unitybanner", label: "Previous", title: "UnityBanner" }}
            next={{ href: "/docs/components/container", label: "Next", title: "Container" }}
          />

          <footer className="pg-foot">
            <span>Last updated <b style={{ color: "var(--ink-2)" }}>Jul 24, 2026</b></span>
            <a href="https://github.com/r0b14/Modfly.ui/tree/main/packages/ui/src/components/templates/glossary" target="_blank" rel="noopener noreferrer">View source ↗</a>
            <a href="https://github.com/r0b14/Modfly.ui/issues" target="_blank" rel="noopener noreferrer">Report an issue</a>
            <span className="right">© Modfly UI · MIT</span>
          </footer>
        </article>
      </div>

      <RightToc entries={TOC_ENTRIES_EN} readTime="~3 min" editHref="https://github.com/r0b14/Modfly.ui" />
    </div>
  );
}

function GlossaryPreview({
  word,
  definition,
  boldTitle = false,
}: {
  word: string;
  definition: string;
  boldTitle?: boolean;
}) {
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      <span style={{ borderBottom: "2px dotted #285C93", color: "#285C93", fontWeight: 500, cursor: "pointer" }}>{word}</span>
      <span
        style={{
          position: "absolute",
          left: "50%",
          top: "100%",
          transform: "translateX(-50%)",
          marginTop: 10,
          background: "#FFFFFF",
          border: "1px solid #D5E1EE",
          color: "#333",
          padding: "12px 16px",
          borderRadius: 10,
          width: 220,
          fontSize: 12.5,
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
          zIndex: 1,
          display: "block",
        }}
      >
        {boldTitle && (
          <span style={{ display: "block", fontWeight: 700, color: "#285C93", marginBottom: 4, fontSize: 14 }}>
            {word}
          </span>
        )}
        {definition}
      </span>
    </span>
  );
}
