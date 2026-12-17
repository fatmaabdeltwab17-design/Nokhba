import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ar } from '../i18n/ar';
import { en } from '../i18n/en';
import type { Language } from '../types';

interface LanguageContextValue {
  lang: Language;
  dir: 'rtl' | 'ltr';
  t: typeof ar | typeof en;
  setLanguage: (next: Language) => void;
  toggleLanguage: () => void;
}

const STORAGE_KEY = 'nokhbat_alasema_lang';

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors in restricted frames
  }
  return 'ar';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>(readInitialLanguage);
  const dir: 'rtl' | 'ltr' = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang, dir]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir,
      t: lang === 'ar' ? ar : en,
      setLanguage: (next) => setLang(next),
      toggleLanguage: () => setLang((prev) => (prev === 'ar' ? 'en' : 'ar')),
    }),
    [lang, dir]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
