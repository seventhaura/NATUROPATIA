export const address = {
  line: '8233 Windfern Rd',
  city: 'Houston, TX 77040',
  full: '8233 Windfern Rd, Houston, TX 77040',
  mapsEmbed:
    'https://maps.google.com/maps?q=8233%20Windfern%20Rd%2C%20Houston%2C%20TX%2077040&z=16&output=embed',
  mapsLink: 'https://maps.google.com/maps?q=8233+Windfern+Rd,+Houston,+TX+77040',
};

export const facebookUrl =
  'https://www.facebook.com/Cultura-Y-Bienestar-723977824378471/';

export const sabionetUrl =
  'https://centro-natural-de-integracion.sabionet.com/products';

export const infoSiteUrl = 'https://naturalintegra.us/principio';

export const doctors = {
  frania: {
    id: 'frania',
    name: 'Dra. Frania Parada',
    phoneDisplay: '(832) 398-2539',
    tel: '+18323982539',
    wa: '18323982539',
    email: 'franiaparada@hotmail.com',
  },
  nestor: {
    id: 'nestor',
    name: 'Dr. Néstor Lepe',
    phoneDisplay: '(832) 888-1448',
    tel: '+18328881448',
    wa: '18328881448',
    email: 'trovanestor1@hotmail.com',
  },
} as const;

export type DoctorId = keyof typeof doctors;

export const hours = [
  {
    days: { es: 'Lunes a viernes', en: 'Monday to Friday' },
    time: { es: '9:00 a. m. – 7:00 p. m.', en: '9:00 a.m. – 7:00 p.m.' },
  },
  {
    days: { es: 'Sábado y domingo', en: 'Saturday and Sunday' },
    time: { es: '8:00 a. m. – 6:00 p. m.', en: '8:00 a.m. – 6:00 p.m.' },
  },
] as const;

export const nestorBio = {
  es: 'Naturópata y maestro. Me gusta dar clases para la gente que desea cambiar su vida para mejor. En nuestro instituto formamos profesionales aptos para guiar a toda la gente que necesita ayuda en su bienestar.',
  en: 'Naturopath and teacher. I like to teach people who want to change their life for the better. At our institute we train professionals who can guide anyone who needs help with their wellbeing.',
} as const;
