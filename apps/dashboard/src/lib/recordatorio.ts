/**
 * Mensaje de confirmación y recordatorio de cita (0 llamadas a IA).
 * Lógica pura, sin React ni red: plantillas fijas por giro, momento, canal y orden de idiomas.
 * Lo usan el componente cliente (GeneradorRecordatorio) y los ejemplos renderizados en el servidor (RecordatorioCita).
 * El conteo de SMS y el orden de idiomas vienen de lib/buzon.ts.
 */

import { ordenIdiomas, type Idioma, type Orden } from './buzon';

export type Giro = 'general' | 'clinica' | 'salon' | 'taller' | 'domicilio' | 'impuestos' | 'legal' | 'inmobiliaria';
export type Momento = 'confirmacion' | 'dia-antes' | 'mismo-dia' | 'no-llego' | 'politica';
export type Canal = 'sms' | 'whatsapp' | 'correo';

export type DatosRecordatorio = {
  negocio: string;
  giro: Giro;
  momento: Momento;
  canal: Canal;
  orden: Orden;
  /** Nombre del cliente; vacío = saludo sin nombre. */
  cliente?: string;
  /** Texto libre: «martes 9 de diciembre» / «Tuesday, Dec 9». Vacío = «mañana»/«hoy» según el momento. */
  fecha?: string;
  /** Fecha para la versión en inglés; vacío = se usa `fecha`. */
  fechaEn?: string;
  hora?: string;
  direccion?: string;
  telefono?: string;
  /** Horas de aviso para cancelar (política). Por defecto 24. */
  horasAviso?: number;
  /** Cuota por no presentarse (política), p. ej. «25» o «$25». */
  cuota?: string;
};

export type Mensaje = { es?: string; en?: string; bilingue?: string; asuntoEs?: string; asuntoEn?: string };

type Opcion<K extends string> = { id: K; es: string; en: string };

type DefGiro = Opcion<Giro> & {
  /** Español de «usted» (true) o de «tú» (false). */
  usted: boolean;
  /** Sustantivo de la cita; los tres que se usan en español son femeninos (cita, visita, consulta). */
  citaEs: string;
  citaEn: string;
  traerEs?: string;
  traerEn?: string;
  dirEs: string;
  dirEn: string;
  /** El negocio va a la casa del cliente (cambia «le esperamos» por «le visitamos»). */
  vamos?: boolean;
};

export const GIROS: readonly DefGiro[] = [
  {
    id: 'general',
    es: 'General / otro giro',
    en: 'General / other',
    usted: false,
    citaEs: 'cita',
    citaEn: 'appointment',
    dirEs: 'Dirección',
    dirEn: 'Address',
  },
  {
    id: 'clinica',
    es: 'Clínica, dental o terapia',
    en: 'Clinic, dental or therapy',
    usted: true,
    citaEs: 'cita',
    citaEn: 'appointment',
    traerEs: 'Traiga su identificación y su tarjeta del seguro.',
    traerEn: 'Please bring your ID and insurance card.',
    dirEs: 'Dirección',
    dirEn: 'Address',
  },
  {
    id: 'salon',
    es: 'Salón, barbería o spa',
    en: 'Salon, barbershop or spa',
    usted: false,
    citaEs: 'cita',
    citaEn: 'appointment',
    traerEs: 'Te pedimos llegar 5 minutos antes.',
    traerEn: 'Please arrive 5 minutes early.',
    dirEs: 'Dirección',
    dirEn: 'Address',
  },
  {
    id: 'taller',
    es: 'Taller mecánico',
    en: 'Auto repair shop',
    usted: false,
    citaEs: 'cita',
    citaEn: 'appointment',
    traerEs: 'Trae las llaves y la tarjeta de circulación.',
    traerEn: 'Please bring your keys and registration.',
    dirEs: 'Dirección del taller',
    dirEn: 'Shop address',
  },
  {
    id: 'domicilio',
    es: 'Plomería, aire acondicionado o limpieza (visita a domicilio)',
    en: 'Plumbing, HVAC or cleaning (home visit)',
    usted: false,
    citaEs: 'visita',
    citaEn: 'visit',
    traerEs: 'Te pedimos que haya un adulto en casa y paso libre a la zona de trabajo.',
    traerEn: 'Please have an adult at home and clear access to the work area.',
    dirEs: 'Dirección de la visita',
    dirEn: 'Visit address',
    vamos: true,
  },
  {
    id: 'impuestos',
    es: 'Contador o preparador de impuestos',
    en: 'Accountant or tax preparer',
    usted: true,
    citaEs: 'cita',
    citaEn: 'appointment',
    traerEs: 'Traiga sus formas W-2 y 1099 y su identificación.',
    traerEn: 'Please bring your W-2s, 1099s and ID.',
    dirEs: 'Dirección',
    dirEn: 'Address',
  },
  {
    id: 'legal',
    es: 'Abogado o consultoría',
    en: 'Lawyer or consulting',
    usted: true,
    citaEs: 'consulta',
    citaEn: 'consultation',
    traerEs: 'Traiga los papeles de su caso.',
    traerEn: 'Please bring any papers about your case.',
    dirEs: 'Dirección',
    dirEn: 'Address',
  },
  {
    id: 'inmobiliaria',
    es: 'Inmobiliaria (visita a una propiedad)',
    en: 'Real estate (property showing)',
    usted: true,
    citaEs: 'visita',
    citaEn: 'showing',
    traerEs: 'Traiga una identificación oficial.',
    traerEn: 'Please bring a photo ID.',
    dirEs: 'Dirección de la propiedad',
    dirEn: 'Property address',
  },
];

