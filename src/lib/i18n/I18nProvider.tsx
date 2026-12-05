// Language state (Arabic default, English optional). Keeps <html lang/dir> and
// the tab title in sync. The choice is remembered in localStorage — a UI
// preference only, never personal data.
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ar, type Dictionary } from "./ar";
import { en } from "./en";

export type Lang = "ar" | "en";

const dictionaries: Record<Lang, Dictionary> = { ar, en };
const STORAGE_KEY = "masar.lang";

type I18nValue = { lang: Lang; t: Dictionary; toggleLang: () => void };

const I18nContext = createContext<I18nValue | null>(null);

function readSavedLang(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "ar";
  } catch {
    return "ar";
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readSavedLang);
  const t = dictionaries[lang];

  // Sync the document (outside React) with the chosen language.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t.appName;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Storage can be unavailable (private mode); the toggle still works for this visit.
    }
  }, [lang, t]);

  const toggleLang = () => setLang((current) => (current === "ar" ? "en" : "ar"));

  return <I18nContext.Provider value={{ lang, t, toggleLang }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside <I18nProvider>");
  return value;
}
