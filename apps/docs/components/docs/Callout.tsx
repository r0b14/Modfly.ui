"use client";

import React from "react";
import { useLanguage } from "@/lib/i18n";

type CalloutVariant = "info" | "warn" | "tip" | "danger";

interface CalloutProps {
  variant?: CalloutVariant;
  label?: string;
  children: React.ReactNode;
}

const LABELS_EN: Record<CalloutVariant, string> = {
  info: "Note",
  warn: "Warning",
  tip: "Tip",
  danger: "Danger",
};

const LABELS_PT: Record<CalloutVariant, string> = {
  info: "Nota",
  warn: "Atenção",
  tip: "Dica",
  danger: "Perigo",
};

export function Callout({ variant = "info", label, children }: CalloutProps) {
  const { isPt } = useLanguage();
  const cls = variant === "info" ? "" : variant;
  const fallback = isPt ? LABELS_PT[variant] : LABELS_EN[variant];

  return (
    <div className={`callout ${cls}`}>
      <div className="callout-label">{label ?? fallback}</div>
      {children}
    </div>
  );
}
