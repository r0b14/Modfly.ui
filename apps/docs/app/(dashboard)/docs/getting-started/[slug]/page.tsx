import { Callout } from '@/components/docs/Callout';
import { DocCodeBlock } from '@/components/docs/DocCodeBlock';
import { PackageManagerTabs } from '@/components/docs/PackageManagerTabs';
import { Pager } from '@/components/docs/Pager';
import { RightToc } from '@/components/docs/RightToc';
import { Lang } from '@/lib/i18n';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface GettingStartedPageProps {
  params: Promise<{ slug: string }>;
}

const VALID_STEPS = ['introduction', 'installation', 'tailwind-setup', 'theming'];

const STEP_METADATA: Record<string, { title: string; description: string }> = {
  introduction: {
    title: 'Introdução',
    description:
      'Conheça a Modfly UI: uma biblioteca de componentes React projetada para o ecossistema de e-learning e cursos estruturados.',
  },
  installation: {
    title: 'Instalação',
    description:
      'Como instalar a Modfly UI no seu projeto React com npm, pnpm ou yarn e configurar as dependências necessárias.',
  },
  'tailwind-setup': {
    title: 'Configuração do Tailwind',
    description:
      'Configure o Tailwind CSS para funcionar com os componentes da Modfly UI no seu projeto.',
  },
  theming: {
    title: 'Temas',
    description:
      'Personalize cores, tipografia e tokens de design dos componentes da Modfly UI.',
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return VALID_STEPS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: GettingStartedPageProps): Promise<Metadata> {
  const { slug } = await params;
  const step = STEP_METADATA[slug];

  if (!step) {
    return {};
  }

  return {
    title: step.title,
    description: step.description,
    alternates: { canonical: `/docs/getting-started/${slug}` },
  };
}

export default async function GettingStartedPage({ params }: GettingStartedPageProps) {
  const { slug } = await params;

  if (!VALID_STEPS.includes(slug)) {
    notFound();
  }

  if (slug === 'introduction') {
    return (
      <Lang
        pt={<IntroductionPt />}
        en={<IntroductionEn />}
      />
    );
  }

  if (slug === 'tailwind-setup') {
    return (
      <Lang
        pt={<TailwindSetupPt />}
        en={<TailwindSetupEn />}
      />
    );
  }

  if (slug === 'theming') {
    return (
      <Lang
        pt={<ThemingPt />}
        en={<ThemingEn />}
      />
    );
  }

  return (
    <Lang
      pt={<InstallationPt />}
      en={<InstallationEn />}
    />
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * 01 · INTRODUCTION
 * ────────────────────────────────────────────────────────────────────────── */

function IntroductionPt() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px] min-h-screen">
      <div className="min-w-0 px-4 sm:px-6 lg:px-10">
        <header className="doc-head">
          <div className="doc-cat">Primeiros passos · 01 de 04</div>
          <h1 className="doc-title">
            Componentes feitos para <i>aprender.</i>
          </h1>
          <p className="doc-lead">
            A <strong>Modfly UI</strong> é uma biblioteca de componentes React projetada
            especificamente para o ecossistema de e-learning e cursos estruturados.
          </p>
        </header>

        <article className="doc-prose">
          <section id="philosophy">
            <h2 className="doc-h2">
              <span className="doc-h2-num">01 · Filosofia</span>
              Design para Educação
            </h2>
            <p className="doc-p">
              Diferente de bibliotecas genéricas, a Modfly foca na hierarquia de informação
              necessária para o ensino. Nossos componentes são pensados para reduzir a carga
              cognitiva, destacando citações, blocos de reflexão e transições de conteúdo.
            </p>
            <ul className="prose-ul">
              <li className="prose-li">
                <strong>Acessibilidade em primeiro lugar:</strong> Navegação por teclado e suporte a
                leitores de tela em componentes complexos.
              </li>
              <li className="prose-li">
                <strong>Escalabilidade:</strong> Cresce junto com a complexidade do seu curso.
              </li>
              <li className="prose-li">
                <strong>Com identidade, mas flexível:</strong> Design system pronto para uso, porém
                totalmente customizável via Tailwind.
              </li>
            </ul>
          </section>

          <section id="structure">
            <h2 className="doc-h2">
              <span className="doc-h2-num">02 · Estrutura</span>
              Atomic Design
            </h2>
            <p className="doc-p">
              Organizamos nossos componentes seguindo a metodologia Atomic Design, facilitando a
              descoberta e manutenção:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-10">
              <div className="p-6 bg-[var(--paper)] border border-rule rounded-xl">
                <h4 className="font-bold mb-2">Átomos</h4>
                <p className="text-sm text-[var(--muted)]">Botões, ícones e elementos base.</p>
              </div>
              <div className="p-6 bg-[var(--paper)] border border-rule rounded-xl">
                <h4 className="font-bold mb-2">Moléculas</h4>
                <p className="text-sm text-[var(--muted)]">Citações, cards e grupos de botões.</p>
              </div>
              <div className="p-6 bg-[var(--paper)] border border-rule rounded-xl">
                <h4 className="font-bold mb-2">Organismos</h4>
                <p className="text-sm text-[var(--muted)]">
                  Acordeões complexos e blocos de aprendizagem.
                </p>
              </div>
              <div className="p-6 bg-[var(--paper)] border border-rule rounded-xl">
                <h4 className="font-bold mb-2">Templates</h4>
                <p className="text-sm text-[var(--muted)]">
                  Carrosséis, banners de unidade e paginação.
                </p>
              </div>
            </div>
          </section>

          <section id="next">
            <Pager
              next={{
                href: '/docs/getting-started/installation',
                label: 'Próximo',
                title: 'Instalação',
              }}
            />
          </section>

          <footer className="pg-foot">
            <span>
              Atualizado em <b style={{ color: 'var(--ink-2)' }}>27 Mai 2026</b>
            </span>
            <a href="https://github.com/r0b14/Modfly.ui" target="_blank" rel="noopener noreferrer">
              Editar página ↗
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
        entries={[
          { id: 'philosophy', label: 'Filosofia' },
          { id: 'structure', label: 'Estrutura' },
        ]}
        readTime="~3 min"
        editHref="https://github.com/r0b14/Modfly.ui"
      />
    </div>
  );
}

