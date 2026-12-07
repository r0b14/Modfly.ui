import React, { useEffect, useState } from "react";
import { ArtSlice, TITLE_FONT, type ImgAsset } from "../../_shared/art";

import avaliativo from "./assets/avaliativo.png";
import artigos from "./assets/artigos.png";
import audiovisualAmarelo from "./assets/audiovisual-amarelo.svg";
import audiovisualAzul from "./assets/audiovisual-azul.png";
import audiovisualLaranja from "./assets/audiovisual-laranja.png";
import autoavaliacao from "./assets/autoavaliacao.png";
import fixacaoVerde from "./assets/fixacaoVerde.svg";
import fixacaoLaranja from "./assets/fixacaoLaranja.png";
import fixacaoLaranja2 from "./assets/fixacaoLaranja2.svg";
import fixacaoAmarelo from "./assets/fixacaoAmarelo.svg";
import fixacaoCiano from "./assets/fixacaoCiano.svg";
import minifaixaCiano from "./assets/minifaixa-ciano.png";
import minifaixaCianoEscuro from "./assets/minifaixa-cianoEscuro.svg";
import minifaixaLaranja from "./assets/minifaixa-laranja.png";
import minifaixaLaranjaEscuro from "./assets/minifaixa-laranjaEscuro.svg";
import minifaixaVerde from "./assets/minifaixa-verde.png";
import minifaixaVerdeEscuro from "./assets/minifaixa-verdeEscuro.svg";
import minifaixaVerde2 from "./assets/minifaixa-verde2.svg";
import minifaixaMarrom from "./assets/minifaixa-marrom.png";
import minifaixaAzulEscuro from "./assets/minifaixaazulescuro.svg";
import referencias from "./assets/referencias.png";
import tarefa from "./assets/tarefa.png";
import tarefaAzul from "./assets/tarefa-azul.svg";
import leitura from "./assets/leitura.png";
import leituraLaranja from "./assets/leituraLaranja.svg";
import iBG from "./assets/i.png";
import iiBG from "./assets/ii.png";
import iiiBG from "./assets/iii.png";
import ivBG from "./assets/iv.png";
import vBG from "./assets/v.png";
import viBG from "./assets/vi.png";
import faixaWifi from "./assets/faixawifi.svg";
import minifaixalaranjaEDC from "./assets/minifaixaEDC1.svg";
import minifaixarosaEDC from "./assets/minifaixaEDC2.svg";
import minifaixaverdeEDC from "./assets/minifaixaEDC3.svg";
import minifaixaazulEDC from "./assets/minifaixaEDC4.svg";
import parapraticarEDC from "./assets/parapraticarEDC.svg";
import atividadeavaliativaEDC from "./assets/atividadeavaliativaEDC.svg";

/** Texto escuro no tom de cada família; branco só onde o fundo garante a leitura. */
const ink = {
  branco: "#FFFFFF",
  laranja: "#6B2E0E",
  marrom: "#3D1A08",
  amarelo: "#5C4300",
  ciano: "#174A63",
  verde: "#14532D",
  rosa: "#6B2346",
  azul: "#1F4E85",
  roxo: "#3B0A3D",
};

interface BannerArt {
  src: ImgAsset;
  /** Cor do miolo, que preenche o banner além da largura da arte. */
  fill: string;
  color: string;
  /** Altura de projeto, em px. As demais medidas são relativas a ela. */
  height: number;
  /** Trecho do ícone à esquerda (frações da arte) e recuo do título, em px. */
  iconFrom?: number;
  iconTo: number;
  textStart: number;
  /** Início (fração) e largura (px) do ornamento à direita, quando existe. */
  endFrom?: number;
  endWidth?: number;
  /** Largura do ornamento no celular, em px; 0 esconde. */
  endMobile?: number;
  shape: "rounded" | "square" | "arrow";
  /** Faixa decorativa na ponta esquerda, em vez de ícone. */
  strip?: boolean;
  /** A arte ocupa todo o fundo do título. */
  fullBleed?: boolean;
  /** Respiro no topo, quando a área do título não ocupa a altura toda. */
  textTop?: number;
}

