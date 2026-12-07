"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { dictionaries, isLocale, type Locale, type TranslationKey } from "@/lib/i18n";

const storageKey = "bsu-ui-locale";
const changeEvent = "bsu-locale-change";
let memoryLocale: Locale = "ru";
let storageUnavailable = false;
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(changeEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(changeEvent, callback);
  };
}
function getSnapshot(): Locale {
  if (storageUnavailable) return memoryLocale;
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (isLocale(saved)) memoryLocale = saved;
    return memoryLocale;
  } catch {
    return memoryLocale;
  }
}
function getServerSnapshot(): Locale { return "ru"; }

type LocaleContextType = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey) => string;
};
const LocaleContext = createContext<LocaleContextType | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [approvedTranslations, setApprovedTranslations] = useState<Partial<Record<Locale, Partial<Record<TranslationKey, string>>>>>({});
  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/public-translations?namespace=ui&locale=${encodeURIComponent(locale)}`, {
      signal: controller.signal, cache: "no-store"
    }).then(async response => {
      if (!response.ok) throw new Error("Translations API unavailable");
      const payload: unknown = await response.json();
      if (!payload || typeof payload !== "object" || Array.isArray(payload)) return;
      const values: Partial<Record<TranslationKey, string>> = {};
      for (const [key, value] of Object.entries(payload)) {
        if (Object.prototype.hasOwnProperty.call(dictionaries[locale], key) && typeof value === "string" && value.trim()) {
          values[key as TranslationKey] = value;
        }
      }
      if (!controller.signal.aborted) setApprovedTranslations(previous => ({...previous, [locale]: values}));
    }).catch(() => { /* Keep the bundled dictionary when the backend is offline. */ });
    return () => controller.abort();
  }, [locale]);
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  const setLocale = (next: Locale) => {
    if (typeof window === "undefined") return;
    memoryLocale = next;
    try { window.localStorage.setItem(storageKey, next); } catch { storageUnavailable = true; }
    document.documentElement.lang = next;
    window.dispatchEvent(new Event(changeEvent));
  };
  return <LocaleContext.Provider value={{ locale, setLocale, t: (key) => approvedTranslations[locale]?.[key] ?? dictionaries[locale][key] }}>
    {children}
  </LocaleContext.Provider>;
}

export function useLocale(): LocaleContextType {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used inside LocaleProvider");
  return context;
}
