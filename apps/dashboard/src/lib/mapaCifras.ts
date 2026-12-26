import type { Datos, EstadoPais, Indice, Marco, Municipio, Pais, Tema, TemaId } from './mapaMunicipal';

/** Cómo se escribe y se pinta cada cifra del mapa. Los textos y las fuentes, en mapaMunicipal.ts. */
export const num = (v: number, d = 0) => v.toLocaleString('es-MX', { minimumFractionDigits: d, maximumFractionDigits: d });
export const mayus = (s: string) => s[0].toUpperCase() + s.slice(1);
export const SEQUIA = ['Sin sequía', 'Anormalmente seco', 'Sequía moderada', 'Sequía severa', 'Sequía extrema', 'Sequía excepcional'];
export const RAIZ = '/datos/mapa';
export const rutaEstado = (slug: string) => `${RAIZ}/${slug}`;
export const ruta = (d: Pick<Marco, 'slug'>, m: Pick<Municipio, 's'>) => `${RAIZ}/${d.slug}/${m.s}`;
/** La Ciudad de México se divide en alcaldías. */
export const voz = (ent: string) =>
  ent === '09' ? { uno: 'alcaldía', un: 'una alcaldía', los: 'las', varios: 'alcaldías', todo: 'En toda la ciudad' } : { uno: 'municipio', un: 'un municipio', los: 'los', varios: 'municipios', todo: 'En todo el estado' };
/** Con el que abre un estado: el de más habitantes. */
export const primero = (d: Datos) => d.municipios.reduce((a, b) => ((b.pob ?? 0) > (a.pob ?? 0) ? b : a));
export const marcoDe = (d: Datos): Marco => ({ ent: d.ent, slug: d.slug, alto: d.alto, total: d.municipios.length, estado: d.estado, imssSuelto: d.imssSuelto, vivSuelto: d.vivSuelto, notas: d.notas });

/** «Datos al 25 de noviembre de 2026», «Datos de 2020», «Datos de octubre de 2025 a septiembre de 2026». */
export const alDia = (periodo: string) => (/^\d/.test(periodo) ? `Datos al ${periodo}` : `Datos de ${periodo.replace(/^año /, '')}`);

const POR = { neg: 'por cada mil', emp: 'por cada 100', eco: 'por cada 100', viv: 'por cada 10 mil' };
type ConCifras = Omit<Pick<Municipio, TemaId>, 'seq'>;
/** Una tasa que redondea a cero sin serlo no se escribe como cero. */
export const tasa = (x: { v: number; n: number }, d = 0) => (x.v === 0 && x.n > 0 ? `menos de ${d ? '0.1' : '1'}` : num(x.v, d));
function cifra(m: ConCifras, t: Exclude<TemaId, 'seq'>): string | null {
  const x = m[t];
  if (!x) return null;
  if (t === 'pbz') return `${num(x.v, 1)} %`;
  if (t === 'rem') return `${tasa(x)} ${x.v === 1 || (x.v === 0 && x.n > 0) ? 'dólar' : 'dólares'}`; // por habitante: lo dice la leyenda
  if (t === 'fed') return `$${num(x.v)}`;
  return `${tasa(x, 1)} ${POR[t]}`;
}
/** El valor que pinta el mapa, con su unidad. `null` es «sin dato». */
export const valor = (m: Pick<Municipio, TemaId>, t: TemaId): string | null => (t === 'seq' ? m.seq && SEQUIA[m.seq.v + 1] : cifra(m, t));
export const valorDe = (m: Pick<Municipio, TemaId>, t: TemaId) => m[t]?.v ?? null;

export const COLUMNA: Record<TemaId, string> = {
  neg: 'Negocios y otros locales', emp: 'Empleos en el IMSS', eco: 'Personas ocupadas en negocios', rem: 'Remesas, millones de dólares', pbz: 'Población en pobreza', seq: 'Monitor de Sequía',
  fed: 'FAISMUN y FORTAMUN, millones de pesos', viv: 'Créditos y apoyos de vivienda',
};
/** Lo que va en la tabla: el total. */
export function celda(m: { [K in Exclude<TemaId, 'seq'>]: { v: number; n: number } | null }, t: Exclude<TemaId, 'seq'>): string {
  const x = m[t];
  if (!x) return 'sin dato';
  if (t === 'pbz') return `${num(x.v, 1)} %`;
  if (t === 'rem' || t === 'fed') return x.n > 0 && x.n < 0.05 ? 'menos de 0.1' : `${t === 'fed' ? '$' : ''}${num(x.n, 1)}`;
  return num(x.n);
}

