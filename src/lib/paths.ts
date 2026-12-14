export type Locale = 'es' | 'en';

export function asset(path: string) {
  return import.meta.env.BASE_URL + path.replace(/^\//, '');
}

export function pageHref(locale: Locale, slug = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const tail = slug ? `/${slug}/` : '/';
  if (locale === 'en') return `${base}/en${tail === '/' ? '/' : tail}`;
  return `${base}${tail}`;
}

export function localeSwitch(pathname: string, target: Locale) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  let rest = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  if (!rest.startsWith('/')) rest = `/${rest}`;
  rest = rest.replace(/\/index\.html$/, '/');
  const isEn = rest === '/en' || rest.startsWith('/en/');
  let bare = isEn ? rest.replace(/^\/en/, '') || '/' : rest;
  if (!bare.startsWith('/')) bare = `/${bare}`;
  if (target === 'en') {
    if (bare === '/') return `${base}/en/`;
    return `${base}/en${bare}`;
  }
  return `${base}${bare}`;
}

export function isCurrent(pathname: string, href: string) {
  const norm = (value: string) => value.replace(/\/$/, '') || '/';
  return norm(pathname) === norm(href);
}
