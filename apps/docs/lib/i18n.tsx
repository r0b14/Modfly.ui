"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "pt-BR" | "en";

export const DEFAULT_LOCALE: Locale = "pt-BR";
const STORAGE_KEY = "modfly-locale";
const COOKIE_KEY = "modfly-locale";

interface LanguageContextValue {
  locale: Locale;
  isPt: boolean;
  isEn: boolean;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: DEFAULT_LOCALE,
  isPt: true,
  isEn: false,
  setLocale: () => {},
  toggleLocale: () => {},
});

function readStoredLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "pt-BR" || saved === "en") return saved;
  } catch {
    // ignore storage errors
  }
  const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_KEY}=([^;]*)`));
  if (match) {
    const val = decodeURIComponent(match[1]);
    if (val === "pt-BR" || val === "en") return val;
  }
  return DEFAULT_LOCALE;
}

function persistLocale(next: Locale) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // ignore storage errors
  }
  document.cookie = `${COOKIE_KEY}=${encodeURIComponent(next)}; path=/; max-age=31536000; SameSite=Lax`;
  document.documentElement.lang = next === "en" ? "en" : "pt-BR";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    const stored = readStoredLocale();
    setLocaleState(stored);
    document.documentElement.lang = stored === "en" ? "en" : "pt-BR";
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    persistLocale(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next: Locale = prev === "pt-BR" ? "en" : "pt-BR";
      persistLocale(next);
      return next;
    });
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      isPt: locale === "pt-BR",
      isEn: locale === "en",
      setLocale,
      toggleLocale,
    }),
    [locale, setLocale, toggleLocale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  return useContext(LanguageContext);
}

/**
 * Helper component usable directly inside Server or Client Components
 * to render the active locale tree without turning Server Pages into Client Modules.
 */
export function Lang({
  pt,
  en,
}: {
  pt: React.ReactNode;
  en: React.ReactNode;
}) {
  const { locale } = useLanguage();
  return <>{locale === "en" ? en : pt}</>;
}
