import { PageName, PAGE_ENDPOINTS } from '@data/const';

export function buildUrl(pageName: PageName): string {
  const endpoint = PAGE_ENDPOINTS[pageName];
  return `${process.env.BASE_URL}${endpoint}`;
}
