import reglasJson from '../../data/agente-limpieza/reglas.json';
import muestraJson from '../../data/agente-limpieza/muestra.json';

/**
 * Producto p-015 «Agente de contratos de limpieza y jardinería» · motor de la herramienta gratis «¿Le entro o no?»
 * (0 tokens, corre en el navegador). Las reglas viven en data/agente-limpieza/reglas.json y las lee IGUAL la entrega
 * (~/.hermes/omona/pmf/entrega/p-015/motor.py): `evaluar`, `leerMonto`, `leerHoras`, `leerEntero`, `formatoMonto`,
 * `horasTxt` y `fechaLarga` son la misma regla en los dos lados (el self-test de agente.py compara contra este archivo
 * con tsx). data/agente-limpieza/muestra.json es salida real de `agente.py muestra`; no se edita a mano.
 */

export type Lang = 'es' | 'en';
type Txt = Record<Lang, string>;
export type Opcion = { id: string; es: string; en: string };
export type Giro = {
  id: 'limpieza' | 'jardineria';
  es: string;
  en: string;
  naics: string;
  servicio: Txt;
  unidad: Txt;
  unidades: Txt;
  incluye: Record<Lang, string[]>;
};

const R = reglasJson as unknown as {
  fuentes: Record<string, unknown> & { tasa: string; sam_pagina: string };
  def: Record<string, string | number>;
  semanas_mes_cent: number;
  giros: Giro[];
  opciones: Record<'fianza' | 'seguro' | 'salario' | 'registro', Opcion[]>;
  ligas: Record<string, { url: string; es: string; en: string }>;
  veredictos: Record<'si' | 'cuidado' | 'no', Txt>;
  motivos: Record<string, { nivel: 'no' | 'cuidado'; es: string; en: string }>;
  falta: Record<string, Txt>;
  cuenta: Record<string, Record<Lang, string[]>>;
  propuesta: Record<Lang, string[]>;
  periodo: Record<string, Txt>;
  vacio: Record<string, Txt>;
  meses: Record<Lang, string[]>;
  dias_semana: Record<Lang, string[]>;
  agente: { pronto_dias: number; visita_dias: number };
};

export const GIROS = R.giros;
export const OPCIONES = R.opciones;
export const LIGAS = R.ligas;
export const DEF = R.def;
export const FUENTE_TASA = R.fuentes.tasa;
export const FUENTE_SAM = R.fuentes.sam_pagina;
export const giro = (id: string) => R.giros.find((g) => g.id === id) || R.giros[0];

/** División entera redondeando la mitad hacia arriba (igual que div en motor.py). */
const divR = (a: number, b: number) => Math.floor((2 * a + b) / (2 * b));

/** «22.50» / «$1,250» → centavos; null si no es un monto mayor que 0. Igual que motor.py. */
export function leerMonto(s: string): number | null {
  const t = (s || '').replace(/[\s$,]/g, '').replace(/USD$/i, '');
  const m = /^(\d+)(?:\.(\d{1,2}))?$/.exec(t);
  if (!m) return null;
  const c = Number(m[1]) * 100 + Number(((m[2] || '') + '00').slice(0, 2));
  return c > 0 ? c : null;
}

/** «4.5» → 45 (décimas de hora); null si no está entre 0.1 y 24. */
export function leerHoras(s: string): number | null {
  const m = /^(\d{1,2})(?:[.,](\d))?$/.exec((s || '').trim());
  if (!m) return null;
  const d = Number(m[1]) * 10 + Number(m[2] || 0);
  return d > 0 && d <= 240 ? d : null;
}

export function leerEntero(s: string | number | null | undefined, lo: number, hi: number): number | null {
  const t = String(s ?? '').replace(/[\s,]/g, '');
  if (!/^\d{1,7}$/.test(t)) return null;
  const n = Number(t);
  return n >= lo && n <= hi ? n : null;
}

