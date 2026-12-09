import reglasJson from '../../data/informe-anuncios/reglas.json';

/**
 * p-021 «Informe de tus anuncios» · lector del archivo que exporta Google Ads, Meta o TikTok.
 * Corre en el navegador (el archivo no sale de ahí), 0 tokens. Las reglas viven en
 * data/informe-anuncios/reglas.json y las lee IGUAL la entrega (~/.hermes/omona/pmf/entrega/p-021/generar.py):
 * cambia una regla ahí, nunca aquí ni en el .py. La paridad la prueba `generar.py --self-test` con tsx.
 */

export type Lang = 'es' | 'en';
type Campo = keyof typeof reglasJson.columnas;
type Nivel = 'termino' | 'palabra' | 'anuncio' | 'grupo' | 'campana';

export const R = reglasJson;

export type Fila = { nombre: string; contexto: string; gasto: number; resultados: number | null; clics: number; impresiones: number };
export type Fuga = { nombre: string; contexto: string; gasto: number; clics: number };
export type Mejor = { nombre: string; contexto: string; gasto: number; resultados: number; costo_por_resultado: number };

export type Lectura =
  | { ok: false; error: keyof typeof reglasJson.textos.errores; columnas: string[] }
  | {
      ok: true;
      plataforma: string;
      moneda: string | null;
      nivel: Nivel;
      filas: number;
      gasto: number;
      tiene_resultados: boolean;
      resultados: number | null;
      resultados_no_clientes: boolean;
      gasto_sin_resultado: number | null;
      sin_resultado_de_cada_100: number | null;
      partes: number;
      partes_sin_resultado: number | null;
      fugas: Fuga[];
      mejor: Mejor | null;
      detalle: Fila[];
    };

/** minúsculas, sin acentos, espacios simples */
export function norma(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}
const sinParen = (s: string) => norma(s.replace(/\([^)]*\)/g, ' '));
const r2 = (n: number) => Math.round(n * 100) / 100;

/** bytes del archivo → texto (BOM UTF-8/UTF-16; UTF-16 sin BOM; si no es UTF-8 válido, Windows-1252) */
export function decodificar(b: Uint8Array): string {
  if (b.length >= 2 && b[0] === 0xff && b[1] === 0xfe) return new TextDecoder('utf-16le').decode(b.subarray(2));
  if (b.length >= 2 && b[0] === 0xfe && b[1] === 0xff) return new TextDecoder('utf-16be').decode(b.subarray(2));
  if (b.length >= 3 && b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf) return new TextDecoder('utf-8').decode(b.subarray(3));
  const n = Math.min(b.length, 400);
  let ceros = 0;
  for (let i = 1; i < n; i += 2) if (b[i] === 0) ceros++;
  if (n > 8 && ceros > n / 4) return new TextDecoder('utf-16le').decode(b);
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(b);
  } catch {
    return new TextDecoder('windows-1252').decode(b);
  }
}

/** Separador: el que más se repite en las primeras líneas (coma, tabulador o punto y coma). */
export function separador(texto: string): string {
  const lineas = texto.split(/\r?\n/).slice(0, R.buscar_encabezado_en);
  let mejor = ',', max = -1;
  for (const s of [',', '\t', ';']) {
    const c = Math.max(0, ...lineas.map((l) => l.split(s).length - 1));
    if (c > max) { max = c; mejor = s; }
  }
  return mejor;
}

/** CSV con comillas («""» = comilla), CRLF o LF. */
export function partir(texto: string, sep: string): string[][] {
  const filas: string[][] = [];
  let fila: string[] = [], celda = '', comillas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (comillas) {
      if (c === '"') {
        if (texto[i + 1] === '"') { celda += '"'; i++; } else comillas = false;
      } else celda += c;
    } else if (c === '"' && celda === '') comillas = true;
    else if (c === sep) { fila.push(celda); celda = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && texto[i + 1] === '\n') i++;
      fila.push(celda); filas.push(fila); fila = []; celda = '';
    } else celda += c;
  }
  if (celda !== '' || fila.length) { fila.push(celda); filas.push(fila); }
  return filas.map((f) => f.map((x) => x.trim())).filter((f) => f.some((x) => x !== ''));
}