function IntroductionEn() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px] min-h-screen">
      <div className="min-w-0 px-4 sm:px-6 lg:px-10">
        <header className="doc-head">
          <div className="doc-cat">Getting Started · 01 of 04</div>
          <h1 className="doc-title">
            Components built for <i>learning.</i>
          </h1>
          <p className="doc-lead">
            <strong>Modfly UI</strong> is a React component library purpose-built for the
            e-learning ecosystem and structured online courses.
          </p>
        </header>

        <article className="doc-prose">
          <section id="philosophy">
            <h2 className="doc-h2">
              <span className="doc-h2-num">01 · Philosophy</span>
              Design for Education
            </h2>
            <p className="doc-p">
              Unlike generic dashboard UI kits, Modfly focuses on the information hierarchy required
              for teaching. Our components are crafted to reduce cognitive load by highlighting
              citations, reflection prompts, and module transitions.
            </p>
            <ul className="prose-ul">
              <li className="prose-li">
                <strong>Accessibility first:</strong> Keyboard navigation and screen reader support
                across interactive components.
              </li>
              <li className="prose-li">
                <strong>Scalable by design:</strong> Grows seamlessly alongside the complexity of
                your course catalog.
              </li>
              <li className="prose-li">
                <strong>Opinionated, yet flexible:</strong> A ready-to-use design system that stays
                fully customizable through Tailwind CSS.
              </li>
            </ul>
          </section>

          <section id="structure">
            <h2 className="doc-h2">
              <span className="doc-h2-num">02 · Structure</span>
              Atomic Design
            </h2>
            <p className="doc-p">
              We organize every component following the Atomic Design methodology to streamline
              discovery and maintenance:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-10">
              <div className="p-6 bg-[var(--paper)] border border-rule rounded-xl">
                <h4 className="font-bold mb-2">Atoms</h4>
                <p className="text-sm text-[var(--muted)]">Buttons, badges, icons, and foundational elements.</p>
              </div>
              <div className="p-6 bg-[var(--paper)] border border-rule rounded-xl">
                <h4 className="font-bold mb-2">Molecules</h4>
                <p className="text-sm text-[var(--muted)]">Citations, cards, figures, and grouped controls.</p>
              </div>
              <div className="p-6 bg-[var(--paper)] border border-rule rounded-xl">
                <h4 className="font-bold mb-2">Organisms</h4>
                <p className="text-sm text-[var(--muted)]">
                  Rich accordions, timelines, and structured learning blocks.
                </p>
              </div>
              <div className="p-6 bg-[var(--paper)] border border-rule rounded-xl">
                <h4 className="font-bold mb-2">Templates</h4>
                <p className="text-sm text-[var(--muted)]">
                  Carousels, unit banners, glossaries, and pagination.
                </p>
              </div>
            </div>
          </section>

          <section id="next">
            <Pager
              next={{
                href: '/docs/getting-started/installation',
                label: 'Next',
                title: 'Installation',
              }}
            />
          </section>

          <footer className="pg-foot">
            <span>
              Last updated <b style={{ color: 'var(--ink-2)' }}>May 27, 2026</b>
            </span>
            <a href="https://github.com/r0b14/Modfly.ui" target="_blank" rel="noopener noreferrer">
              Edit this page ↗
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
        entries={[
          { id: 'philosophy', label: 'Philosophy' },
          { id: 'structure', label: 'Structure' },
        ]}
        readTime="~3 min"
        editHref="https://github.com/r0b14/Modfly.ui"
      />
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * 02 · INSTALLATION
 * ────────────────────────────────────────────────────────────────────────── */