const miles = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const formatoMonto = (c: number) => `$${miles(Math.floor(c / 100))}.${String(c % 100).padStart(2, '0')}`;
const formatoMilesimas = (m: number) => `$${miles(Math.floor(m / 1000))}.${String(m % 1000).padStart(3, '0')}`;

/** Centésimas de hora → «6.29», «136.18», «16», «4.5». */
export function horasTxt(c: number): string {
  const e = Math.floor(c / 100);
  const r = c % 100;
  if (r === 0) return String(e);
  if (r % 10 === 0) return `${e}.${r / 10}`;
  return `${e}.${String(r).padStart(2, '0')}`;
}

function leerFecha(s: string | undefined): Date | null {
  const t = (s || '').trim();
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t);
  if (!m) return null;
  const f = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  if (f.getUTCFullYear() !== Number(m[1]) || f.getUTCMonth() !== Number(m[2]) - 1 || f.getUTCDate() !== Number(m[3])) return null;
  return f;
}
const dias = (a: Date, b: Date) => Math.round((a.getTime() - b.getTime()) / 86400000);

export function fechaLarga(f: Date | string, lang: Lang): string {
  const d = typeof f === 'string' ? leerFecha(f.slice(0, 10)) : f;
  if (!d) return '';
  const dia = R.dias_semana[lang][(d.getUTCDay() + 6) % 7];
  const mes = R.meses[lang][d.getUTCMonth()];
  return lang === 'es' ? `${dia} ${d.getUTCDate()} de ${mes}` : `${dia}, ${mes} ${d.getUTCDate()}`;
}

const llenar = (t: string, v: Record<string, string>) => t.replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));

export type Datos = Partial<Record<
  'giro' | 'negocio' | 'agencia' | 'titulo' | 'pies' | 'noches' | 'tasa' | 'horas_visita' | 'visitas_mes' | 'costo_hora'
  | 'insumos' | 'margen' | 'personas' | 'turno' | 'cierre' | 'visita' | 'fianza' | 'seguro' | 'salario' | 'registro',
  string
>>;
export type Motivo = { id: string; nivel: 'no' | 'cuidado'; es: string; en: string };
export type Falta = { id: string; es: string; en: string; url: string; liga_es: string; liga_en: string };
export type Resultado =
  | { ok: false; error: string }
  | {
      ok: true;
      giro: string;
      veredicto: 'si' | 'cuidado' | 'no';
      numeros: Record<'hn' | 'hm' | 'mano' | 'ins' | 'minimo' | 'precio' | 'por_unidad' | 'tiene', number> & { por_pie: number | null };
      cuenta: Record<Lang, string[]>;
      motivos: Motivo[];
      falta: Falta[];
      propuesta: Record<Lang, string>;
      titulo_veredicto: Txt;
    };

