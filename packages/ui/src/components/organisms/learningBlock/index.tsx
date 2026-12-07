import React, { useEffect, useRef, useState } from "react";
import { handCutFrame, TITLE_FONT } from "../../_shared/art";

// SVGs como componentes React (via plugin SVGR)
import TopAzul from "./assets/ParaRefletirAzul/Top.svg";
import TopAzulMobile from "./assets/ParaRefletirAzul/TopMobileMenor.svg";
import TopVerde from "./assets/ParaRefletirVerde/Top.svg";
import TopVerdeMobile from "./assets/ParaRefletirVerde/TopMobile.svg";
import TopQuestaoCentral from "./assets/QuestaoCentral/Top.svg";
import TopQuestaoCentralMobile from "./assets/QuestaoCentral/TopMobileMenor.svg";
import TopSintetizando from "./assets/Sintetizando/Top.svg";
import TopSintetizandoTablet from "./assets/Sintetizando/TopMobile.svg";
import TopSintetizandoMobile from "./assets/Sintetizando/TopMobileMenor.svg";
import TopAmarelo from "./assets/ParaRefletirAmarelo/Top.svg";
import TopAmareloTablet from "./assets/ParaRefletirAmarelo/TopMobile.svg";
import TopAmareloMobile from "./assets/ParaRefletirAmarelo/TopMobileMenor.svg";
import TopQuestaoCentralAzul from "./assets/QuestaoCentralAzul/Top.svg";
import TopQuestaoCentralAzulMobile from "./assets/QuestaoCentralAzul/TopMobileMenor.svg";
import TopQuestoes from "./assets/QuestoesQueNaoQueremCalar/Top.svg";
import TopQuestoesMobile from "./assets/QuestoesQueNaoQueremCalar/TopMobile.svg";
import FicaADicaIcon from "./assets/Variant8/iconVariant8.svg";
import ValeAPenaTopo from "./assets/ValeaPenaExplicar/valeaPenaTopo.svg";

export interface LearningBlockProps {
  children?: React.ReactNode;
  variant?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
  maxWidth?: string | number;
  /** Cor da moldura da variante 9. */
  borderColor?: string;
}

type Svg = React.FC<React.SVGProps<SVGSVGElement>>;

interface TabBlock {
  /** Texto desenhado na arte, exposto a leitores de tela. */
  title: string;
  /** Cor da base da arte do topo: corpo e rodapé precisam ser idênticos a ela. */
  surface: string;
  maxWidth: number;
  /** A arte termina um pouco antes da borda direita; corpo e rodapé acompanham. */
  insetRight?: string;
  /** Artes por largura do próprio bloco, da menor para a maior. */
  tops: { upTo: number; Top: Svg }[];
}

const tabBlocks: Record<1 | 2 | 3 | 4 | 5 | 6 | 7, TabBlock> = {
  1: {
    title: "Para refletir", surface: "#C8E6F9", maxWidth: 1200,
    tops: [{ upTo: 680, Top: TopAzulMobile }, { upTo: Infinity, Top: TopAzul }],
  },
  2: {
    title: "Para refletir", surface: "#CCF3BE", maxWidth: 1200,
    tops: [{ upTo: 680, Top: TopVerdeMobile }, { upTo: Infinity, Top: TopVerde }],
  },
  3: {
    title: "Questão central", surface: "#BDDEA1", maxWidth: 986, insetRight: "0.13%",
    tops: [{ upTo: 560, Top: TopQuestaoCentralMobile }, { upTo: Infinity, Top: TopQuestaoCentral }],
  },
  4: {
    title: "Sintetizando", surface: "#FFEBE3", maxWidth: 1200,
    tops: [
      { upTo: 520, Top: TopSintetizandoMobile },
      { upTo: 860, Top: TopSintetizandoTablet },
      { upTo: Infinity, Top: TopSintetizando },
    ],
  },
  5: {
    title: "Para refletir", surface: "#FFF5D4", maxWidth: 1200,
    tops: [
      { upTo: 520, Top: TopAmareloMobile },
      { upTo: 860, Top: TopAmareloTablet },
      { upTo: Infinity, Top: TopAmarelo },
    ],
  },
  6: {
    title: "Questão central", surface: "#E3F4FF", maxWidth: 986, insetRight: "0.13%",
    tops: [{ upTo: 560, Top: TopQuestaoCentralAzulMobile }, { upTo: Infinity, Top: TopQuestaoCentralAzul }],
  },
  7: {
    title: "Questões que não querem calar!", surface: "#E3F4FF", maxWidth: 1200,
    tops: [{ upTo: 680, Top: TopQuestoesMobile }, { upTo: Infinity, Top: TopQuestoes }],
  },
};

