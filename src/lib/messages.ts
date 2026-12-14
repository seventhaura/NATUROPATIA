import { doctors, type DoctorId } from '../data/contact';

export type ReachLang = 'es' | 'en';

type Fields = Record<string, string>;

export type ReachLink = {
  href: string;
  label: string;
  style: 'btn-wa' | 'btn-line';
};

export type ReachPayload = {
  title: string;
  explain: string;
  body: string;
  links: ReachLink[];
};

function text(value: FormDataEntryValue | string | undefined) {
  return String(value ?? '').trim();
}

function prettyDate(iso: string, lang: ReachLang) {
  if (!iso) return lang === 'en' ? 'Not given' : 'No indicada';
  const [year, month, day] = iso.split('-');
  if (!year || !month || !day) return iso;
  return `${day}/${month}/${year}`;
}

function selectedDoctors(value: string): DoctorId[] {
  if (value === 'frania') return ['frania'];
  if (value === 'nestor') return ['nestor'];
  return ['nestor', 'frania'];
}

function mailto(emails: string[], subject: string, body: string) {
  return `mailto:${emails.join(',')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function wa(phone: string, body: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(body)}`;
}

export function buildPayload(lang: ReachLang, kind: string, raw: Fields): ReachPayload {
  const en = lang === 'en';
  const name = text(raw.name);
  const phone = text(raw.phone);
  const email = text(raw.email);
  const message = text(raw.message);
  const people = selectedDoctors(text(raw.doctor) || 'either');
  const emails = people.map((id) => doctors[id].email);
  const lines: string[] = [];

  let subject = '';

  if (kind === 'cita') {
    subject = en ? `Appointment request — ${name}` : `Solicitud de cita — ${name}`;
    const who = people.map((id) => doctors[id].name).join(en ? ' or ' : ' o ');
    lines.push(en ? `Hello, I am ${name}.` : `Hola, soy ${name}.`);
    lines.push(en ? `I would like an appointment with ${who}.` : `Quisiera una cita con ${who}.`);
    lines.push(`${en ? 'Service' : 'Servicio'}: ${text(raw.service)}`);
    lines.push(`${en ? 'Preferred date' : 'Fecha preferida'}: ${prettyDate(text(raw.date), lang)}`);
    lines.push(`${en ? 'Preferred time' : 'Hora preferida'}: ${text(raw.time) || (en ? 'Not given' : 'No indicada')}`);
  } else if (kind === 'clase') {
    subject = en ? `In-person class — ${name}` : `Clase presencial — ${name}`;
    lines.push(en ? `Hello, I am ${name}.` : `Hola, soy ${name}.`);
    lines.push(
      en
        ? 'I would like a place in the in-person classes.'
        : 'Quisiera un lugar en las clases presenciales.',
    );
    lines.push(`${en ? 'City' : 'Ciudad'}: ${text(raw.city)}`);
    lines.push(`${en ? 'Interest' : 'Interés'}: ${text(raw.interest)}`);
  } else if (kind === 'pedido') {
    subject = en ? `Sample product inquiry — ${name}` : `Consulta de producto de muestra — ${name}`;
    lines.push(en ? `Hello, I am ${name}.` : `Hola, soy ${name}.`);
    lines.push(
      en
        ? `I am asking about this SAMPLE item (it is not a published product): ${text(raw.product)}`
        : `Consulto por este artículo de MUESTRA (no es un producto publicado): ${text(raw.product)}`,
    );
    lines.push(`${en ? 'Quantity' : 'Cantidad'}: ${text(raw.qty) || '1'}`);
  } else {
    subject = en ? `Message from the website — ${name}` : `Mensaje del sitio — ${name}`;
    lines.push(en ? `Hello, I am ${name}.` : `Hola, soy ${name}.`);
  }

  lines.push(`${en ? 'Phone' : 'Teléfono'}: ${phone}`);
  if (email) lines.push(`${en ? 'Email' : 'Correo'}: ${email}`);
  if (message) lines.push(`${en ? 'Note' : 'Nota'}: ${message}`);
  lines.push(
    en
      ? 'Sent from the institute website. Nothing is delivered until I press Send in WhatsApp or in my email app.'
      : 'Enviado desde el sitio del instituto. No llega a la clínica hasta que yo pulse Enviar en WhatsApp o en el correo.',
  );

  const body = lines.join('\n');
  const dest = people
    .map((id) => `${doctors[id].name} · ${doctors[id].phoneDisplay} · ${doctors[id].email}`)
    .join('\n');

  const title = en ? 'Your message is ready' : 'Su mensaje está listo';
  const explain = en
    ? `Nothing has been sent yet. Press one of the buttons and then press Send in that app.\n\nIt will go to:\n${dest}\n\nWhatsApp opens a chat to the published phone number. If that number does not use WhatsApp, use email.`
    : `Todavía no se ha enviado nada. Pulse un botón y después pulse Enviar en esa aplicación.\n\nLlegará a:\n${dest}\n\nWhatsApp abre un chat al número publicado. Si ese número no tiene WhatsApp, use el correo.`;

  const links: ReachLink[] = people.map((id) => ({
    href: wa(doctors[id].wa, body),
    label: en ? `Open WhatsApp · ${doctors[id].name}` : `Abrir WhatsApp · ${doctors[id].name}`,
    style: 'btn-wa',
  }));
  links.push({
    href: mailto(emails, subject, body),
    label: en ? 'Open email' : 'Abrir correo',
    style: 'btn-line',
  });

  return { title, explain, body, links };
}