/** «1,234.56», «1.234,56», «$1,234», «MXN 3 400», «--» → número. Vacío o ilegible = 0. */
export function numero(s: string): number {
  let t = (s || '').replace(/[^\d.,-]/g, '');
  if (!t || t === '-' || t === '--') return 0;
  const neg = t.startsWith('-');
  t = t.replace(/-/g, '');
  const p = t.lastIndexOf('.'), c = t.lastIndexOf(',');
  if (p >= 0 && c >= 0) {
    const dec = p > c ? '.' : ',';
    t = t.split(dec === '.' ? ',' : '.').join('').replace(dec, '.');
  } else if (c >= 0) {
    t = /^\d{1,3}(,\d{3})+$/.test(t) ? t.replace(/,/g, '') : t.replace(/,/g, '.');
  } else if (p >= 0 && /^\d{1,3}(\.\d{3})+$/.test(t)) {
    t = t.replace(/\./g, '');
  }
  const n = parseFloat(t);
  if (!isFinite(n)) return 0;
  return neg ? -n : n;
}

const igual = (h: string, a: string) => norma(h) === norma(a) || sinParen(h) === norma(a);

function columna(enc: string[], campo: Campo): number {
  for (const a of R.columnas[campo] as string[]) {
    const i = enc.findIndex((h) => igual(h, a));
    if (i >= 0) return i;
  }
  return -1;
}

function plataforma(enc: string[]): string {
  let mejor = R.otra_plataforma.id, max = 0;
  for (const p of R.plataformas) {
    const n = p.senales.filter((s) => enc.some((h) => igual(h, s))).length;
    if (n > max) { max = n; mejor = p.id; }
  }
  return mejor;
}

function moneda(enc: string[], filas: string[][], iMon: number): string | null {
  for (const h of enc) {
    const m = h.match(/\(([^)]*)\)/);
    if (m) {
      const c = m[1].trim().toUpperCase();
      if ((R.monedas_conocidas as string[]).includes(c)) return c;
    }
  }
  if (iMon >= 0) for (const f of filas) {
    const c = (f[iMon] || '').trim().toUpperCase();
    if (c) return (R.monedas_conocidas as string[]).includes(c) ? c : c.slice(0, 5);
  }
  return null;
}

function esTotal(f: string[]): boolean {
  return f.slice(0, 2).some((c) => {
    const n = norma(c);
    return R.filas_total.igual.includes(n) || R.filas_total.empieza.some((e) => n.startsWith(e));
  });
}

const sinCliente = (ind: string) => {
  const n = norma(ind);
  return !!n && R.indicadores_sin_cliente.some((x) => n.includes(norma(x)));
};

