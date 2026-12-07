import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { TITLE_FONT } from "../../_shared/art";

export interface GlossaryProps {
  word: React.ReactNode;
  definition: React.ReactNode;
  /** Repete o termo como título da definição. */
  hasBoldTitle?: boolean;
  className?: string;
}

const MARGIN = 16;
const GAP = 12;
const ACCENT = "#285C93";

interface Position {
  top: number;
  left: number;
  arrow: number;
  above: boolean;
}

export const Glossary: React.FC<GlossaryProps> = ({ word, definition, hasBoldTitle = false, className = "" }) => {
  const id = useId();
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState<Position | null>(null);
  const triggerRef = useRef<HTMLSpanElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const show = () => {
    clearTimeout(closeTimer.current);
    setIsVisible(true);
  };
  const hide = () => {
    clearTimeout(closeTimer.current);
    setIsVisible(false);
    setPosition(null);
  };
  // A folga permite levar o mouse do termo até a definição sem que ela feche.
  const hideSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(hide, 150);
  };

  const place = useCallback(() => {
    const trigger = triggerRef.current;
    const popup = popupRef.current;
    if (!trigger || !popup) return;
    // O termo pode quebrar em duas linhas: a primeira serve de âncora.
    const line = trigger.getClientRects()[0] ?? trigger.getBoundingClientRect();
    const box = trigger.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = popup;
    const center = line.left + line.width / 2;
    const viewport = document.documentElement.clientWidth;
    const left = Math.max(MARGIN, Math.min(center - width / 2, viewport - width - MARGIN));
    const spaceBelow = window.innerHeight - box.bottom;
    const above = spaceBelow < height + GAP + MARGIN && box.top > spaceBelow;
    setPosition({
      top: above ? box.top - height - GAP : box.bottom + GAP,
      left,
      arrow: Math.max(20, Math.min(center - left, width - 20)),
      above,
    });
  }, []);

  useLayoutEffect(() => {
    if (isVisible) place();
  }, [isVisible, place]);

  useEffect(() => {
    if (!isVisible) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") hide();
    };
    const onPointerDown = (event: Event) => {
      const target = event.target as Node;
      if (!triggerRef.current?.contains(target) && !popupRef.current?.contains(target)) hide();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
    };
  }, [isVisible, place]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  return (
    <>
      <span
        ref={triggerRef}
        className={`cursor-help break-words rounded-sm font-medium transition-colors ${className}`}
        style={{
          color: ACCENT,
          textDecoration: "underline dotted",
          textDecorationThickness: 2,
          textUnderlineOffset: 5,
          backgroundColor: isVisible ? "#E3EEF9" : undefined,
        }}
        tabIndex={0}
        aria-describedby={isVisible ? id : undefined}
        onFocus={show}
        onBlur={hide}
        onMouseEnter={show}
        onMouseLeave={hideSoon}
        onClick={show}
      >
        {word}
      </span>

      {/* No body, a definição não é cortada por blocos com overflow (Accordion, Carousel). */}
      {isVisible &&
        createPortal(
          <div
            ref={popupRef}
            id={id}
            role="tooltip"
            onMouseEnter={show}
            onMouseLeave={hideSoon}
            className="text-left"
            style={{
              position: "fixed",
              zIndex: 1000,
              boxSizing: "border-box",
              top: position?.top ?? 0,
              left: position?.left ?? 0,
              opacity: position ? 1 : 0,
              width: "max-content",
              maxWidth: `min(22rem, calc(100vw - ${MARGIN * 2}px))`,
              padding: "16px 20px",
              background: "#FFFFFF",
              color: "#333333",
              border: "1px solid #D5E1EE",
              borderRadius: 12,
              boxShadow: "0 12px 32px -8px rgba(23, 50, 82, 0.28)",
              fontSize: "1rem",
              lineHeight: 1.55,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                left: (position?.arrow ?? 20) - 7,
                [position?.above ? "bottom" : "top"]: -8,
                width: 14,
                height: 14,
                background: "#FFFFFF",
                border: "1px solid #D5E1EE",
                borderWidth: position?.above ? "0 1px 1px 0" : "1px 0 0 1px",
                transform: "rotate(45deg)",
              }}
            />
            {hasBoldTitle && (
              <div style={{ color: ACCENT, fontFamily: TITLE_FONT, fontWeight: 700, fontSize: "1.125rem", marginBottom: 4 }}>
                {word}
              </div>
            )}
            <div>{definition}</div>
          </div>,
          document.body,
        )}
    </>
  );
};