/** d = campos del formulario (cadenas), hoy = 'AAAA-MM-DD'. Mismo resultado que evaluar() de motor.py. */
export function evaluar(d: Datos, hoy: string): Resultado {
  const D = R.def;
  const g = giro(d.giro || 'limpieza');
  const lim = g.id === 'limpieza';
  const campo = (k: keyof Datos) => {
    const v = d[k];
    return v == null || String(v).trim() === '' ? String(D[k]) : String(v);
  };
  const costo = leerMonto(campo('costo_hora'));
  const insumos = leerEntero(campo('insumos'), 0, 50);
  const margen = leerEntero(campo('margen'), 0, 300);
  const personas = leerEntero(campo('personas'), 1, 200);
  const turno = leerHoras(campo('turno'));
  let err: string | null = null;
  let pies = 0, noches = 0, tasa = 0, hv = 0, visitas = 0;
  if (lim) {
    const p = leerEntero(d.pies, 100, 5000000), n = leerEntero(campo('noches'), 1, 7), t = leerEntero(campo('tasa'), 500, 20000);
    for (const [k, v] of [['pies', p], ['noches', n], ['tasa', t]] as const) if (v == null && !err) err = k;
    pies = p || 0; noches = n || 0; tasa = t || 0;
  } else {
    const h = leerHoras(campo('horas_visita')), vi = leerEntero(campo('visitas_mes'), 1, 31);
    for (const [k, v] of [['horas_visita', h], ['visitas_mes', vi]] as const) if (v == null && !err) err = k;
    hv = h || 0; visitas = vi || 0;
  }
  for (const [k, v] of [['costo_hora', costo], ['insumos', insumos], ['margen', margen], ['personas', personas], ['turno', turno]] as const)
    if (v == null && !err) err = k;
  if (err || costo == null || insumos == null || margen == null || personas == null || turno == null) return { ok: false, error: err || 'costo_hora' };

  const smc = R.semanas_mes_cent;
  let hn = 0, hm: number, necesita: number;
  if (lim) {
    hn = divR(pies * 100, tasa);
    hm = divR(hn * noches * smc, 100);
    necesita = hn;
  } else {
    hm = hv * 10 * visitas;
    necesita = hv * 10;
  }
  const mano = divR(hm * costo, 100);
  const ins = divR(mano * insumos, 100);
  const minimo = mano + ins;
  const precio = divR(minimo * (100 + margen), 100);
  const porUnidad = lim ? divR(precio * 100, noches * smc) : divR(precio, visitas);
  const porPie = lim ? divR(precio * 10, pies) : null;
  const tiene = personas * turno * 10;

  const v: Record<string, string> = {
    costo: formatoMonto(costo), mano: formatoMonto(mano), ins: formatoMonto(ins), insumos: String(insumos),
    margen: String(margen), minimo: formatoMonto(minimo), precio: formatoMonto(precio), por_unidad: formatoMonto(porUnidad),
    hm: horasTxt(hm),
  };
  if (lim) Object.assign(v, { pies: miles(pies), tasa: miles(tasa), hn: horasTxt(hn), noches: String(noches), por_pie: formatoMilesimas(porPie as number) });
  else Object.assign(v, { hv: horasTxt(hv * 10), visitas: String(visitas) });
  const cuenta = { es: R.cuenta[g.id].es.map((t) => llenar(t, v)), en: R.cuenta[g.id].en.map((t) => llenar(t, v)) };

  const hoyD = leerFecha(hoy) as Date;
  const motivos: Motivo[] = [];
  const mot = (id: string, kw: Record<string, string | Txt> = {}) => {
    const m = R.motivos[id];
    const pick = (lang: Lang) => Object.fromEntries(Object.entries(kw).map(([k, x]) => [k, typeof x === 'string' ? x : x[lang]]));
    motivos.push({ id, nivel: m.nivel, es: llenar(m.es, pick('es')), en: llenar(m.en, pick('en')) });
  };
  const cierre = leerFecha(d.cierre);
  const visita = leerFecha(d.visita);
  if (cierre && cierre < hoyD) mot('cierra_paso');
  if (visita && visita < hoyD) mot('visita_paso');
  if (necesita > tiene) mot('cuadrilla', { necesitas: horasTxt(necesita), tienes: horasTxt(tiene), unidad: g.unidad });
  if (cierre && dias(cierre, hoyD) >= 0 && dias(cierre, hoyD) <= R.agente.pronto_dias)
    mot('cierra_pronto', { dias: String(dias(cierre, hoyD)), fecha: { es: fechaLarga(cierre, 'es'), en: fechaLarga(cierre, 'en') } });
  if (visita && dias(visita, hoyD) >= 0 && dias(visita, hoyD) <= R.agente.visita_dias)
    mot('visita_pronto', { fecha: { es: fechaLarga(visita, 'es'), en: fechaLarga(visita, 'en') } });
  const fianza = d.fianza || '', seguro = d.seguro || '', salario = d.salario || '', registro = d.registro || '';
  if (fianza === 'falta') mot('fianza_falta');
  if (fianza === 'nose') mot('fianza_nose');
  if (seguro === 'falta') mot('seguro_falta');
  if (salario === 'si') mot('salario_si');
  if (salario === 'nose') mot('salario_nose');
  if (registro === 'no') mot('registro_no');
  const niveles = new Set(motivos.map((m) => m.nivel));
  const veredicto = niveles.has('no') ? 'no' : niveles.has('cuidado') ? 'cuidado' : 'si';

  const falta: Falta[] = [];
  const fal = (id: string, liga: string) => {
    const L = R.ligas[liga];
    falta.push({ id, es: R.falta[id].es, en: R.falta[id].en, url: L.url, liga_es: L.es, liga_en: L.en });
  };
  if (registro === 'no') fal('registro', 'registro');
  fal('w9', 'w9');
  if (seguro === 'falta') fal('seguro', 'seguro');
  if (fianza === 'falta' || fianza === 'nose') fal('fianza', 'fianza');
  if (salario === 'si' || salario === 'nose') fal('salario', 'salario');

  const propuesta = {} as Record<Lang, string>;
  for (const lang of ['es', 'en'] as Lang[]) {
    const vac = R.vacio;
    const pv: Record<string, string> = {
      servicio_mayus: g.servicio[lang].toUpperCase(),
      agencia: (d.agencia || '').trim() || vac.agencia[lang],
      titulo: (d.titulo || '').trim() || vac.titulo[lang],
      negocio: (d.negocio || '').trim() || vac.negocio[lang],
      unidad: g.unidad[lang],
      unidades: g.unidades[lang],
      incluye: g.incluye[lang].map((x) => '- ' + x).join('\n'),
      frecuencia: lim ? v.noches : v.visitas,
      periodo: R.periodo[g.id][lang],
      precio: v.precio,
      por_unidad: v.por_unidad,
    };
    propuesta[lang] = R.propuesta[lang].map((t) => llenar(t, pv)).join('\n');
  }
  return {
    ok: true, giro: g.id, veredicto,
    numeros: { hn: necesita, hm, mano, ins, minimo, precio, por_unidad: porUnidad, por_pie: porPie, tiene },
    cuenta, motivos, falta, propuesta,
    titulo_veredicto: { es: R.veredictos[veredicto].es, en: R.veredictos[veredicto].en },
  };
}

