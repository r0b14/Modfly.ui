"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage, type Locale } from "@/lib/i18n";
import { findComponentBySlug, GETTING_STARTED_STEPS } from "@/lib/routes";

function buildBreadcrumb(pathname: string, locale: Locale) {
  const isPt = locale === "pt-BR";
  const parts = pathname.replace(/^\/docs\/?/, "").split("/").filter(Boolean);
  if (parts.length === 0) {
    return [{ label: isPt ? "VISÃO GERAL" : "OVERVIEW", bold: true }];
  }

  if (parts[0] === "getting-started") {
    const step = parts[1]
      ? GETTING_STARTED_STEPS.find((s) => s.slug === parts[1])
      : undefined;
    const sectionLabel = isPt ? "PRIMEIROS PASSOS" : "GETTING STARTED";
    const pageLabel = step
      ? isPt
        ? step.titlePt
        : step.title
      : parts[1]
        ? parts[1].replace(/-/g, " ")
        : null;

    return [
      { label: sectionLabel, bold: !pageLabel },
      ...(pageLabel ? [{ label: pageLabel, bold: true }] : []),
    ];
  }

  if (parts[0] === "components") {
    const comp = parts[1] ? findComponentBySlug(parts[1]) : undefined;
    const sectionLabel = isPt ? "COMPONENTES" : "COMPONENTS";
    const pageLabel = comp ? comp.name : parts[1] ?? null;

    return [
      { label: sectionLabel, bold: !pageLabel },
      ...(pageLabel ? [{ label: pageLabel, bold: true }] : []),
    ];
  }

  const section = parts[0].replace(/-/g, " ");
  const page = parts[1] ? parts[1].replace(/-/g, " ") : null;

  return [
    { label: section, bold: !page },
    ...(page ? [{ label: page, bold: true }] : []),
  ];
}

export function Topbar() {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const { locale, isPt, toggleLocale } = useLanguage();
  const crumbs = buildBreadcrumb(pathname, locale);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    requestAnimationFrame(() => el.classList.add("in"));
  }, []);

  return (
    <div
      ref={ref}
      className="flex items-center gap-3 sm:gap-4 py-4 px-4 sm:px-6 lg:px-14 border-b border-rule bg-[var(--bg)] sticky top-0 z-10 backdrop-blur-md topbar"
    >
      <label
        htmlFor="nav-toggle"
        aria-label={isPt ? "Abrir menu de navegação" : "Open navigation menu"}
        className="lg:hidden shrink-0 w-8 h-8 grid place-items-center border border-rule-strong rounded-[6px] cursor-pointer text-[var(--ink)]"
      >
        ☰
      </label>
      <div className="font-jetbrains text-[11px] text-[var(--muted)] tracking-[0.04em] mono flex items-center overflow-x-auto whitespace-nowrap min-w-0">
        DOCS
        {crumbs.map((c, i) => (
          <React.Fragment key={i}>
            <span className="mx-2 opacity-40">/</span>
            {c.bold ? (
              <b className="text-[var(--ink)] font-medium">{c.label.toUpperCase()}</b>
            ) : (
              <span>{c.label.toUpperCase()}</span>
            )}
          </React.Fragment>
        ))}
      </div>
      <div className="ml-auto flex items-center gap-2 shrink-0">
        <span className="hidden md:inline-flex font-jetbrains text-[11px] py-[5px] px-[10px] rounded-full border border-rule bg-[var(--paper)] text-[var(--ink-2)] items-center gap-1.5 mono">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)]" />
          npm · @modfly/ui · v1.1.0
        </span>
        <a
          href="https://github.com/r0b14/Modfly.ui"
          target="_blank"
          rel="noopener noreferrer"
          className="font-geist text-[13px] font-medium py-[7px] px-3.5 rounded-[6px] border border-rule-strong bg-transparent text-[var(--ink)] cursor-pointer hover:bg-[var(--bg-2)] transition-colors no-underline"
        >
          <span className="hidden sm:inline">GitHub ↗</span>
          <span className="sm:hidden">GH ↗</span>
        </a>
        <Link
          href="/docs/getting-started/introduction"
          className="hidden sm:inline-block font-geist text-[13px] font-medium py-[7px] px-3.5 rounded-[6px] border border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)] cursor-pointer no-underline hover:opacity-90 transition-opacity"
        >
          {isPt ? "Começar" : "Get Started"}
        </Link>
        <button
          type="button"
          onClick={toggleLocale}
          aria-label={
            isPt
              ? "Alternar idioma para Inglês"
              : "Switch language to Portuguese (PT-BR)"
          }
          title={isPt ? "Mudar idioma para Inglês (EN)" : "Switch language to Português (PT-BR)"}
          className="inline-flex items-center font-jetbrains text-[11px] font-medium p-[3px] rounded-[6px] border border-rule-strong bg-[var(--paper)] text-[var(--ink)] cursor-pointer hover:border-[var(--ink)] transition-colors mono"
        >
          <span
            className={`px-2 py-[5px] rounded-[4px] leading-none transition-colors ${
              isPt
                ? "bg-[var(--ink)] text-[var(--bg)]"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            PT-BR
          </span>
          <span
            className={`px-2 py-[5px] rounded-[4px] leading-none transition-colors ${
              !isPt
                ? "bg-[var(--ink)] text-[var(--bg)]"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            EN
          </span>
        </button>
      </div>
    </div>
  );
}
