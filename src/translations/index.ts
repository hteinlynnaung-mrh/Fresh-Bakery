import { en } from "./en";
import { mm } from "./mm";

export const translations = {
  en,
  mm,
};

export type Language = keyof typeof translations;
export type TranslationKeys = typeof en;

export const getTranslation = (lang: Language): TranslationKeys => {
  return translations[lang] || translations.en;
};
