import { DocCodeBlock } from "@/components/docs/DocCodeBlock";
import { Callout } from "@/components/docs/Callout";
import { Pager } from "@/components/docs/Pager";
import { RightToc } from "@/components/docs/RightToc";
import { Lang } from "@/lib/i18n";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "QuestionReflect",
  description: "Bloco de pergunta reflexiva com um ícone decorativo grande no canto e duas paletas de tema (padrão e \"nuvem\").",
  alternates: { canonical: "/docs/components/questionreflect" },
};

const PT_TOC = [
  { id: "visao-geral", label: "Visão geral" },
  { id: "preview", label: "Visualização" },
  { id: "props", label: "Propriedades" },
  { id: "uso", label: "Como usar" },
  { id: "variantes", label: "Variantes" },
  { id: "acessibilidade", label: "Acessibilidade", level: 3 as const },
];

const EN_TOC = [
  { id: "overview", label: "Overview" },
  { id: "preview", label: "Preview" },
  { id: "props", label: "Props" },
  { id: "usage", label: "Usage" },
  { id: "variants", label: "Variants" },
  { id: "accessibility", label: "Accessibility", level: 3 as const },
];

export default function QuestionReflectPage() {
  return <Lang pt={<PtContent />} en={<EnContent />} />;
}

function PtContent() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px] min-h-screen">
      <div className="min-w-0 px-4 sm:px-6 lg:px-10">
        <header className="doc-head">
          <div className="doc-cat">Moléculas · Referência</div>
          <h1 className="doc-title">
            QuestionReflect<i>.</i>
          </h1>
          <p className="doc-lead">
            Bloco de pergunta reflexiva com um ícone decorativo grande no canto e duas paletas de
            tema (padrão e &quot;nuvem&quot;).
          </p>
          <div className="doc-meta">
            <div className="doc-meta-item">Pacote <b>@modfly/ui</b></div>
            <div className="doc-meta-item">Categoria <b>molécula</b></div>
            <div className="doc-meta-item">Props <b>3</b></div>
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
              O <code>QuestionReflect</code> tem duas variantes visuais completas — ícone, cor do
              cabeçalho e cor do corpo mudam juntas conforme <code>variant</code>. A variante
              padrão usa um ícone de cabeça com setas (tema laranja); <code>&quot;cloud&quot;</code>{" "}
              usa um ícone de nuvem (tema azul/teal), pensado para dúvidas comuns.
            </p>
            <Callout variant="info" label="Quando usar">
              <p>
                Use para propor uma pergunta de reflexão ao aluno em destaque, fora do fluxo normal
                do texto.
              </p>
            </Callout>
            <Callout variant="tip" label="Prop renomeada nesta migração">
              <p>
                Em <code>curso-template</code> a variante era controlada por <code>model?: string</code>{" "}
                (comparado com <code>=== &quot;cloud&quot;</code>). Renomeada para{" "}
                <code>variant?: &quot;default&quot; | &quot;cloud&quot;</code> — união tipada, mais
                idiomática, na primeira publicação em <code>@modfly/ui</code>.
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
                  Prévia · QuestionReflect / Default
                </span>
                <span className="ml-auto font-jetbrains text-[9px] text-[var(--muted)] bg-[var(--bg-2)] py-[2px] px-[7px] rounded-full border border-rule mono">
                  molécula
                </span>
              </div>
              <div className="p-10 bg-white">
                <QuestionReflectPreview
                  variant="default"
                  title="Para Refletir"
                >
                  O que você pensa sobre a aplicação de círculos restaurativos em turmas do ensino fundamental?
                </QuestionReflectPreview>
              </div>
              <div className="px-4 py-2 border-t border-rule bg-[var(--bg)] font-jetbrains text-[10px] text-[var(--muted)] mono">
                ↑ <span className="text-[var(--ink-2)]">&lt;QuestionReflect /&gt;</span> — props: title, variant, children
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
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>title</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Título no cabeçalho colorido (obrigatória)</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>variant</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>&quot;default&quot; | &quot;cloud&quot;</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>&quot;default&quot;</span></td>
                    <td>Troca ícone + paleta de cor do cabeçalho/corpo juntos</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>children</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>ReactNode</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Texto da pergunta/reflexão</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="uso">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#uso" aria-hidden="true">#</a>
              <span className="doc-h2-num">04 · Exemplos</span>
              Como usar
            </h2>
            <DocCodeBlock
              filename="Unidade01.tsx"
              raw={`import { QuestionReflect } from '@modfly/ui'\n\nexport function Aula01() {\n  return (\n    <QuestionReflect title="Para Refletir">\n      O que você pensa sobre a aplicação de círculos restaurativos?\n    </QuestionReflect>\n  )\n}`}
            >
              <pre style={{ margin: 0 }}>
                <span className="tok-key">import</span>{" "}{"{ "}
                <span className="tok-tag">QuestionReflect</span>
                {" }"}{" "}
                <span className="tok-key">from</span>{" "}
                <span className="tok-str">&apos;@modfly/ui&apos;</span>
                {"\n\n"}
                <span className="tok-key">export function</span>{" "}
                <span className="tok-fn">Aula01</span>() {"{"}
                {"\n"}
                {"  "}<span className="tok-key">return</span> ({"\n"}
                {"    "}&lt;<span className="tok-tag">QuestionReflect</span>{" "}
                <span className="tok-attr">title</span>=<span className="tok-str">&quot;Para Refletir&quot;</span>&gt;{"\n"}
                {"      "}O que você pensa sobre a aplicação de círculos restaurativos?{"\n"}
                {"    "}&lt;/<span className="tok-tag">QuestionReflect</span>&gt;{"\n"}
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
            <p className="doc-p">Com <code>variant=&quot;cloud&quot;</code>:</p>
            <div className="my-7">
              <QuestionReflectPreview variant="cloud" title="Dúvida Comum">
                Será que a Justiça Restaurativa funciona em qualquer ambiente escolar ou existem pré-requisitos?
              </QuestionReflectPreview>
            </div>

            <h3 id="acessibilidade" className="doc-h3" style={{ scrollMarginTop: "88px" }}>
              Acessibilidade
            </h3>
            <ul className="prose-ul">
              <li className="prose-li">
                O ícone grande no canto é decorativo (<code>aria-hidden</code>) — o conteúdo textual
                já comunica a variante.
              </li>
            </ul>
          </section>

          <hr className="doc-hr" />

          <Pager
            prev={{ href: "/docs/components/casestudy", label: "Anterior", title: "CaseStudy" }}
            next={{ href: "/docs/components/quotes", label: "Próximo", title: "Quotes" }}
          />

          <footer className="pg-foot">
            <span>Atualizado em <b style={{ color: "var(--ink-2)" }}>24 Jul 2026</b></span>
            <a href="https://github.com/r0b14/Modfly.ui/tree/main/packages/ui/src/components/molecules/questionReflect" target="_blank" rel="noopener noreferrer">Ver fonte ↗</a>
            <a href="https://github.com/r0b14/Modfly.ui/issues" target="_blank" rel="noopener noreferrer">Reportar problema</a>
            <span className="right">© Modfly UI · MIT</span>
          </footer>
        </article>
      </div>

      <RightToc entries={PT_TOC} readTime="~2 min" editHref="https://github.com/r0b14/Modfly.ui" />
    </div>
  );
}

