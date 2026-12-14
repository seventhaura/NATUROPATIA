import type { Locale } from '../lib/paths';

export const products = [
  {
    id: 'cepillo',
    usd: 6,
    image: 'media/shop-brush.webp',
    name: { es: 'Cepillo de dientes de bambú', en: 'Bamboo toothbrush' },
    blurb: {
      es: 'Mango de bambú y cerdas suaves. Un recambio sencillo para el cuidado diario.',
      en: 'A bamboo handle and soft bristles. A simple swap for everyday care.',
    },
    alt: {
      es: 'Cepillos de dientes de bambú en un frasco de vidrio',
      en: 'Bamboo toothbrushes in a glass jar',
    },
  },
  {
    id: 'multi',
    usd: 28,
    image: 'media/shop-vitamins.webp',
    name: { es: 'Multivitamínico diario', en: 'Daily multivitamin' },
    blurb: {
      es: 'Fórmula de una toma al día, 60 cápsulas, para acompañar la alimentación.',
      en: 'A once-a-day formula, 60 capsules, to sit alongside regular meals.',
    },
    alt: {
      es: 'Cápsulas y comprimidos de suplemento en un pastillero',
      en: 'Supplement capsules and tablets in a daily organizer',
    },
  },
  {
    id: 'ventosas',
    usd: 36,
    image: 'media/real-consulta.webp',
    name: { es: 'Juego de ventosas', en: 'Cupping therapy set' },
    blurb: {
      es: 'Juego para la práctica de ventosas que se enseña en el instituto. La clínica confirma el contenido al responder.',
      en: 'A set for the cupping practice taught at the institute. The clinic confirms what is included when they reply.',
    },
    alt: {
      es: 'Estudiantes practican ventosas en una consulta del instituto',
      en: 'Students practicing cupping in an institute session',
    },
  },
  {
    id: 'tintura',
    usd: 18,
    image: 'media/shop-dropper.webp',
    name: { es: 'Tintura herbal de equinácea', en: 'Echinacea herbal tincture' },
    blurb: {
      es: 'Extracto en gotero, 60 ml. Va con el estudio de herbología: una hierba, un uso claro.',
      en: 'A dropper extract, 60 ml. It sits with herbal studies: one herb, one clear use.',
    },
    alt: { es: 'Frasco ámbar con gotero', en: 'Amber dropper bottle' },
  },
  {
    id: 'lavanda',
    usd: 14,
    image: 'media/shop-lavender.webp',
    name: { es: 'Aceite esencial de lavanda', en: 'Lavender essential oil' },
    blurb: {
      es: 'Aceite de lavanda, 10 ml, para el ambiente y el cuidado de la piel diluido.',
      en: 'Lavender oil, 10 ml, for the room and for skin care once it is diluted.',
    },
    alt: {
      es: 'Frascos de aceite junto a lavanda seca',
      en: 'Oil bottles beside dried lavender',
    },
  },
  {
    id: 'te',
    usd: 12,
    image: 'media/shop-nettle.webp',
    name: { es: 'Té de hierbas digestivo', en: 'Digestive herbal tea' },
    blurb: {
      es: 'Mezcla de hojas para infusión, 40 g. Un té de todos los días, no un tratamiento.',
      en: 'A leaf blend for infusion, 40 g. An everyday tea, not a treatment.',
    },
    alt: { es: 'Taza de infusión de hierbas', en: 'Cup of herbal infusion' },
  },
  {
    id: 'secas',
    usd: 11,
    image: 'media/shop-herbs.webp',
    name: { es: 'Mezcla de hierbas secas', en: 'Dried herb blend' },
    blurb: {
      es: 'Hierbas secas para cocina e infusión, 50 g. El mismo mundo de plantas de Herbolaria 1.',
      en: 'Dried herbs for the kitchen and for tea, 50 g. The same plant world as Herbal studies 1.',
    },
    alt: { es: 'Hierbas y especias secas sobre una mesa', en: 'Dried herbs and spices on a table' },
  },
  {
    id: 'esencia',
    usd: 15,
    image: 'media/shop-rose.webp',
    name: { es: 'Preparado de esencias florales', en: 'Flower essence blend' },
    blurb: {
      es: 'Gotero de 30 ml. Las esencias florales forman parte de lo que se estudia en el instituto.',
      en: 'A 30 ml dropper. Flower essences are part of what the institute studies.',
    },
    alt: { es: 'Frasco con gotero sobre pétalos de rosa', en: 'Dropper bottle on rose petals' },
  },
] as const;

export function productChoice(locale: Locale, id: string) {
  const item = products.find((product) => product.id === id) ?? products[0];
  return `${item.name[locale]} · $${item.usd}`;
}
