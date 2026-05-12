import type { Continent } from '../types';
import type { Locale } from '../i18n/translations';
import { dictionaries } from '../i18n/translations';

const countryToFlag: Record<string, string> = {
  AU: '🇦🇺',
  CN: '🇨🇳',
  JP: '🇯🇵',
  BH: '🇧🇭',
  SA: '🇸🇦',
  US: '🇺🇸',
  IT: '🇮🇹',
  MC: '🇲🇨',
  CA: '🇨🇦',
  ES: '🇪🇸',
  AT: '🇦🇹',
  GB: '🇬🇧',
  BE: '🇧🇪',
  HU: '🇭🇺',
  NL: '🇳🇱',
  AZ: '🇦🇿',
  SG: '🇸🇬',
  MX: '🇲🇽',
  BR: '🇧🇷',
  AE: '🇦🇪'
};

export function formatRaceDate(isoDate: string, locale: Locale) {
  const tag = locale === 'fr' ? 'fr-FR' : 'en-GB';
  return new Date(isoDate).toLocaleDateString(tag, {
    day: '2-digit',
    month: 'short'
  });
}

export function formatRaceRange(startIso: string, endIso: string, locale: Locale) {
  const y = new Date(startIso).getFullYear();
  return `${formatRaceDate(startIso, locale)} → ${formatRaceDate(endIso, locale)} ${y}`;
}

export function getFlagEmoji(code: string) {
  return countryToFlag[code] ?? code;
}

const continentKeys: Record<Continent, string> = {
  Europe: 'continent.europe',
  Asia: 'continent.asia',
  'North America': 'continent.northAmerica',
  'South America': 'continent.southAmerica',
  'Middle East': 'continent.middleEast',
  Oceania: 'continent.oceania'
};

export function continentLabel(c: Continent, locale: Locale): string {
  const key = continentKeys[c];
  const dict = dictionaries[locale];
  return dict[key] ?? dictionaries.en[key] ?? c;
}

export function weekendLabel(type: 'Standard' | 'Sprint', locale: Locale): string {
  const dict = dictionaries[locale];
  const key = type === 'Sprint' ? 'weekend.sprint' : 'weekend.standard';
  return dict[key] ?? dictionaries.en[key] ?? type;
}
