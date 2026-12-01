import reglasJson from '../../data/agente-seguimiento/reglas.json';
import muestraJson from '../../data/agente-seguimiento/muestra.json';

/**
 * Producto p-007 «Agente de seguimiento por WhatsApp» · motor de la herramienta gratis (0 tokens, corre en el navegador).
 * Plantillas y días viven en data/agente-seguimiento/reglas.json y los lee IGUAL la entrega
 * (~/.hermes/omona/pmf/entrega/p-007/agente.py): `redactar` y `calendario` son la misma regla en los dos lados.
 * data/agente-seguimiento/muestra.json es salida real de `agente.py muestra` (negocio ficticio); no se edita a mano.
 */

export type Lang = 'es' | 'en';
export type Toque = { n: number; dia: number; tipo: 'toque' | 'cierre'; es: string; en: string };
export type Situacion = {
  id: string;
  es: string;
  en: string;
  que_es: string;
  que_en: string;
  ejemplo_es: string;
  ejemplo_en: string;
  mensajes: { es: string; en: string }[];
};

const R = reglasJson as unknown as {
  firma: Record<Lang, string>;
  que_vacio: Record<Lang, string>;
  horario: { desde: number; hasta: number; sin_domingo: boolean };
  toques: Toque[];
  situaciones: Situacion[];
};

export const SITUACIONES = R.situaciones;
export const TOQUES = R.toques;
export const HORARIO = R.horario;

/** Mensaje k (0-3) de la situación. Misma regla que `redactar` en agente.py. */
export function redactar(sid: string, k: number, idioma: Lang, nombre = '', que = '', firma = ''): string {
  const s = R.situaciones.find((x) => x.id === sid) || R.situaciones[0];
  const n = nombre.trim();
  const q = que.trim();
  const f = firma.trim();
  let t = s.mensajes[k][idioma];
  t = t.split(' {nombre}').join(n ? ` ${n}` : '');
  t = t.split('{que}').join(q || R.que_vacio[idioma]);
  if (idioma === 'es') t = t.replace(/\b([Dd]e|[Aa]) el\b/g, (_m, p: string) => `${p}l`);
  if (f) t += R.firma[idioma].split('{firma}').join(f);
  return t;
}

/** Fechas de los 4 mensajes contando desde `desde` (hoy). `dias` = días desde tu último mensaje.
 *  Si ya pasó el primer día, el plan se recorre para que el primero caiga hoy. Domingo → lunes. Igual que agente.py. */
export function calendario(dias: number, desde: Date): Date[] {
  const d0 = new Date(desde.getFullYear(), desde.getMonth(), desde.getDate());
  const corr = Math.max(0, dias - R.toques[0].dia);
  const out: Date[] = [];
  let prev: Date | null = null;
  for (const t of R.toques) {
    const d = new Date(d0);
    d.setDate(d.getDate() - dias + t.dia + corr);
    if (prev && d <= prev) d.setTime(prev.getTime() + 86400000);
    while (R.horario.sin_domingo && d.getDay() === 0) d.setDate(d.getDate() + 1);
    out.push(d);
    prev = d;
  }
  return out;
}

/** Liga wa.me con el texto precargado. Sin número abre WhatsApp para elegir el chat. */
export function ligaWa(numero: string, texto: string): string {
  const n = numero.replace(/\D/g, '');
  return `https://wa.me/${n}?text=${encodeURIComponent(texto)}`;
}

export type ItemLista = {
  id: string;
  nombre: string;
  idioma: Lang;
  situacion: string;
  situacion_es: string;
  situacion_en: string;
  toque: number;
  tipo: 'toque' | 'cierre';
  etiqueta: string;
  texto: string;
  liga: string;
};
export type Lista = {
  negocio: string;
  ciudad: string;
  dueno: string;
  fecha: string;
  encabezado: string;
  pie: string;
  items: ItemLista[];
  detenidos: { nombre: string; estado: string; texto: string }[];
  whatsapp: string;
};
export const MUESTRA = muestraJson as unknown as Lista;
/** La muestra se publica sin los números ficticios: la liga abre WhatsApp con el texto y eliges el chat. */
export const sinNumero = (liga: string) => liga.replace(/^https:\/\/wa\.me\/\d+/, 'https://wa.me/');
