/**
 * The French pages: every address under /fr/ (/fr/commencer, /fr/webinar-...).
 *
 * There is no translation system yet. The address alone decides the page
 * language, the short header and the French footer, so an editor cannot forget
 * a setting. Replace this when localisation is decided.
 */
const FRENCH_PREFIX = '/fr/';
const START_PATH = '/fr/commencer';

/** Section anchor of the form on /fr/commencer: the header button scrolls to it. */
export const FRENCH_FORM_ANCHOR = 'demande';

export const isFrenchPath = (pathname: string): boolean => pathname.startsWith(FRENCH_PREFIX);

/** The one button of the French header. */
export function frenchHeaderButton(pathname: string): { label: string; href: string } {
  const onStartPage = pathname.replace(/\/$/, '') === START_PATH;
  return { label: 'Commencer', href: `${onStartPage ? '' : START_PATH}#${FRENCH_FORM_ANCHOR}` };
}