export const MOMENTOS: readonly Opcion<Momento>[] = [
  { id: 'confirmacion', es: 'Confirmación (al agendar)', en: 'Confirmation (at booking)' },
  { id: 'dia-antes', es: 'Recordatorio un día antes', en: 'Reminder one day before' },
  { id: 'mismo-dia', es: 'Recordatorio 2 horas antes', en: 'Reminder 2 hours before' },
  { id: 'no-llego', es: 'No llegó (ofrecer otro horario)', en: 'No-show (offer a new time)' },
  { id: 'politica', es: 'Política de cancelación y de no presentarse', en: 'Cancellation and no-show policy' },
];

export const CANALES: readonly Opcion<Canal>[] = [
  { id: 'sms', es: 'SMS (mensaje de texto)', en: 'Text message (SMS)' },
  { id: 'whatsapp', es: 'WhatsApp', en: 'WhatsApp' },
  { id: 'correo', es: 'Correo', en: 'Email' },
];

/** Cuándo mandar cada momento y para qué. */
export const CUANDO: readonly { momento: Momento; es: { cuando: string; para: string }; en: { cuando: string; para: string } }[] = [
  {
    momento: 'confirmacion',
    es: { cuando: 'Al agendar', para: 'Que el cliente tenga por escrito la fecha, la hora y el lugar.' },
    en: { cuando: 'At booking', para: 'The client has the date, time and place in writing.' },
  },
  {
    momento: 'dia-antes',
    es: { cuando: 'Un día antes', para: 'Que confirme o cambie a tiempo, y puedas dar el horario a otra persona.' },
    en: { cuando: 'One day before', para: 'They confirm or reschedule in time, so you can give the slot to someone else.' },
  },
  {
    momento: 'mismo-dia',
    es: { cuando: '2 horas antes', para: 'Que salga a tiempo y no se le olvide.' },
    en: { cuando: '2 hours before', para: 'They leave on time and do not forget.' },
  },
  {
    momento: 'no-llego',
    es: { cuando: 'El mismo día, si no llegó', para: 'Recuperar la cita sin regañar a nadie.' },
    en: { cuando: 'Same day, if they did not show', para: 'Win the appointment back without blaming anyone.' },
  },
  {
    momento: 'politica',
    es: { cuando: 'Al agendar, junto con la confirmación', para: 'Que conozca la regla antes de faltar, no después.' },
    en: { cuando: 'At booking, with the confirmation', para: 'They know the rule before missing, not after.' },
  },
];

