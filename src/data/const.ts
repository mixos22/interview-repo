export const PAGE_ENDPOINTS = {
  home: '/',
} as const;

export const TIMEOUTS = {
  short: 5 * 1000,
  medium: 15 * 1000,
  long: 30 * 1000,
} as const;

export type PageName = keyof typeof PAGE_ENDPOINTS;
