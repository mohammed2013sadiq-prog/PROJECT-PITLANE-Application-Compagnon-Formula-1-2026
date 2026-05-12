import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { I18nContext, type TranslateFn } from './I18nContext';
import type { Locale } from './translations';
import { dictionaries } from './translations';

const STORAGE_KEY = 'pitlane-locale';

function readStoredLocale(): Locale {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === 'en' || raw === 'fr') return raw;
  } catch {
    /* ignore */
  }
  return 'en';
}

function applyHtmlLang(locale: Locale) {
  document.documentElement.lang = locale === 'fr' ? 'fr' : 'en';
}

function interpolate(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  let out = template;
  for (const [k, v] of Object.entries(vars)) {
    out = out.replaceAll(`{{${k}}}`, String(v));
  }
  return out;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => readStoredLocale());

  useEffect(() => {
    applyHtmlLang(locale);
  }, [locale]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY || !e.newValue) return;
      if (e.newValue === 'en' || e.newValue === 'fr') setLocaleState(e.newValue);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
    applyHtmlLang(next);
  }, []);

  const t: TranslateFn = useCallback((key: string, vars?: Record<string, string | number>) => {
    const dict = dictionaries[locale];
    const raw = dict[key] ?? dictionaries.en[key] ?? key;
    return interpolate(raw, vars);
  }, [locale]);

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
