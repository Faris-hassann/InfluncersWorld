import { createContext, useContext, useEffect, type ReactNode } from 'react';
import type { Text } from '../content/text';
import { localizeHref } from './seo';

export type Language = 'en' | 'ar';

type LanguageContextValue = {
  language: Language;
  isArabic: boolean;
  setLanguage: (lang: Language) => void;
  t: (en: string, ar: string) => string;
  /** Picks the active language from a bilingual text object. */
  tx: (text: Text) => string;
  /** Localizes an internal href for the active language ('/about/' -> '/ar/about/'). */
  lh: (href: string) => string;
};

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  isArabic: false,
  setLanguage: () => {},
  t: (en) => en,
  tx: (text) => text.en,
  lh: (href) => href,
});

export const LANGUAGE_STORAGE_KEY = 'influencers-planet-lang';

/**
 * The language is derived from the URL (/ar/... = Arabic) by App, so every
 * language version has its own crawlable, prerendered URL. Changing language
 * navigates to the matching URL via `onChange`.
 */
export function LanguageProvider({
  language,
  onChange,
  children,
}: {
  language: Language;
  onChange: (lang: Language) => void;
  children: ReactNode;
}) {
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const setLanguage = (lang: Language) => {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
    if (lang !== language) onChange(lang);
  };
  const t = (en: string, ar: string) => (language === 'ar' ? ar : en);

  return (
    <LanguageContext.Provider
      value={{
        language,
        isArabic: language === 'ar',
        setLanguage,
        t,
        tx: (text) => text[language],
        lh: (href: string) => localizeHref(href, language),
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
