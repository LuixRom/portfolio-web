"use client";

import en from "@/content/site.en.json";
import es from "@/content/site.json";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Locale = "es" | "en";
export type SiteData = typeof es;

const dictionaries: Record<Locale, SiteData> = {
  es,
  en: en as SiteData,
};

const STORAGE_KEY = "portfolio-locale";

function isLocale(value: string | null): value is Locale {
  return value === "es" || value === "en";
}

// Store externo mínimo para leer/escribir localStorage vía useSyncExternalStore:
// evita el parpadeo de hidratación y el setState-en-efecto sin usar useEffect.
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function emitChange() {
  for (const listener of listeners) listener();
}

function getSnapshot(): Locale {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return isLocale(stored) ? stored : "es";
}

function getServerSnapshot(): Locale {
  return "es";
}

function writeLocale(next: Locale) {
  window.localStorage.setItem(STORAGE_KEY, next);
  emitChange();
}

type LanguageContextValue = {
  locale: Locale;
  toggleLocale: () => void;
  site: SiteData;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const toggleLocale = useCallback(() => {
    writeLocale(locale === "es" ? "en" : "es");
  }, [locale]);

  const value = useMemo<LanguageContextValue>(
    () => ({ locale, toggleLocale, site: dictionaries[locale] }),
    [locale, toggleLocale],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