const bodyStyle: React.CSSProperties = { color: "#333333", lineHeight: 1.65, overflowWrap: "break-word" };

function TabLearningBlock({ block, maxWidth, children }: { block: TabBlock; maxWidth?: string | number; children?: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(1200);

  // Mede o bloco, e não a janela: ele também aparece em colunas estreitas.
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const { Top } = block.tops.find(({ upTo }) => width <= upTo) ?? block.tops[block.tops.length - 1];

  return (
    <div ref={ref} className="w-full my-10 mx-auto" style={{ maxWidth: maxWidth ?? block.maxWidth }}>
      <Top role="img" aria-label={block.title} style={{ display: "block", width: "100%", height: "auto" }} />
      {/* As margens negativas escondem a linha de emenda entre as três partes. */}
      <div
        style={{
          ...bodyStyle,
          position: "relative",
          marginTop: -2,
          marginRight: block.insetRight,
          padding: "12px clamp(20px, 4.8%, 58px) 8px",
          backgroundColor: block.surface,
        }}
      >
        {children}
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 52"
        preserveAspectRatio="none"
        style={{ display: "block", width: `calc(100% - ${block.insetRight ?? "0%"})`, height: "clamp(28px, 4.4vw, 52px)", marginTop: -1 }}
      >
        <path
          d="M0 0V14.73C0 21.31 5.34 26.76 11.94 26.9L1182.32 51.77C1192.07 51.98 1200 45.64 1200 37.61V0H0Z"
          fill={block.surface}
        />
      </svg>
    </div>
  );
}

export const LearningBlock: React.FC<LearningBlockProps> = ({
  children,
  variant = 1,
  maxWidth,
  borderColor = "#4A90E2",
}) => {
  if (variant === 8 || variant === 9 || variant === 10) {
    const frame =
      variant === 8 ? handCutFrame("#2A6B13", "#F6FBF3") :
      variant === 10 ? handCutFrame("#F98BBD", "#FFF8FB") :
      handCutFrame(borderColor, "#FFFFFF");
    return (
      <div className="w-full my-10 mx-auto" style={{ maxWidth: maxWidth ?? 986 }}>
        {variant === 10 && (
          <ValeAPenaTopo
            role="img"
            aria-label="Vale a pena explicar"
            style={{ display: "block", position: "relative", zIndex: 1, width: "min(88%, 520px)", height: "auto", margin: "0 0 -30px 4%" }}
          />
        )}
        <div style={{ ...frame, boxSizing: "border-box" }}>
          <div style={{ ...bodyStyle, padding: variant === 10 ? "20px clamp(0px, 2%, 16px) 0" : "0 clamp(0px, 2%, 16px)" }}>
            {variant === 8 && (
              <div className="flex items-center gap-3 mb-3">
                <FicaADicaIcon aria-hidden="true" style={{ width: 40, height: 40, flexShrink: 0 }} />
                <h3 className="m-0 font-bold" style={{ color: "#2A6B13", fontFamily: TITLE_FONT, fontSize: "1.5rem", lineHeight: 1.2 }}>
                  Fica a dica
                </h3>
              </div>
            )}
            {children}
          </div>
        </div>
      </div>
    );
  }

  const block = tabBlocks[variant];
  if (!block) return null;
  return <TabLearningBlock block={block} maxWidth={maxWidth}>{children}</TabLearningBlock>;
};
