import reglasJson from '../../data/agente-cobranza/reglas.json';
import muestraJson from '../../data/agente-cobranza/muestra.json';

/**
 * Producto p-009 «Agente de recordatorio de pago por WhatsApp» · motor de la herramienta gratis (0 tokens, corre en el
 * navegador). Plantillas y días viven en data/agente-cobranza/reglas.json y los lee IGUAL la entrega
 * (~/.hermes/omona/pmf/entrega/p-009/agente.py): `redactar`, `carta`, `calendario`, `limite`, `formatoMonto` y `fecha`
 * son la misma regla en los dos lados (el self-test de agente.py compara contra este archivo vía tsx).
 * data/agente-cobranza/muestra.json es salida real de `agente.py muestra` (negocios ficticios); no se edita a mano.
 */

export type Lang = 'es' | 'en';
export type Moneda = 'MXN' | 'USD';
export type Paso = {
  n: number;
  id: string;
  dia: number;
  es_etiqueta: string;
  en_etiqueta: string;
  es: string;
  en: string;
};

const R = reglasJson as unknown as {
  horario: { desde: number; hasta: number; sin_domingo: boolean };
  dias_limite: number;
  firma: Record<Lang, string>;
  firma_vacia: Record<Lang, string>;
  cliente_vacio: Record<Lang, string>;
  monedas: Moneda[];
  asunto: Record<Lang, string>;
  meses: Record<Lang, string[]>;
  dias_semana: Record<Lang, string[]>;
  prohibidas: string[];
  pasos: Paso[];
  promesa: { es_etiqueta: string; en_etiqueta: string; es: string; en: string };
  carta: { es: string[]; en: string[]; saludo: Record<Lang, string> };
};

export const PASOS = R.pasos;
export const MONEDAS = R.monedas;
export const HORARIO = R.horario;

/** Datos de una factura. `monto` va en centavos (entero): nunca se inventa ni se redondea de más. */
export type Factura = {
  cliente: string;
  folio: string;
  monto: number;
  vence: Date;
  firma?: string;
  promesa?: Date | null;
};

const dia0 = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const masDias = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const finde = (d: Date) => {
  let x = d;
  while (R.horario.sin_domingo && x.getDay() === 0) x = masDias(x, 1);
  return x;
};

/** «2026-12-12» → Date local (sin zona horaria). null si no es fecha válida. */
export function leerFecha(s: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((s || '').trim());
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return d.getMonth() === Number(m[2]) - 1 ? d : null;
}
export const isoFecha = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** «4,850.50» / «$4850» → 485050 centavos. null si no es un monto válido mayor que 0. Igual que agente.py. */
export function leerMonto(s: string): number | null {
  const t = (s || '').replace(/[\s$,]/g, '').replace(/(MXN|USD)$/i, '');
  const m = /^(\d+)(?:\.(\d{1,2}))?$/.exec(t);
  if (!m) return null;
  const c = Number(m[1]) * 100 + Number(((m[2] || '') + '00').slice(0, 2));
  return c > 0 ? c : null;
}

/** 485050 → «$4,850.50». Mismo formato en pesos y en dólares. */
export function formatoMonto(centavos: number): string {
  const e = Math.floor(centavos / 100);
  const c = String(centavos % 100).padStart(2, '0');
  return `$${String(e).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}.${c}`;
}

/** ES «viernes 12 de diciembre» · EN «Friday, December 12» (con año: «12 de diciembre de 2026» · «December 12, 2026»). */
export function fecha(d: Date, idioma: Lang, conAnio = false): string {
  const mes = R.meses[idioma][d.getMonth()];
  if (conAnio) return idioma === 'es' ? `${d.getDate()} de ${mes} de ${d.getFullYear()}` : `${mes} ${d.getDate()}, ${d.getFullYear()}`;
  const ds = R.dias_semana[idioma][(d.getDay() + 6) % 7];
  return idioma === 'es' ? `${ds} ${d.getDate()} de ${mes}` : `${ds}, ${mes} ${d.getDate()}`;
}

/** Fecha de cada uno de los 5 avisos contando desde el vencimiento. Domingo → lunes; nunca dos el mismo día. */
export function calendario(vence: Date): Date[] {
  const out: Date[] = [];
  let prev: Date | null = null;
  for (const p of R.pasos) {
    let d = masDias(dia0(vence), p.dia);
    if (prev && d <= prev) d = masDias(prev, 1);
    d = finde(d);
    out.push(d);
    prev = d;
  }
  return out;
}

/** Fecha límite para contestar: 7 días después del aviso (domingo → lunes). */
export const limite = (envio: Date) => finde(masDias(dia0(envio), R.dias_limite));