const faixa = (src: ImgAsset, fill: string, color: string, iconTo: number): BannerArt => ({
  src, fill, color, iconTo, height: 70, textStart: 94, shape: "rounded", strip: true,
});
const icone = (src: ImgAsset, fill: string, color: string, width: number, textStart: number): BannerArt => ({
  src, fill, color, height: 70, textStart, shape: "rounded",
  iconTo: textStart / width, endFrom: 1 - 106 / width, endWidth: 106, endMobile: 0,
});
const fixacao = (src: ImgAsset, fill: string, color: string, textStart = 120): BannerArt => ({
  src, fill, color, height: 87, textStart, shape: "square",
  iconTo: 0.73, endFrom: 0.726, endWidth: 206, endMobile: 0,
});
const capsula = (src: ImgAsset, fill: string, color: string, endFrom: number, endWidth: number): BannerArt => ({
  src, fill, color, height: 70, textStart: 32, shape: "rounded", fullBleed: true,
  iconTo: endFrom, endFrom, endWidth, endMobile: 88,
  textTop: endWidth > 400 ? 10 : 0,
});
const seta = (src: ImgAsset, fill: string, color: string, textStart: number): BannerArt => ({
  src, fill, color, height: 94, textStart, shape: "arrow",
  iconFrom: 0.1, iconTo: 0.27, endFrom: 0.63, endWidth: 300, endMobile: 0,
});

export const banners = {
  faixaWifi: icone(faixaWifi, "#BDDEA1", ink.verde, 723, 78),
  referencias: icone(referencias, "#BDDEA1", ink.verde, 723, 102),
  minifaixaLaranja: faixa(minifaixaLaranja, "#FFDDB8", ink.laranja, 0.095),
  minifaixaLaranjaEscuro: faixa(minifaixaLaranjaEscuro, "#F27933", ink.marrom, 0.15),
  fixacaoLaranja: fixacao(fixacaoLaranja, "#FDD79B", ink.laranja),
  minifaixaCiano: faixa(minifaixaCiano, "#D5FFFF", ink.ciano, 0.12),
  minifaixaCianoEscuro: faixa(minifaixaCianoEscuro, "#1C979A", ink.branco, 0.15),
  minifaixaVerde: faixa(minifaixaVerde, "#D5F8C1", ink.verde, 0.12),
  minifaixaVerdeEscuro: faixa(minifaixaVerdeEscuro, "#44A936", ink.branco, 0.15),
  minifaixaVerde2: faixa(minifaixaVerde2, "#D9F5C0", ink.verde, 0.12),
  minifaixaAzulEscuro: faixa(minifaixaAzulEscuro, "#296E9D", ink.branco, 0.12),
  fixacaoAmarelo: fixacao(fixacaoAmarelo, "#FFEDB8", ink.amarelo),
  fixacaoCiano: fixacao(fixacaoCiano, "#AFF1F3", ink.ciano),
  fixacaoVerde: fixacao(fixacaoVerde, "#BDDEA1", ink.verde),
  fixacaoLaranja2: fixacao(fixacaoLaranja2, "#FFD9B0", ink.laranja, 138),
  autoavaliacao: fixacao(autoavaliacao, "#FFEBB7", ink.amarelo),
  audiovisualLaranja: icone(audiovisualLaranja, "#FFE6D0", ink.laranja, 723, 118),
  audiovisualAzul: icone(audiovisualAzul, "#D5FFFF", ink.ciano, 723, 118),
  audiovisualAmarelo: icone(audiovisualAmarelo, "#FFEDB8", ink.amarelo, 723, 118),
  leitura: icone(leitura, "#FFE6D0", ink.laranja, 723, 110),
  leituraLaranja: icone(leituraLaranja, "#FFE7CF", ink.laranja, 927, 80),
  tarefa: icone(tarefa, "#FDD79B", ink.laranja, 653, 98),
  tarefaAzul: { ...faixa(tarefaAzul, "#D8FFFF", ink.ciano, 0.15), textStart: 98, strip: false },
  artigos: faixa(artigos, "#2A6E9E", ink.branco, 0.08),
  minifaixaMarrom: faixa(minifaixaMarrom, "#FFEBB5", ink.amarelo, 0.12),
  avaliativo: capsula(avaliativo, "#FBE0DC", ink.rosa, 0.59, 421),
  i: capsula(iBG, "#F6DDCC", ink.laranja, 0.59, 421),
  ii: capsula(iiBG, "#EEDCB2", ink.amarelo, 0.59, 421),
  iii: capsula(iiiBG, "#EFC8CD", ink.rosa, 0.59, 421),
  iv: capsula(ivBG, "#1F8080", ink.branco, 0.78, 163),
  v: capsula(vBG, "#E753E9", ink.roxo, 0.78, 163),
  vi: capsula(viBG, "#46F78B", ink.verde, 0.78, 163),
  minifaixalaranjaEDC: faixa(minifaixalaranjaEDC, "#FEF3EB", ink.laranja, 0.12),
  minifaixarosaEDC: faixa(minifaixarosaEDC, "#FFF6FA", ink.rosa, 0.12),
  minifaixaverdeEDC: faixa(minifaixaverdeEDC, "#EEFEEC", ink.verde, 0.12),
  minifaixaazulEDC: faixa(minifaixaazulEDC, "#ECF5FE", ink.azul, 0.12),
  parapraticarEDC: seta(parapraticarEDC, "#EA8914", ink.marrom, 142),
  atividadeavaliativaEDC: seta(atividadeavaliativaEDC, "#4A90E2", ink.branco, 122),
} satisfies Record<string, BannerArt>;

