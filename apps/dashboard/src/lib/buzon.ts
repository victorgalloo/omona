/**
 * Área 01 · generador de saludo de buzón de voz bilingüe + texto de llamada perdida (0 tokens).
 * Lógica pura, sin React ni red: plantillas fijas por giro, momento, orden de idiomas y promesa.
 * Lo usan el componente cliente (GeneradorBuzon) y los ejemplos renderizados en el servidor (SaludoBuzon).
 * Conteo SMS: alfabeto básico GSM 03.38 + tabla de extensión; límites de segmento según Twilio.
 */

export type Idioma = 'es' | 'en';
export type Giro = 'general' | 'construccion' | 'plomeria' | 'impuestos' | 'clinica' | 'legal' | 'inmobiliaria' | 'restaurante';
export type Momento = 'ocupado' | 'fuera' | 'finde';
export type Orden = 'en-es' | 'es-en' | 'es' | 'en';
export type Promesa = 'hora' | 'hoy' | 'siguiente';

export type DatosBuzon = {
  negocio: string;
  giro: Giro;
  momento: Momento;
  orden: Orden;
  promesa: Promesa;
  horario?: string;
  web?: string;
  textoDeVuelta: boolean;
  /** Texto propio en español de qué dejar, en lugar del que trae el giro (lo usa el ejemplo de la portada). */
  dejar?: { usted: string; tu: string };
};

type Opcion<K extends string> = { id: K; es: string; en: string };

type DefGiro = Opcion<Giro> & {
  /** Qué dejar en el buzón (español con «usted»). */
  dejarUsted: string;
  /** Qué mandar por texto (español con «tú», registro de SMS). */
  dejarTu: string;
  dejarEn: string;
  /** Aviso extra opcional (p. ej. 911). */
  avisoUsted?: string;
  avisoTu?: string;
  avisoEn?: string;
};

export const GIROS: readonly DefGiro[] = [
  {
    id: 'general',
    es: 'Otro giro: salón, jardinería, taller…',
    en: 'Other: salon, landscaping, auto shop…',
    dejarUsted: 'su nombre, su número y en qué le podemos ayudar',
    dejarTu: 'tu nombre y en qué te podemos ayudar',
    dejarEn: 'your name, your number and how we can help',
  },
  {
    id: 'construccion',
    es: 'Contratista, construcción o remodelación',
    en: 'Contractor, construction or remodeling',
    dejarUsted: 'su nombre, la dirección de la obra y qué trabajo necesita',
    dejarTu: 'tu nombre, la dirección de la obra y qué trabajo necesitas',
    dejarEn: 'your name, the job address and what work you need',
  },
  {
    id: 'plomeria',
    es: 'Plomería, aire acondicionado, calefacción o electricidad',
    en: 'Plumbing, heating and air, or electrical',
    dejarUsted: 'su dirección y qué está fallando',
    dejarTu: 'tu dirección y qué está fallando',
    dejarEn: 'your address and what you need fixed',
  },
  {
    id: 'impuestos',
    es: 'Impuestos y contabilidad',
    en: 'Taxes and accounting',
    dejarUsted: 'su nombre y si es declaración personal o de negocio',
    dejarTu: 'tu nombre y si es declaración personal o de negocio',
    dejarEn: 'your name and whether it is a personal or business return',
  },
  {
    id: 'clinica',
    es: 'Clínica o salud',
    en: 'Clinic or healthcare',
    dejarUsted: 'su nombre y fecha de nacimiento',
    dejarTu: 'tu nombre y fecha de nacimiento',
    dejarEn: 'your name and date of birth',
    avisoUsted: 'Si es una emergencia, cuelgue y marque 911.',
    avisoTu: 'Si es una emergencia, cuelga y marca 911.',
    avisoEn: 'If this is an emergency, hang up and dial 911.',
  },
  {
    id: 'legal',
    es: 'Abogados o inmigración',
    en: 'Law office or immigration',
    dejarUsted: 'su nombre y el tema',
    dejarTu: 'tu nombre y el tema',
    dejarEn: 'your name and the topic',
    avisoUsted: 'No deje detalles confidenciales en el mensaje.',
    avisoTu: 'No mandes detalles confidenciales por texto.',
    avisoEn: 'Please do not leave confidential details in the message.',
  },
  {
    id: 'inmobiliaria',
    es: 'Inmobiliaria',
    en: 'Real estate',
    dejarUsted: 'su nombre, la propiedad o zona que le interesa y si busca comprar, vender o rentar',
    dejarTu: 'tu nombre, la propiedad o zona que te interesa y si buscas comprar, vender o rentar',
    dejarEn: 'your name, the property or area you are interested in, and whether you are buying, selling or renting',
  },
  {
    id: 'restaurante',
    es: 'Restaurante o banquetes',
    en: 'Restaurant or catering',
    dejarUsted: 'la fecha, el número de personas y su nombre',
    dejarTu: 'la fecha, el número de personas y tu nombre',
    dejarEn: 'the date, the number of guests and your name',
  },
];

