/**
 * Datos MX · búsqueda por nombre en el directorio completo: `/datos/v1/directorio?tipo=empresa&vista=lista`.
 * Un renglón por RFC, nunca unido por nombre. Totales, filtros y orden son de la API y cubren todo el resultado.
 */
import { RFC12 } from './datosMxIdentidad';
import { FUENTE_LEI, situacionLei } from './datosMxLei';
import type { Empresa, Estado, FuenteMeta } from './datosMxModelo';

export const POR_PAGINA = 20;
/** La misma nota que da la API con cada resultado, para leerla antes de buscar. */
export const NOTA =
  'Una empresa se identifica por RFC de 12; un establecimiento, por CLEE. No se unen por nombre: el mismo nombre no prueba que sean la misma sociedad. Que no aparezca no prueba que no exista ni que esté al corriente. Datos públicos transformados por Omona, sin aval oficial.';
type Cita = { institucion: string; conjunto: string; corte: string; licencia: string; licencia_url?: string; url: string };
type RenglonDir = {
  tipo: string;
  rfc: string;
  nombre: string | null;
  estados: string[];
  situaciones: string[];
  fuentes: string[];
  corte: string;
  hechos_total: number;
};
export type PaginaNombre = {
  resultados: RenglonDir[];
  total: number;
  avisos: string[];
  nota: string;
  fuentes: Record<string, Cita>;
  facetas: {
    estado: { estado: string; empresas: number }[];
    fuente: { fuente: string; institucion: string; conjunto: string; empresas: number }[];
  };
  cobertura: {
    empresas: number;
    parcial?: boolean;
    listas_sat?: { corte: string };
    fuentes_retiradas?: string[];
  };
};
/** `dentro`: también a mitad de palabra. «auto» si la búsqueda normal no halló nada; «pedido» si la persona lo eligió. */
export type EstadoNombre = Estado & { dentro?: 'auto' | 'pedido' };

/** Correos, teléfonos, CURP y RFC de persona no se consultan. */
export const datoPersonal = (q: string) =>
  /\S@\S+\.\S|\d{10}|^\d{7,}$|(^|[^A-ZÑ&])[A-ZÑ&]{4}\d{6}[A-Z0-9]{3}/.test(
    q.trim().toUpperCase().replace(/(\d)[\s().-]+(?=\d)/g, '$1'),
  );

export async function buscarNombre(e: EstadoNombre, leer: <T>(ruta: string) => Promise<T>): Promise<PaginaNombre> {
  const desde = (e.pagina - 1) * POR_PAGINA,
    p = new URLSearchParams({ tipo: 'empresa', vista: 'lista', limite: String(POR_PAGINA), desde: String(desde) });
  p.set('q', e.q);
  if (e.dentro) p.set('dentro', 'si');
  for (const k of ['estado', 'fuente'] as const) if (e.f[k].length) p.set(k, e.f[k][0]);
  if (e.orden) {
    p.set('orden', 'rfc');
    p.set('dir', e.orden.dir);
  }
  const x = await leer<PaginaNombre>('directorio?' + p);
  // Una respuesta incompleta es una falla, no una búsqueda sin resultados.
  if (!Number.isSafeInteger(x.total) || !x.cobertura || !x.facetas || !x.fuentes || !Array.isArray(x.resultados))
    throw Error();
  if (!x.cobertura.fuentes_retiradas && x.resultados.length !== Math.max(0, Math.min(POR_PAGINA, x.total - desde)))
    throw Error();
  for (const r of x.resultados)
    if (r.tipo !== 'empresa' || !RFC12.test(r.rfc) || !r.fuentes?.length || !r.fuentes.every((s) => x.fuentes[s]))
      throw Error();
  return x;
}

/** El mismo renglón que arma la búsqueda por RFC. */
export const filaDe = (r: RenglonDir): Empresa => ({
  id: r.rfc,
  rfc: r.rfc,
  nombre: r.nombre || 'Nombre no publicado',
  ficha: false,
  detalle: [],
  situaciones: r.fuentes.includes(FUENTE_LEI) ? r.situaciones.map(situacionLei) : r.situaciones,
  estado: r.estados.join(', ') || null,
  fuentes: r.fuentes,
  temas: [],
  anios: [],
  corte: r.corte,
  registros: r.hechos_total,
});

export function metasDe(x: PaginaNombre): Record<string, FuenteMeta> {
  const m: Record<string, FuenteMeta> = Object.create(null);
  for (const f of x.facetas.fuente)
    m[f.fuente] = { slug: f.fuente, nombre: f.conjunto, institucion: f.institucion, corte: '', liga: '', licencia: '', filas: 0 };
  for (const [slug, c] of Object.entries(x.fuentes))
    m[slug] = { slug, nombre: c.conjunto, institucion: c.institucion, corte: c.corte, liga: c.url, licencia: c.licencia, filas: 0 };
  return m;
}
