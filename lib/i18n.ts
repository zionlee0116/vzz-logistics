import { translations, type Language, type TranslationKey } from './translations';

export type { Language, TranslationKey };
export const navLinks = [['home', 'home'], ['services', 'services'], ['fleet', 'fleet'], ['request', 'request'], ['contact', 'contact']] as const;

export function t(language: Language, key: TranslationKey) {
  return translations[language][key];
}

export function homePath(language: Language) {
  return language === 'fr' ? '/fr/' : '/';
}

export function persistLanguage(language: Language) {
  try { localStorage.setItem('vzz-language', language); } catch {}
}

export const pageTitles: Record<Language, string> = {
  en: 'VZZ Logistics | Dump Truck Services in Cameroon',
  fr: 'VZZ Logistics | Camions bennes au Cameroun',
};
