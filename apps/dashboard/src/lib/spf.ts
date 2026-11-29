/**
 * Verificador de registro SPF (Área 02 · Ciro, frente 1 de herramientas gratuitas). 0 tokens de LLM.
 *
 * MISMA especificación que ~/.hermes/omona/seguridad/medir_spf_us.py (la línea base):
 * RFC 7208 — un solo registro v=spf1, sintaxis, tope de 10 consultas DNS (include, a, mx, ptr,
 * exists, redirect), tope de 2 consultas vacías, include roto = permerror, cierre «all», mecanismos
 * permisivos u obsoletos y si el proveedor de correo (MX) está autorizado. Cambia una y cambias las
 * dos; si re-mides, actualiza BASE_SPF y la línea de /llms-full.txt.
 *
 * El resolvedor se inyecta (DoH en la API), así la lógica no depende de la red.
 */

export type Estado = 'ok' | 'aviso' | 'brecha' | 'na';
export type IdSpf = 'registro' | 'sintaxis' | 'consultas' | 'vacias' | 'cierre' | 'permisivo' | 'proveedor';
export type Veredicto = 'sin-spf' | 'roto' | 'debil' | 'valido';
export type Proveedor = 'google' | 'microsoft365' | 'zoho' | 'godaddy' | 'otro' | 'sin-mx';

export const TOPE_CONSULTAS = 10;
export const TOPE_VACIAS = 2;
/** Tope duro de expansión por diagnóstico (protege la API y el medidor de árboles enormes). */
export const TOPE_EXPANSION = 40;

export type RespuestaDns = { estado: 'ok' | 'nx' | 'vacio' | 'error'; datos: string[] };
export type Consultar = (nombre: string, tipo: 'TXT' | 'MX' | 'A' | 'AAAA') => Promise<RespuestaDns>;

