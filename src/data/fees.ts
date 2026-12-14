import type { Locale } from '../lib/paths';

/** TODO-CLIENT-CONFIRM: mid-market Houston figures, raised 30% and rounded to $5. Not the clinic’s published fees. */
export const fees = [
  {
    id: 'inicial',
    minutes: 90,
    usd: 230,
    name: { es: 'Consulta inicial de salud natural', en: 'Initial natural-health visit' },
  },
  {
    id: 'seguimiento',
    minutes: 45,
    usd: 125,
    name: { es: 'Consulta de seguimiento', en: 'Follow-up visit' },
  },
  {
    id: 'iridologia',
    minutes: 60,
    usd: 190,
    name: { es: 'Sesión de iridología', en: 'Iridology session' },
  },
  {
    id: 'biomagnetismo',
    minutes: 60,
    usd: 155,
    name: { es: 'Biomagnetismo', en: 'Biomagnetism' },
  },
  {
    id: 'auriculo',
    minutes: 40,
    usd: 105,
    name: { es: 'Auriculoterapia', en: 'Auriculotherapy' },
  },
  {
    id: 'reflex',
    minutes: 60,
    usd: 100,
    name: { es: 'Reflexología', en: 'Reflexology' },
  },
  {
    id: 'ventosas',
    minutes: 45,
    usd: 110,
    name: { es: 'Ventosas y barroterapia', en: 'Cupping and clay therapy' },
  },
  {
    id: 'escaner',
    minutes: 45,
    usd: 125,
    name: { es: 'Escáner bioquántico', en: 'Bioquantum scan' },
  },
] as const;

export function feeLabel(fee: (typeof fees)[number], locale: Locale) {
  const min = locale === 'es' ? 'min' : 'min';
  return `${fee.name[locale]} · ${fee.minutes} ${min} · $${fee.usd}`;
}
