import React, { useEffect, useId, useState } from "react";
import { ArtSlice, handCutFrame, TITLE_FONT, type ImgAsset } from "../../_shared/art";
import { courseAccordionThemes, type CourseVariant } from "./assets";

import sun from "./assets/sun.svg";
import valeAPena from "./assets/valeAPenaIcon.svg";
import background1 from "./assets/background.png";
import background2 from "./assets/background2.png";
import background2Open from "./assets/background2_open.png";
import background3 from "./assets/background3.png";
import background3Open from "./assets/background3_open.png";
import background4 from "./assets/background4.png";
import background4Open from "./assets/background4_open.png";
import background5 from "./assets/background5.svg";
import background5Open from "./assets/background5_open.svg";
import background6 from "./assets/background6.svg";
import background6Open from "./assets/background6_open.svg";
import background7 from "./assets/bgSunEDC.svg";
import background8 from "./assets/background8.svg";
import background8Open from "./assets/background8_open.svg";
import detailBg8 from "./assets/detailBg8.svg";

import texturaRosa from "./assets/bg-pink-closed.svg";
import texturaVerde from "./assets/topBgGreenClosed.svg";
import texturaLaranja from "./assets/topBgOrangeClosed.svg";
import texturaAzul from "./assets/topBgBlueClosed.svg";
import ondasRosa from "./assets/top-pink-detail-opened.svg";
import ondasVerde from "./assets/topGreenDetailOpened.svg";
import ondasLaranja from "./assets/topOrangeDetailOpened.svg";
import ondasAzul from "./assets/topBlueDetailOpened.svg";

import one from "./assets/one.svg";
import two from "./assets/two.svg";
import three from "./assets/three.svg";
import four from "./assets/four.svg";
import five from "./assets/five.svg";
import six from "./assets/six.svg";
import seven from "./assets/seven.svg";
import eigth from "./assets/eigth.svg";
import nine from "./assets/nine.svg";
import ten from "./assets/ten.svg";

import ArrowDownYellow from "./assets/arrowDownYellow.png";
import ArrowDownBlue from "./assets/arrowDownBlue.png";
import ArrowDownWhite from "./assets/arrowDownWhite.svg";
import ArrowDownBrown from "./assets/arrowDownBrown.png";
import ArrowDownOrange from "./assets/arrowDownOrange.png";
import ArrowDownOrange2 from "./assets/arrowDownOrange2.svg";
import ArrowGreen from "./assets/arrowGreen.png";
import Arrow8 from "./assets/arrow8.svg";
import plusArrowPink from "./assets/plusArrowPink.svg";
import plusArrowWhite from "./assets/plusArrowWhite.svg";

export type ArrowVariant = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
export type BgVariant = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23;

export interface AccordionProps {
  title: React.ReactNode;
  /** Cor do título fechado. Por padrão, a cor legível sobre a arte da variante. */
  titleColor?: string;
  /** Cor do título aberto. Por padrão, a cor legível sobre a arte da variante. */
  titleColor2?: string;
  bgColor: BgVariant;
  /** Fundo do conteúdo. Por padrão, um tom claro da variante. */
  bgInsideColor?: string;
  children: React.ReactNode;
  variant?: "static" | "dynamic" | "borderful";
  /** Cor do texto do conteúdo. */
  textColor?: string;
  iconBackColor?: string;
  /** Troca a seta do estado fechado por uma das artes; por padrão ela segue a cor do título. */
  upArrowColorVariant?: ArrowVariant;
  /** Troca a seta do estado aberto por uma das artes; por padrão ela segue a cor do título. */
  downArrowColorVariant?: ArrowVariant;
  headerHeight?: string;
  /** Recuo lateral do conteúdo. */
  sidePadding?: string;
  /** Começa aberto. */
  defaultOpen?: boolean;
  /** Quando informado, usa o layout do curso correspondente e ignora bgColor */
  course?: CourseVariant;
}

const arrowImages: Record<ArrowVariant, ImgAsset> = {
  1: ArrowDownYellow, 2: ArrowDownBlue, 3: ArrowDownWhite, 4: ArrowDownBrown,
  5: ArrowDownOrange, 6: ArrowGreen, 7: ArrowDownOrange2, 8: Arrow8,
  9: plusArrowPink, 10: plusArrowWhite, 11: plusArrowWhite, 12: plusArrowWhite,
};

