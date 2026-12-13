/**
 * Datos MX · primera tanda de páginas de empresa y listados navegables (data/datos-mx/empresas/, los escribe
 * ~/.hermes/omona/datos-mx/agentes/abrir/b/generar.py con lo que el Worker sirve). Se lee del disco del servidor una
 * vez por proceso: los listados no le cuestan ninguna petición al Worker.
 */
import fs from 'fs';
import path from 'path';
import { tema, type Empresa } from './datosMxModelo';

export type EmpresaTanda = { n: string; s: string[]; e: string | null; a: number[]; f: string[]; t: string[]; g: number; c: string; h: number; m: string; r: string[];
  d: [string, string, string, string, [string, string][]][] };
export type Lista = { clave: string; grupo: 'situacion' | 'fuente' | 'estado'; titulo: string; desc: string; rfcs: string[] };
export const POR_PAGINA_LISTA = 100;

let cache: { tanda: Record<string, EmpresaTanda>; listas: Lista[]; generado: string } | null = null;
function cargar() {
  if (cache) return cache;
  const dir = path.join(process.cwd(), 'data', 'datos-mx', 'empresas');
  const tanda = JSON.parse(fs.readFileSync(path.join(dir, 'tanda1.json'), 'utf8'));
  const listas = JSON.parse(fs.readFileSync(path.join(dir, 'listas.json'), 'utf8'));
  cache = { tanda: tanda.empresas, listas: listas.listas, generado: tanda.generado };
  return cache;
}
export const tanda = () => cargar().tanda;
export const listas = () => cargar().listas;
export const lista = (clave: string) => cargar().listas.find((l) => l.clave === clave) || null;
export const enTanda = (rfc: string) => !!cargar().tanda[rfc];

/** Una empresa de la tanda con la forma que usa la tabla de búsqueda (mismo modelo que /datos?q=). */
export function aEmpresa(rfc: string, x: EmpresaTanda): Empresa {
  return {
    id: rfc, nombre: x.n, rfc, situaciones: x.s, estado: x.e, anios: x.a, fuentes: x.f, temas: x.t.length ? x.t : x.f.map(tema), registros: x.g, corte: x.c,
    detalle: x.d.map(([fuente, tabla, corte, liga, campos]) => ({ fuente, tabla, corte, liga, campos })),
  };
}
export function pagina(l: Lista, n: number): Empresa[] {
  const t = tanda();
  return l.rfcs.slice((n - 1) * POR_PAGINA_LISTA, n * POR_PAGINA_LISTA).filter((r) => t[r]).map((r) => aEmpresa(r, t[r]));
}
/**
 * Enlazado interno de una empresa: los listados donde ESTÁ (miembro) y empresas vecinas. Si no está en ninguno (no
 * entró en la tanda), se usa el primer listado de su misma situación (`claves`, de clavesDe) y se dice así: nunca se
 * da a entender que la empresa pertenece a un listado donde no está.
 */
export function relacionadas(rfc: string, claves: string[], max = 8): { lista: Lista | null; miembro: boolean; listas: Lista[]; vecinas: { rfc: string; nombre: string; s: string }[] } {
  const ls = listas(), t = tanda();
  const donde = ls.filter((l) => l.rfcs.includes(rfc));
  const porClave = (k: string) => ls.find((x) => x.clave === k);
  const miembro = claves.map((k) => donde.find((x) => x.clave === k)).find(Boolean) || donde.find((x) => x.grupo === 'situacion') || donde[0] || null;
  const l = miembro || claves.map(porClave).find(Boolean) || null;
  let vecinas: string[] = [];
  if (l) {
    const i = l.rfcs.indexOf(rfc);
    vecinas = i < 0 ? l.rfcs.slice(0, max) : [...l.rfcs.slice(i + 1, i + 1 + max), ...l.rfcs.slice(Math.max(0, i - max), i)].slice(0, max);
  }
  return { lista: l, miembro: !!miembro, listas: donde, vecinas: vecinas.filter((r) => r !== rfc && t[r]).map((r) => ({ rfc: r, nombre: t[r].n, s: t[r].s[0] || '' })) };
}