function InstallationPt() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px] min-h-screen">
      <div className="min-w-0 px-4 sm:px-6 lg:px-10">
        <header className="doc-head">
          <div className="doc-cat">Primeiros passos · 02 de 04</div>
          <h1 className="doc-title">
            Pronto para usar em <i>menos de um minuto.</i>
          </h1>
          <p className="doc-lead">
            O Modfly UI é distribuído como um pacote npm tree-shakeable. Esta página cobre
            instalação, configuração mínima do Tailwind e o primeiro{' '}
            <code className="font-jetbrains text-[13.5px]">&lt;UnityBanner /&gt;</code> renderizando
            na tela.
          </p>
          <div className="doc-meta">
            <div className="doc-meta-item">
              Versão <b>0.1.0</b>
            </div>
            <div className="doc-meta-item">
              Atualizado <b>27 Mai 2026</b>
            </div>
            <div className="doc-meta-item">
              Leitura <b>~6 min</b>
            </div>
            <div className="doc-meta-item">
              Status <b style={{ color: 'var(--green)' }}>estável</b>
            </div>
          </div>
        </header>

        <article className="doc-prose">
          <section id="requirements">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#requirements" aria-hidden="true">
                #
              </a>
              <span className="doc-h2-num">01 · Pré-requisitos</span>
              Antes de instalar
            </h2>
            <p className="doc-p">
              O Modfly UI roda em qualquer aplicação React 18+ com Tailwind. Não há dependências
              ocultas — a biblioteca exige apenas <code>react</code>, <code>react-dom</code> e{' '}
              <code>tailwindcss</code> como <em>peer dependencies</em>.
            </p>

            <div className="table-wrap">
              <table className="doc-table">
                <thead>
                  <tr>
                    <th>Dependência</th>
                    <th>Versão mínima</th>
                    <th>Status</th>
                    <th>Notas</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>node</span></td>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>18.18+</span></td>
                    <td><span className="doc-status ok">suportado</span></td>
                    <td>20.x recomendado</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>react</span></td>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>^18.2.0</span></td>
                    <td><span className="doc-status ok">suportado</span></td>
                    <td>peer dependency</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>tailwindcss</span></td>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>^3.4.0</span></td>
                    <td><span className="doc-status ok">suportado</span></td>
                    <td>v4 em avaliação</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>typescript</span></td>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>^5.0</span></td>
                    <td><span className="doc-status partial">opcional</span></td>
                    <td>tipos incluídos</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>react-router</span></td>
                    <td>—</td>
                    <td><span className="doc-status no">não exigido</span></td>
                    <td>componentes recebem callbacks</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <Callout variant="tip" label="Dica · pnpm é o gerenciador oficial">
              <p>
                O monorepo do Modfly usa <code>pnpm</code> + Turborepo. Os exemplos assumem pnpm,
                mas npm, yarn e bun funcionam da mesma forma — basta trocar o comando.
              </p>
            </Callout>
          </section>

          <section id="install">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#install" aria-hidden="true">
                #
              </a>
              <span className="doc-h2-num">02 · Instalação</span>
              Instale o pacote
            </h2>
            <p className="doc-p">
              Escolha seu gerenciador de pacotes. O bundle possui menos de 80 kb (gzip) e suporta ESM e CJS —
              sem configuração extra de bundler.
            </p>

            <PackageManagerTabs package="@modfly/ui" />

            <h3 className="doc-h3">Opcional: instalar o pacote AVAMEC</h3>
            <p className="doc-p">
              Se você está desenvolvendo cursos para a plataforma AVAMEC do MEC, instale também o
              sub-pacote dedicado. Ele expõe <code>QuestionOption</code>,{' '}
              <code>QuestionMultipleAnswer</code> e demais componentes integrados à{' '}
              <code>BridgeRestApi</code>.
            </p>
            <DocCodeBlock filename="terminal" raw="pnpm add @modfly/ui-avamec">
              <span className="code-prompt">$ </span>
              <span>pnpm add </span>
              <span className="tok-str">@modfly/ui-avamec</span>
            </DocCodeBlock>
          </section>

          <section id="setup">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#setup" aria-hidden="true">
                #
              </a>
              <span className="doc-h2-num">03 · Configuração</span>
              Configure seu projeto
            </h2>
            <p className="doc-p">
              Três passos rápidos. Apenas o passo <strong>2</strong> é não-óbvio — sem ele, as classes Tailwind da
              biblioteca não entram no bundle final do seu projeto.
            </p>

            <div className="steps">
              <div className="step">
                <h4 className="step-title">Importe os estilos globais</h4>
                <p className="step-desc">
                  No arquivo de entrada da aplicação (<code>main.tsx</code>, <code>_app.tsx</code> ou
                  equivalente), importe os estilos base. Eles incluem reset, fontes e tokens de design.
                </p>
                <DocCodeBlock
                  filename="src / main.tsx"
                  raw={`import '@modfly/ui/styles.css'\nimport React from 'react'\nimport { createRoot } from 'react-dom/client'\nimport App from './App'\n\ncreateRoot(document.getElementById('root')!).render(<App />)`}
                >
                  <pre style={{ margin: 0 }}>
                    <span className="tok-key">import</span>{' '}
                    <span className="tok-str">&apos;@modfly/ui/styles.css&apos;</span>
                    {'\n'}
                    <span className="tok-key">import</span> <span className="tok-tag">React</span>{' '}
                    <span className="tok-key">from</span>{' '}
                    <span className="tok-str">&apos;react&apos;</span>
                    {'\n'}
                    <span className="tok-key">import</span> {'{ '}
                    <span className="tok-fn">createRoot</span>
                    {' }'} <span className="tok-key">from</span>{' '}
                    <span className="tok-str">&apos;react-dom/client&apos;</span>
                    {'\n'}
                    <span className="tok-key">import</span> <span className="tok-fn">App</span>{' '}
                    <span className="tok-key">from</span>{' '}
                    <span className="tok-str">&apos;./App&apos;</span>
                    {'\n\n'}
                    <span className="tok-fn">createRoot</span>(
                    <span className="tok-fn">document.getElementById</span>(
                    <span className="tok-str">&apos;root&apos;</span>)!).
                    <span className="tok-fn">render</span>(&lt;
                    <span className="tok-tag">App</span> /&gt;)
                  </pre>
                </DocCodeBlock>
              </div>

              <div className="step">
                <h4 className="step-title">Atualize seu tailwind.config</h4>
                <p className="step-desc">
                  Adicione o caminho dos componentes ao array <code>content</code> para que o motor JIT do
                  Tailwind enxergue as classes usadas dentro de <code>@modfly/ui</code>.
                </p>
                <DocCodeBlock
                  filename="tailwind.config.ts"
                  raw={`import type { Config } from 'tailwindcss'\n\nexport default {\n  content: [\n    './src/**/*.{ts,tsx}',\n    './node_modules/@modfly/ui/dist/**/*.js',\n  ],\n  theme: { extend: {} },\n  plugins: [],\n} satisfies Config`}
                >
                  <pre style={{ margin: 0 }}>
                    <span className="tok-key">import</span> <span className="tok-key">type</span>{' '}
                    {'{ '}
                    <span className="tok-tag">Config</span>
                    {' }'} <span className="tok-key">from</span>{' '}
                    <span className="tok-str">&apos;tailwindcss&apos;</span>
                    {'\n\n'}
                    <span className="tok-key">export default</span> {'{'}
                    {'\n'}
                    {'  '}
                    <span className="tok-attr">content</span>: [{'\n'}
                    {'    '}
                    <span className="tok-str">
                      &apos;./src/**/*.{'{'}ts,tsx{'}'}&apos;
                    </span>
                    ,{'\n'}
                    {'    '}
                    <span className="tok-com">{'// 👇 obrigatório para classes da biblioteca'}</span>
                    {'\n'}
                    {'    '}
                    <span className="tok-str">
                      &apos;./node_modules/@modfly/ui/dist/**/*.js&apos;
                    </span>
                    ,{'\n'}
                    {'  '}],{'\n'}
                    {'  '}
                    <span className="tok-attr">theme</span>: {'{ '}
                    <span className="tok-attr">extend</span>: {} {'}'},{'\n'}
                    {'  '}
                    <span className="tok-attr">plugins</span>: [],{'\n'}
                    {'}'} <span className="tok-key">satisfies</span>{' '}
                    <span className="tok-tag">Config</span>
                  </pre>
                </DocCodeBlock>
                <Callout variant="warn" label="Atenção · esquecer este passo é o erro nº 1">
                  <p>
                    Se os componentes aparecerem sem estilos, em quase todos os casos é o{' '}
                    <code>content</code> do Tailwind ausente. Confira o caminho em{' '}
                    <code>node_modules/@modfly/ui/dist</code>.
                  </p>
                </Callout>
              </div>

              <div className="step">
                <h4 className="step-title">Renderize seu primeiro componente</h4>
                <p className="step-desc">
                  Cole o trecho abaixo em qualquer página. Você verá o banner roxo de abertura de módulo
                  renderizado na tela.
                </p>
                <DocCodeBlock
                  filename="src / pages / OlaModfly.tsx"
                  raw={`import { UnityBanner } from '@modfly/ui'\n\nexport default function OlaModfly() {\n  return (\n    <UnityBanner\n      type="main"\n      module={1}\n      subtitle="Componentes prontos para construir cursos."\n    />\n  )\n}`}
                >
                  <pre style={{ margin: 0 }}>
                    <span className="tok-key">import</span> {'{ '}
                    <span className="tok-tag">UnityBanner</span>
                    {' }'} <span className="tok-key">from</span>{' '}
                    <span className="tok-str">&apos;@modfly/ui&apos;</span>
                    {'\n\n'}
                    <span className="tok-key">export default function</span>{' '}
                    <span className="tok-fn">OlaModfly</span>() {'{'}
                    {'\n'}
                    {'  '}
                    <span className="tok-key">return</span> ({'\n'}
                    {'    '}&lt;<span className="tok-tag">UnityBanner</span>
                    {'\n'}
                    {'      '}
                    <span className="tok-attr">type</span>=
                    <span className="tok-str">&quot;main&quot;</span>
                    {'\n'}
                    {'      '}
                    <span className="tok-attr">module</span>={'{'}
                    <span className="tok-num">1</span>
                    {'}'}
                    {'\n'}
                    {'      '}
                    <span className="tok-attr">subtitle</span>=
                    <span className="tok-str">
                      &quot;Componentes prontos para construir cursos.&quot;
                    </span>
                    {'\n'}
                    {'    '}/&gt;{'\n'}
                    {'  '}){'\n'}
                    {'}'}
                  </pre>
                </DocCodeBlock>
              </div>
            </div>

            <Callout variant="tip" label="Dica · imports tree-shakeable">
              <p>
                Todos os componentes são exportados individualmente. Use{' '}
                <code>{"import { UnityBanner } from '@modfly/ui'"}</code> — o bundler descarta o
                restante automaticamente.
              </p>
            </Callout>
          </section>

          <section id="verify">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#verify" aria-hidden="true">
                #
              </a>
              <span className="doc-h2-num">04 · Verificação</span>
              O que você deve ver
            </h2>
            <p className="doc-p">
              Inicie o seu servidor de desenvolvimento. Se tudo estiver configurado, o banner abaixo
              será exibido com o gradiente roxo característico:
            </p>

            <UnityBannerMock unitLabel="UNIDADE" title="Olá, Modfly" subtitle="COMPONENTES PRONTOS PARA CONSTRUIR CURSOS." caption="renderizado" />

            <Callout variant="danger" label="Não está vendo o estilo correto?">
              <p>
                Se o componente aparecer como texto cru ou sem estilo, abra o DevTools e inspecione
                as classes do Tailwind no HTML. Se estiverem lá sem efeito, o <code>content</code>{' '}
                está incorreto; se não estiverem, falta importar o CSS global.
              </p>
              <p>
                Ainda com dúvidas? Abra uma issue no{' '}
                <a
                  href="https://github.com/r0b14/Modfly.ui/issues"
                  style={{ color: 'inherit', textDecoration: 'underline' }}
                >
                  GitHub
                </a>{' '}
                com seu <code>package.json</code> e <code>tailwind.config</code>.
              </p>
            </Callout>
          </section>

          <section id="next">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#next" aria-hidden="true">
                #
              </a>
              <span className="doc-h2-num">05 · Próximos passos</span>
              Por onde continuar
            </h2>
            <p className="doc-p">Seu ambiente está pronto. Algumas direções recomendadas:</p>
            <ul className="prose-ul">
              <li className="prose-li">
                <a
                  href="/docs/getting-started/tailwind-setup"
                  className="text-[var(--ink)] underline decoration-[var(--orange)] underline-offset-[3px]"
                >
                  Configuração do Tailwind
                </a>{' '}
                — customização avançada do{' '}
                <code className="font-jetbrains text-[13px] bg-[var(--bg-2)] px-[6px] py-[1px] rounded-[3px] border border-rule">
                  tailwind.config
                </code>
                , extensão da paleta e fontes customizadas.
              </li>
              <li className="prose-li">
                <a
                  href="/docs/getting-started/theming"
                  className="text-[var(--ink)] underline decoration-[var(--orange)] underline-offset-[3px]"
                >
                  Temas
                </a>{' '}
                — como sobrescrever as 6 cores base da biblioteca via variáveis CSS sem ejetar componentes.
              </li>
              <li className="prose-li">
                <a
                  href="/docs/components/cards"
                  className="text-[var(--ink)] underline decoration-[var(--orange)] underline-offset-[3px]"
                >
                  Componentes
                </a>{' '}
                — catálogo completo dos 38+ componentes organizados em Átomos, Moléculas,
                Organismos e Templates.
              </li>
            </ul>

            <hr className="doc-hr" />

            <Pager
              prev={{
                href: '/docs/getting-started/introduction',
                label: 'Anterior',
                title: 'Introdução',
              }}
              next={{
                href: '/docs/getting-started/tailwind-setup',
                label: 'Próximo',
                title: 'Configuração do Tailwind',
              }}
            />
          </section>

          <footer className="pg-foot">
            <span>
              Atualizado em <b style={{ color: 'var(--ink-2)' }}>27 Mai 2026</b>
            </span>
            <a href="https://github.com/r0b14/Modfly.ui" target="_blank" rel="noopener noreferrer">
              Editar página ↗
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
        entries={[
          { id: 'requirements', label: 'Antes de instalar' },
          { id: 'install', label: 'Instale o pacote' },
          { id: 'setup', label: 'Configure seu projeto' },
          { id: 'verify', label: 'O que você deve ver' },
          { id: 'next', label: 'Por onde continuar' },
        ]}
        readTime="~6 min"
        editHref="https://github.com/r0b14/Modfly.ui"
      />
    </div>
  );
}