function EnContent() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px] min-h-screen">
      <div className="min-w-0 px-4 sm:px-6 lg:px-10">
        <header className="doc-head">
          <div className="doc-cat">Molecules · Reference</div>
          <h1 className="doc-title">
            QuestionReflect<i>.</i>
          </h1>
          <p className="doc-lead">
            Reflection question block with a large decorative corner icon and two theme palettes
            (default and &quot;cloud&quot;).
          </p>
          <div className="doc-meta">
            <div className="doc-meta-item">Package <b>@modfly/ui</b></div>
            <div className="doc-meta-item">Category <b>molecule</b></div>
            <div className="doc-meta-item">Props <b>3</b></div>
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
              <code>QuestionReflect</code> has two complete visual variants — icon, header color,
              and body color change together according to <code>variant</code>. The default variant
              uses a head-with-arrows icon (orange theme); <code>&quot;cloud&quot;</code> uses a
              cloud icon (blue/teal theme), designed for common questions.
            </p>
            <Callout variant="info" label="When to use">
              <p>
                Use to present a reflection prompt to the learner in a highlighted block outside the
                normal flow of body text.
              </p>
            </Callout>
            <Callout variant="tip" label="Prop renamed in this migration">
              <p>
                In <code>curso-template</code>, the variant was controlled by <code>model?: string</code>{" "}
                (compared against <code>=== &quot;cloud&quot;</code>). Renamed to{" "}
                <code>variant?: &quot;default&quot; | &quot;cloud&quot;</code> — a typed union, more
                idiomatic for the first release in <code>@modfly/ui</code>.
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
                  Preview · QuestionReflect / Default
                </span>
                <span className="ml-auto font-jetbrains text-[9px] text-[var(--muted)] bg-[var(--bg-2)] py-[2px] px-[7px] rounded-full border border-rule mono">
                  molecule
                </span>
              </div>
              <div className="p-10 bg-white">
                <QuestionReflectPreview
                  variant="default"
                  title="To Reflect"
                >
                  What are your thoughts on applying restorative circles in elementary school classrooms?
                </QuestionReflectPreview>
              </div>
              <div className="px-4 py-2 border-t border-rule bg-[var(--bg)] font-jetbrains text-[10px] text-[var(--muted)] mono">
                ↑ <span className="text-[var(--ink-2)]">&lt;QuestionReflect /&gt;</span> — props: title, variant, children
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
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>title</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Title in the colored header (required)</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>variant</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>&quot;default&quot; | &quot;cloud&quot;</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>&quot;default&quot;</span></td>
                    <td>Switches icon + header/body color palette together</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>children</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>ReactNode</span></td>
                    <td><span className="mono text-[var(--muted)]" style={{ fontSize: "12.5px" }}>—</span></td>
                    <td>Question or reflection text</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="usage">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#usage" aria-hidden="true">#</a>
              <span className="doc-h2-num">04 · Examples</span>
              Usage
            </h2>
            <DocCodeBlock
              filename="Unit01.tsx"
              raw={`import { QuestionReflect } from '@modfly/ui'\n\nexport function Lesson01() {\n  return (\n    <QuestionReflect title="To Reflect">\n      What are your thoughts on applying restorative circles?\n    </QuestionReflect>\n  )\n}`}
            >
              <pre style={{ margin: 0 }}>
                <span className="tok-key">import</span>{" "}{"{ "}
                <span className="tok-tag">QuestionReflect</span>
                {" }"}{" "}
                <span className="tok-key">from</span>{" "}
                <span className="tok-str">&apos;@modfly/ui&apos;</span>
                {"\n\n"}
                <span className="tok-key">export function</span>{" "}
                <span className="tok-fn">Lesson01</span>() {"{"}
                {"\n"}
                {"  "}<span className="tok-key">return</span> ({"\n"}
                {"    "}&lt;<span className="tok-tag">QuestionReflect</span>{" "}
                <span className="tok-attr">title</span>=<span className="tok-str">&quot;To Reflect&quot;</span>&gt;{"\n"}
                {"      "}What are your thoughts on applying restorative circles?{"\n"}
                {"    "}&lt;/<span className="tok-tag">QuestionReflect</span>&gt;{"\n"}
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
            <p className="doc-p">With <code>variant=&quot;cloud&quot;</code>:</p>
            <div className="my-7">
              <QuestionReflectPreview variant="cloud" title="Common Question">
                Does Restorative Justice work in any school environment, or are there prerequisites?
              </QuestionReflectPreview>
            </div>

            <h3 id="accessibility" className="doc-h3" style={{ scrollMarginTop: "88px" }}>
              Accessibility
            </h3>
            <ul className="prose-ul">
              <li className="prose-li">
                The large corner icon is decorative (<code>aria-hidden</code>) — the text content
                already communicates the variant.
              </li>
            </ul>
          </section>

          <hr className="doc-hr" />

          <Pager
            prev={{ href: "/docs/components/casestudy", label: "Previous", title: "CaseStudy" }}
            next={{ href: "/docs/components/quotes", label: "Next", title: "Quotes" }}
          />

          <footer className="pg-foot">
            <span>Last updated <b style={{ color: "var(--ink-2)" }}>Jul 24, 2026</b></span>
            <a href="https://github.com/r0b14/Modfly.ui/tree/main/packages/ui/src/components/molecules/questionReflect" target="_blank" rel="noopener noreferrer">View source ↗</a>
            <a href="https://github.com/r0b14/Modfly.ui/issues" target="_blank" rel="noopener noreferrer">Report an issue</a>
            <span className="right">© Modfly UI · MIT</span>
          </footer>
        </article>
      </div>

      <RightToc entries={EN_TOC} readTime="~2 min" editHref="https://github.com/r0b14/Modfly.ui" />
    </div>
  );
}

function QuestionReflectPreview({
  title,
  variant,
  children,
}: {
  title: string;
  variant: "default" | "cloud";
  children: React.ReactNode;
}) {
  const isCloud = variant === "cloud";
  const titleBg = isCloud ? "#54C8CA" : "#FCD49C";
  const contentBg = isCloud ? "#E4FEFF" : "#FFEDB8";
  const icon = isCloud ? "/questionreflect/cloud.svg" : "/questionreflect/cabeca-setas.svg";

  return (
    <div className="relative rounded-3xl overflow-hidden" style={{ maxWidth: 480 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={icon}
        alt=""
        aria-hidden="true"
        className="absolute pointer-events-none select-none"
        style={{ maxWidth: 100, right: -6, top: 4 }}
      />
      <div style={{ background: titleBg, height: 56, display: "flex", alignItems: "center", padding: "0 32px" }}>
        <h5 style={{ margin: 0, fontSize: 18 }}>{title}</h5>
      </div>
      <div style={{ background: contentBg, padding: "20px 32px", paddingRight: 100 }}>{children}</div>
    </div>
  );
}
