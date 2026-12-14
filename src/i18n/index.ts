import { en } from './en';
import { es, type Copy } from './es';
import type { Locale } from '../lib/paths';

const copies: Record<Locale, Copy> = { es, en };

export function useCopy(locale: Locale) {
  return copies[locale];
}

export type { Copy };