function InstallationEn() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px] min-h-screen">
      <div className="min-w-0 px-4 sm:px-6 lg:px-10">
        <header className="doc-head">
          <div className="doc-cat">Getting Started · 02 of 04</div>
          <h1 className="doc-title">
            Up and running in <i>under a minute.</i>
          </h1>
          <p className="doc-lead">
            Modfly UI ships as a tree-shakeable npm package. This guide covers installation,
            minimal Tailwind configuration, and rendering your first{' '}
            <code className="font-jetbrains text-[13.5px]">&lt;UnityBanner /&gt;</code> on screen.
          </p>
          <div className="doc-meta">
            <div className="doc-meta-item">
              Version <b>0.1.0</b>
            </div>
            <div className="doc-meta-item">
              Updated <b>27 May 2026</b>
            </div>
            <div className="doc-meta-item">
              Read time <b>~6 min</b>
            </div>
            <div className="doc-meta-item">
              Status <b style={{ color: 'var(--green)' }}>stable</b>
            </div>
          </div>
        </header>

        <article className="doc-prose">
          <section id="requirements">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#requirements" aria-hidden="true">
                #
              </a>
              <span className="doc-h2-num">01 · Prerequisites</span>
              Before you install
            </h2>
            <p className="doc-p">
              Modfly UI runs in any React 18+ application powered by Tailwind CSS. There are no hidden
              runtime dependencies — the library relies solely on peer dependencies for{' '}
              <code>react</code>, <code>react-dom</code>, and <code>tailwindcss</code>.
            </p>

            <div className="table-wrap">
              <table className="doc-table">
                <thead>
                  <tr>
                    <th>Dependency</th>
                    <th>Minimum version</th>
                    <th>Status</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>node</span></td>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>18.18+</span></td>
                    <td><span className="doc-status ok">supported</span></td>
                    <td>20.x recommended</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>react</span></td>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>^18.2.0</span></td>
                    <td><span className="doc-status ok">supported</span></td>
                    <td>peer dep</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>tailwindcss</span></td>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>^3.4.0</span></td>
                    <td><span className="doc-status ok">supported</span></td>
                    <td>v4 in evaluation</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>typescript</span></td>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>^5.0</span></td>
                    <td><span className="doc-status partial">optional</span></td>
                    <td>types bundled</td>
                  </tr>
                  <tr>
                    <td><span className="mono" style={{ fontSize: '12.5px' }}>react-router</span></td>
                    <td>—</td>
                    <td><span className="doc-status no">not required</span></td>
                    <td>components accept callbacks</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <Callout variant="tip" label="Tip · pnpm is the official package manager">
              <p>
                The Modfly monorepo uses <code>pnpm</code> + Turborepo. Code snippets assume pnpm,
                but npm, yarn, and bun work identically — just swap the command.
              </p>
            </Callout>
          </section>

          <section id="install">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#install" aria-hidden="true">
                #
              </a>
              <span className="doc-h2-num">02 · Installation</span>
              Install the package
            </h2>
            <p className="doc-p">
              Pick your preferred package manager. The package weighs under 80 kb gzipped and supports
              both ESM and CJS out of the box — no extra bundler plugins needed.
            </p>

            <PackageManagerTabs package="@modfly/ui" />

            <h3 className="doc-h3">Optional: install the AVAMEC sub-package</h3>
            <p className="doc-p">
              If you are authoring courses for the Brazilian Ministry of Education&apos;s AVAMEC platform,
              install the dedicated sub-package as well. It exposes <code>QuestionOption</code>,{' '}
              <code>QuestionMultipleAnswer</code>, and other interactive question components wired to{' '}
              <code>BridgeRestApi</code>.
            </p>
            <DocCodeBlock filename="terminal" raw="pnpm add @modfly/ui-avamec">
              <span className="code-prompt">$ </span>
              <span>pnpm add </span>
              <span className="tok-str">@modfly/ui-avamec</span>
            </DocCodeBlock>
          </section>

          <section id="setup">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#setup" aria-hidden="true">
                #
              </a>
              <span className="doc-h2-num">03 · Setup</span>
              Configure your project
            </h2>
            <p className="doc-p">
              Three quick steps. Only step <strong>2</strong> is non-obvious — without it, Tailwind
              utility classes used inside the library will be purged from your production bundle.
            </p>

            <div className="steps">
              <div className="step">
                <h4 className="step-title">Import the global styles</h4>
                <p className="step-desc">
                  In your application entry point (<code>main.tsx</code>, <code>_app.tsx</code>, or
                  equivalent), import the base stylesheet. It includes resets, font setup, and design tokens.
                </p>
                <DocCodeBlock
                  filename="src / main.tsx"
                  raw={`import '@modfly/ui/styles.css'\nimport React from 'react'\nimport { createRoot } from 'react-dom/client'\nimport App from './App'\n\ncreateRoot(document.getElementById('root')!).render(<App />)`}
                >
                  <pre style={{ margin: 0 }}>
                    <span className="tok-key">import</span>{' '}
                    <span className="tok-str">&apos;@modfly/ui/styles.css&apos;</span>
                    {'\n'}
                    <span className="tok-key">import</span> <span className="tok-tag">React</span>{' '}
                    <span className="tok-key">from</span>{' '}
                    <span className="tok-str">&apos;react&apos;</span>
                    {'\n'}
                    <span className="tok-key">import</span> {'{ '}
                    <span className="tok-fn">createRoot</span>
                    {' }'} <span className="tok-key">from</span>{' '}
                    <span className="tok-str">&apos;react-dom/client&apos;</span>
                    {'\n'}
                    <span className="tok-key">import</span> <span className="tok-fn">App</span>{' '}
                    <span className="tok-key">from</span>{' '}
                    <span className="tok-str">&apos;./App&apos;</span>
                    {'\n\n'}
                    <span className="tok-fn">createRoot</span>(
                    <span className="tok-fn">document.getElementById</span>(
                    <span className="tok-str">&apos;root&apos;</span>)!).
                    <span className="tok-fn">render</span>(&lt;
                    <span className="tok-tag">App</span> /&gt;)
                  </pre>
                </DocCodeBlock>
              </div>

              <div className="step">
                <h4 className="step-title">Update your Tailwind config</h4>
                <p className="step-desc">
                  Add the compiled library path to your <code>content</code> array so Tailwind&apos;s JIT
                  scanner detects every utility class inside <code>@modfly/ui</code>.
                </p>
                <DocCodeBlock
                  filename="tailwind.config.ts"
                  raw={`import type { Config } from 'tailwindcss'\n\nexport default {\n  content: [\n    './src/**/*.{ts,tsx}',\n    './node_modules/@modfly/ui/dist/**/*.js',\n  ],\n  theme: { extend: {} },\n  plugins: [],\n} satisfies Config`}
                >
                  <pre style={{ margin: 0 }}>
                    <span className="tok-key">import</span> <span className="tok-key">type</span>{' '}
                    {'{ '}
                    <span className="tok-tag">Config</span>
                    {' }'} <span className="tok-key">from</span>{' '}
                    <span className="tok-str">&apos;tailwindcss&apos;</span>
                    {'\n\n'}
                    <span className="tok-key">export default</span> {'{'}
                    {'\n'}
                    {'  '}
                    <span className="tok-attr">content</span>: [{'\n'}
                    {'    '}
                    <span className="tok-str">
                      &apos;./src/**/*.{'{'}ts,tsx{'}'}&apos;
                    </span>
                    ,{'\n'}
                    {'    '}
                    <span className="tok-com">{'// 👇 required for library utility classes'}</span>
                    {'\n'}
                    {'    '}
                    <span className="tok-str">
                      &apos;./node_modules/@modfly/ui/dist/**/*.js&apos;
                    </span>
                    ,{'\n'}
                    {'  '}],{'\n'}
                    {'  '}
                    <span className="tok-attr">theme</span>: {'{ '}
                    <span className="tok-attr">extend</span>: {} {'}'},{'\n'}
                    {'  '}
                    <span className="tok-attr">plugins</span>: [],{'\n'}
                    {'}'} <span className="tok-key">satisfies</span>{' '}
                    <span className="tok-tag">Config</span>
                  </pre>
                </DocCodeBlock>
                <Callout variant="warn" label="Warning · skipping this step is pitfall #1">
                  <p>
                    If components render unstyled, 99% of the time the Tailwind <code>content</code>{' '}
                    glob is missing. Double-check the path to <code>node_modules/@modfly/ui/dist</code>.
                  </p>
                </Callout>
              </div>

              <div className="step">
                <h4 className="step-title">Render your first component</h4>
                <p className="step-desc">
                  Paste the snippet below into any page. You should see the purple unit header banner
                  rendering cleanly on screen.
                </p>
                <DocCodeBlock
                  filename="src / pages / HelloModfly.tsx"
                  raw={`import { UnityBanner } from '@modfly/ui'\n\nexport default function HelloModfly() {\n  return (\n    <UnityBanner\n      type="main"\n      module={1}\n      subtitle="Components built for learning."\n    />\n  )\n}`}
                >
                  <pre style={{ margin: 0 }}>
                    <span className="tok-key">import</span> {'{ '}
                    <span className="tok-tag">UnityBanner</span>
                    {' }'} <span className="tok-key">from</span>{' '}
                    <span className="tok-str">&apos;@modfly/ui&apos;</span>
                    {'\n\n'}
                    <span className="tok-key">export default function</span>{' '}
                    <span className="tok-fn">HelloModfly</span>() {'{'}
                    {'\n'}
                    {'  '}
                    <span className="tok-key">return</span> ({'\n'}
                    {'    '}&lt;<span className="tok-tag">UnityBanner</span>
                    {'\n'}
                    {'      '}
                    <span className="tok-attr">type</span>=
                    <span className="tok-str">&quot;main&quot;</span>
                    {'\n'}
                    {'      '}
                    <span className="tok-attr">module</span>={'{'}
                    <span className="tok-num">1</span>
                    {'}'}
                    {'\n'}
                    {'      '}
                    <span className="tok-attr">subtitle</span>=
                    <span className="tok-str">
                      &quot;Components built for learning.&quot;
                    </span>
                    {'\n'}
                    {'    '}/&gt;{'\n'}
                    {'  '}){'\n'}
                    {'}'}
                  </pre>
                </DocCodeBlock>
              </div>
            </div>

            <Callout variant="tip" label="Pro tip · tree-shakeable imports">
              <p>
                Every component is exported individually. Use{' '}
                <code>{"import { UnityBanner } from '@modfly/ui'"}</code> — your bundler drops
                everything else automatically.
              </p>
            </Callout>
          </section>

          <section id="verify">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#verify" aria-hidden="true">
                #
              </a>
              <span className="doc-h2-num">04 · Verification</span>
              You should see this
            </h2>
            <p className="doc-p">
              Start your dev server. When everything is wired properly, the banner below renders with
              its signature purple gradient:
            </p>

            <UnityBannerMock unitLabel="UNIT" title="Hello, Modfly" subtitle="COMPONENTS BUILT FOR LEARNING." caption="rendered" />

            <Callout variant="danger" label="Not seeing styles?">
              <p>
                If the component appears as plain unstyled text, open DevTools and inspect the
                Tailwind classes in the DOM. If classes are present without styles, your{' '}
                <code>content</code> path is off; if classes are missing altogether, check the global CSS import.
              </p>
              <p>
                Still stuck? Open an issue on{' '}
                <a
                  href="https://github.com/r0b14/Modfly.ui/issues"
                  style={{ color: 'inherit', textDecoration: 'underline' }}
                >
                  GitHub
                </a>{' '}
                with your <code>package.json</code> and <code>tailwind.config</code>.
              </p>
            </Callout>
          </section>

          <section id="next">
            <h2 className="doc-h2">
              <a className="doc-anchor" href="#next" aria-hidden="true">
                #
              </a>
              <span className="doc-h2-num">05 · What&apos;s next</span>
              Where to go from here
            </h2>
            <p className="doc-p">Your environment is ready. Recommended next steps:</p>
            <ul className="prose-ul">
              <li className="prose-li">
                <a
                  href="/docs/getting-started/tailwind-setup"
                  className="text-[var(--ink)] underline decoration-[var(--orange)] underline-offset-[3px]"
                >
                  Tailwind setup
                </a>{' '}
                — advanced{' '}
                <code className="font-jetbrains text-[13px] bg-[var(--bg-2)] px-[6px] py-[1px] rounded-[3px] border border-rule">
                  tailwind.config
                </code>{' '}
                customization, palette extension, and custom fonts.
              </li>
              <li className="prose-li">
                <a
                  href="/docs/getting-started/theming"
                  className="text-[var(--ink)] underline decoration-[var(--orange)] underline-offset-[3px]"
                >
                  Theming
                </a>{' '}
                — how to override the 6 base library colors via CSS variables without ejecting components.
              </li>
              <li className="prose-li">
                <a
                  href="/docs/components/cards"
                  className="text-[var(--ink)] underline decoration-[var(--orange)] underline-offset-[3px]"
                >
                  Components
                </a>{' '}
                — full catalog of 38+ components organized across Atoms, Molecules, Organisms, and Templates.
              </li>
            </ul>

            <hr className="doc-hr" />

            <Pager
              prev={{
                href: '/docs/getting-started/introduction',
                label: 'Previous',
                title: 'Introduction',
              }}
              next={{
                href: '/docs/getting-started/tailwind-setup',
                label: 'Next',
                title: 'Tailwind setup',
              }}
            />
          </section>

          <footer className="pg-foot">
            <span>
              Last updated <b style={{ color: 'var(--ink-2)' }}>May 27, 2026</b>
            </span>
            <a href="https://github.com/r0b14/Modfly.ui" target="_blank" rel="noopener noreferrer">
              Edit this page ↗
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
        entries={[
          { id: 'requirements', label: 'Before you install' },
          { id: 'install', label: 'Install the package' },
          { id: 'setup', label: 'Configure your project' },
          { id: 'verify', label: 'You should see this' },
          { id: 'next', label: 'Where to go from here' },
        ]}
        readTime="~6 min"
        editHref="https://github.com/r0b14/Modfly.ui"
      />
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * 03 · TAILWIND SETUP
 * ────────────────────────────────────────────────────────────────────────── */