interface HeaderState {
  fill: string;
  title: string;
  /** Só quando a seta fica sobre outra cor que não a do título. */
  arrow?: string;
}

interface IconBox {
  /** Largura reservada ao ícone, em px: [desktop, celular]. */
  width: [number, number];
  /** Largura ÷ altura da arte, para a textura continuar de onde o ícone termina. */
  aspect: number;
  anchor: "top" | "center" | "bottom";
}

type Layout =
  /** Padronagem contínua com ícone à esquerda. */
  | { kind: "pattern"; art: [ImgAsset, ImgAsset]; icon: IconBox }
  /** Área do título em cor cheia e área da seta em cor clara, com ornamento na divisa. */
  | { kind: "split"; art: [ImgAsset, ImgAsset]; icon?: IconBox; /** Fim da textura que continua depois do ícone (fração da arte). */ textureTo?: number; from: number; /** No celular: trecho da arte, ou recorte em CSS que não avança sobre a seta. */ mobileFrom?: number; mobileCut?: string; end: string; endWidth: string; /** Onde começa a cor clara dentro do trecho final, em px: [desktop, celular]. */ endStart: [number, number] }
  | { kind: "sun" }
  /** Textura de ondas; aberto, as ondas escorrem para o conteúdo. */
  | { kind: "waves"; texture: ImgAsset; waves: ImgAsset }
  /** Número ilustrado sobre uma aba creme. */
  | { kind: "number"; badge: ImgAsset };

interface Theme {
  layout: Layout;
  closed: HeaderState;
  open: HeaderState;
  panel: string;
  /** Recuo do título para não encostar no ícone: [desktop, celular], em px. */
  titleStart: [number, number];
  /** Cor da moldura recortada em volta do conteúdo. */
  frame?: string;
}

const WHITE = "#FFFFFF";
const BROWN = "#3D1A08";
const PLUM = "#5A2A3C";

const pattern = (art: [ImgAsset, ImgAsset], anchor: IconBox["anchor"], closed: HeaderState, open: HeaderState, panel: string): Theme => ({
  layout: { kind: "pattern", art, icon: { width: [100, 84], aspect: 9.68, anchor } }, closed, open, panel, titleStart: [108, 88],
});
const waves = (texture: ImgAsset, wave: ImgAsset, fill: string, title: string, panel: string): Theme => ({
  layout: { kind: "waves", texture, waves: wave }, closed: { fill, title }, open: { fill, title }, panel, titleStart: [32, 20],
});
const numbered = (badge: ImgAsset, fill: string, title: string, openFill: string, openTitle: string, panel: string): Theme => ({
  layout: { kind: "number", badge }, closed: { fill, title }, open: { fill: openFill, title: openTitle }, panel, titleStart: [32, 20],
});

const orangePattern = [{ fill: "#ED8041", title: BROWN }, { fill: "#FFEBB7", title: "#8A3F14" }, "#FFFAEC"] as const;

