import { createContext } from 'react';
import type { Locale } from './translations';

export type TranslateFn = (key: string, vars?: Record<string, string | number>) => string;

export type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: TranslateFn;
};

export const I18nContext = createContext<I18nContextValue | null>(null);