function TailwindSetupPt() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px] min-h-screen">
      <div className="min-w-0 px-4 sm:px-6 lg:px-10">
        <header className="doc-head">
          <div className="doc-cat">Primeiros passos · 03 de 04</div>
          <h1 className="doc-title">
            Configuração do <i>Tailwind.</i>
          </h1>
          <p className="doc-lead">
            Aprenda a configurar o Tailwind CSS para extrair o máximo do design system da Modfly UI.
          </p>
        </header>

        <article className="doc-prose">
          <section id="content">
            <h2 className="doc-h2">
              <span className="doc-h2-num">01 · Varredura</span>
              Varredura de Classes
            </h2>
            <p className="doc-p">
              Como mencionado na instalação, o passo mais importante é garantir que o Tailwind
              faça a leitura dos arquivos compilados da biblioteca:
            </p>
            <DocCodeBlock
              filename="tailwind.config.ts"
              raw={`content: [\n  "./src/**/*.{ts,tsx}",\n  "./node_modules/@modfly/ui/dist/**/*.js",\n]`}
            >
              <pre style={{ margin: 0 }}>
                <span className="tok-attr">content</span>: [{'\n'}
                {'  '}
                <span className="tok-str">
                  &quot;./src/**/*.{'{'}ts,tsx{'}'}&quot;
                </span>
                ,{'\n'}
                {'  '}
                <span className="tok-str">
                  &quot;./node_modules/@modfly/ui/dist/**/*.js&quot;
                </span>
                ,{'\n'}]
              </pre>
            </DocCodeBlock>
          </section>

          <section id="customization">
            <h2 className="doc-h2">
              <span className="doc-h2-num">02 · Customização</span>
              Estendendo o Tema
            </h2>
            <p className="doc-p">
              Você pode estender as cores da Modfly no seu tema. Recomendamos usar os mesmos nomes
              de tokens para manter a consistência entre o curso e os componentes:
            </p>
            <DocCodeBlock
              filename="tailwind.config.ts"
              raw={`theme: {\n  extend: {\n    colors: {\n      primary: "#285C93",\n      secondary: "#6CA3E8",\n      accent: "#FFB861",\n    }\n  }\n}`}
            >
              <pre style={{ margin: 0 }}>
                <span className="tok-attr">theme</span>: {'{'}
                {'\n'}
                {'  '}
                <span className="tok-attr">extend</span>: {'{'}
                {'\n'}
                {'    '}
                <span className="tok-attr">colors</span>: {'{'}
                {'\n'}
                {'      '}
                <span className="tok-attr">primary</span>:{' '}
                <span className="tok-str">&quot;#285C93&quot;</span>,{'\n'}
                {'      '}
                <span className="tok-attr">secondary</span>:{' '}
                <span className="tok-str">&quot;#6CA3E8&quot;</span>,{'\n'}
                {'      '}
                <span className="tok-attr">accent</span>:{' '}
                <span className="tok-str">&quot;#FFB861&quot;</span>,{'\n'}
                {'    '}
                {'}'}
                {'\n'}
                {'  '}
                {'}'}
                {'\n'}
                {'}'}
              </pre>
            </DocCodeBlock>
          </section>

          <section id="next">
            <Pager
              prev={{
                href: '/docs/getting-started/installation',
                label: 'Anterior',
                title: 'Instalação',
              }}
              next={{
                href: '/docs/getting-started/theming',
                label: 'Próximo',
                title: 'Temas',
              }}
            />
          </section>

          <footer className="pg-foot">
            <span>
              Atualizado em <b style={{ color: 'var(--ink-2)' }}>27 Mai 2026</b>
            </span>
            <a href="https://github.com/r0b14/Modfly.ui" target="_blank" rel="noopener noreferrer">
              Editar página ↗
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
        entries={[
          { id: 'content', label: 'Varredura de Classes' },
          { id: 'customization', label: 'Customização' },
        ]}
        readTime="~4 min"
        editHref="https://github.com/r0b14/Modfly.ui"
      />
    </div>
  );
}