export const themes: Record<BgVariant, Theme> = {
  1: {
    layout: {
      kind: "split", art: [background1, background1], from: 0.34, mobileFrom: 0.512,
      end: "#DDF8D8", endWidth: "clamp(112px, 42%, 460px)", endStart: [200, 40],
    },
    closed: { fill: "#1A5C12", title: WHITE, arrow: "#1A5C12" },
    open: { fill: "#1A5C12", title: WHITE, arrow: "#1A5C12" },
    panel: "#F5FCF3", titleStart: [32, 20],
  },
  2: pattern([background2, background2Open], "top", ...orangePattern),
  3: pattern([background3, background3Open], "center", { fill: "#44A939", title: WHITE }, { fill: "#FFEBB7", title: "#1F6B17" }, "#FFFAEC"),
  4: pattern([background4, background4Open], "center", { fill: "#285C93", title: WHITE }, { fill: "#D8F8F9", title: "#1F4E80" }, "#F3FCFD"),
  5: pattern([background5, background5Open], "top", ...orangePattern),
  6: pattern([background6, background6Open], "center", { fill: "#44A939", title: WHITE }, { fill: "#EFFFE0", title: "#276D1F" }, "#F9FFF3"),
  7: {
    layout: { kind: "sun" },
    closed: { fill: "#4A90E2", title: WHITE }, open: { fill: "#4A90E2", title: WHITE },
    panel: "#FAEBC2", titleStart: [96, 64], frame: "#4A90E2",
  },
  8: {
    layout: {
      kind: "split", art: [background8, background8Open], icon: { width: [118, 90], aspect: 10.1, anchor: "bottom" }, from: 0.53, mobileCut: "polygon(4px 0, 100% 0, 100% 100%, 14px 100%, 18px 68%, 22px 30%)",
      end: "#FAEBC2", endWidth: "clamp(88px, 40%, 440px)", endStart: [200, 0],
    },
    closed: { fill: "#2A6B13", title: WHITE, arrow: "#2A6B13" },
    open: { fill: "#2A6B13", title: WHITE, arrow: "#2A6B13" },
    panel: WHITE, titleStart: [124, 92], frame: "#2A6B13",
  },
  9: waves(texturaRosa, ondasRosa, "#FAA5CC", PLUM, "#FAEBC2"),
  10: waves(texturaVerde, ondasVerde, "#2A6B13", WHITE, "#E7F5E2"),
  11: waves(texturaLaranja, ondasLaranja, "#EA8914", BROWN, "#FEF3E2"),
  12: waves(texturaAzul, ondasAzul, "#3A7AC5", WHITE, "#EAF2FC"),
  13: numbered(one, "#4E9236", WHITE, "#CEE6C5", "#2A6B13", "#F5FAF3"),
  14: numbered(two, "#15623C", WHITE, "#C5E6D4", "#15623C", "#F3FAF6"),
  15: numbered(three, "#177586", WHITE, "#C5E6E4", "#115E6C", "#F3FAFA"),
  16: numbered(four, "#4089DE", WHITE, "#B0C4DA", "#1B4F8B", "#F1F5F9"),
  17: numbered(five, "#2A539F", WHITE, "#B0BADA", "#23468A", "#F1F3F9"),
  18: numbered(six, "#B8649C", WHITE, "#D9B0DA", "#6E1450", "#FAF3FA"),
  19: numbered(seven, "#FAA5CC", PLUM, "#E3BFD1", "#6E2F4C", "#FBF5F8"),
  20: numbered(eigth, "#EA8914", BROWN, "#E3D1BF", "#7A4A10", "#FBF8F5"),
  21: numbered(nine, "#DDAD2A", "#3F3505", "#E3CC9A", "#594E0D", "#FCF8EF"),
  22: numbered(ten, "#4A90E2", WHITE, "#B0C3DA", "#123B6C", "#F1F5F9"),
  23: {
    layout: {
      kind: "split", art: [valeAPena, valeAPena], icon: { width: [122, 88], aspect: 5.647, anchor: "bottom" }, textureTo: 0.79, from: 0.79, mobileCut: "polygon(4px 0, 100% 0, 100% 100%, 12px 100%, 8px 72%, 18px 28%)",
      end: "#FAEBC2", endWidth: "clamp(92px, 44%, 480px)", endStart: [84, 0],
    },
    closed: { fill: "#F98BBD", title: "#4A1B30", arrow: "#B03A72" },
    open: { fill: "#F98BBD", title: "#4A1B30", arrow: "#B03A72" },
    panel: "#FAEBC2", titleStart: [128, 92], frame: "#F98BBD",
  },
};

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}

