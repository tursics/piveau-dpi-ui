export const DISALLOWED_CATALOG_IDS = ['open', 'odb', 'localhost', 'data', 'staging'];

export function getSubdomainCatalogIdFromUrl(url: string, disallowedCatalogIds : string[] = DISALLOWED_CATALOG_IDS): string {
  const host = new URL(url).host;
  const parts = host.split('.');
  if (parts.length > 1) {
    const catalogId = parts[0];
    return disallowedCatalogIds.includes(catalogId) ? '' : catalogId;
  }
  return '';
}

export function formatDatetime(date: string) {
  // return new Date(this.value).toLocaleDateString('de', { year: 'numeric', month: '2-digit', day: '2-digit' });
  // validate and format date to dd.mm.yyyy
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return '';
  }
  
  return dateObj.toLocaleDateString('de', { year: 'numeric', month: '2-digit', day: '2-digit' });
}

/**
 * Maps some locale codes to German region
 */
export const localeCodeToGermanMini = {
  // Just add a bunch of European countries.
  // We'll just need 'de' anyways, right?
  'de': 'Deutsch',
  'en': 'Englisch',
  'fr': 'Französisch',
  'es': 'Spanisch',
  'it': 'Italienisch',
  'pt': 'Portugiesisch',
  'nl': 'Niederländisch',
  'pl': 'Polnisch',
  'cs': 'Tschechisch',
  'da': 'Dänisch',
  'fi': 'Finnisch',
  'el': 'Griechisch',
  'hu': 'Ungarisch',
  'ga': 'Irisch',
  'lv': 'Lettisch',
  'lt': 'Litauisch',
  'mt': 'Maltesisch',
  'ro': 'Rumänisch',
  'sk': 'Slowakisch',
  'sl': 'Slowenisch',
  'sv': 'Schwedisch',
  'hr': 'Kroatisch',
  'bg': 'Bulgarisch',
  'et': 'Estnisch',
}