function TailwindSetupEn() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px] min-h-screen">
      <div className="min-w-0 px-4 sm:px-6 lg:px-10">
        <header className="doc-head">
          <div className="doc-cat">Getting Started · 03 of 04</div>
          <h1 className="doc-title">
            Tailwind <i>Configuration.</i>
          </h1>
          <p className="doc-lead">
            Learn how to configure Tailwind CSS to get the most out of the Modfly UI design system.
          </p>
        </header>

        <article className="doc-prose">
          <section id="content">
            <h2 className="doc-h2">
              <span className="doc-h2-num">01 · Content Scanning</span>
              Class Scanning
            </h2>
            <p className="doc-p">
              As highlighted during installation, the most important step is ensuring Tailwind scans
              the compiled library files:
            </p>
            <DocCodeBlock
              filename="tailwind.config.ts"
              raw={`content: [\n  "./src/**/*.{ts,tsx}",\n  "./node_modules/@modfly/ui/dist/**/*.js",\n]`}
            >
              <pre style={{ margin: 0 }}>
                <span className="tok-attr">content</span>: [{'\n'}
                {'  '}
                <span className="tok-str">
                  &quot;./src/**/*.{'{'}ts,tsx{'}'}&quot;
                </span>
                ,{'\n'}
                {'  '}
                <span className="tok-str">
                  &quot;./node_modules/@modfly/ui/dist/**/*.js&quot;
                </span>
                ,{'\n'}]
              </pre>
            </DocCodeBlock>
          </section>

          <section id="customization">
            <h2 className="doc-h2">
              <span className="doc-h2-num">02 · Customization</span>
              Extending the Theme
            </h2>
            <p className="doc-p">
              You can extend Modfly colors directly in your Tailwind theme. We recommend keeping the
              same semantic token names for visual consistency across your course:
            </p>
            <DocCodeBlock
              filename="tailwind.config.ts"
              raw={`theme: {\n  extend: {\n    colors: {\n      primary: "#285C93",\n      secondary: "#6CA3E8",\n      accent: "#FFB861",\n    }\n  }\n}`}
            >
              <pre style={{ margin: 0 }}>
                <span className="tok-attr">theme</span>: {'{'}
                {'\n'}
                {'  '}
                <span className="tok-attr">extend</span>: {'{'}
                {'\n'}
                {'    '}
                <span className="tok-attr">colors</span>: {'{'}
                {'\n'}
                {'      '}
                <span className="tok-attr">primary</span>:{' '}
                <span className="tok-str">&quot;#285C93&quot;</span>,{'\n'}
                {'      '}
                <span className="tok-attr">secondary</span>:{' '}
                <span className="tok-str">&quot;#6CA3E8&quot;</span>,{'\n'}
                {'      '}
                <span className="tok-attr">accent</span>:{' '}
                <span className="tok-str">&quot;#FFB861&quot;</span>,{'\n'}
                {'    '}
                {'}'}
                {'\n'}
                {'  '}
                {'}'}
                {'\n'}
                {'}'}
              </pre>
            </DocCodeBlock>
          </section>

          <section id="next">
            <Pager
              prev={{
                href: '/docs/getting-started/installation',
                label: 'Previous',
                title: 'Installation',
              }}
              next={{
                href: '/docs/getting-started/theming',
                label: 'Next',
                title: 'Theming',
              }}
            />
          </section>

          <footer className="pg-foot">
            <span>
              Last updated <b style={{ color: 'var(--ink-2)' }}>May 27, 2026</b>
            </span>
            <a href="https://github.com/r0b14/Modfly.ui" target="_blank" rel="noopener noreferrer">
              Edit this page ↗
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
        entries={[
          { id: 'content', label: 'Content Scanning' },
          { id: 'customization', label: 'Customization' },
        ]}
        readTime="~4 min"
        editHref="https://github.com/r0b14/Modfly.ui"
      />
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * 04 · THEMING
 * ────────────────────────────────────────────────────────────────────────── */

