import { DocCodeBlock } from "@/components/docs/DocCodeBlock";
import { Callout } from "@/components/docs/Callout";
import { Pager } from "@/components/docs/Pager";
import { RightToc } from "@/components/docs/RightToc";
import { Lang } from "@/lib/i18n";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ImageList",
  description: "Sequência vertical de imagens conectadas por uma barra colorida, cada uma com fonte e um botão para expandir uma descrição.",
  alternates: { canonical: "/docs/components/imagelist" },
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

export default function ImageListPage() {
  return <Lang pt={<PtContent />} en={<EnContent />} />;
}

function PtContent() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px] min-h-screen">
      <div className="min-w-0 px-4 sm:px-6 lg:px-10">
        <header className="doc-head">
          <div className="doc-cat">Moléculas · Referência</div>
          <h1 className="doc-title">
            ImageList<i>.</i>
          </h1>
          <p className="doc-lead">
            Sequência vertical de imagens conectadas por uma barra colorida, cada uma com fonte e
            um botão para expandir uma descrição.
          </p>
          <div className="doc-meta">
            <div className="doc-meta-item">Pacote <b>@modfly/ui</b></div>
            <div className="doc-meta-item">Categoria <b>molécula</b></div>
            <div className="doc-meta-item">Props <b>1</b></div>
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
              O <code>ImageList</code> recebe <code>items</code>, um array de objetos com imagem
              (e fallback via <code>ImageFallback</code>), fonte, descrição e cores de barra/botão.
              Cada item mostra uma barra vertical colorida ligando os itens, e o último recebe uma
              bolinha (<code>isLast</code>) marcando o fim da sequência.
            </p>
            <Callout variant="info" label="Quando usar">
              <p>
                Use para uma sequência de imagens relacionadas (linha do tempo visual, galeria
                narrativa) onde cada uma precisa de fonte e descrição opcional expansível.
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
                  Prévia · ImageList / 2 itens
                </span>
                <span className="ml-auto font-jetbrains text-[9px] text-[var(--muted)] bg-[var(--bg-2)] py-[2px] px-[7px] rounded-full border border-rule mono">
                  molécula
                </span>
              </div>
              <div className="p-10 bg-white flex justify-center">
                <ImageListPreview />
              </div>
              <div className="px-4 py-2 border-t border-rule bg-[var(--bg)] font-jetbrains text-[10px] text-[var(--muted)] mono">
                ↑ <span className="text-[var(--ink-2)]">&lt;ImageList /&gt;</span> — prop: items
              </div>
            </div>
          </section>

          <section id="props">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#props" aria-hidden="true">#</a>
              <span className="doc-h2-num">03 · API</span>
              Propriedades
            </h2>
            <p className="doc-p">
              <code>items: ImageListItem[]</code>, onde cada item tem:
            </p>
            <div className="table-wrap">
              <table className="doc-table">
                <thead>
                  <tr><th>Campo</th><th>Tipo</th><th>Descrição</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>imgSrc</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td>URL da imagem principal (obrigatório)</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>imgFallback</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td>Fallback repassado ao <code>ImageFallback</code> interno (obrigatório)</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>fonte</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td>Legenda de fonte abaixo da imagem (obrigatório)</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>descricao</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td>Texto expandido ao clicar no botão (obrigatório)</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>barColor / buttonColor / descriptionBoxColor</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td>Cores da barra vertical, botão e caixa de descrição (obrigatórios)</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>buttonColorActive</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td>Cor do botão quando expandido (opcional)</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>isLast</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>boolean</span></td>
                    <td>Marca o fim da sequência com uma bolinha (opcional)</td>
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
              raw={`import { ImageList } from '@modfly/ui'\n\nexport function Aula01() {\n  return (\n    <ImageList\n      items={[\n        {\n          imgSrc: '/img/1.png',\n          imgFallback: '/img/1.png',\n          fonte: 'Fonte: elaboração própria.',\n          descricao: 'Descrição detalhada do primeiro item.',\n          barColor: '#298BCA',\n          buttonColor: '#298BCA',\n          descriptionBoxColor: '#E1EFFF',\n          isLast: true,\n        },\n      ]}\n    />\n  )\n}`}
            >
              <pre style={{ margin: 0 }}>
                <span className="tok-key">import</span>{" "}{"{ "}
                <span className="tok-tag">ImageList</span>
                {" }"}{" "}
                <span className="tok-key">from</span>{" "}
                <span className="tok-str">&apos;@modfly/ui&apos;</span>
                {"\n\n"}
                <span className="tok-key">export function</span>{" "}
                <span className="tok-fn">Aula01</span>() {"{"}
                {"\n"}
                {"  "}<span className="tok-key">return</span> ({"\n"}
                {"    "}&lt;<span className="tok-tag">ImageList</span>{"\n"}
                {"      "}<span className="tok-attr">items</span>={"{["}{" { "}...{" } ]}"}{"\n"}
                {"    "}/&gt;{"\n"}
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
            <p className="doc-p">
              Como o componente só recebe uma prop (<code>items</code>), a variação acontece
              inteiramente através das cores e da quantidade de itens passados — veja a prévia
              acima para um exemplo com duas cores.
            </p>

            <h3 id="acessibilidade" className="doc-h3" style={{ scrollMarginTop: "88px" }}>
              Acessibilidade
            </h3>
            <ul className="prose-ul">
              <li className="prose-li">
                O botão de expandir usa <code>aria-label</code> dinâmico
                (&quot;Expandir descrição&quot;/&quot;Recolher descrição&quot;), mais descritivo
                que o <code>aria-expanded</code> isolado usado em <code>Cards</code>.
              </li>
            </ul>
          </section>

          <hr className="doc-hr" />

          <Pager
            prev={{ href: "/docs/components/embed", label: "Anterior", title: "Embed" }}
            next={{ href: "/docs/components/casestudy", label: "Próximo", title: "CaseStudy" }}
          />

          <footer className="pg-foot">
            <span>Atualizado em <b style={{ color: "var(--ink-2)" }}>23 Jul 2026</b></span>
            <a href="https://github.com/r0b14/Modfly.ui/tree/main/packages/ui/src/components/molecules/imageList" target="_blank" rel="noopener noreferrer">Ver fonte ↗</a>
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
          <div className="doc-cat">Molecules · Reference</div>
          <h1 className="doc-title">
            ImageList<i>.</i>
          </h1>
          <p className="doc-lead">
            Vertical sequence of images connected by a colored bar, each with a source caption and
            a button to expand a description.
          </p>
          <div className="doc-meta">
            <div className="doc-meta-item">Package <b>@modfly/ui</b></div>
            <div className="doc-meta-item">Category <b>molecule</b></div>
            <div className="doc-meta-item">Props <b>1</b></div>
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
              <code>ImageList</code> accepts <code>items</code>, an array of objects with an image
              (and fallback via <code>ImageFallback</code>), source, description, and bar/button
              colors. Each item displays a colored vertical bar connecting the items, and the last
              one gets a dot (<code>isLast</code>) marking the end of the sequence.
            </p>
            <Callout variant="info" label="When to use">
              <p>
                Use for a sequence of related images (visual timeline, narrative gallery) where each
                needs a source and an optional expandable description.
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
                  Preview · ImageList / 2 items
                </span>
                <span className="ml-auto font-jetbrains text-[9px] text-[var(--muted)] bg-[var(--bg-2)] py-[2px] px-[7px] rounded-full border border-rule mono">
                  molecule
                </span>
              </div>
              <div className="p-10 bg-white flex justify-center">
                <ImageListPreview sourceLabel="Source: author's own." />
              </div>
              <div className="px-4 py-2 border-t border-rule bg-[var(--bg)] font-jetbrains text-[10px] text-[var(--muted)] mono">
                ↑ <span className="text-[var(--ink-2)]">&lt;ImageList /&gt;</span> — prop: items
              </div>
            </div>
          </section>

          <section id="props">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#props" aria-hidden="true">#</a>
              <span className="doc-h2-num">03 · API</span>
              Props
            </h2>
            <p className="doc-p">
              <code>items: ImageListItem[]</code>, where each item has:
            </p>
            <div className="table-wrap">
              <table className="doc-table">
                <thead>
                  <tr><th>Field</th><th>Type</th><th>Description</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>imgSrc</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td>Main image URL (required)</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>imgFallback</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td>Fallback passed to the internal <code>ImageFallback</code> (required)</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>fonte</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td>Source caption below the image (required)</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>descricao</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td>Text expanded when clicking the button (required)</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--orange)" }}>barColor / buttonColor / descriptionBoxColor</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td>Colors for the vertical bar, button, and description box (required)</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>buttonColorActive</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>string</span></td>
                    <td>Button color when expanded (optional)</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: "12.5px", color: "var(--muted)" }}>isLast</span></td>
                    <td><span className="mono" style={{ fontSize: "12.5px" }}>boolean</span></td>
                    <td>Marks the end of the sequence with a dot (optional)</td>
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
              raw={`import { ImageList } from '@modfly/ui'\n\nexport function Lesson01() {\n  return (\n    <ImageList\n      items={[\n        {\n          imgSrc: '/img/1.png',\n          imgFallback: '/img/1.png',\n          fonte: "Source: author's own.",\n          descricao: 'Detailed description of the first item.',\n          barColor: '#298BCA',\n          buttonColor: '#298BCA',\n          descriptionBoxColor: '#E1EFFF',\n          isLast: true,\n        },\n      ]}\n    />\n  )\n}`}
            >
              <pre style={{ margin: 0 }}>
                <span className="tok-key">import</span>{" "}{"{ "}
                <span className="tok-tag">ImageList</span>
                {" }"}{" "}
                <span className="tok-key">from</span>{" "}
                <span className="tok-str">&apos;@modfly/ui&apos;</span>
                {"\n\n"}
                <span className="tok-key">export function</span>{" "}
                <span className="tok-fn">Lesson01</span>() {"{"}
                {"\n"}
                {"  "}<span className="tok-key">return</span> ({"\n"}
                {"    "}&lt;<span className="tok-tag">ImageList</span>{"\n"}
                {"      "}<span className="tok-attr">items</span>={"{["}{"\n"}
                {"        "}{"{"}{"\n"}
                {"          "}<span className="tok-attr">imgSrc</span>: <span className="tok-str">&apos;/img/1.png&apos;</span>,{"\n"}
                {"          "}<span className="tok-attr">imgFallback</span>: <span className="tok-str">&apos;/img/1.png&apos;</span>,{"\n"}
                {"          "}<span className="tok-attr">fonte</span>: <span className="tok-str">&quot;Source: author&apos;s own.&quot;</span>,{"\n"}
                {"          "}<span className="tok-attr">descricao</span>: <span className="tok-str">&apos;Detailed description of the first item.&apos;</span>,{"\n"}
                {"          "}<span className="tok-attr">barColor</span>: <span className="tok-str">&apos;#298BCA&apos;</span>,{"\n"}
                {"          "}<span className="tok-attr">buttonColor</span>: <span className="tok-str">&apos;#298BCA&apos;</span>,{"\n"}
                {"          "}<span className="tok-attr">descriptionBoxColor</span>: <span className="tok-str">&apos;#E1EFFF&apos;</span>,{"\n"}
                {"          "}<span className="tok-attr">isLast</span>: <span className="tok-key">true</span>,{"\n"}
                {"        "}{"}"},{"\n"}
                {"      "}{"]}"}{"\n"}
                {"    "}/&gt;{"\n"}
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
            <p className="doc-p">
              Since the component only takes a single prop (<code>items</code>), variation happens
              entirely through the colors and number of items passed — see the preview above for
              an example with two colors.
            </p>

            <h3 id="accessibility" className="doc-h3" style={{ scrollMarginTop: "88px" }}>
              Accessibility
            </h3>
            <ul className="prose-ul">
              <li className="prose-li">
                The expand button uses a dynamic <code>aria-label</code>
                (&quot;Expandir descrição&quot;/&quot;Recolher descrição&quot;), which is more
                descriptive than the standalone <code>aria-expanded</code> used in{" "}
                <code>Cards</code>.
              </li>
            </ul>
          </section>

          <hr className="doc-hr" />

          <Pager
            prev={{ href: "/docs/components/embed", label: "Previous", title: "Embed" }}
            next={{ href: "/docs/components/casestudy", label: "Next", title: "CaseStudy" }}
          />

          <footer className="pg-foot">
            <span>Last updated <b style={{ color: "var(--ink-2)" }}>Jul 23, 2026</b></span>
            <a href="https://github.com/r0b14/Modfly.ui/tree/main/packages/ui/src/components/molecules/imageList" target="_blank" rel="noopener noreferrer">View source ↗</a>
            <a href="https://github.com/r0b14/Modfly.ui/issues" target="_blank" rel="noopener noreferrer">Report an issue</a>
            <span className="right">© Modfly UI · MIT</span>
          </footer>
        </article>
      </div>

      <RightToc entries={TOC_ENTRIES_EN} readTime="~3 min" editHref="https://github.com/r0b14/Modfly.ui" />
    </div>
  );
}

function ImageListPreview({ sourceLabel = "Fonte: elaboração própria." }: { sourceLabel?: string }) {
  const items = [
    { fonte: sourceLabel, barColor: "#298BCA" },
    { fonte: sourceLabel, barColor: "#649753" },
  ];
  return (
    <div style={{ width: 320 }}>
      {items.map((item, i) => (
        <div key={i} style={{ display: "flex" }}>
          <div style={{ width: 20, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 6, flex: 1, background: item.barColor }} />
          </div>
          <div style={{ flex: 1, paddingBottom: 20 }}>
            <div style={{ position: "relative", marginBottom: 8 }}>
              <div style={{ background: "#E1EFFF", borderRadius: 6, height: 90 }} />
            </div>
            <p style={{ fontSize: 11, color: "#333", opacity: 0.7, fontStyle: "italic", marginLeft: 12 }}>
              {item.fonte}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
