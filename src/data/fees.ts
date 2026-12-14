import type { Locale } from '../lib/paths';

/** Mid-market Houston figures for the client to confirm. Not the clinic’s published fees. */
export const fees = [
  {
    id: 'inicial',
    minutes: 90,
    usd: 175,
    name: { es: 'Consulta inicial de salud natural', en: 'Initial natural-health visit' },
  },
  {
    id: 'seguimiento',
    minutes: 45,
    usd: 95,
    name: { es: 'Consulta de seguimiento', en: 'Follow-up visit' },
  },
  {
    id: 'iridologia',
    minutes: 60,
    usd: 145,
    name: { es: 'Sesión de iridología', en: 'Iridology session' },
  },
  {
    id: 'biomagnetismo',
    minutes: 60,
    usd: 120,
    name: { es: 'Biomagnetismo', en: 'Biomagnetism' },
  },
  {
    id: 'auriculo',
    minutes: 40,
    usd: 80,
    name: { es: 'Auriculoterapia', en: 'Auriculotherapy' },
  },
  {
    id: 'reflex',
    minutes: 60,
    usd: 75,
    name: { es: 'Reflexología', en: 'Reflexology' },
  },
  {
    id: 'ventosas',
    minutes: 45,
    usd: 85,
    name: { es: 'Ventosas y barroterapia', en: 'Cupping and clay therapy' },
  },
  {
    id: 'escaner',
    minutes: 45,
    usd: 95,
    name: { es: 'Escáner bioquántico', en: 'Bioquantum scan' },
  },
] as const;

export function feeLabel(fee: (typeof fees)[number], locale: Locale) {
  const min = locale === 'es' ? 'min' : 'min';
  return `${fee.name[locale]} · ${fee.minutes} ${min} · $${fee.usd}`;
}