function ThemingPt() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px] min-h-screen">
      <div className="min-w-0 px-4 sm:px-6 lg:px-10">
        <header className="doc-head">
          <div className="doc-cat">Primeiros passos · 04 de 04</div>
          <h1 className="doc-title">
            Temas <i>Avançados.</i>
          </h1>
          <p className="doc-lead">
            Customize as cores e estilos globais da Modfly UI para alinhar com a identidade visual
            do seu curso.
          </p>
        </header>

        <article className="doc-prose">
          <section id="css-variables">
            <h2 className="doc-h2">
              <span className="doc-h2-num">01 · Variáveis CSS</span>
              Sobrescrevendo Tokens
            </h2>
            <p className="doc-p">
              A biblioteca utiliza variáveis CSS em <code>:root</code> para definir sua paleta base.
              Você pode sobrescrevê-las no seu CSS global:
            </p>
            <DocCodeBlock
              filename="src/globals.css"
              raw={`:root {\n  --modfly-primary: #1a365d;\n  --modfly-secondary: #2b6cb0;\n  --modfly-accent: #ed8936;\n  --modfly-radius: 0.5rem;\n}`}
            >
              <pre style={{ margin: 0 }}>
                <span className="tok-key">:root</span> {'{'}
                {'\n'}
                {'  '}
                <span className="tok-attr">--modfly-primary</span>:{' '}
                <span className="tok-str">#1a365d</span>;{'\n'}
                {'  '}
                <span className="tok-attr">--modfly-secondary</span>:{' '}
                <span className="tok-str">#2b6cb0</span>;{'\n'}
                {'  '}
                <span className="tok-attr">--modfly-accent</span>:{' '}
                <span className="tok-str">#ed8936</span>;{'\n'}
                {'  '}
                <span className="tok-attr">--modfly-radius</span>:{' '}
                <span className="tok-str">0.5rem</span>;{'\n'}
                {'}'}
              </pre>
            </DocCodeBlock>
          </section>

          <section id="next">
            <Pager
              prev={{
                href: '/docs/getting-started/tailwind-setup',
                label: 'Anterior',
                title: 'Configuração do Tailwind',
              }}
              next={{
                href: '/docs/components/buttonlink',
                label: 'Próximo',
                title: 'ButtonLink',
              }}
            />
          </section>

          <footer className="pg-foot">
            <span>
              Atualizado em <b style={{ color: 'var(--ink-2)' }}>27 Mai 2026</b>
            </span>
            <a href="https://github.com/r0b14/Modfly.ui" target="_blank" rel="noopener noreferrer">
              Editar página ↗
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
        entries={[{ id: 'css-variables', label: 'Variáveis CSS' }]}
        readTime="~2 min"
        editHref="https://github.com/r0b14/Modfly.ui"
      />
    </div>
  );
}

