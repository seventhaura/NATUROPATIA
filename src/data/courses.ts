export type Locale = 'es' | 'en';

export type Course = {
  platformName: string;
  title: Record<Locale, string>;
  price: Record<Locale, string>;
  free: boolean;
  instructor: 'nestor' | 'frania';
  modules: number;
  lessons: number;
  duration?: string;
  description: Record<Locale, string>;
  note?: Record<Locale, string>;
  image?: string;
  imageAlt?: Record<Locale, string>;
  outline: { title: string; lessons: string[] }[];
};

const sabionet = 'https://centro-natural-de-integracion.sabionet.com/products';

export function courseUrl(platformName: string) {
  return `${sabionet}/${encodeURIComponent(platformName)}`;
}

export const courses: Course[] = [
  {
    platformName: 'IRIDOLOGIA 1',
    title: { es: 'Iridología 1', en: 'Iridology 1' },
    price: { es: '$220.00 USD', en: '$220.00 USD' },
    free: false,
    instructor: 'nestor',
    modules: 1,
    lessons: 1,
    description: {
      es: 'La ficha del curso publica un diagrama del iris. El módulo se llama «como ver y analizar a traves del iris».',
      en: 'The course page publishes an iris diagram. The module is titled “como ver y analizar a traves del iris”.',
    },
    image: 'media/promo-iris.webp',
    imageAlt: {
      es: 'Imagen promocional del curso Iridología 1: carta del iris',
      en: 'Promotional image for Iridology 1: an iris chart',
    },
    outline: [{ title: 'como ver y analizar a traves del iris.', lessons: ['IRIS Y SUS VALORES.'] }],
  },
  {
    platformName: 'ANATOMIA 1',
    title: { es: 'Anatomía 1', en: 'Anatomy 1' },
    price: { es: '$220.00 USD', en: '$220.00 USD' },
    free: false,
    instructor: 'nestor',
    modules: 1,
    lessons: 2,
    description: {
      es: 'Anatomía esencial para la carrera de naturopatía.',
      en: 'Essential anatomy for the naturopathy program.',
    },
    outline: [
      {
        title: 'ANATOMIA 1 PRIMER SEMESTRE',
        lessons: ['SISTEMAS DE ANATOMIA', 'anatomia 1'],
      },
    ],
  },
  {
    platformName: 'HERBOLARIA 1',
    title: { es: 'Herbolaria 1', en: 'Herbal studies 1' },
    price: { es: 'Gratis', en: 'Free' },
    free: true,
    instructor: 'frania',
    modules: 2,
    lessons: 4,
    duration: '8 h',
    description: {
      es: 'Esta clase va dirigida a todas las personas que deseen usar las hierbas de una forma profesional, con base en los componentes de cada hierba. El estudiante será capaz de recomendar una hierba dependiendo del caso de salud.',
      en: 'This class is for anyone who wants to use herbs in a professional way, based on the components of each herb. The student will be able to recommend an herb depending on the health situation.',
    },
    note: {
      es: 'En Sabionet el curso está marcado como gratis. La ficha también guarda un precio de $220 que no aplica mientras siga gratis, y muestra cierre el 31 de diciembre de 2025.',
      en: 'On Sabionet this course is marked free. The listing also stores a $220 price that does not apply while it stays free, and it shows an end date of December 31, 2025.',
    },
    image: 'media/promo-herbs.webp',
    imageAlt: {
      es: 'Imagen promocional del curso Herbolaria 1: hierbas y flores secas',
      en: 'Promotional image for Herbal studies 1: dried herbs and flowers',
    },
    outline: [
      {
        title: 'material de estudio de herbolaria',
        lessons: ['material de estudio de herbolaria', 'muestra'],
      },
      {
        title: 'EXAMEN DE HERBOLARIA MODULO 1',
        lessons: ['EXAMEN DE HEERBOLARIA MODULO I', 'EXAMEN DE HERBOLARIA MODULO I'],
      },
    ],
  },
  {
    platformName: 'CLINICA EN NATUROPATIA',
    title: { es: 'Clínica en naturopatía', en: 'Naturopathy clinic' },
    price: { es: '$220.00 USD', en: '$220.00 USD' },
    free: false,
    instructor: 'nestor',
    modules: 0,
    lessons: 0,
    description: {
      es: 'Clase de tipos de dolores.',
      en: 'A class on types of pain.',
    },
    note: {
      es: 'La ficha todavía no publica módulos ni lecciones.',
      en: 'The listing does not publish any modules or lessons yet.',
    },
    outline: [],
  },
  {
    platformName: 'INTRODUCCION AL REPERTORIO, HOMEOPATIA 1',
    title: {
      es: 'Introducción al repertorio, Homeopatía 1',
      en: 'Introduction to the repertory, Homeopathy 1',
    },
    price: { es: 'Gratis', en: 'Free' },
    free: true,
    instructor: 'nestor',
    modules: 1,
    lessons: 2,
    description: {
      es: 'Esta es la introducción para comprender e interpretar el libro repertorio de homeopatía.',
      en: 'This is the introduction to understanding and reading the homeopathy repertory.',
    },
    outline: [{ title: 'HOMEOPATIA 2', lessons: ['HOMEOPATIA 2', 'HOMEOPATIA 2'] }],
  },
  {
    platformName: 'HOMEOPATIA 1',
    title: { es: 'Homeopatía 1', en: 'Homeopathy 1' },
    price: { es: 'Gratis', en: 'Free' },
    free: true,
    instructor: 'nestor',
    modules: 2,
    lessons: 3,
    description: {
      es: 'Sin descripción publicada en la plataforma.',
      en: 'No description is published on the platform.',
    },
    outline: [
      { title: 'examen', lessons: ['HOMEOPATIA 1 EXAMEN'] },
      {
        title: 'VIDEO 1',
        lessons: ['COMO SE FABRICAN LOS REMEDIOS HOMEOPATICOS , BOIRON.', 'HOMEOPATIA 1 PRINCIPIOS.'],
      },
    ],
  },
  {
    platformName: 'HERBOLARIA 2',
    title: { es: 'Herbolaria 2', en: 'Herbal studies 2' },
    price: { es: 'Gratis', en: 'Free' },
    free: true,
    instructor: 'nestor',
    modules: 0,
    lessons: 0,
    description: {
      es: 'Sin descripción publicada en la plataforma.',
      en: 'No description is published on the platform.',
    },
    note: {
      es: 'La ficha todavía no publica módulos ni lecciones.',
      en: 'The listing does not publish any modules or lessons yet.',
    },
    outline: [],
  },
  {
    platformName: 'examen 1 herbolaria',
    title: { es: 'examen 1 herbolaria', en: 'examen 1 herbolaria' },
    price: { es: 'Gratis', en: 'Free' },
    free: true,
    instructor: 'nestor',
    modules: 1,
    lessons: 1,
    description: {
      es: 'Sin descripción publicada en la plataforma.',
      en: 'No description is published on the platform.',
    },
    outline: [{ title: 'examenes herbolaria', lessons: ['base de herbolaria'] }],
  },
];
