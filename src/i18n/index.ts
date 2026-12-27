import ptPt from './locales/pt-pt.json';

export const dictionaries = { 'pt-pt': ptPt };

export type Locale = keyof typeof dictionaries;

export const defaultLocale: Locale = 'pt-pt';

export function isLocale(value: string): value is Locale {
  return Object.hasOwn(dictionaries, value);
}