/** De menos a más en un solo tono, de oscuro a claro: se distingue sin ver colores. */
export const COLOR = ['#25307a', '#3f52c6', '#6a80ea', '#a3b5f8', '#e6ecff'];
/* Sobre el mapa va un render de Blender con la luz (metal satinado); los tonos con esa luz, y los de la leyenda, están en MapaMunicipal.module.css. */
/** Con menos de cinco grupos, los que hay se reparten en toda la escala. */
const tono = (i: number, cortes: number) => (cortes ? Math.round((i * 4) / cortes) : 2);
const grupo = (c: number[], v: number) => tono(c.filter((x) => v >= x).length, c.length);
/** 0 a 4, de menos a más; -1 es «sin dato». */
export function clase(d: Pick<Datos, 'cortes'>, m: Municipio, t: TemaId): number {
  const v = valorDe(m, t);
  return v === null ? -1 : t === 'seq' ? Math.min(v + 1, 4) : grupo(d.cortes[t] ?? [], v);
}
/** Cada grupo empieza en su límite y termina justo antes del siguiente: `grupo` usa >=. */
function renglones(c: number[], t: TemaId): { clase: number; texto: string }[] {
  if (!c.length) return [];
  const por = t === 'pbz' ? ' %' : '', n = (x: number) => `${t === 'fed' ? '$' : ''}${num(x, x % 1 ? 1 : 0)}`, f = (x: number) => n(x) + por;
  return [...c, null].map((x, i) => ({ clase: tono(i, c.length), texto: i === 0 ? `Menos de ${f(c[0])}` : x === null ? `${f(c[i - 1])} o más` : `${n(c[i - 1])} a menos de ${f(x)}` }));
}
/** Los renglones de la leyenda, de menos a más. En sequía solo salen los que hay, más el primero que sí es sequía. */
export function leyenda(d: Datos, t: TemaId): { clase: number; texto: string }[] {
  if (t !== 'seq') return renglones(d.cortes[t] ?? [], t);
  const max = Math.max(1, ...d.municipios.map((m) => m.seq?.v ?? -1));
  return SEQUIA.slice(0, max + 2).map((texto, i) => ({ clase: Math.min(i, 4), texto }));
}

/* El mapa del país: cada estado con su propia cifra; en sequía, qué parte de sus municipios la tiene. */
export const medidaPais = (t: Tema) => (t.id === 'seq' ? 'Porcentaje de municipios con sequía' : t.medida);
export const valorPais = (e: EstadoPais, t: TemaId) => (t === 'seq' ? `${num(e.seq.v, 1)} %` : cifra(e as unknown as ConCifras, t) ?? 'sin dato');
export const clasePais = (p: Pais, e: EstadoPais, t: TemaId) => (e[t] ? grupo(p.cortes[t], e[t]!.v) : -1);
export const leyendaPais = (p: Pais, t: TemaId) =>
  t === 'seq' ? ['Ninguno', 'Menos de 10 %', '10 a menos de 20 %', '20 a menos de 40 %', '40 % o más'].map((texto, i) => ({ clase: i, texto })) : renglones(p.cortes[t], t);

export const nombreCompleto = (d: Pick<Marco, 'estado'>, m: Pick<Municipio, 'n'>) => `${m.n}, ${d.estado.n}`;
export const tituloDe = (d: Pick<Marco, 'estado'>, m: Pick<Municipio, 'n'>) => `${nombreCompleto(d, m)}: datos oficiales`;
export const tituloEstado = (d: Pick<Marco, 'estado' | 'ent'>) => `${d.estado.n} por ${voz(d.ent).uno}: datos oficiales`;
export function descripcionDe(m: Municipio) {
  const p = [m.neg && `${num(m.neg.n)} negocios y locales (nov 2026)`, m.emp && `${num(m.emp.n)} empleos en el IMSS (nov 2026)`, m.pbz && `${num(m.pbz.v, 1)} % en pobreza (2020)`].filter(Boolean);
  return `${m.n}: ${p.join(', ')} y más, con fuente y fecha.`;
}
/** Sin acentos ni signos, para buscar. */
export const norm = (v: string) => v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

/* Navegador: cada archivo se baja una vez, cuando hace falta. */
export const cargaEstado = (ent: string): Promise<Datos> => import(/* webpackInclude: /[0-9]{2}\.json$/ */ `../../data/mapa/${ent}.json`).then((x) => x.default as unknown as Datos);
export const cargaPais = (): Promise<Pais> => import('../../data/mapa/pais.json').then((x) => x.default as unknown as Pais);
export const cargaIndice = (): Promise<Indice> => import('../../data/mapa/indice.json').then((x) => x.default as unknown as Indice);
