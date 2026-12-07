"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/lib/i18n";
import { COMPONENT_SECTIONS, GETTING_STARTED_STEPS } from "@/lib/routes";

interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export function Sidebar() {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const { isPt } = useLanguage();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    requestAnimationFrame(() => el.classList.add("in"));
  }, []);

  const closeMobileNav = () => {
    const toggle = document.getElementById("nav-toggle") as HTMLInputElement | null;
    if (toggle) toggle.checked = false;
  };

  const gettingStartedItems: NavItem[] = GETTING_STARTED_STEPS.map((step) => ({
    label: isPt ? step.titlePt : step.title,
    href: `/docs/getting-started/${step.slug}`,
  }));

  return (
    <aside
      ref={ref}
      className="sidebar fixed inset-y-0 left-0 z-50 w-[280px] max-w-[85vw] lg:static lg:z-auto lg:w-auto lg:max-w-none border-r border-rule bg-[var(--bg)] p-5 sm:p-7 lg:sticky lg:top-0 h-screen overflow-y-auto overflow-x-hidden"
    >
      <Link
        href="/"
        onClick={closeMobileNav}
        className="flex items-baseline gap-2.5 mb-1 no-underline text-inherit hover:opacity-80 transition-opacity"
      >
        <div className="w-8 h-8 bg-[var(--ink)] text-[var(--bg)] grid place-items-center font-instrument italic text-2xl rounded-[4px] translate-y-[2px] serif">
          M
        </div>
        <div className="font-instrument text-[28px] tracking-[-0.02em] leading-none serif">
          Modfly<sup className="text-[10px] text-[var(--orange)] font-jetbrains ml-[2px] mono">UI</sup>
        </div>
        <span className="ml-auto font-jetbrains text-[10px] text-[var(--muted)] py-[3px] px-[7px] bg-[var(--bg-2)] rounded-full self-center mono">
          v0.1.0
        </span>
      </Link>
      <div className="font-instrument italic text-[var(--muted)] text-sm mb-7 pl-[42px] -mt-1 serif">
        {isPt ? "Componentes feitos para aprender." : "Components built for learning."}
      </div>

      <div className="flex items-center gap-2 border border-rule bg-[var(--paper)] p-2.5 rounded-[6px] mb-7 text-[13px] text-[var(--muted)]">
        <span className="text-[13px]">⌕</span>
        <span>{isPt ? "Buscar componentes…" : "Search components…"}</span>
        <span className="ml-auto font-jetbrains text-[10px] bg-[var(--bg-2)] py-[2px] px-1.5 rounded-[3px] mono">
          ⌘ K
        </span>
      </div>

      <NavSection
        title={isPt ? "Primeiros passos" : "Getting started"}
        items={gettingStartedItems}
        currentPath={pathname}
      />

      {COMPONENT_SECTIONS.map((section) => (
        <NavSection
          key={section.title}
          title={isPt ? section.titlePt : section.title}
          items={section.items.map((item) => ({
            label: item,
            href: `/docs/components/${item.toLowerCase()}`,
            badge: item === "Accordion" ? "22+" : undefined,
          }))}
          currentPath={pathname}
        />
      ))}
    </aside>
  );
}

function NavSection({
  title,
  items,
  currentPath,
}: {
  title: string;
  items: NavItem[];
  currentPath: string;
}) {
  return (
    <div className="mb-6">
      <div className="font-jetbrains text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] mb-2.5 flex items-center gap-2 mono">
        {title} <div className="flex-1 h-[1px] bg-rule" />
      </div>
      <ul className="list-none p-0 m-0">
        {items.map((item) => {
          const isActive = currentPath === item.href;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => {
                  const toggle = document.getElementById("nav-toggle") as HTMLInputElement | null;
                  if (toggle) toggle.checked = false;
                }}
                className={`text-[13.5px] py-1 px-2 rounded-[4px] flex items-center gap-2 transition-all no-underline ${
                  isActive
                    ? "bg-[var(--ink)] text-[var(--bg)]"
                    : "text-[var(--ink-2)] hover:bg-[var(--bg-2)]"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isActive ? "bg-[var(--orange-soft)]" : "bg-rule-strong"
                  }`}
                />
                {item.label}
                {item.badge && (
                  <span className="ml-auto font-jetbrains text-[9px] text-[var(--muted)] bg-[var(--bg-2)] py-[1px] px-[5px] rounded-[3px] mono">
                    {item.badge}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
