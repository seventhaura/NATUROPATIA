import type { Locale } from '../lib/paths';

export type Subject = {
  name: Record<Locale, string>;
  body: Record<Locale, string>;
  pending?: boolean;
};

export const subjects: Subject[] = [
  {
    name: { es: 'Herbología', en: 'Herbal studies' },
    body: {
      es: 'La herbología, o medicina herbal, es el sistema de curación más antiguo que se conoce. Desde la prehistoria el ser humano ha usado el poder medicinal de las plantas para una amplia variedad de dolencias, y todavía se estudian otras propiedades de ciertas plantas. Es el estudio y el uso de las hierbas con fines medicinales: reconoce sus propiedades y las aplica en el tratamiento de padecimientos y heridas, desde un raspón en la rodilla hasta una enfermedad crónica. Suele asociarse con la medicina tradicional porque tiene una larga historia y usa materiales de origen natural.',
      en: 'Herbal medicine is the oldest healing system we know. Since prehistory, people have used the medicinal power of plants for a wide range of complaints, and other properties of certain plants are still being studied. It is the study and use of herbs for medicinal purposes: it recognizes their properties and applies them to complaints and wounds, from a scraped knee to a chronic illness. It is usually linked with traditional medicine because it has a long history and uses materials of natural origin.',
    },
  },
  {
    name: { es: 'Iridología', en: 'Iridology' },
    body: {
      es: 'La iridología es una técnica para hacer un análisis del organismo. Define los desequilibrios del cuerpo cuando está en un proceso patológico y también cuando está restableciendo la salud, con los cambios de hábitos y de nutrición. Es una ciencia natural que va de la mano con nuestros tiempos: se va renovando y aparecen estructuras nuevas, porque nuevos desbalances se reflejan en el iris.',
      en: 'Iridology is a technique for reading the body. It maps imbalances while a pathological process is underway and also while health is being restored, along with changes in habits and nutrition. The institute describes it as a natural science that keeps pace with the present: it is renewed as new structures are found, because new imbalances show in the iris.',
    },
  },
  {
    name: { es: 'Homeopatía', en: 'Homeopathy' },
    body: {
      es: 'La homeopatía utiliza un método particular y ve al ser humano como un todo, de forma holística. Se basa en los estudios del Dr. Samuel Hahnemann, y se interesa por la individualidad, por la persona y por la forma de vivir un padecimiento.',
      en: 'Homeopathy uses a particular method and sees the person as a whole, in a holistic way. It is based on the studies of Dr. Samuel Hahnemann, and it is concerned with individuality, with the person, and with how someone lives through a complaint.',
    },
  },
  {
    name: { es: 'Nutrición', en: 'Nutrition' },
    body: {
      es: 'La nutrición es el trabajo que hace el organismo con la ingestión de alimentos. Su estudio abarca los procesos dentro del cuerpo: la digestión, la síntesis y la absorción de nutrientes, y después el catabolismo y el anabolismo.',
      en: 'Nutrition is the work the body does with the food it takes in. The study covers the processes inside the body: digestion, the synthesis and absorption of nutrients, and then catabolism and anabolism.',
    },
  },
  {
    name: { es: 'Anatomía', en: 'Anatomy' },
    body: {
      es: 'La anatomía estudia la estructura del cuerpo humano, sus órganos y tejidos. Va acompañada de la fisiología, que estudia las funciones de los órganos y de los sistemas del cuerpo.',
      en: 'Anatomy studies the structure of the human body, its organs and tissues. It is taught together with physiology, which studies the functions of the organs and systems of the body.',
    },
  },
  {
    name: { es: 'Reflexología', en: 'Reflexology' },
    body: {
      es: 'La reflexología es una terapia de masaje a distancia: al masajear la planta del pie se busca aliviar diferentes dolencias y lograr el equilibrio.',
      en: 'Reflexology is described as a distance massage: working the sole of the foot is used to ease different complaints and to seek balance.',
    },
  },
  {
    name: { es: 'Medicina china (TMCH)', en: 'Chinese medicine (TCM)' },
    body: {
      es: 'La medicina china es una de las bases de la naturopatía. Ofrece respuestas de análisis y de tratamiento, y relaciona cada proceso orgánico con lo que sucede alrededor.',
      en: 'Chinese medicine is one of the foundations of naturopathy at the institute. It offers ways of reading and treating, and it relates each organic process to what is happening around the person.',
    },
  },
  {
    name: { es: 'Tratamientos', en: 'Treatments' },
    body: {
      es: 'En esta materia se ven las maneras de tratar al cliente: cómo iniciar el primer encuentro, cómo analizarlo, qué vocabulario usar y qué terapia recomendar.',
      en: 'This subject covers how to work with a client: how to begin the first meeting, how to assess the person, what vocabulary to use, and which therapy to recommend.',
    },
  },
  {
    name: { es: 'Biomagnetismo', en: 'Biomagnetism' },
    body: {
      es: 'El par biomagnético busca estabilizar la energía que se bloquea por la nutrición, por afecciones o por las emociones. La terapia trata de ayudar de una forma simple.',
      en: 'The biomagnetic pair is used to steady energy that becomes blocked by nutrition, by illness, or by the emotions. The therapy aims to help in a simple way.',
    },
  },
  {
    name: { es: 'Auriculoterapia', en: 'Auriculotherapy' },
    body: {
      es: 'La auriculoterapia es una técnica refleja para corregir ciertos desequilibrios del organismo, colocando pequeños parches en la oreja.',
      en: 'Auriculotherapy is a reflex technique used to correct certain imbalances, by placing small patches on the ear.',
    },
  },
  {
    name: { es: 'Fisioneuroemoción', en: 'Fisioneuroemoción' },
    body: {
      es: 'La fisioneuroemoción es una terapia que se basa en el estudio de las emociones, las funciones y la personalidad de una persona.',
      en: 'Fisioneuroemoción is a therapy based on the study of a person’s emotions, functions, and personality.',
    },
  },
  {
    name: { es: 'Terapias', en: 'Therapies' },
    body: {
      es: 'Ventosas, barroterapia y técnicas para aliviar dolores.',
      en: 'Cupping, clay therapy, and techniques for easing pain.',
    },
  },
  {
    name: { es: 'Esencias florales', en: 'Flower essences' },
    body: {
      es: 'Sin descripción publicada. El instituto la nombra entre lo que se aprende, junto con herbología, iridología, nutrición, homeopatía, anatomía, reflexología, medicina china y tratamientos.',
      en: 'No description is published. The institute names it among what students learn, together with herbal studies, iridology, nutrition, homeopathy, anatomy, reflexology, Chinese medicine, and treatments.',
    },
    pending: true,
  },
];

export const scanner = {
  name: { es: 'Escáner bioquántico', en: 'Bioquantum scanner' },
  body: {
    es: 'Aprenda a usar la máquina bioquántica desde cero: cómo leer e interpretar el escáner.',
    en: 'Learn to use the bioquantum machine from the beginning: how to read and interpret the scan.',
  },
};
