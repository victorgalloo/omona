import reglasJson from '../../../data/alarma-tienda/reglas.json';

/**
 * Producto p-020 · dominios parecidos al de la tienda (Alarma de tu tienda). Misma regla que
 * ~/.hermes/omona/modelo-negocio/giros/4-seguridad-tiendas/medir_tiendas.py (partes, variantes, parecidos) y que
 * ~/.hermes/omona/pmf/entrega/p-020/generar.py: lee data/alarma-tienda/reglas.json. Solo arma nombres y clasifica
 * respuestas de DNS: nunca visita esos dominios.
 */

export const REGLAS = reglasJson as typeof reglasJson;

export type TipoVariante = 'terminacion' | 'dedo';
export type Variante = { dominio: string; tipo: TipoVariante };

/** Separa nombre y terminación con la lista de terminaciones conocidas (la más larga primero: «com.mx» antes que «mx»). */
export function partes(d: string): [string, string] {
  for (const t of [...REGLAS.terminaciones].sort((a, b) => b.length - a.length)) {
    if (d.endsWith(`.${t}`)) return [d.slice(0, -(t.length + 1)), t];
  }
  const i = d.lastIndexOf('.');
  return [d.slice(0, i), d.slice(i + 1)];
}

/** Variantes a un paso: otra terminación, letra de menos, letra doble, letras volteadas y letras que se confunden. */
export function variantes(d: string): Variante[] {
  const [base, tld] = partes(d);
  const out = new Map<string, TipoVariante>();
  for (const t of REGLAS.terminaciones) if (t !== tld) out.set(`${base}.${t}`, 'terminacion');
  const dedo = (x: string) => {
    if (!out.has(x)) out.set(x, 'dedo');
  };
  for (let i = 0; i < base.length; i++) {
    dedo(`${base.slice(0, i)}${base.slice(i + 1)}.${tld}`);
    dedo(`${base.slice(0, i)}${base[i]}${base.slice(i)}.${tld}`);
    if (i < base.length - 1) dedo(`${base.slice(0, i)}${base[i + 1]}${base[i]}${base.slice(i + 2)}.${tld}`);
  }
  for (const [a, b] of REGLAS.homoglifos) if (base.includes(a)) dedo(`${base.replace(a, b)}.${tld}`);
  return Array.from(out.entries())
    .filter(([x]) => x !== d && x.split('.')[0].length > 2 && !x.startsWith('-') && !x.split('.')[0].endsWith('-') && !x.includes('..'))
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .slice(0, REGLAS.max_variantes)
    .map(([dominio, tipo]) => ({ dominio, tipo }));
}

export type ClaseParecido = 'propia_probable' | 'estacionada' | 'proteccion_marca' | 'ajena' | 'ajena_con_correo';

/**
 * Clasifica un dominio parecido con lo que contesta el DNS público. `nsPropios` = servidores de nombres del dominio
 * de la tienda. Mismo juego de servidores = probablemente del mismo dueño. MX nulo («0 .») no cuenta como correo.
 */
export function clasificar(nsPropios: string[], ns: string[], mx: string[]): ClaseParecido {
  const norm = (xs: string[]) => xs.map((x) => x.toLowerCase().replace(/\.$/, '')).sort();
  const a = norm(nsPropios);
  const b = norm(ns);
  if (a.length && a.length === b.length && a.every((x, i) => x === b[i])) return 'propia_probable';
  const j = b.join(' ');
  if (REGLAS.estacionado.some((p) => j.includes(p))) return 'estacionada';
  if (REGLAS.proteccion_marca.some((p) => j.includes(p))) return 'proteccion_marca';
  const conCorreo = mx.some((x) => !/^\s*0\s+\.?\s*$/.test(x) && !x.trim().endsWith(' .') && x.trim() !== '.');
  return conCorreo ? 'ajena_con_correo' : 'ajena';
}