/** Hoy en Houston (CST/CDT) como 'AAAA-MM-DD', para el navegador. */
export function hoyIso(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago' }).format(new Date());
}

// ── Muestra (salida real de agente.py muestra; no se edita a mano) ───────────────────────────────
export type ItemMuestra = {
  id: string;
  titulo: string;
  agencia: string;
  lugar: string;
  giro: string;
  cierre: string;
  cierre_es: string;
  cierre_en: string;
  liga: string;
  renglon_es: string;
  renglon_en: string;
  marca_es?: string;
  marca_en?: string;
  motivo_es?: string;
  motivo_en?: string;
};
export type Correo = {
  asunto: Txt;
  encabezado: Txt;
  secciones: Record<'urgentes' | 'caben' | 'descartadas', Txt>;
  urgentes: ItemMuestra[];
  caben: ItemMuestra[];
  descartadas: ItemMuestra[];
  fuera_zona: number;
  fuera_zona_txt: Txt;
  vacio: Txt | null;
  carta: Txt | null;
  pie: Txt;
};
export type Ejemplo = {
  estado: string;
  por_que_estado: Txt;
  cliente: { negocio: string; giro: string; estado: string; zona: string; tamano: string };
  correo: Correo;
};
export type Muestra = {
  fecha_recorte: string;
  lunes: string;
  lunes_txt: Txt;
  rotulo: Txt;
  ejemplos: Ejemplo[];
};
export const MUESTRA = muestraJson as unknown as Muestra;
