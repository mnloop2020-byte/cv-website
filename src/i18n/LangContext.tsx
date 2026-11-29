import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { dirOf, initialLang, pick, type Bi, type Lang } from "./lang.ts";

const STORAGE_KEY = "cv-lang";

/** localStorage can throw (private mode, blocked storage); the site still works without it. */
function readSaved(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

interface LangValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Text in the current language. */
  t: (text: Bi) => string;
}

const LangContext = createContext<LangValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => initialLang(readSaved(), navigator.languages ?? [navigator.language]));

  // Remember the visitor's explicit choice for their next visit.
  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable: the choice lasts for this visit only */
    }
  };

  // The whole document follows the language: Arabic is right-to-left.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dirOf(lang);
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang, t: (text) => pick(text, lang) }}>{children}</LangContext.Provider>;
}

export function useLang(): LangValue {
  const value = useContext(LangContext);
  if (!value) throw new Error("useLang must be used inside <LangProvider>");
  return value;
}
