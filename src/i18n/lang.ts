// Pure language helpers (no React), so they can be tested with Node directly.

export type Lang = "en" | "ar";

/** A piece of visible text in both languages. */
export type Bi = { en: string; ar: string };

/** The visitor's first browser language decides: Arabic → "ar", anything else → "en". */
export function detectLang(languages: readonly string[]): Lang {
  const first = languages[0]?.toLowerCase() ?? "";
  return first.startsWith("ar") ? "ar" : "en";
}

export function pick(text: Bi, lang: Lang): string {
  return text[lang];
}

export function dirOf(lang: Lang): "ltr" | "rtl" {
  return lang === "ar" ? "rtl" : "ltr";
}

/** A language the visitor chose before (saved in the browser) wins; otherwise the browser language decides. */
export function initialLang(stored: string | null, languages: readonly string[]): Lang {
  return stored === "en" || stored === "ar" ? stored : detectLang(languages);
}
