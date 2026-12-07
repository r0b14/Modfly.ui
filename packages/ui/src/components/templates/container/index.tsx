import React from "react";

export interface ContainerProps {
  children: React.ReactNode;
  /** Largura máxima do conteúdo. */
  maxWidth?: string | number;
  /** "stretch" alinha os blocos à coluna; "center" centraliza cada um pela própria largura. */
  align?: "stretch" | "center";
  className?: string;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  maxWidth = 1200,
  align = "stretch",
  className = "",
}) => (
  <div className={`w-full px-5 md:px-10 lg:px-16 ${className}`} style={{ boxSizing: "border-box" }}>
    <div
      className={`mx-auto flex w-full min-w-0 flex-col gap-6 ${align === "center" ? "items-center" : "items-stretch"}`}
      style={{ maxWidth }}
    >
      {children}
    </div>
  </div>
);