function ToggleIcon({ kind, isOpen, image, background, thin }: {
  kind: "chevron" | "plus";
  isOpen: boolean;
  image?: ImgAsset;
  background?: string;
  thin?: boolean;
}) {
  const Svg = image;
  const size = kind === "plus" ? 22 : 36;
  const turn: React.CSSProperties = {
    display: "block", width: size, height: "auto",
    transform: isOpen && kind === "chevron" ? "rotate(180deg)" : "none",
    transition: "transform 0.25s ease",
  };
  return (
    <span
      aria-hidden="true"
      className="relative flex shrink-0 items-center justify-center rounded-full"
      style={{ width: 48, height: 48, background }}
    >
      {typeof Svg === "string" ? (
        <img src={Svg} alt="" style={turn} />
      ) : Svg ? (
        <Svg style={turn} />
      ) : kind === "plus" ? (
        <svg viewBox="0 0 22 22" style={turn} stroke="currentColor" strokeWidth={4.5} strokeLinecap="round">
          <path d="M3 11H19" />
          <path d="M11 3V19" style={{ opacity: isOpen ? 0 : 1, transition: "opacity 0.2s" }} />
        </svg>
      ) : (
        <svg viewBox="0 0 57 34" style={turn} fill="none" stroke="currentColor" strokeWidth={thin ? 5 : 9} strokeLinecap={thin ? "round" : "butt"} strokeLinejoin={thin ? "round" : "miter"}>
          <path d="M4 5L28.5 27L53 5" />
        </svg>
      )}
    </span>
  );
}

function HeaderArt({ theme, state, isOpen, isMobile, height }: {
  theme: Theme;
  state: HeaderState;
  isOpen: boolean;
  isMobile: boolean;
  /** Altura de uma linha de título; o ícone mantém este tamanho. */
  height: number;
}) {
  const { layout } = theme;
  const pick = isOpen ? 1 : 0;
  const icon = "icon" in layout ? layout.icon : undefined;
  const iconWidth = icon ? icon.width[isMobile ? 1 : 0] : 0;
  const afterIcon = icon ? iconWidth / (icon.aspect * height) : 0;
  switch (layout.kind) {
    case "pattern":
      return (
        <>
          <ArtSlice src={layout.art[pick]} from={afterIcon} style={{ left: iconWidth, right: "40%" }} />
          <ArtSlice src={layout.art[pick]} height={height} anchor={layout.icon.anchor} style={{ left: 0, width: iconWidth }} />
          <ArtSlice src={layout.art[pick]} alignEnd style={{ right: 0, width: "calc(40% + 1px)" }} />
        </>
      );
    case "split":
      return (
        <>
          {layout.textureTo && (
            <ArtSlice
              src={layout.art[pick]}
              from={afterIcon}
              to={layout.textureTo}
              style={{ left: iconWidth, right: isMobile ? 88 : layout.endWidth }}
            />
          )}
          {layout.icon && (
            <ArtSlice
              src={layout.art[pick]}
              height={height}
              anchor={layout.icon.anchor}
              style={{ left: 0, width: iconWidth }}
            />
          )}
          {!(isMobile && layout.mobileCut) && (
            <ArtSlice
              src={layout.art[pick]}
              from={isMobile ? layout.mobileFrom : layout.from}
              style={{ right: 0, width: isMobile ? 88 : layout.endWidth }}
            />
          )}
        </>
      );
    case "sun":
      return <ArtSlice src={background7} alignEnd style={{ right: 0, width: isMobile ? "30%" : "48%" }} />;
    case "waves": {
      if (isOpen) return null;
      const Texture = layout.texture as React.FC<React.SVGProps<SVGSVGElement>>;
      return <Texture aria-hidden="true" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" />;
    }
    default:
      return <span aria-hidden="true" className="absolute inset-0" style={{ background: state.fill }} />;
  }
}

/** Anima até a altura real do conteúdo, sem limite fixo que corte textos longos. */
function Panel({ id, isOpen, children, style }: { id: string; isOpen: boolean; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div
      id={id}
      style={{
        display: "grid",
        gridTemplateRows: isOpen ? "1fr" : "0fr",
        // Fechado, o conteúdo sai também da ordem de foco e da árvore de acessibilidade.
        visibility: isOpen ? "visible" : "hidden",
        transition: "grid-template-rows 0.3s ease, visibility 0.3s",
      }}
    >
      <div style={{ minHeight: 0, minWidth: 0, overflow: "hidden" }}>
        <div style={{ position: "relative", fontSize: "1rem", fontWeight: 400, lineHeight: 1.65, overflowWrap: "break-word", ...style }}>
          {children}
        </div>
      </div>
    </div>
  );
}