export const MOMENTOS: readonly Opcion<Momento>[] = [
  { id: 'ocupado', es: 'Estás abierto, pero ocupado', en: 'You’re open but busy' },
  { id: 'fuera', es: 'Ya cerraste', en: 'You’re closed for the day' },
  { id: 'finde', es: 'Fin de semana o día festivo', en: 'Weekend or holiday' },
];

export const ORDENES: readonly Opcion<Orden>[] = [
  { id: 'en-es', es: 'Inglés y luego español', en: 'English, then Spanish' },
  { id: 'es-en', es: 'Español y luego inglés', en: 'Spanish, then English' },
  { id: 'es', es: 'Solo español', en: 'Spanish only' },
  { id: 'en', es: 'Solo inglés', en: 'English only' },
];

export const PROMESAS: readonly Opcion<Promesa>[] = [
  { id: 'hora', es: 'En menos de 1 hora', en: 'Within 1 hour' },
  { id: 'hoy', es: 'Hoy mismo, en tu horario', en: 'Later today, during business hours' },
  { id: 'siguiente', es: 'El siguiente día hábil', en: 'The next business day' },
];

const RAZON: Record<Momento, Record<Idioma, string>> = {
  ocupado: {
    es: 'En este momento estamos atendiendo a otros clientes y no podemos contestar.',
    en: 'We are helping other customers right now and cannot take your call.',
  },
  fuera: {
    es: 'En este momento estamos fuera de horario.',
    en: 'We are closed right now.',
  },
  finde: {
    es: 'Hoy estamos cerrados por fin de semana o día festivo.',
    en: 'We are closed today.',
  },
};

const DEVOLVEMOS: Record<Promesa, Record<Idioma, string>> = {
  hora: { es: 'Le devolvemos la llamada en menos de 1 hora.', en: 'We will call you back within 1 hour.' },
  hoy: { es: 'Le devolvemos la llamada hoy mismo, en horario.', en: 'We will call you back later today during business hours.' },
  siguiente: { es: 'Le devolvemos la llamada el siguiente día hábil.', en: 'We will call you back the next business day.' },
};

export function ordenIdiomas(o: Orden): Idioma[] {
  if (o === 'en-es') return ['en', 'es'];
  if (o === 'es-en') return ['es', 'en'];
  return [o];
}

export function giroDe(id: Giro): DefGiro {
  return GIROS.find((g) => g.id === id) ?? GIROS[0];
}

function limpio(s?: string): string {
  return (s ?? '').replace(/\s+/g, ' ').trim();
}

/** El campo vacío llega como «[Business name]» o «[Nombre del negocio]»: cada idioma lleva el suyo. */
function nombreNegocio(n: string | undefined, l: Idioma): string {
  const v = limpio(n);
  if (/^\[(Business name|Nombre del negocio)\]$/.test(v)) return l === 'es' ? '[Nombre del negocio]' : '[Business name]';
  return v;
}

function sinPunto(s: string): string {
  return s.replace(/[.\s]+$/, '');
}

function guion(d: DatosBuzon, l: Idioma, puente: boolean, cierre: boolean): string {
  const g = giroDe(d.giro);
  const negocio = nombreNegocio(d.negocio, l);
  const horario = limpio(d.horario);
  const web = limpio(d.web);
  const es = l === 'es';
  const p: string[] = [];
  if (puente) p.push(es ? 'En español:' : 'In English:');
  p.push(es ? `Gracias por llamar a ${negocio}.` : `Thank you for calling ${negocio}.`);
  p.push(RAZON[d.momento][l]);
  if (horario) p.push(es ? `Nuestro horario es ${sinPunto(horario)}.` : `Our hours are ${sinPunto(horario)}.`);
  p.push(es ? `Por favor déjenos ${d.dejar?.usted ?? g.dejarUsted}.` : `Please leave ${g.dejarEn}.`);
  const aviso = es ? g.avisoUsted : g.avisoEn;
  if (aviso) p.push(aviso);
  p.push(DEVOLVEMOS[d.promesa][l]);
  if (d.textoDeVuelta)
    p.push(
      es
        ? 'Le mandamos un mensaje de texto en un momento para que nos escriba si prefiere.'
        : "We'll also send you a text right away in case you'd rather text.",
    );
  if (web) p.push(es ? `También puede visitarnos en ${sinPunto(web)}.` : `You can also visit us at ${sinPunto(web)}.`);
  if (cierre) p.push(es ? 'Que tenga buen día.' : 'Have a great day.');
  return p.join(' ');
}

