import React from "react";

/** `.svg` chega como componente React (SVGR); `.png` chega como URL. */
export type ImgAsset = string | React.FC<React.SVGProps<SVGSVGElement>>;

export const TITLE_FONT = "'Titillium Web', sans-serif";

interface ArtSliceProps {
  src: ImgAsset;
  /** Início do trecho visível, em fração da largura da arte (0 a 1). */
  from?: number;
  /** Fim do trecho visível, em fração da largura da arte (0 a 1). */
  to?: number;
  /** Caixa que recebe o trecho; a arte sempre ocupa toda a altura, sem deformar. */
  style?: React.CSSProperties;
  /** Alinha o fim da arte à direita da caixa, em vez do início à esquerda. */
  alignEnd?: boolean;
  /** Altura fixa, em px: o ícone não cresce sobre o texto quando o título quebra linha. */
  height?: number;
  /** Posição vertical quando a altura é fixa. */
  anchor?: "top" | "center" | "bottom";
}

/**
 * Mostra um trecho de uma arte horizontal na proporção original. As artes têm ícone à
 * esquerda, miolo liso e ornamento à direita: com um trecho em cada ponta, o componente
 * muda de largura sem espremer o ícone nem cortar o ornamento.
 */
export function ArtSlice({ src, from = 0, to = 1, style, alignEnd, height, anchor = "center" }: ArtSliceProps) {
  const box: React.CSSProperties =
    height === undefined ? { top: 0, bottom: 0 } :
    anchor === "center" ? { height, top: `calc(50% - ${height / 2}px)` } :
    { height, [anchor]: 0 };
  const art: React.CSSProperties = {
    position: "absolute",
    top: 0,
    [alignEnd ? "right" : "left"]: 0,
    height: "100%",
    width: "auto",
    maxWidth: "none",
    transform: from && !alignEnd ? `translateX(${-from * 100}%)` : undefined,
    clipPath: to < 1 ? `inset(0 ${(1 - to) * 100}% 0 0)` : undefined,
  };
  const Svg = src;
  return (
    <span
      aria-hidden="true"
      style={{ position: "absolute", overflow: "hidden", pointerEvents: "none", ...box, ...style }}
    >
      {typeof Svg === "string" ? <img src={Svg} alt="" style={art} /> : <Svg style={art} />}
    </span>
  );
}

/** Moldura irregular "recortada à mão" dos cursos; os cantos não deformam com o conteúdo. */
export function handCutFrame(stroke: string, fill = "none"): React.CSSProperties {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">` +
    `<path d="M13 2H103L108 13L118 19V99L106 118H13L2 108L6 16Z" fill="${fill}" stroke="${stroke}" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
  return {
    borderStyle: "solid",
    borderColor: "transparent",
    borderWidth: 28,
    borderImageSource: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`,
    borderImageSlice: "28 fill",
    borderImageRepeat: "stretch",
  };
}