const titleStyle: React.CSSProperties = {
  color: "inherit",
  fontFamily: TITLE_FONT,
  fontWeight: 700,
  fontSize: "clamp(1.1875rem, 1rem + 1vw, 1.75rem)",
  lineHeight: 1.2,
  overflowWrap: "break-word",
};

export const Accordion: React.FC<AccordionProps> = ({
  title, titleColor, titleColor2, bgColor, bgInsideColor, children,
  variant = "static", textColor = "#333333", iconBackColor,
  upArrowColorVariant, downArrowColorVariant, headerHeight, sidePadding,
  defaultOpen = false, course,
}) => {
  const isMobile = useMediaQuery("(max-width: 660px)");
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const panelId = useId();
  const headerProps = {
    role: "button",
    tabIndex: 0,
    "aria-expanded": isOpen,
    "aria-controls": panelId,
    onClick: () => setIsOpen(!isOpen),
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.target !== event.currentTarget) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setIsOpen(!isOpen);
      }
    },
  };
  const arrowVariant = isOpen ? downArrowColorVariant : upArrowColorVariant;
  const arrowImage = arrowVariant && arrowImages[arrowVariant];
  const customTitleColor = isOpen ? titleColor2 : titleColor;
  const boxStyle: React.CSSProperties = { maxWidth: variant === "dynamic" ? 950 : undefined };
  const defaultHeight = isMobile ? 76 : 92;
  const minHeight = headerHeight ?? defaultHeight;
  const iconHeight = headerHeight?.endsWith("px") ? Math.min(parseFloat(headerHeight), defaultHeight) : defaultHeight;
  const paddingInline = sidePadding ?? (isMobile ? "20px" : "32px");

  if (course) {
    const { primary, surface, onPrimary } = courseAccordionThemes[course];
    const inset = isMobile ? 10 : 18;
    return (
      <div
        className="relative mx-auto mb-5 w-full overflow-hidden"
        style={{ ...boxStyle, boxSizing: "border-box", background: primary, borderRadius: 20, padding: isOpen ? inset : 0, transition: "padding 0.3s ease" }}
      >
        {isOpen && <span aria-hidden="true" className="absolute right-0 top-0" style={{ width: "50%", height: "42%", background: surface }} />}
        <div
          className="relative"
          style={{
            borderRadius: 18,
            background: isOpen ? bgInsideColor ?? surface : primary,
            boxShadow: isOpen ? "0 4px 4px rgba(0, 0, 0, 0.25)" : undefined,
            transition: "background-color 0.3s ease",
          }}
        >
          <div
            {...headerProps}
            className="flex w-full cursor-pointer items-center justify-between gap-4"
            style={{
              boxSizing: "border-box", minHeight, borderRadius: 18,
              padding: isMobile ? "12px 12px 12px 20px" : "12px 32px",
              color: customTitleColor ?? (isOpen ? primary : onPrimary),
            }}
          >
            <h2 className="m-0 min-w-0" style={titleStyle}>{title}</h2>
            <ToggleIcon kind="chevron" thin isOpen={isOpen} image={arrowImage} background={iconBackColor} />
          </div>
          <Panel id={panelId} isOpen={isOpen} style={{ color: textColor, padding: `4px ${paddingInline} 32px` }}>{children}</Panel>
        </div>
      </div>
    );
  }

  const theme = themes[bgColor] ?? themes[1];
  const { layout } = theme;
  const state = isOpen ? theme.open : theme.closed;
  const isSun = layout.kind === "sun";
  const isSplit = layout.kind === "split";
  const endWidth = isSplit ? (isMobile ? "88px" : layout.endWidth) : undefined;
  const Sun = sun;
  const Badge = layout.kind === "number" ? (layout.badge as React.FC<React.SVGProps<SVGSVGElement>>) : null;
  const Waves = layout.kind === "waves" ? (layout.waves as React.FC<React.SVGProps<SVGSVGElement>>) : null;
  const Tail = detailBg8;
  const panelColor = bgInsideColor ?? theme.panel;
  const radius = layout.kind === "number" || isSun ? "0 0 14px 14px" : bgColor === 1 || bgColor === 8 ? (isOpen ? "28px 6px 14px 14px" : "28px 6px 28px 6px") : 14;

  return (
    <div className="relative mx-auto mb-5 w-full" style={{ ...boxStyle, paddingTop: isSun ? (isMobile ? 36 : 56) : undefined }}>
      {isSun && (
        <Sun
          aria-hidden="true"
          className="absolute"
          style={{
            width: isMobile ? 88 : 136, height: "auto", top: 0, right: isMobile ? 4 : 12,
            transform: isOpen ? "rotate(90deg)" : "rotate(30deg)", transition: "transform 0.4s ease",
          }}
        />
      )}
      {Badge && (
        <>
          <Badge aria-hidden="true" style={{ display: "block", position: "relative", width: "auto", height: isMobile ? 76 : 104, marginBottom: -1 }} />
          <span
            aria-hidden="true"
            style={{ display: "block", height: isMobile ? 12 : 18, background: "#F9F5C1", clipPath: "polygon(0 0, calc(100% - 36px) 0, 100% 100%, 0 100%)" }}
          />
        </>
      )}
      <div className="relative overflow-hidden" style={{ borderRadius: radius }}>
        <div
          {...headerProps}
          className="relative flex w-full cursor-pointer items-center justify-between"
          style={{
            boxSizing: "border-box",
            minHeight,
            paddingLeft: theme.titleStart[isMobile ? 1 : 0],
            paddingRight: isMobile ? 16 : 32,
            color: customTitleColor ?? state.title,
          }}
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden"
            style={{
              // Sob o canto direito já vai a cor clara, para não sobrar um filete escuro na curva.
              background: isSplit ? `linear-gradient(to right, ${state.fill} calc(100% - 40px), ${layout.end} 0)` : state.fill,
              clipPath: isSun
                ? `polygon(0 58%, ${isMobile ? 48 : 76}px 0, calc(100% - ${isMobile ? 40 : 60}px) 0, 100% 36%, 100% 100%, 0 100%)`
                : undefined,
            }}
          >
            {isSplit && (
              // A cor clara começa depois do recorte irregular, que vem desenhado na arte.
              <span className="absolute inset-y-0 right-0" style={{ width: `calc(${endWidth} - ${layout.endStart[isMobile ? 1 : 0]}px)`, background: layout.end, clipPath: isMobile ? layout.mobileCut : undefined }} />
            )}
            <HeaderArt theme={theme} state={state} isOpen={isOpen} isMobile={isMobile} height={iconHeight} />
          </span>
          <h2
            className="relative m-0 min-w-0 py-3"
            style={{ ...titleStyle, maxWidth: endWidth ? `calc(100% - ${endWidth} + ${isMobile ? 8 : 0}px)` : isSun && !isMobile ? "max(55%, calc(100% - 430px))" : undefined, paddingRight: 12 }}
          >
            {title}
          </h2>
          <span className="relative" style={{ color: state.arrow ?? "inherit" }}>
            <ToggleIcon kind={Waves ? "plus" : "chevron"} isOpen={isOpen} image={arrowImage} background={iconBackColor} />
          </span>
        </div>

        <div style={{ background: panelColor }}>
          <Panel
            id={panelId}
            isOpen={isOpen}
            style={{
              color: textColor,
              padding: theme.frame ? (isMobile ? "20px 10px" : "28px 24px") : `${Waves ? 0 : 24}px ${paddingInline} 28px`,
            }}
          >
            {Waves && (
              <Waves
                aria-hidden="true"
                preserveAspectRatio="none"
                style={{ display: "block", width: `calc(100% + 2 * ${paddingInline})`, maxWidth: "none", height: isMobile ? 36 : 56, margin: `-1px calc(-1 * ${paddingInline}) 16px` }}
              />
            )}
            {bgColor === 8 && <Tail aria-hidden="true" className="absolute" style={{ top: -1, left: 44, width: 28, height: "auto", zIndex: 1 }} />}
            {theme.frame ? (
              <div style={{ ...handCutFrame(theme.frame), boxSizing: "border-box" }}>
                <div style={{ paddingInline: sidePadding ?? (isMobile ? 0 : 12) }}>{children}</div>
              </div>
            ) : (
              children
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
};