export type MinibannerVariant = keyof typeof banners;

export interface MinibannerProps {
  children: React.ReactNode;
  /** Cor do título. Por padrão, o tom legível sobre a arte da variante. */
  fontColor?: string;
  variant?: MinibannerVariant;
  width?: string;
  height?: string;
  mobileWidth?: string;
  tabletHeight?: string;
  mobileHeight?: string;
}

function useMedia(query: string) {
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

export const Minibanner: React.FC<MinibannerProps> = ({
  children,
  variant = "ii",
  fontColor,
  width,
  height,
  mobileWidth,
  tabletHeight,
  mobileHeight,
}) => {
  const isMobile = useMedia("(max-width: 660px)");
  const isTablet = useMedia("(min-width: 661px) and (max-width: 1024px)");
  const art: BannerArt = banners[variant] ?? banners.i;

  const customHeight = (isMobile ? mobileHeight : isTablet ? tabletHeight : undefined) ?? height;
  const boxHeight = customHeight ?? `${isMobile ? Math.round(art.height * 0.86) : art.height}px`;
  // Ícone e ornamento acompanham a altura; os recuos precisam da mesma escala.
  const scale = /^[\d.]+px$/.test(boxHeight) ? parseFloat(boxHeight) / art.height : 1;
  const boxWidth = (isMobile ? mobileWidth : undefined) ?? width;

  const endWidth = art.endFrom === undefined ? 0 : (isMobile ? art.endMobile ?? 0 : art.endWidth ?? 0) * scale;
  const isArrow = art.shape === "arrow";
  // Se o título quebrar linhas, o ícone mantém o tamanho; a faixa cresce, mas só na altura.
  const isStrip = art.strip === true;
  const fixedIcon = !isStrip && !art.fullBleed && (art.shape === "rounded" || endWidth === 0);

  return (
    <div className="w-full my-8">
      <div
        className="relative flex items-center max-w-full"
        style={{
          boxSizing: "border-box",
          width: boxWidth ?? "fit-content",
          minWidth: boxWidth ? undefined : `min(100%, ${Math.max(480, endWidth + 280)}px)`,
          minHeight: boxHeight,
          paddingLeft: art.textStart * scale,
          paddingTop: (art.textTop ?? 0) * scale,
          paddingRight: endWidth + (isArrow ? 56 : 28),
          color: fontColor ?? art.color,
        }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden"
          style={{
            // O ornamento "square" já traz o próprio recorte, com fundo transparente.
            background:
              art.shape === "square" && endWidth
                ? `linear-gradient(${art.fill}, ${art.fill}) left bottom / calc(100% - ${endWidth}px) 91% no-repeat`
                : art.fill,
            borderRadius: art.shape === "rounded" ? "6px 16px 16px 6px" : undefined,
            clipPath: isArrow
              ? "polygon(0 9%, calc(100% - 30px) 0, 100% 55%, calc(100% - 52px) 100%, 0 92%)"
              : undefined,
          }}
        >
          {!isArrow && (
            <ArtSlice
              src={art.src}
              to={art.iconTo}
              height={fixedIcon ? art.height * scale : undefined}
              style={isStrip ? { left: 0, width: 72 * scale } : { left: 0, right: endWidth }}
            />
          )}
          {endWidth > 0 && <ArtSlice src={art.src} from={art.endFrom} style={{ right: 0, width: endWidth + 1 }} />}
        </span>
        {isArrow && (
          <ArtSlice src={art.src} from={art.iconFrom} to={art.iconTo} height={art.height * scale} style={{ left: 0, width: art.textStart * scale }} />
        )}
        <h5
          className="relative m-0 py-2 font-bold"
          style={{ color: "inherit", fontFamily: TITLE_FONT, fontSize: "clamp(1.1875rem, 1rem + 0.7vw, 1.5rem)", lineHeight: 1.2 }}
        >
          {children}
        </h5>
      </div>
    </div>
  );
};