function ThemingEn() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_260px] min-h-screen">
      <div className="min-w-0 px-4 sm:px-6 lg:px-10">
        <header className="doc-head">
          <div className="doc-cat">Getting Started · 04 of 04</div>
          <h1 className="doc-title">
            Advanced <i>Theming.</i>
          </h1>
          <p className="doc-lead">
            Customize Modfly UI global colors and design tokens to match the visual identity of your course.
          </p>
        </header>

        <article className="doc-prose">
          <section id="css-variables">
            <h2 className="doc-h2">
              <span className="doc-h2-num">01 · CSS Variables</span>
              Overriding Tokens
            </h2>
            <p className="doc-p">
              The library defines its foundational palette using CSS variables on <code>:root</code>.
              You can override any of them in your global stylesheet:
            </p>
            <DocCodeBlock
              filename="src/globals.css"
              raw={`:root {\n  --modfly-primary: #1a365d;\n  --modfly-secondary: #2b6cb0;\n  --modfly-accent: #ed8936;\n  --modfly-radius: 0.5rem;\n}`}
            >
              <pre style={{ margin: 0 }}>
                <span className="tok-key">:root</span> {'{'}
                {'\n'}
                {'  '}
                <span className="tok-attr">--modfly-primary</span>:{' '}
                <span className="tok-str">#1a365d</span>;{'\n'}
                {'  '}
                <span className="tok-attr">--modfly-secondary</span>:{' '}
                <span className="tok-str">#2b6cb0</span>;{'\n'}
                {'  '}
                <span className="tok-attr">--modfly-accent</span>:{' '}
                <span className="tok-str">#ed8936</span>;{'\n'}
                {'  '}
                <span className="tok-attr">--modfly-radius</span>:{' '}
                <span className="tok-str">0.5rem</span>;{'\n'}
                {'}'}
              </pre>
            </DocCodeBlock>
          </section>

          <section id="next">
            <Pager
              prev={{
                href: '/docs/getting-started/tailwind-setup',
                label: 'Previous',
                title: 'Tailwind setup',
              }}
              next={{
                href: '/docs/components/buttonlink',
                label: 'Next',
                title: 'ButtonLink',
              }}
            />
          </section>

          <footer className="pg-foot">
            <span>
              Last updated <b style={{ color: 'var(--ink-2)' }}>May 27, 2026</b>
            </span>
            <a href="https://github.com/r0b14/Modfly.ui" target="_blank" rel="noopener noreferrer">
              Edit this page ↗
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
        entries={[{ id: 'css-variables', label: 'CSS Variables' }]}
        readTime="~2 min"
        editHref="https://github.com/r0b14/Modfly.ui"
      />
    </div>
  );
}

function UnityBannerMock({
  unitLabel,
  title,
  subtitle,
  caption,
}: {
  unitLabel: string;
  title: string;
  subtitle: string;
  caption: string;
}) {
  return (
    <div className="my-7 max-w-[720px] p-8 bg-[var(--paper)] border border-rule rounded-xl">
      <div
        style={{
          background: 'linear-gradient(110deg, var(--purple) 0%, #4a2d8e 100%)',
          color: 'white',
          padding: '32px 28px',
          borderRadius: '14px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: -40,
            bottom: -40,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'var(--purple-soft)',
            opacity: 0.3,
          }}
        />
        <div className="font-jetbrains text-[10px] tracking-[0.18em] uppercase opacity-70 mb-2 relative mono">
          {unitLabel}
        </div>
        <div className="font-instrument italic text-[64px] leading-none mb-2 relative serif">
          01<span className="text-2xl text-[var(--orange-soft)]">.</span>
        </div>
        <div className="font-instrument text-[28px] leading-[1.05] max-w-[320px] relative serif">
          {title}
        </div>
        <div className="mt-3.5 font-jetbrains text-[11px] opacity-75 relative mono">
          {subtitle}
        </div>
      </div>
      <div className="mt-3.5 font-jetbrains text-[11px] text-[var(--muted)] tracking-[0.06em] mono">
        ↑ <span className="text-[var(--ink-2)]">&lt;UnityBanner /&gt;</span> {caption}
      </div>
    </div>
  );
}
