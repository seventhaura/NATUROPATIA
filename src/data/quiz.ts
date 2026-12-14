export type QuizQuestion = {
  id: string;
  prompt: { es: string; en: string };
  options: { value: string; es: string; en: string }[];
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: {
      es: 'La naturopatía se basa principalmente en el principio de que el cuerpo tiene una fuerza vital de autocuración.',
      en: 'Naturopathy is based mainly on the principle that the body has a vital self-healing force.',
    },
    options: [
      { value: 'true', es: 'Verdadero', en: 'True' },
      { value: 'false', es: 'Falso', en: 'False' },
    ],
  },
  {
    id: 'q2',
    prompt: {
      es: '¿Cuál de los siguientes es uno de los principios fundamentales de la naturopatía?',
      en: 'Which of the following is one of the basic principles of naturopathy?',
    },
    options: [
      { value: 'a', es: 'Primero no hacer daño (Primum non nocere)', en: 'First, do no harm (Primum non nocere)' },
      { value: 'b', es: 'Usar siempre la mayor cantidad de medicamentos posible', en: 'Always use as many medicines as possible' },
      { value: 'c', es: 'Ignorar la causa raíz de la enfermedad', en: 'Ignore the root cause of illness' },
      { value: 'd', es: 'Tratar solo los síntomas', en: 'Treat only the symptoms' },
    ],
  },
  {
    id: 'q3',
    prompt: {
      es: 'El “terreno” del paciente se refiere a:',
      en: 'The patient’s “terrain” refers to:',
    },
    options: [
      { value: 'a', es: 'El lugar donde vive', en: 'The place where they live' },
      { value: 'b', es: 'El estado interno y la vitalidad del organismo', en: 'The inner state and vitality of the body' },
      { value: 'c', es: 'Solo su peso corporal', en: 'Only their body weight' },
      { value: 'd', es: 'Su historial de cirugías', en: 'Their surgical history' },
    ],
  },
  {
    id: 'q4',
    prompt: {
      es: 'Las plantas medicinales nunca deben combinarse entre sí.',
      en: 'Medicinal plants should never be combined with each other.',
    },
    options: [
      { value: 'true', es: 'Verdadero', en: 'True' },
      { value: 'false', es: 'Falso', en: 'False' },
    ],
  },
  {
    id: 'q5',
    prompt: {
      es: '¿Qué órgano se considera central en la mayoría de los protocolos de desintoxicación natural?',
      en: 'Which organ is considered central in most natural detoxification protocols?',
    },
    options: [
      { value: 'a', es: 'El bazo', en: 'The spleen' },
      { value: 'b', es: 'El hígado', en: 'The liver' },
      { value: 'c', es: 'La vesícula biliar únicamente', en: 'Only the gallbladder' },
      { value: 'd', es: 'Los pulmones', en: 'The lungs' },
    ],
  },
  {
    id: 'q6',
    prompt: {
      es: 'La alimentación consciente en naturopatía se enfoca solo en contar calorías.',
      en: 'Mindful eating in naturopathy is only about counting calories.',
    },
    options: [
      { value: 'true', es: 'Verdadero', en: 'True' },
      { value: 'false', es: 'Falso', en: 'False' },
    ],
  },
  {
    id: 'q7',
    prompt: {
      es: '¿Cuál es una característica importante de las plantas adaptógenas?',
      en: 'Which is an important trait of adaptogenic plants?',
    },
    options: [
      { value: 'a', es: 'Ayudan al cuerpo a adaptarse al estrés', en: 'They help the body adapt to stress' },
      { value: 'b', es: 'Solo se usan para dormir', en: 'They are only used for sleep' },
      { value: 'c', es: 'Son tóxicas en dosis bajas', en: 'They are toxic at low doses' },
      { value: 'd', es: 'No tienen ningún efecto sobre el sistema nervioso', en: 'They have no effect on the nervous system' },
    ],
  },
  {
    id: 'q8',
    prompt: {
      es: 'En naturopatía se busca siempre eliminar la causa raíz en lugar de solo aliviar síntomas.',
      en: 'Naturopathy aims to address the root cause rather than only ease symptoms.',
    },
    options: [
      { value: 'true', es: 'Verdadero', en: 'True' },
      { value: 'false', es: 'Falso', en: 'False' },
    ],
  },
  {
    id: 'q9',
    prompt: {
      es: '¿Qué práctica es comúnmente recomendada para apoyar la eliminación a través de la piel?',
      en: 'Which practice is commonly recommended to support elimination through the skin?',
    },
    options: [
      { value: 'a', es: 'Saunas y baños de contraste', en: 'Saunas and contrast baths' },
      { value: 'b', es: 'Comer solo alimentos crudos', en: 'Eating only raw food' },
      { value: 'c', es: 'Evitar completamente el agua', en: 'Avoiding water completely' },
      { value: 'd', es: 'Dormir menos horas', en: 'Sleeping fewer hours' },
    ],
  },
  {
    id: 'q10',
    prompt: {
      es: 'El objetivo principal de este curso es que el estudiante pueda recetar medicamentos de síntesis.',
      en: 'The main goal of this course is for the student to prescribe synthetic drugs.',
    },
    options: [
      { value: 'true', es: 'Verdadero', en: 'True' },
      { value: 'false', es: 'Falso', en: 'False' },
    ],
  },
];