/** Lee UN archivo ya decodificado. */
export function leer(texto: string): Lectura {
  if (!texto || !texto.trim()) return { ok: false, error: 'vacio', columnas: [] };
  const todas = partir(texto, separador(texto));
  let h = -1;
  for (let i = 0; i < Math.min(todas.length, R.buscar_encabezado_en); i++) {
    if (todas[i].length >= 2 && columna(todas[i], 'gasto') >= 0) { h = i; break; }
  }
  if (h < 0) {
    for (let i = 0; i < Math.min(todas.length, R.buscar_encabezado_en); i++) {
      const f = todas[i];
      if (f.length >= 2 && R.niveles.some((n) => columna(f, n as Campo) >= 0)) {
        return { ok: false, error: 'sin_gasto', columnas: f.slice(0, 30) };
      }
    }
    return { ok: false, error: 'formato', columnas: (todas[0] || []).slice(0, 30) };
  }
  const enc = todas[h];
  const filas = todas.slice(h + 1, h + 1 + R.max_filas);
  const iG = columna(enc, 'gasto'), iR = columna(enc, 'resultados'), iI = columna(enc, 'indicador');
  const iC = columna(enc, 'clics'), iM = columna(enc, 'impresiones'), iCa = columna(enc, 'campana');
  let nivel: Nivel | null = null, iN = -1;
  for (const n of R.niveles as Nivel[]) {
    const i = columna(enc, n);
    if (i >= 0 && filas.some((f) => (f[i] || '').trim() && (f[i] || '').trim() !== '--')) { nivel = n; iN = i; break; }
  }
  if (!nivel) return { ok: false, error: 'sin_nombre', columnas: enc.slice(0, 30) };
  const plat = plataforma(enc);
  const mon = moneda(enc, filas, columna(enc, 'moneda'));
  const tiene = iR >= 0;
  let noClientes = false;
  const mapa = new Map<string, Fila>();
  for (const f of filas) {
    if (esTotal(f)) continue;
    const gasto = numero(f[iG] || '');
    let res: number | null = tiene ? numero(f[iR] || '') : null;
    if (tiene && iI >= 0 && sinCliente(f[iI] || '') && (res || 0) > 0) { noClientes = true; res = 0; }
    const nombre = (f[iN] || '').trim() || '(sin nombre)';
    const contexto = nivel !== 'campana' && iCa >= 0 ? (f[iCa] || '').trim() : '';
    const clave = nivel === 'termino' || nivel === 'palabra' ? norma(nombre) : `${norma(contexto)}|${norma(nombre)}`;
    const x = mapa.get(clave);
    if (x) {
      x.gasto += gasto;
      if (x.resultados !== null && res !== null) x.resultados += res;
      x.clics += iC >= 0 ? numero(f[iC] || '') : 0;
      x.impresiones += iM >= 0 ? numero(f[iM] || '') : 0;
    } else {
      mapa.set(clave, {
        nombre, contexto, gasto, resultados: res,
        clics: iC >= 0 ? numero(f[iC] || '') : 0,
        impresiones: iM >= 0 ? numero(f[iM] || '') : 0,
      });
    }
  }
  const detalle = [...mapa.values()]
    .map((x) => ({ ...x, gasto: r2(x.gasto), resultados: x.resultados === null ? null : r2(x.resultados), clics: r2(x.clics), impresiones: r2(x.impresiones) }))
    .filter((x) => x.gasto > 0)
    .sort((a, b) => b.gasto - a.gasto || (a.nombre < b.nombre ? -1 : a.nombre > b.nombre ? 1 : 0));
  if (!detalle.length) return { ok: false, error: 'sin_filas', columnas: enc.slice(0, 30) };
  const gasto = r2(detalle.reduce((s, x) => s + x.gasto, 0));
  const sin = detalle.filter((x) => tiene && (x.resultados || 0) <= 0);
  const gastoSin = tiene ? r2(sin.reduce((s, x) => s + x.gasto, 0)) : null;
  const candidatas = (tiene ? sin : detalle).filter((x) => x.gasto >= R.gasto_minimo_fuga);
  const fugas = candidatas.slice(0, R.fugas_mostradas).map((x) => ({ nombre: x.nombre, contexto: x.contexto, gasto: x.gasto, clics: x.clics }));
  let mejor: Mejor | null = null;
  if (tiene) {
    for (const x of detalle) {
      const r = x.resultados || 0;
      if (r <= 0) continue;
      const cpr = r2(x.gasto / r);
      if (!mejor || cpr < mejor.costo_por_resultado || (cpr === mejor.costo_por_resultado && x.gasto > mejor.gasto)) {
        mejor = { nombre: x.nombre, contexto: x.contexto, gasto: x.gasto, resultados: r, costo_por_resultado: cpr };
      }
    }
  }
  return {
    ok: true,
    plataforma: plat,
    moneda: mon,
    nivel,
    filas: filas.length,
    gasto,
    tiene_resultados: tiene,
    resultados: tiene ? r2(detalle.reduce((s, x) => s + (x.resultados || 0), 0)) : null,
    resultados_no_clientes: noClientes,
    gasto_sin_resultado: gastoSin,
    sin_resultado_de_cada_100: tiene && gasto > 0 ? Math.round((100 * (gastoSin || 0)) / gasto) : null,
    partes: detalle.length,
    partes_sin_resultado: tiene ? sin.length : null,
    fugas,
    mejor,
    detalle,
  };
}

