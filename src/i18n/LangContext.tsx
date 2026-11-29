import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { detectLang, dirOf, pick, type Bi, type Lang } from "./lang.ts";

interface LangValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Text in the current language. */
  t: (text: Bi) => string;
}

const LangContext = createContext<LangValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => detectLang(navigator.languages ?? [navigator.language]));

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
