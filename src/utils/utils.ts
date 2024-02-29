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