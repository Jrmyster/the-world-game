/**
 * LanguageContext — global language state provider.
 * Wrap <WorldGamePage> (or App root) with <LanguageProvider value={lang}>.
 * Every child can then call useTrans() to get a t(key) helper.
 */

import { createContext, useContext } from "react";
import { ui } from "@/translations";

export type Lang = "en" | "km" | "fr" | "de" | "zh" | "es" | "hi";

export const LanguageContext = createContext<Lang>("en");

/** Returns the current language code. */
export function useLanguage(): Lang {
  return useContext(LanguageContext);
}

/** Returns a t(key) helper bound to the current language, with English fallback. */
export function useTrans(): (key: string) => string {
  const lang = useContext(LanguageContext);
  return (key: string) => ui(key, lang);
}
