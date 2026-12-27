import { isLocale, type Locale } from '../i18n';

/** O id de uma ficha é `<locale>/<slug>`, derivado do caminho do ficheiro. */
export function parseEntryId(id: string): { locale: Locale; slug: string } {
  const [locale, slug, ...rest] = id.split('/');
  if (!locale || !slug || rest.length > 0 || !isLocale(locale)) {
    throw new Error(`Ficha "${id}": o caminho deve ser <locale>/<slug>.md com um idioma registado.`);
  }
  return { locale, slug };
}

/** Acrescenta o caminho base do GitHub Pages a um caminho interno. */
export function withBase(path: string, base: string): string {
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