export type Junto = {
  archivos: number;
  por_moneda: { moneda: string | null; gasto: number; gasto_sin_resultado: number | null; sin_resultado_de_cada_100: number | null }[];
  fugas: (Fuga & { plataforma: string; nivel: Nivel; moneda: string | null })[];
  algun_sin_medir: boolean;
  cambio: { es: string; en: string };
};

/** Varias lecturas (hasta 3 plataformas) → totales por moneda, las 3 fugas más grandes y el primer cambio. */
export function juntar(ls: Lectura[]): Junto {
  const oks = ls.filter((l): l is Extract<Lectura, { ok: true }> => l.ok);
  const mon = new Map<string, { moneda: string | null; gasto: number; sin: number; medido: boolean }>();
  for (const l of oks) {
    const k = l.moneda || '';
    const x = mon.get(k) || { moneda: l.moneda, gasto: 0, sin: 0, medido: true };
    x.gasto += l.gasto;
    if (l.gasto_sin_resultado === null) x.medido = false; else x.sin += l.gasto_sin_resultado;
    mon.set(k, x);
  }
  const por_moneda = [...mon.values()].map((x) => ({
    moneda: x.moneda,
    gasto: r2(x.gasto),
    gasto_sin_resultado: x.medido ? r2(x.sin) : null,
    sin_resultado_de_cada_100: x.medido && x.gasto > 0 ? Math.round((100 * x.sin) / x.gasto) : null,
  }));
  const medidas = oks.filter((l) => l.tiene_resultados);
  const fugas = medidas
    .flatMap((l) => l.fugas.map((f) => ({ ...f, plataforma: l.plataforma, nivel: l.nivel, moneda: l.moneda })))
    .sort((a, b) => b.gasto - a.gasto || (a.nombre < b.nombre ? -1 : a.nombre > b.nombre ? 1 : 0))
    .slice(0, R.fugas_mostradas);
  const algun = oks.some((l) => !l.tiene_resultados);
  let cambio: { es: string; en: string };
  const T = R.textos.cambio;
  if (fugas.length) {
    const f = fugas[0];
    const t = T[f.nivel];
    cambio = {
      es: t.es.replace('{nombre}', () => f.nombre).replace('{monto}', () => dinero(f.gasto, f.moneda)),
      en: t.en.replace('{nombre}', () => f.nombre).replace('{monto}', () => dinero(f.gasto, f.moneda)),
    };
  } else if (algun || !oks.length) cambio = { ...T.sin_medir };
  else cambio = { ...T.sin_fugas };
  return { archivos: oks.length, por_moneda, fugas, algun_sin_medir: algun, cambio };
}

/** «USD 1,234» (≥ 100 sin centavos) o «USD 61.50»; sin moneda, «$». Igual en los dos idiomas. */
export function dinero(n: number, moneda: string | null): string {
  const entero = Math.abs(n) >= 100;
  const v = entero ? Math.round(n) : r2(n);
  const [e, d] = (entero ? String(v) : v.toFixed(2)).split('.');
  const miles = e.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const cifra = d ? `${miles}.${d}` : miles;
  return moneda ? `${moneda} ${cifra}` : `$${cifra}`;
}

export function nombrePlataforma(id: string, l: Lang): string {
  const p = R.plataformas.find((x) => x.id === id);
  return p ? p[l] : R.otra_plataforma[l];
}

export function nombreNivel(n: Nivel, plataforma: string, l: Lang): string {
  const x = R.nombres_nivel[n] as Record<string, string>;
  return (plataforma === 'meta' && x[`meta_${l}`]) || x[l];
}

export const textoError = (e: keyof typeof reglasJson.textos.errores, l: Lang) => R.textos.errores[e][l];