/**
 * Guion del saludo por idioma. En orden bilingüe el segundo idioma empieza con «En español:» / «In English:»
 * y el cierre va solo al final de la grabación (para no alargarla).
 */
export function armarSaludo(d: DatosBuzon): { es?: string; en?: string; orden: Idioma[] } {
  const orden = ordenIdiomas(d.orden);
  const r: { es?: string; en?: string; orden: Idioma[] } = { orden };
  orden.forEach((l, i) => {
    r[l] = guion(d, l, i > 0, i === orden.length - 1);
  });
  return r;
}

function sms(d: DatosBuzon, l: Idioma, conStop: boolean): string {
  const g = giroDe(d.giro);
  const negocio = nombreNegocio(d.negocio, l);
  const es = l === 'es';
  const p: string[] = [];
  p.push(es ? `Hola, soy de ${negocio}. Vimos tu llamada perdida.` : `Hi, this is ${negocio}. Sorry we missed your call.`);
  p.push(es ? `Responde con ${d.dejar?.tu ?? g.dejarTu}.` : `Reply with ${g.dejarEn}.`);
  const aviso = es ? g.avisoTu : g.avisoEn;
  if (aviso) p.push(aviso);
  if (conStop) p.push(es ? 'Responde STOP para no recibir mensajes.' : 'Reply STOP to opt out.');
  return p.join(' ');
}

/**
 * SMS de llamada perdida. En bilingüe arma un solo SMS con ambos idiomas SOLO si cabe en 3 segmentos
 * (`bilingue`); si no, devuelve los dos por separado para que el dueño elija según el idioma del cliente.
 */
export function armarTexto(d: DatosBuzon): { es?: string; en?: string; bilingue?: string } {
  const orden = ordenIdiomas(d.orden);
  if (orden.length === 2) {
    const [a, b] = orden;
    const stop = a === 'es' ? 'Responde STOP para no recibir mensajes / Reply STOP to opt out.' : 'Reply STOP to opt out / Responde STOP para no recibir mensajes.';
    const junto = `${sms(d, a, false)}\n${sms(d, b, false)}\n${stop}`;
    if (codificacionSms(junto).segmentos <= 3) return { bilingue: junto };
  }
  const r: { es?: string; en?: string } = {};
  for (const l of orden) r[l] = sms(d, l, true);
  return r;
}

export function contarPalabras(t: string): number {
  return t.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

/** Segundos estimados a ~150 palabras por minuto. */
export function segundosEstimados(t: string): number {
  return Math.round((contarPalabras(t) / 150) * 60);
}

// Alfabeto básico GSM 03.38 (128 posiciones; ESC 0x1B no es un carácter imprimible y se omite).
const GSM_BASICO = new Set(
  Array.from(
    '@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !"#¤%&\'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà',
  ),
);
// Tabla de extensión: cada uno ocupa 2 septetos (ESC + carácter).
const GSM_EXT = new Set(Array.from('^{}\\[~]|€\f'));

export type CodificacionSms = {
  codificacion: 'GSM-7' | 'UCS-2';
  caracteres: number;
  segmentos: number;
  culpables: string[];
};

/** Codificación, caracteres y segmentos de un SMS (límites de Twilio: GSM-7 160/153, UCS-2 70/67). */
export function codificacionSms(t: string): CodificacionSms {
  const culpables: string[] = [];
  let septetos = 0;
  for (const c of Array.from(t)) {
    if (GSM_BASICO.has(c)) septetos += 1;
    else if (GSM_EXT.has(c)) septetos += 2;
    else if (!culpables.includes(c)) culpables.push(c);
  }
  if (culpables.length === 0) {
    const segmentos = septetos === 0 ? 0 : septetos <= 160 ? 1 : Math.ceil(septetos / 153);
    return { codificacion: 'GSM-7', caracteres: septetos, segmentos, culpables };
  }
  // UCS-2/UTF-16: un emoji fuera del plano básico ocupa 2 unidades.
  const unidades = t.length;
  const segmentos = unidades <= 70 ? 1 : Math.ceil(unidades / 67);
  return { codificacion: 'UCS-2', caracteres: unidades, segmentos, culpables };
}

const REEMPLAZOS: Record<string, string> = {
  á: 'a',
  í: 'i',
  ó: 'o',
  ú: 'u',
  Á: 'A',
  Í: 'I',
  Ó: 'O',
  Ú: 'U',
  '“': '"',
  '”': '"',
  '‘': "'",
  '’': "'",
  '—': '-',
  '–': '-',
};

/** Quita solo lo que fuerza UCS-2 en un SMS en español; deja é ñ ü ¿ ¡ (son GSM-7). */
export function sinAcentosSms(t: string): string {
  return t.replace(/[áíóúÁÍÓÚ“”‘’—–]/g, (c) => REEMPLAZOS[c] ?? c);
}