/** Une las cadenas de un TXT de DoH: "v=spf1 a" "include:x ~all" → v=spf1 a include:x ~all */
export function unirTxt(data: string): string {
  const partes = data.match(/"((?:[^"\\]|\\.)*)"/g);
  if (!partes) return data.trim();
  return partes.map((p) => p.slice(1, -1).replace(/\\"/g, '"')).join('');
}

export function registrosSpf(txts: string[]): string[] {
  return txts.map(unirTxt).filter((t) => /^v=spf1(\s|$)/i.test(t.trim())).map((t) => t.trim());
}

const COSTOSOS = new Set(['include', 'a', 'mx', 'ptr', 'exists']);
const MECANISMOS = new Set(['all', 'include', 'a', 'mx', 'ptr', 'ip4', 'ip6', 'exists']);
const DOMINIO_RE = /^(?=.{1,253}$)(?:[a-z0-9_](?:[a-z0-9_-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}\.?$/i;
const IP4_RE = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;

export type Termino = {
  texto: string;
  calificador: '+' | '-' | '~' | '?';
  nombre: string;
  valor: string | null;
  cidr4: number | null;
  esModificador: boolean;
};

export type Analisis = {
  terminos: Termino[];
  errores: string[];
  redirect: string | null;
  all: '+' | '-' | '~' | '?' | null;
  ptr: boolean;
  amplio: boolean;
  macros: boolean;
};

/** Analiza un registro v=spf1 sin red. */
export function analizar(registro: string): Analisis {
  const tokens = registro.trim().split(/\s+/).slice(1);
  const out: Analisis = { terminos: [], errores: [], redirect: null, all: null, ptr: false, amplio: false, macros: false };
  let redirects = 0;
  let exps = 0;
  for (const tok of tokens) {
    if (tok.includes('%{')) out.macros = true;
    const mod = /^([a-z][a-z0-9_.-]*)=(.*)$/i.exec(tok);
    if (mod) {
      const n = mod[1].toLowerCase();
      if (MECANISMOS.has(n)) {
        out.errores.push(`${tok} (${n} va con «:», no con «=»)`);
        continue;
      }
      if (n === 'redirect') {
        redirects++;
        out.redirect = mod[2].toLowerCase();
        if (!mod[2].includes('%{') && !DOMINIO_RE.test(mod[2])) out.errores.push(tok);
      }
      if (n === 'exp') exps++;
      out.terminos.push({ texto: tok, calificador: '+', nombre: n, valor: mod[2], cidr4: null, esModificador: true });
      continue;
    }
    const m = /^([+\-~?])?([a-z0-9]+)(?::([^/]+))?((?:\/\d+)?(?:\/\/\d+)?)?$/i.exec(tok);
    if (!m || !MECANISMOS.has(m[2].toLowerCase())) {
      out.errores.push(tok);
      continue;
    }
    const cal = (m[1] || '+') as Termino['calificador'];
    const nombre = m[2].toLowerCase();
    const valor = m[3] ?? null;
    const cidr = m[4] ? /^\/(\d+)/.exec(m[4]) : null;
    const cidr4 = cidr ? Number(cidr[1]) : null;
    let valido = true;
    if (nombre === 'all' && (valor !== null || m[4])) valido = false;
    if ((nombre === 'include' || nombre === 'exists') && (!valor || (!valor.includes('%{') && !DOMINIO_RE.test(valor)))) valido = false;
    if ((nombre === 'a' || nombre === 'mx' || nombre === 'ptr') && valor && !valor.includes('%{') && !DOMINIO_RE.test(valor)) valido = false;
    if (nombre === 'ip4') {
      const ip = valor ? IP4_RE.exec(valor) : null;
      if (!ip || ip.slice(1).some((x) => Number(x) > 255) || (cidr4 !== null && cidr4 > 32)) valido = false;
      else if (cidr4 !== null && cidr4 <= 8) out.amplio = true;
    }
    if (nombre === 'ip6') {
      if (!valor || !valor.includes(':') || !/^[0-9a-f:.]+$/i.test(valor) || (cidr4 !== null && cidr4 > 128)) valido = false;
      else if (cidr4 !== null && cidr4 <= 16) out.amplio = true;
    }
    if ((nombre === 'a' || nombre === 'mx') && cidr4 !== null && cidr4 > 32) valido = false;
    if (!valido) {
      out.errores.push(tok);
      continue;
    }
    if (nombre === 'all') {
      if (out.all === null) out.all = cal;
    }
    if (nombre === 'ptr') out.ptr = true;
    out.terminos.push({ texto: tok, calificador: cal, nombre, valor, cidr4, esModificador: false });
  }
  if (redirects > 1) out.errores.push('redirect= repetido');
  if (exps > 1) out.errores.push('exp= repetido');
  return out;
}

export type Nodo = {
  dominio: string;
  via: string; // 'raíz' | 'include' | 'redirect'
  registro: string | null;
  consultas: number; // consultas que cuesta este nodo y todo lo que cuelga de él
  propias: number; // mecanismos con costo en este registro
  vacias: number;
  problema: string | null; // 'sin-spf' | 'multiple' | 'nx' | 'bucle' | 'sintaxis' | 'tope' | 'error-dns'
  hijos: Nodo[];
};

type Ctx = { consultar: Consultar; expandidos: number; vacias: number; incluye: Set<string>; erroresArbol: number; macros: boolean };

async function vacio(ctx: Ctx, nombre: string, tipo: 'MX' | 'A'): Promise<boolean> {
  const r = await ctx.consultar(nombre, tipo);
  if (r.estado === 'error') return false;
  if (tipo === 'A' && r.estado !== 'nx' && r.datos.length === 0) {
    const r6 = await ctx.consultar(nombre, 'AAAA');
    return r6.estado !== 'error' && r6.datos.length === 0;
  }
  return r.estado === 'nx' || r.datos.length === 0;
}

async function expandir(ctx: Ctx, dominio: string, via: string, camino: string[]): Promise<Nodo> {
  const d = dominio.toLowerCase().replace(/\.$/, '');
  const nodo: Nodo = { dominio: d, via, registro: null, consultas: 0, propias: 0, vacias: 0, problema: null, hijos: [] };
  if (camino.includes(d)) {
    nodo.problema = 'bucle';
    ctx.erroresArbol++;
    return nodo;
  }
  if (ctx.expandidos >= TOPE_EXPANSION) {
    nodo.problema = 'tope';
    return nodo;
  }
  ctx.expandidos++;
  ctx.incluye.add(d);
  const r = await ctx.consultar(d, 'TXT');
  if (r.estado === 'error') {
    nodo.problema = 'error-dns';
    return nodo;
  }
  const regs = registrosSpf(r.datos);
  if (via !== 'raíz' && (r.estado === 'nx' || r.datos.length === 0)) {
    nodo.vacias = 1;
    ctx.vacias++;
  }
  if (regs.length === 0) {
    nodo.problema = r.estado === 'nx' ? 'nx' : 'sin-spf';
    if (via !== 'raíz') ctx.erroresArbol++;
    return nodo;
  }
  if (regs.length > 1) {
    nodo.problema = 'multiple';
    nodo.registro = regs[0];
    if (via !== 'raíz') ctx.erroresArbol++;
  } else nodo.registro = regs[0];
  const an = analizar(nodo.registro);
  if (an.macros) ctx.macros = true;
  if (an.errores.length && via !== 'raíz') {
    nodo.problema = nodo.problema ?? 'sintaxis';
    ctx.erroresArbol++;
  }
  const tareas: Promise<Nodo | number>[] = [];
  for (const t of an.terminos) {
    if (t.esModificador) continue;
    if (!COSTOSOS.has(t.nombre)) continue;
    nodo.propias++;
    if (t.valor && t.valor.includes('%{')) continue; // macro: cuenta, no se expande
    const objetivo = (t.valor || d).toLowerCase();
    if (t.nombre === 'include') tareas.push(expandir(ctx, objetivo, 'include', [...camino, d]));
    else if (t.nombre === 'a') tareas.push(vacio(ctx, objetivo, 'A').then((v) => (v ? 1 : 0)));
    else if (t.nombre === 'mx') tareas.push(vacio(ctx, objetivo, 'MX').then((v) => (v ? 1 : 0)));
    else if (t.nombre === 'exists') tareas.push(vacio(ctx, objetivo, 'A').then((v) => (v ? 1 : 0)));
  }
  // redirect= solo aplica si el registro no trae «all».
  if (an.redirect && an.all === null) {
    nodo.propias++;
    if (!an.redirect.includes('%{')) tareas.push(expandir(ctx, an.redirect, 'redirect', [...camino, d]));
  }
  const res = await Promise.all(tareas);
  let sub = 0;
  for (const x of res) {
    if (typeof x === 'number') {
      nodo.vacias += x;
      ctx.vacias += x;
    } else {
      nodo.hijos.push(x);
      sub += x.consultas;
    }
  }
  nodo.consultas = nodo.propias + sub;
  return nodo;
}

export function proveedorDeMx(hosts: string[]): Proveedor {
  if (!hosts.length) return 'sin-mx';
  const h = hosts.join(' ').toLowerCase();
  if (h.includes('outlook.com')) return 'microsoft365';
  if (h.includes('google.com') || h.includes('googlemail.com')) return 'google';
  if (h.includes('zoho.')) return 'zoho';
  if (h.includes('secureserver.net')) return 'godaddy';
  return 'otro';
}

/** Include que autoriza a cada proveedor (lo que buscamos en el árbol). */
export const INCLUDE_PROVEEDOR: Record<'google' | 'microsoft365' | 'zoho' | 'godaddy', { buscar: RegExp; poner: string }> = {
  google: { buscar: /^_spf\.google\.com$/, poner: 'include:_spf.google.com' },
  microsoft365: { buscar: /^spf\.protection\.outlook\.com$/, poner: 'include:spf.protection.outlook.com' },
  zoho: { buscar: /(^|\.)zoho(mail)?\.(com|eu|in|com\.au)$/, poner: 'include:zohomail.com' },
  godaddy: { buscar: /(^|\.)secureserver\.net$/, poner: 'include:secureserver.net' },
};

export type Control = { estado: Estado; detalle: string };

export type ResultadoSpf = {
  dominio: string;
  registros: string[];
  registro: string | null;
  analisis: Analisis | null;
  arbol: Nodo | null;
  consultas: number;
  vacias: number;
  includeRoto: boolean;
  cierre: '+' | '-' | '~' | '?' | null; // null = sin all (neutral por defecto)
  proveedor: Proveedor;
  proveedorAutorizado: boolean | null;
  controles: Record<IdSpf, Estado>;
  veredicto: Veredicto;
  propuesto: string | null;
};

function cierreEfectivo(nodo: Nodo | null, an: Analisis | null): '+' | '-' | '~' | '?' | null {
  if (!an) return null;
  if (an.all !== null) return an.all;
  const red = nodo?.hijos.find((h) => h.via === 'redirect');
  if (red?.registro) return analizar(red.registro).all;
  return null;
}

/** Une varios registros en uno, quita ptr e includes rotos, autoriza al proveedor y cierra con ~all/-all. */
export function proponer(r: Omit<ResultadoSpf, 'propuesto'>): string | null {
  if (r.veredicto === 'valido' && r.controles.cierre === 'ok' && r.controles.proveedor !== 'brecha') return null;
  const rotos = new Set((r.arbol?.hijos ?? []).filter((h) => h.via === 'include' && (h.problema === 'nx' || h.problema === 'sin-spf' || h.problema === 'bucle')).map((h) => h.dominio));
  const vistos = new Set<string>();
  const terminos: string[] = [];
  let duro = false;
  let redirect: string | null = null;
  const fuentes = r.registros.length ? r.registros : [];
  for (const reg of fuentes) {
    const an = analizar(reg);
    if (an.all === '-') duro = true;
    for (const t of an.terminos) {
      if (t.nombre === 'all' || t.nombre === 'ptr' || t.nombre === 'exp') continue;
      if (t.nombre === 'redirect') {
        redirect = redirect ?? t.texto;
        continue;
      }
      if (t.nombre === 'include' && t.valor && rotos.has(t.valor.toLowerCase())) continue;
      if ((t.nombre === 'ip4' && t.cidr4 !== null && t.cidr4 <= 8) || (t.nombre === 'ip6' && t.cidr4 !== null && t.cidr4 <= 16)) continue;
      const k = t.texto.replace(/^\+/, '').toLowerCase();
      if (vistos.has(k)) continue;
      vistos.add(k);
      terminos.push(t.texto.replace(/^\+/, ''));
    }
  }
  if (r.proveedorAutorizado === false && r.proveedor in INCLUDE_PROVEEDOR) {
    const inc = INCLUDE_PROVEEDOR[r.proveedor as keyof typeof INCLUDE_PROVEEDOR].poner;
    if (!vistos.has(inc)) terminos.unshift(inc);
  }
  if (!terminos.length && !redirect) {
    if (r.proveedor in INCLUDE_PROVEEDOR) terminos.push(INCLUDE_PROVEEDOR[r.proveedor as keyof typeof INCLUDE_PROVEEDOR].poner);
    else return null;
  }
  if (redirect && !terminos.length) return `v=spf1 ${redirect}`;
  const nuevo = ['v=spf1', ...terminos, duro ? '-all' : '~all'].join(' ');
  return r.registros.length === 1 && nuevo.toLowerCase() === r.registros[0].replace(/\s+/g, ' ').toLowerCase() ? null : nuevo;
}

/** Servicios de SPF alojado o «aplanado»: autorizan al proveedor sin su include literal. */
export const SPF_ALOJADO = /(ondmarc|dmarcly|powerspf|vali\.email|easydmarc|autospf|_spfm\.|dmarcian|sendmarc|redsift|mailhardener|spf\.smart|spfprotect|uriports|dmarcadvisor|spf\.has\.pm)/i;

export function posibleAplanado(an: Analisis, incluye: Iterable<string>, macros: boolean): boolean {
  if (macros || an.redirect !== null || an.terminos.some((t) => t.nombre === 'ip4' || t.nombre === 'ip6')) return true;
  for (const d of incluye) if (SPF_ALOJADO.test(d)) return true;
  return false;
}

/** Evalúa el SPF de un dominio. `mxHosts` = hosts MX ya leídos (para el control de proveedor). */
export async function evaluarSpf(dominio: string, consultar: Consultar, mxHosts: string[]): Promise<ResultadoSpf> {
  const ctx: Ctx = { consultar, expandidos: 0, vacias: 0, incluye: new Set(), erroresArbol: 0, macros: false };
  const txt = await consultar(dominio, 'TXT');
  const registros = txt.estado === 'error' ? [] : registrosSpf(txt.datos);
  const proveedor = proveedorDeMx(mxHosts);
  const base = { dominio, registros, proveedor };
  if (!registros.length) {
    const controles: Record<IdSpf, Estado> = { registro: 'brecha', sintaxis: 'na', consultas: 'na', vacias: 'na', cierre: 'na', permisivo: 'na', proveedor: 'na' };
    const r0 = { ...base, registro: null, analisis: null, arbol: null, consultas: 0, vacias: 0, includeRoto: false, cierre: null, proveedorAutorizado: null, controles, veredicto: 'sin-spf' as Veredicto };
    return { ...r0, propuesto: proponer(r0) };
  }
  const registro = registros[0];
  const analisis = analizar(registro);
  const arbol = await expandir(ctx, dominio, 'raíz', []);
  // La raíz ya consultó TXT; expandir() lo repite con caché del resolvedor.
  const consultas = arbol.consultas;
  const vacias = ctx.vacias;
  const includeRoto = ctx.erroresArbol > 0;
  const cierre = cierreEfectivo(arbol, analisis);
  let proveedorAutorizado: boolean | null = null;
  if (proveedor in INCLUDE_PROVEEDOR) {
    const re = INCLUDE_PROVEEDOR[proveedor as keyof typeof INCLUDE_PROVEEDOR].buscar;
    proveedorAutorizado = [...ctx.incluye].some((x) => re.test(x));
  }
  const controles: Record<IdSpf, Estado> = {
    registro: registros.length === 1 ? 'ok' : 'brecha',
    sintaxis: analisis.errores.length ? 'brecha' : 'ok',
    consultas: consultas > TOPE_CONSULTAS ? 'brecha' : consultas >= 9 ? 'aviso' : 'ok',
    vacias: includeRoto || vacias > TOPE_VACIAS ? 'brecha' : vacias > 0 ? 'aviso' : 'ok',
    cierre: cierre === '-' ? 'ok' : cierre === '~' ? 'aviso' : 'brecha',
    permisivo: cierre === '+' || analisis.amplio ? 'brecha' : analisis.ptr ? 'aviso' : 'ok',
    // Sin el include del proveedor pero con IPs propias o redirect: puede ser un registro «aplanado» → aviso.
    proveedor: proveedorAutorizado === null ? 'na' : proveedorAutorizado ? 'ok' : posibleAplanado(analisis, ctx.incluye, ctx.macros || analisis.macros) ? 'aviso' : 'brecha',
  };
  const roto = controles.registro === 'brecha' || controles.sintaxis === 'brecha' || controles.consultas === 'brecha' || controles.vacias === 'brecha';
  const debil = controles.cierre === 'brecha' || controles.permisivo === 'brecha' || controles.proveedor === 'brecha';
  const veredicto: Veredicto = roto ? 'roto' : debil ? 'debil' : 'valido';
  const r1 = { ...base, registro, analisis, arbol, consultas, vacias, includeRoto, cierre, proveedorAutorizado, controles, veredicto };
  return { ...r1, propuesto: proponer(r1) };
}

/**
 * Línea base pública: medir_spf_us.py sobre los 604 dominios con MX de miembros de las cámaras
 * hispanas FWHCC (TX) y SHCCNJ (NJ), 29-nov-2026 (DoH, 4.9 s). Porcentajes sobre `n` salvo donde
 * se indica. `pasa`: registro sobre n; sintaxis…permisivo sobre conSpf; proveedor sobre proveedorMedible.
 */
export const BASE_SPF = {
  fecha: '2026-11-29',
  n: 604,
  conSpf: 552,
  sinSpf: 8.6,
  multiple: 1.3,
  masDeDiez: 2.8,
  nueveODiez: 7.0,
  includeRoto: 1.3,
  validos: 83.6,
  rotos: 5.8,
  sinFuncional: 14.4,
  medianaConsultas: 3,
  /** Sobre conSpf. */
  cierre: { menos: 46.2, tilde: 52.4, pregunta: 0.9, mas: 0.0, ninguno: 0.5 },
  ptr: 0.5,
  proveedorMedible: 353,
  proveedorNoAutorizado: 2.3,
  proveedorSinInclude: 12.2,
  pasa: { registro: 90.1, sintaxis: 99.1, consultas: 89.3, vacias: 97.8, cierre: 46.2, permisivo: 99.5, proveedor: 87.8 } as Record<IdSpf, number>,
} as const;
