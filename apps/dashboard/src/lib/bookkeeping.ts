import reglasJson from '../../data/bookkeeping/reglas.json';
import muestraJson from '../../data/bookkeeping/muestra.json';

/**
 * Producto p-016 «Contabilidad mensual en español para tu negocio» · motor de la revisión gratis (0 tokens, corre en
 * el navegador). Las reglas viven en data/bookkeeping/reglas.json y las lee IGUAL la entrega
 * (~/.hermes/omona/pmf/entrega/p-016/reporte.py): `revision()` es la misma regla en los dos lados.
 * data/bookkeeping/muestra.json es salida real de `reporte.py muestra` (negocio ficticio); no se edita a mano.
 */

export type Lang = 'es' | 'en';
type Txt = Record<Lang, string>;

export type Opcion = { v: string; es: string; en: string; puntos: number; juntar: string[] };
export type Pregunta = { id: string; es: string; en: string; opciones: Opcion[] };
export type Nivel = 'al_dia' | 'atrasado' | 'sin_libros';
export type Juntar = { siempre?: boolean; es: string; en: string };
export type Reglas = {
  producto: string;
  version: number;
  aviso: Txt;
  preguntas: Pregunta[];
  niveles: {
    sin_libros_meses: string;
    sin_libros_puntos: number;
    al_dia_meses: string;
    al_dia_puntos: number;
    textos: Record<Nivel, Record<Lang, { titulo: string; linea: string }>>;
  };
  juntar: Record<string, Juntar>;
};
export type Respuestas = Record<string, string>;
export type Revision = { nivel: Nivel; puntos: number; juntar: string[] };

type Renglon = { categoria: string; es: string; en: string; monto: string };
export type Muestra = {
  negocio: string;
  giro: string;
  ciudad: string;
  mes: string;
  mes_es: string;
  mes_en: string;
  movimientos: number;
  resultados: {
    ingresos: Renglon[];
    total_ingresos: string;
    gastos: Renglon[];
    total_gastos: string;
    ganancia: string;
  };
  dueno: { retiro: string; aporte: string };
  conciliacion: {
    cuenta: string;
    tipo: string;
    es: string;
    en: string;
    saldo_inicial: string;
    entradas: string;
    salidas: string;
    saldo_calculado: string;
    saldo_estado: string;
    diferencia: string;
    cuadra: boolean;
    movimientos: number;
  }[];
  balance: { banco: string; deuda_tarjeta: string; neto: string };
  dudas: { fecha: string; descripcion: string; monto: string; cuenta: string; categoria: string; pregunta_es: string; pregunta_en: string }[];
  explicacion_es: string[];
  explicacion_en: string[];
};

export const REGLAS = reglasJson as unknown as Reglas;
export const MUESTRA = muestraJson as unknown as Muestra;
export const PREGUNTAS = REGLAS.preguntas;

/** Igual que revision() de reporte.py. `resp` debe traer las 6 respuestas. */
export function revision(resp: Respuestas, reglas: Reglas = REGLAS): Revision {
  let puntos = 0;
  const juntar = Object.entries(reglas.juntar)
    .filter(([, v]) => v.siempre)
    .map(([k]) => k);
  for (const p of reglas.preguntas) {
    const op = p.opciones.find((o) => o.v === resp[p.id]);
    if (!op) throw new Error(`Falta la respuesta de «${p.id}»`);
    puntos += op.puntos;
    for (const j of op.juntar) if (!juntar.includes(j)) juntar.push(j);
  }
  const n = reglas.niveles;
  let nivel: Nivel;
  if (resp.meses === n.sin_libros_meses || puntos >= n.sin_libros_puntos) nivel = 'sin_libros';
  else if (resp.meses === n.al_dia_meses && puntos <= n.al_dia_puntos) nivel = 'al_dia';
  else nivel = 'atrasado';
  const orden = Object.keys(reglas.juntar);
  juntar.sort((a, b) => orden.indexOf(a) - orden.indexOf(b));
  return { nivel, puntos, juntar };
}

/** «12272.00» → «$12,272.00»; «-389.47» → «−$389.47» (U+2212). */
export function dinero(s: string): string {
  const t = String(s).trim();
  const neg = t.startsWith('-');
  const [ent, dec = '00'] = t.replace(/^[-+]/, '').split('.');
  const miles = ent.replace(/^0+(?=\d)/, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${neg ? '−' : ''}$${miles}.${dec.padEnd(2, '0').slice(0, 2)}`;
}

const MESES: Record<Lang, string[]> = {
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

/** «2026-10-08» → «8 de octubre» / «October 8». */
export function fechaCorta(iso: string, lang: Lang): string {
  const [, m, d] = iso.split('-').map(Number);
  return lang === 'es' ? `${d} de ${MESES.es[m - 1]}` : `${MESES.en[m - 1]} ${d}`;
}
