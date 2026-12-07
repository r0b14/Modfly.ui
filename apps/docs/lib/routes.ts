// Registro central de rotas do site de docs.
// Fonte para sitemap.xml e metadata por página — manter em sincronia com o Sidebar.

export const GETTING_STARTED_STEPS = [
  { slug: "introduction", title: "Introduction", titlePt: "Introdução" },
  { slug: "installation", title: "Installation", titlePt: "Instalação" },
  { slug: "tailwind-setup", title: "Tailwind setup", titlePt: "Configuração do Tailwind" },
  { slug: "theming", title: "Theming", titlePt: "Temas" },
] as const;

export const COMPONENT_SECTIONS = [
  {
    title: "Atoms",
    titlePt: "Átomos",
    items: [
      "ButtonLink",
      "ButtonPdfDownload",
      "Tooltip",
      "Postit",
      "Check",
      "ImageFallback",
      "ButtonReference",
      "Exclamation",
      "RangeBlue",
      "RangeGreen",
    ],
  },
  {
    title: "Molecules",
    titlePt: "Moléculas",
    items: [
      "Cards",
      "CardFlip",
      "QuoteText",
      "Figure",
      "Citation",
      "IndentCitation",
      "ListModule",
      "MiniCards",
      "Embed",
      "ImageList",
      "CaseStudy",
      "QuestionReflect",
      "Quotes",
      "ReferenceModal",
    ],
  },
  {
    title: "Organisms",
    titlePt: "Organismos",
    items: [
      "Accordion",
      "StarList",
      "TimelineWithCards",
      "HistoryTopics",
      "LearningBlock",
      "QuestionOptionHeader",
    ],
  },
  {
    title: "Templates",
    titlePt: "Templates",
    items: [
      "Carousel",
      "Slider",
      "Pagination",
      "UnityBanner",
      "Glossary",
      "Container",
      "TextWithImageBox",
      "Minibanner",
    ],
  },
] as const;

export interface ComponentRoute {
  name: string;
  slug: string;
  section: string;
  sectionPt: string;
}

export const ALL_COMPONENTS: ComponentRoute[] = COMPONENT_SECTIONS.flatMap(
  (section) =>
    section.items.map((name) => ({
      name,
      slug: name.toLowerCase(),
      section: section.title,
      sectionPt: section.titlePt,
    })),
);

export function findComponentBySlug(slug: string): ComponentRoute | undefined {
  return ALL_COMPONENTS.find((component) => component.slug === slug);
}
