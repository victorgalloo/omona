/**
 * Candados comunes de la puerta para agentes (MCP y API pública, 11-dic-2026).
 *
 * Cada verificador ya rechaza `.gov`, `.mil`, `.edu`, `gob.xx`, `edu.xx` e internos. Lo que se
 * colaba: universidades y escuelas con dominio propio sin `.edu` (en México casi todas: unam.mx,
 * ipn.mx, tec.mx…), `ac.xx` (universidades de Reino Unido, Japón, India…) y distritos escolares
 * `k12` de EE. UU. Educación queda fuera de Omona: se rechaza aquí, antes de llamar al verificador.
 *
 * Límite honesto: es una lista, no un clasificador; una escuela que no esté aquí pasa.
 */
const EDUCACION_PATRON = /(?:^|\.)(?:ac\.[a-z]{2}|k12\.[a-z]{2}\.us|sch\.[a-z]{2}|school\.nz|edu(?:\.[a-z]{2})?)$/i;

/** Universidades y sistemas educativos de México con dominio `.mx` sin `.edu`. */
const EDUCACION_MX = new Set([
  'unam.mx', 'ipn.mx', 'tec.mx', 'itesm.mx', 'udg.mx', 'uanl.mx', 'ugto.mx', 'buap.mx', 'uv.mx', 'uady.mx',
  'uaq.mx', 'uabc.mx', 'uaslp.mx', 'uacj.mx', 'uach.mx', 'uaem.mx', 'uaeh.mx', 'ujat.mx', 'umich.mx', 'unison.mx',
  'uat.mx', 'uaa.mx', 'uaz.mx', 'uagro.mx', 'uas.mx', 'uady.mx', 'uam.mx', 'itam.mx', 'ibero.mx', 'anahuac.mx',
  'udlap.mx', 'uag.mx', 'iteso.mx', 'lasalle.mx', 'uvm.mx', 'unitec.mx', 'upaep.mx', 'udem.mx', 'tecmilenio.mx',
  'cetys.mx', 'up.mx', 'ulsa.mx', 'uteg.mx', 'unid.mx', 'conalep.mx', 'colmex.mx', 'cide.mx', 'cinvestav.mx',
  'tecnm.mx', 'uaemex.mx', 'ucol.mx', 'uqroo.mx', 'unach.mx', 'unacar.mx', 'uabcs.mx', 'uatx.mx', 'ujed.mx',
]);

export function esEducacion(dominio: string): boolean {
  const d = dominio.toLowerCase().replace(/\.$/, '');
  if (EDUCACION_PATRON.test(d)) return true;
  // El dominio o cualquiera de sus padres (www.unam.mx, correo.ipn.mx…).
  const partes = d.split('.');
  for (let i = 0; i < partes.length - 1; i++) if (EDUCACION_MX.has(partes.slice(i).join('.'))) return true;
  return false;
}

/** Extrae el dominio de lo que mande un agente: dominio, URL o correo. `null` si no parece dominio. */
export function dominioDe(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  let d = raw.trim().toLowerCase();
  d = d.replace(/^https?:\/\//, '').replace(/^[^@/]*@/, '').split('/')[0].split('?')[0].split('#')[0].split(':')[0];
  d = d.replace(/\.$/, '');
  if (!d || d.length > 190 || !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/i.test(d)) return null;
  return d;
}
