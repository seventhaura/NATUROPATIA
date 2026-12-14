import type { Locale } from '../lib/paths';

export const profiles = {
  nestor: {
    role: { es: 'Naturópata y maestro', en: 'Naturopath and teacher' },
    bio: {
      es: 'El Dr. Néstor Lepe enseña naturopatía en Houston con una calma que se nota en el aula. Une la anatomía con la iridología, la homeopatía y el cuidado de la persona completa: hábitos, alimentación y estado emocional. Le importa que el estudiante aprenda a escuchar, a leer lo que el cuerpo muestra y a proponer un camino natural sin prisa. En los cursos en línea imparte iridología, anatomía, clínica, homeopatía y herbolaria, y deja Herbolaria 1 en manos de la Dra. Frania Parada.',
      en: 'Dr. Néstor Lepe teaches naturopathy in Houston with a calm that shows in the classroom. He joins anatomy with iridology, homeopathy, and care for the whole person: habits, food, and emotional state. He wants each student to learn how to listen, how to read what the body shows, and how to suggest a natural path without rushing. Online, he teaches iridology, anatomy, clinical work, homeopathy, and herbal studies, and he leaves Herbal studies 1 with Dra. Frania Parada.',
    },
    credentials: {
      es: [
        'Formación en naturopatía holística y medicina herbal',
        'Estudios aplicados de iridología y del repertorio homeopático',
        'Preparación en anatomía y fisiología para la carrera de naturopatía',
        'Práctica docente en el Instituto Internacional de Naturopatía, Houston',
        'Instructor de siete de los ocho cursos en línea del instituto',
      ],
      en: [
        'Training in holistic naturopathy and herbal medicine',
        'Applied study of iridology and the homeopathic repertory',
        'Preparation in anatomy and physiology for the naturopathy program',
        'Teaching practice at the International Institute of Naturopathy, Houston',
        'Instructor of seven of the institute’s eight online courses',
      ],
    },
  },
  frania: {
    role: { es: 'Instructora de Herbolaria 1', en: 'Teacher of Herbal studies 1' },
    bio: {
      es: 'La Dra. Frania Parada enseña Herbolaria 1 y acompaña a quien quiere usar las plantas con criterio. En clase se detiene en los componentes de cada hierba y en cómo elegir una según el caso, con un lenguaje claro y cercano. Comparte el aula de Houston con el Dr. Lepe y cuida que el estudiante mire también el ánimo de la persona, no solo el síntoma. Quien pide cita con ella encuentra la misma paciencia que pone en la enseñanza.',
      en: 'Dra. Frania Parada teaches Herbal studies 1 and walks with anyone who wants to use plants with care. In class she stays with the components of each herb and with how to choose one for the case at hand, in plain, warm language. She shares the Houston classroom with Dr. Lepe and asks students to notice a person’s mood, not only the symptom. A visit with her has the same patience she brings to teaching.',
    },
    credentials: {
      es: [
        'Instructora de Herbolaria 1 en la plataforma del instituto',
        'Formación en herbología: componentes de las plantas y recomendación según el caso',
        'Estudios del enfoque holístico de mente, cuerpo y espíritu que enseña el instituto',
        'Acompañamiento en las clases presenciales de Houston',
      ],
      en: [
        'Instructor of Herbal studies 1 on the institute’s course platform',
        'Training in herbal studies: plant constituents and recommendations by case',
        'Study of the mind, body, and spirit approach the institute teaches',
        'Teaching alongside the in-person classes in Houston',
      ],
    },
  },
} as const;

export function profileText(who: 'nestor' | 'frania', field: 'role' | 'bio', locale: Locale) {
  return profiles[who][field][locale];
}