/** Índice del aviso que toca hoy (el último cuya fecha ya llegó), o -1 si todavía no toca ninguno. */
export function pasoDeHoy(fechas: Date[], hoy: Date): number {
  const h = dia0(hoy).getTime();
  let k = -1;
  fechas.forEach((f, i) => {
    if (f.getTime() <= h) k = i;
  });
  return k;
}

function poner(t: string, f: Factura, idioma: Lang): string {
  const c = f.cliente.trim();
  const fo = f.folio.trim();
  const p1 = Math.ceil(f.monto / 2);
  return t
    .split(' {cliente}').join(c ? ` ${c}` : '')
    .split(' {folio}').join(fo ? ` ${fo}` : '')
    .split('{monto}').join(formatoMonto(f.monto))
    .split('{pago1}').join(formatoMonto(p1))
    .split('{pago2}').join(formatoMonto(f.monto - p1))
    .split('{promesa}').join(f.promesa ? fecha(f.promesa, idioma) : '');
}

/** Mensaje de WhatsApp del aviso `pasoId` (o 'promesa') mandado el día `envio`. Misma regla que agente.py. */
export function redactar(pasoId: string, idioma: Lang, f: Factura, envio: Date): string {
  const p = pasoId === 'promesa' ? R.promesa : R.pasos.find((x) => x.id === pasoId) || R.pasos[0];
  let t = poner(p[idioma], f, idioma)
    .split('{vence}').join(fecha(f.vence, idioma))
    .split('{limite}').join(fecha(limite(envio), idioma));
  const fi = (f.firma || '').trim();
  if (fi) t += R.firma[idioma].split('{firma}').join(fi);
  return t;
}

/** Carta de cobranza (EN: collection letter / final notice) fechada `fechaCarta`, en texto para descargar. */
export function carta(idioma: Lang, f: Factura, fechaCarta: Date): string {
  const c = f.cliente.trim();
  const saludo = c ? R.carta.saludo[idioma].split('{cliente}').join(c) : R.cliente_vacio[idioma];
  const dias = Math.round((dia0(fechaCarta).getTime() - dia0(f.vence).getTime()) / 86400000);
  const fi = (f.firma || '').trim() || R.firma_vacia[idioma];
  return poner(R.carta[idioma].join('\n'), f, idioma)
    .split('{fecha_carta}').join(fecha(fechaCarta, idioma, true))
    .split('{saludo}').join(saludo)
    .split('{vence}').join(fecha(f.vence, idioma, true))
    .split('{limite}').join(fecha(limite(fechaCarta), idioma, true))
    .split('{dias}').join(String(dias))
    .split('{firma}').join(fi);
}

export const etiqueta = (pasoId: string, idioma: Lang) => {
  const p = pasoId === 'promesa' ? R.promesa : R.pasos.find((x) => x.id === pasoId) || R.pasos[0];
  return idioma === 'es' ? p.es_etiqueta : p.en_etiqueta;
};

/** Liga wa.me con el texto precargado. Sin número abre WhatsApp para elegir el chat. */
export function ligaWa(numero: string, texto: string): string {
  return `https://wa.me/${numero.replace(/\D/g, '')}?text=${encodeURIComponent(texto)}`;
}

/** Correo armado (mailto) con asunto y el mismo texto. */
export function ligaCorreo(idioma: Lang, folio: string, texto: string): string {
  const fo = folio.trim();
  const asunto = R.asunto[idioma].split(' {folio}').join(fo ? ` ${fo}` : '');
  return `mailto:?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(texto)}`;
}

export type ItemLista = {
  folio: string;
  cliente: string;
  idioma: Lang;
  moneda: Moneda;
  monto: string;
  vence: string;
  dias: number;
  paso: string;
  etiqueta_es: string;
  etiqueta_en: string;
  texto: string;
  liga: string;
  correo: string | null;
  carta: string | null;
};
export type Lista = {
  negocio: string;
  ciudad: string;
  dueno: string;
  moneda: Moneda;
  idioma: Lang;
  fecha: string;
  encabezado: Record<Lang, string>;
  items: ItemLista[];
  detenidos: { folio: string; cliente: string; estado: string; texto: string }[];
  pie: Record<Lang, string>;
};
export const MUESTRA = muestraJson as unknown as { fecha: string; negocios: Lista[] };
/** La muestra se publica sin los números ficticios: la liga abre WhatsApp con el texto y eliges el chat. */
export const sinNumero = (liga: string) => liga.replace(/^https:\/\/wa\.me\/\d+/, 'https://wa.me/');
