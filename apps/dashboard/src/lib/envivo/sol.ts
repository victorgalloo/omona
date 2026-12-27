import * as SunCalc from './suncalc';

/** Posición del sol y sombra de un objeto vertical en piso plano. Todo en grados; las direcciones van desde el norte, como reloj. */
export type Sombra = { alt: number; az: number; hacia: number; largo: number | null };
export function sombra(t: Date, la: number, lo: number): Sombra {
  const p = SunCalc.getPosition(t, la, lo);
  return { alt: p.altitude, az: p.azimuth, hacia: (p.azimuth + 180) % 360, largo: p.altitude > 0.3 ? 1 / Math.tan((p.altitude * Math.PI) / 180) : null };
}

const RUMBOS = ['norte', 'noreste', 'este', 'sureste', 'sur', 'suroeste', 'oeste', 'noroeste'];
export const rumbo = (g: number) => RUMBOS[Math.round((((g % 360) + 360) % 360) / 45) % 8];

/* México quitó el horario de verano el 30-oct-2022. Un teléfono sin actualizar todavía lo suma, así que desde entonces la regla va aquí
   y no se le pregunta al aparato. Los municipios de la frontera norte siguen el horario de Estados Unidos. */
const FIJAS: Record<string, number> = { 'America/Mexico_City': -360, 'America/Monterrey': -360, 'America/Merida': -360, 'America/Bahia_Banderas': -360, 'America/Chihuahua': -360, 'America/Mazatlan': -420, 'America/Hermosillo': -420, 'America/Cancun': -300 };
const FRONTERA: Record<string, string> = { 'America/Tijuana': 'America/Los_Angeles', 'America/Santa_Isabel': 'America/Los_Angeles', 'America/Ciudad_Juarez': 'America/Denver', 'America/Ojinaga': 'America/Chicago', 'America/Matamoros': 'America/Chicago' };
const LEY = Date.UTC(2022, 9, 30, 8), JUAREZ = Date.UTC(2022, 11, 1);

/** Minutos que hay que sumarle a la hora universal en esa zona y ese instante. */
export function desfase(t: number, zona: string): number {
  if (t >= LEY && zona in FIJAS) return FIJAS[zona];
  const z = t >= JUAREZ && FRONTERA[zona] ? FRONTERA[zona] : zona;
  try {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: z, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(t).map((x) => [x.type, Number(x.value)]));
    return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - t) / 60000);
  } catch {
    return FIJAS[zona] ?? 0;
  }
}
/** Fecha y minuto del reloj de ese lugar → instante. */
export function instante(fecha: string, minuto: number, zona: string): Date {
  const [a, m, d] = fecha.split('-').map(Number), local = Date.UTC(a, m - 1, d, 0, minuto);
  let t = local - desfase(local, zona) * 60000;
  t = local - desfase(t, zona) * 60000;
  return new Date(t);
}
/** Instante → fecha y minuto del reloj de ese lugar. */
export function reloj(t: number, zona: string): { fecha: string; minuto: number } {
  const l = new Date(t + desfase(t, zona) * 60000);
  return { fecha: l.toISOString().slice(0, 10), minuto: l.getUTCHours() * 60 + l.getUTCMinutes() };
}
export const hhmm = (m: number) => `${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, '0')}`;

export type Hora = { minuto: number; de: number; a: number };
export const ERROR_DIRECCION = 5, ERROR_LARGO = 0.15;
/**
 * El camino inverso: a qué horas de ese día la sombra apuntaba hacia allá y, si se dio, medía ese tanto.
 * Recorre el día minuto a minuto. El margen sale de suponer 5° de error al marcar la dirección y 15 % en el largo.
 */
export function horasPosibles(fecha: string, zona: string, la: number, lo: number, hacia: number, largo: number | null): Hora[] {
  const grupos: { m: number; e: number }[][] = [];
  let antes = -9;
  for (let m = 0; m < 1440; m++) {
    const s = sombra(instante(fecha, m, zona), la, lo);
    if (s.largo === null) continue;
    const d = Math.abs(((s.hacia - hacia + 540) % 360) - 180), l = largo === null ? 0 : Math.abs(Math.log(s.largo / Math.max(largo, 0.01)));
    // Con el sol casi arriba la dirección cambia muy rápido y la sombra casi no se ve: ahí manda el largo.
    if (d > ERROR_DIRECCION || (largo !== null && l > Math.log(1 + ERROR_LARGO) && Math.abs(s.largo - largo) > 0.05)) continue;
    const e = d / ERROR_DIRECCION + l / Math.log(1 + ERROR_LARGO);
    if (m - antes > 1) grupos.push([]);
    grupos[grupos.length - 1].push({ m, e });
    antes = m;
  }
  return grupos.map((g) => ({ minuto: g.reduce((x, y) => (y.e < x.e ? y : x)).m, de: g[0].m, a: g[g.length - 1].m }));
}
/** Salida y puesta del sol en minutos del reloj local; null donde ese día no sale o no se mete. */
export function dia(fecha: string, zona: string, la: number, lo: number): { sale: number | null; pone: number | null } {
  let sale: number | null = null, pone: number | null = null, a = sombra(instante(fecha, 0, zona), la, lo).alt;
  for (let m = 1; m < 1440; m++) {
    const b = sombra(instante(fecha, m, zona), la, lo).alt;
    if (a < 0 && b >= 0 && sale === null) sale = m;
    if (a >= 0 && b < 0) pone = m;
    a = b;
  }
  return { sale, pone };
}