export function giroDe(id: Giro): DefGiro {
  return GIROS.find((g) => g.id === id) ?? GIROS[0];
}

function limpio(s?: string): string {
  return (s ?? '').replace(/\s+/g, ' ').trim();
}

function sinPunto(s: string): string {
  return s.replace(/[.\s]+$/, '');
}

function campo(s?: string): string {
  return sinPunto(limpio(s));
}

function mayuscula(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** El campo vacío llega como «[Business name]» o «[Nombre del negocio]»: cada idioma lleva el suyo. */
function nombreNegocio(n: string | undefined, l: Idioma): string {
  const v = limpio(n);
  if (!v || /^\[(Business name|Nombre del negocio)\]$/.test(v)) return l === 'es' ? '[Nombre del negocio]' : '[Business name]';
  return v;
}

function horasDe(h?: number): number {
  return typeof h === 'number' && Number.isFinite(h) && h > 0 ? Math.round(h) : 24;
}

/** «25» → «$25»; si el dueño ya escribió la moneda, se respeta. */
function cuotaDe(c?: string): string {
  const v = campo(c);
  if (!v) return '';
  return /^\d/.test(v) ? `$${v}` : v;
}

/** Fecha en español con artículo: «el martes 9 de diciembre», «mañana», «hoy». */
function fechaEs(f: string, porDefecto: string): string {
  const v = f.replace(/^el\s+/i, '');
  if (!v) return porDefecto;
  if (/^(hoy|mañana|pasado mañana)$/i.test(v)) return v.toLowerCase();
  return `el ${v}`;
}

/** Hora en español: «a las 10:00», «a la 1:30 pm». */
function horaEs(h: string): string {
  const v = h.replace(/^a\s+las?\s+/i, '');
  if (!v) return '';
  return /^0?1(\D|$)/.test(v) ? `a la ${v}` : `a las ${v}`;
}

function fechaEn(f: string, porDefecto: string): string {
  const v = f.replace(/^on\s+/i, '');
  if (!v) return porDefecto;
  if (/^(today|tomorrow)$/i.test(v)) return v.toLowerCase();
  return v;
}

function horaEn(h: string): string {
  return h.replace(/^at\s+/i, '');
}

type Ctx = {
  d: DatosRecordatorio;
  g: DefGiro;
  negocio: string;
  cliente: string;
  fecha: string;
  hora: string;
  dir: string;
  tel: string;
};

function ctx(d: DatosRecordatorio, l: Idioma): Ctx {
  const fEs = campo(d.fecha);
  const fEn = campo(d.fechaEn) || fEs;
  return {
    d,
    g: giroDe(d.giro),
    negocio: nombreNegocio(d.negocio, l),
    cliente: campo(d.cliente),
    fecha: l === 'es' ? fEs : fEn,
    hora: campo(d.hora),
    dir: campo(d.direccion),
    tel: campo(d.telefono),
  };
}

/** Fecha por defecto según el momento (la confirmación no la necesita). */
function defectoFecha(m: Momento, l: Idioma): string {
  if (m === 'dia-antes') return l === 'es' ? 'mañana' : 'tomorrow';
  if (m === 'mismo-dia' || m === 'no-llego') return l === 'es' ? 'hoy' : 'today';
  return '';
}

/** «el martes 9 de diciembre a las 10:00» / «mañana a las 10:00» / «a las 10:00» / «». */
function cuandoEs(c: Ctx): string {
  return [fechaEs(c.fecha, defectoFecha(c.d.momento, 'es')), horaEs(c.hora)].filter(Boolean).join(' ');
}

/** «Tuesday, Dec 9 at 10:00 AM» / «tomorrow at 10:00 AM» / «at 10:00 AM» / «». */
function cuandoEn(c: Ctx, sinFecha: 'at' | 'for'): string {
  const f = fechaEn(c.fecha, defectoFecha(c.d.momento, 'en'));
  const h = horaEn(c.hora);
  if (f && h) return `${f} at ${h}`;
  if (f) return f;
  if (h) return `${sinFecha} ${h}`;
  return '';
}

function politicaEs(c: Ctx): string {
  const u = c.g.usted;
  const h = horasDe(c.d.horasAviso);
  const horas = h === 1 ? '1 hora' : `${h} horas`;
  const cuota = cuotaDe(c.d.cuota);
  const p = [u ? `Si no puede venir, avísenos con ${horas} de anticipación.` : `Si no puedes venir, avísanos con ${horas} de anticipación.`];
  if (cuota) p.push(u ? `Si no llega y no avisa, se cobra una cuota de ${cuota}.` : `Si no llegas y no avisas, se cobra una cuota de ${cuota}.`);
  else p.push('Así le damos ese horario a otra persona.');
  return p.join(' ');
}

function politicaEn(c: Ctx): string {
  const h = horasDe(c.d.horasAviso);
  const horas = h === 1 ? '1 hour' : `${h} hours`;
  const cuota = cuotaDe(c.d.cuota);
  const p = [`If you can't make it, please let us know ${horas} in advance.`];
  if (cuota) p.push(`If you don't show up and don't let us know, there is a ${cuota} no-show fee.`);
  else p.push('That way we can offer the time to someone else.');
  return p.join(' ');
}

/** Frase central de cada momento (sin saludo ni cierre). */
function nucleoEs(c: Ctx): string[] {
  const { g } = c;
  const u = g.usted;
  const su = u ? 'su' : 'tu';
  const cu = cuandoEs(c);
  switch (c.d.momento) {
    case 'confirmacion':
      return [`${u ? 'Su' : 'Tu'} ${g.citaEs} quedó apartada${cu ? ` ${cu}` : ''}.`];
    case 'dia-antes':
      return [`${u ? 'Le recordamos' : 'Te recordamos'} que ${su} ${g.citaEs} es ${cu}.`];
    case 'mismo-dia':
      if (g.vamos) return [`${u ? 'Le visitamos' : 'Te visitamos'} ${cu}.`];
      return [`${u ? 'Le esperamos' : 'Te esperamos'} ${cu}.`];
    case 'no-llego':
      if (g.vamos)
        return [u ? `Pasamos ${cu} y no pudimos encontrarle.` : `Pasamos ${cu} y no pudimos encontrarte.`, u ? '¿Le busco otro horario?' : '¿Te busco otro horario?'];
      return [u ? `Le esperamos ${cu} y no pudimos verle.` : `Te esperamos ${cu} y no pudimos verte.`, u ? '¿Le busco otro horario?' : '¿Te busco otro horario?'];
    case 'politica':
      return [politicaEs(c)];
  }
}

function nucleoEn(c: Ctx): string[] {
  const { g } = c;
  switch (c.d.momento) {
    case 'confirmacion': {
      const cu = cuandoEn(c, 'for');
      return [`Your ${g.citaEn} is booked${cu ? ` ${cu.startsWith('for ') ? cu : `for ${cu}`}` : ''}.`];
    }
    case 'dia-antes':
      return [`Reminder: your ${g.citaEn} is ${cuandoEn(c, 'at')}.`];
    case 'mismo-dia':
      if (g.vamos) return [`We'll be at your place ${cuandoEn(c, 'at')}.`];
      return [`See you ${cuandoEn(c, 'at')}.`];
    case 'no-llego':
      if (g.vamos) return [`We came by ${cuandoEn(c, 'at')} and couldn't reach you.`, 'Can we find you another time?'];
      return [`We expected you ${cuandoEn(c, 'at')} and missed you.`, 'Can we find you another time?'];
    case 'politica':
      return [politicaEn(c)];
  }
}

function conDireccion(m: Momento): boolean {
  return m === 'confirmacion' || m === 'dia-antes' || m === 'mismo-dia';
}

function conTraer(m: Momento): boolean {
  return m === 'confirmacion' || m === 'dia-antes';
}

/** Línea de respuesta para SMS y WhatsApp. */
function respuestaEs(c: Ctx): string {
  const u = c.g.usted;
  const wa = c.d.canal === 'whatsapp';
  switch (c.d.momento) {
    case 'confirmacion':
    case 'dia-antes':
      if (wa) return u ? 'Respóndanos con un 1 para confirmar o un 2 para cambiar.' : 'Respóndenos con un 1 para confirmar o un 2 para cambiar.';
      return u ? 'Responda 1 para confirmar o 2 para cambiar.' : 'Responde 1 para confirmar o 2 para cambiar.';
    case 'mismo-dia':
      if (wa) return u ? 'Si se le complica, avísenos por aquí y le damos otro horario.' : 'Si se te complica, avísanos por aquí y te damos otro horario.';
      return u ? 'Si se le complica, responda 2 y le damos otro horario.' : 'Si se te complica, responde 2 y te damos otro horario.';
    default:
      return '';
  }
}

function respuestaEn(c: Ctx): string {
  const wa = c.d.canal === 'whatsapp';
  switch (c.d.momento) {
    case 'confirmacion':
    case 'dia-antes':
      return 'Reply 1 to confirm or 2 to reschedule.';
    case 'mismo-dia':
      return wa ? "If something comes up, reply here and we'll find you another time." : "If something comes up, reply 2 and we'll find you another time.";
    default:
      return '';
  }
}

function telefonoEs(c: Ctx): string {
  if (!c.tel || c.d.momento === 'politica' || c.d.momento === 'mismo-dia') return '';
  return c.g.usted ? `¿Dudas? Llámenos al ${c.tel}.` : `¿Dudas? Llámanos al ${c.tel}.`;
}

function telefonoEn(c: Ctx): string {
  if (!c.tel || c.d.momento === 'politica' || c.d.momento === 'mismo-dia') return '';
  return `Questions? Call us at ${c.tel}.`;
}

/** SMS o WhatsApp: un solo bloque, frases cortas. */
function corto(d: DatosRecordatorio, l: Idioma): string {
  const c = ctx(d, l);
  const es = l === 'es';
  const u = c.g.usted;
  const p: string[] = [];
  if (es) p.push(c.cliente ? `Hola, ${c.cliente}. ${u ? 'Le' : 'Te'} escribimos de ${c.negocio}.` : `Hola, ${u ? 'le' : 'te'} escribimos de ${c.negocio}.`);
  else p.push(c.cliente ? `Hi ${c.cliente}, this is ${c.negocio}.` : `Hi, this is ${c.negocio}.`);
  p.push(...(es ? nucleoEs(c) : nucleoEn(c)));
  if (c.dir && conDireccion(d.momento)) p.push(`${es ? c.g.dirEs : c.g.dirEn}: ${c.dir}.`);
  const traer = es ? c.g.traerEs : c.g.traerEn;
  if (traer && conTraer(d.momento)) p.push(traer);
  const r = es ? respuestaEs(c) : respuestaEn(c);
  if (r) p.push(r);
  const t = es ? telefonoEs(c) : telefonoEn(c);
  if (t) p.push(t);
  if (d.canal === 'sms') p.push(es ? (u ? 'Responda STOP para darse de baja.' : 'Responde STOP para darte de baja.') : 'Reply STOP to opt out.');
  return p.join(' ');
}

function asunto(d: DatosRecordatorio, l: Idioma): string {
  const c = ctx(d, l);
  const { g } = c;
  if (l === 'es') {
    const su = g.usted ? 'su' : 'tu';
    switch (d.momento) {
      case 'confirmacion':
        return `${mayuscula(g.citaEs)} confirmada con ${c.negocio}`;
      case 'dia-antes':
        return `Recordatorio: ${su} ${g.citaEs} es ${fechaEs(c.fecha, 'mañana')}`;
      case 'mismo-dia': {
        const h = horaEs(c.hora);
        return `${mayuscula(su)} ${g.citaEs} es hoy${h ? ` ${h}` : ''}`;
      }
      case 'no-llego':
        return g.usted ? '¿Le buscamos otro horario?' : '¿Te buscamos otro horario?';
      case 'politica':
        return `Política de cancelación de ${c.negocio}`;
    }
  }
  switch (d.momento) {
    case 'confirmacion':
      return `Your ${g.citaEn} with ${c.negocio} is confirmed`;
    case 'dia-antes':
      return `Reminder: your ${g.citaEn} is ${fechaEn(c.fecha, 'tomorrow')}`;
    case 'mismo-dia': {
      const h = horaEn(c.hora);
      return `Your ${g.citaEn} is today${h ? ` at ${h}` : ''}`;
    }
    case 'no-llego':
      return 'Can we find you another time?';
    case 'politica':
      return `${c.negocio} cancellation and no-show policy`;
  }
}

/** Correo: saludo, cuerpo en párrafos, cómo cambiar, despedida y nombre del negocio. */
function correo(d: DatosRecordatorio, l: Idioma): string {
  const c = ctx(d, l);
  const es = l === 'es';
  const u = c.g.usted;
  const P: string[] = [];
  P.push(es ? (c.cliente ? `Hola, ${c.cliente}:` : 'Hola:') : c.cliente ? `Hi ${c.cliente},` : 'Hello,');
  const cuerpo = [...(es ? nucleoEs(c) : nucleoEn(c))];
  if (c.dir && conDireccion(d.momento)) cuerpo.push(`${es ? c.g.dirEs : c.g.dirEn}: ${c.dir}.`);
  P.push(cuerpo.join(' '));
  const traer = es ? c.g.traerEs : c.g.traerEn;
  if (traer && conTraer(d.momento)) P.push(traer);
  const llamar = c.tel ? (es ? (u ? ` o llámenos al ${c.tel}` : ` o llámanos al ${c.tel}`) : ` or call us at ${c.tel}`) : '';
  if (es) {
    const cita = `${u ? 'su' : 'tu'} ${c.g.citaEs}`;
    if (d.momento === 'mismo-dia')
      P.push(u ? `Si se le complica, responda este correo${llamar} y le damos otro horario.` : `Si se te complica, responde este correo${llamar} y te damos otro horario.`);
    else if (d.momento === 'no-llego')
      P.push(u ? `Responda este correo${llamar} y lo agendamos.` : `Responde este correo${llamar} y lo agendamos.`);
    else P.push(u ? `Para cambiar ${cita}, responda este correo${llamar}.` : `Para cambiar ${cita}, responde este correo${llamar}.`);
    P.push(`Saludos,\n${c.negocio}`);
  } else {
    if (d.momento === 'mismo-dia') P.push(`If something comes up, reply to this email${llamar} and we'll find you another time.`);
    else if (d.momento === 'no-llego') P.push(`Just reply to this email${llamar} and we'll set it up.`);
    else P.push(`To reschedule, reply to this email${llamar}.`);
    P.push(`Thank you,\n${c.negocio}`);
  }
  return P.join('\n\n');
}

function texto(d: DatosRecordatorio, l: Idioma): string {
  return d.canal === 'correo' ? correo(d, l) : corto(d, l);
}

/**
 * Arma el mensaje en los idiomas del orden elegido. `bilingue` = las dos versiones en ese orden,
 * separadas por una línea en blanco (solo si el orden trae 2 idiomas). En correo trae además los asuntos.
 */
export function armarMensaje(d: DatosRecordatorio): Mensaje {
  const orden = ordenIdiomas(d.orden);
  const r: Mensaje = {};
  for (const l of orden) {
    r[l] = texto(d, l);
    if (d.canal === 'correo') {
      if (l === 'es') r.asuntoEs = asunto(d, 'es');
      else r.asuntoEn = asunto(d, 'en');
    }
  }
  if (orden.length === 2) r.bilingue = orden.map((l) => r[l]).join('\n\n');
  return r;
}

/** Enlace para abrir WhatsApp con el texto escrito; sin número, WhatsApp pide elegir el chat. */
export function waLink(texto: string, telefonoCliente?: string): string {
  const n = (telefonoCliente ?? '').replace(/\D/g, '');
  return `https://wa.me/${n}?text=${encodeURIComponent(texto)}`;
}
