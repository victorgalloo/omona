import fs from 'fs';
import path from 'path';

/**
 * Curso «Pon a los agentes a hacer el trabajo» (/cursos, pedido directo de Victor, 8-dic-2026).
 * La biblioteca de instrucciones vive en data/cursos/prompts-*.md, copiada tal cual del borrador revisado. Cada pieza:
 *   ### M## · título
 *   - Nivel: Arranque | Principiante | Intermedio | Avanzado | Cereza
 *   - Para qué sirve: …
 *   - Qué necesitas: …
 *   ```  (la instrucción)  ```
 *   - Qué te debe regresar: …
 * El repo es público: aquí no entra nada interno (rutas, nombres de agentes, clientes).
 */

export const CURSO = {
  producto: 'c-001', // clave de la lista de espera en /api/interes (Worker omona-interes acepta p-0xx y c-0xx)
  ruta: '/cursos',
  prompts: '/cursos/prompts',
  biblioteca: '/cursos/biblioteca',
} as const;

export const NIVELES = ['Arranque', 'Principiante', 'Intermedio', 'Avanzado', 'Cereza'] as const;
export type Nivel = (typeof NIVELES)[number];

export type Pieza = {
  id: string; // ancla única: m00-1, m01-2…
  modulo: string; // M00
  titulo: string;
  nivel: Nivel;
  para: string;
  necesitas: string;
  instruccion: string;
  regresa: string;
};

const DIR = path.join(process.cwd(), 'data', 'cursos');

function campo(bloque: string, nombre: string, archivo: string, titulo: string): string {
  const m = new RegExp(`^- ${nombre}:\\s*(.+)$`, 'm').exec(bloque);
  if (!m) throw new Error(`Falta «${nombre}» en «${titulo}» (${archivo})`);
  return m[1].trim();
}

let cache: Pieza[] | null = null;

/** Las 68 piezas en el orden de los archivos. Falla el build si una pieza viene incompleta. */
export function getPiezas(): Pieza[] {
  if (cache) return cache;
  const archivos = fs
    .readdirSync(DIR)
    .filter((f) => /^prompts-\d.*\.md$/.test(f))
    .sort();
  const out: Pieza[] = [];
  const vistos = new Map<string, number>();
  for (const archivo of archivos) {
    const texto = fs.readFileSync(path.join(DIR, archivo), 'utf8').replace(/\r\n/g, '\n');
    const partes = texto.split(/^### /m).slice(1);
    for (const p of partes) {
      const [cabeza, ...resto] = p.split('\n');
      const cuerpo = resto.join('\n');
      const mc = /^(M\d{2})\s*·\s*(.+)$/.exec(cabeza.trim());
      if (!mc) throw new Error(`Título sin «M## · …»: «${cabeza}» (${archivo})`);
      const [, modulo, titulo] = mc;
      const nivel = campo(cuerpo, 'Nivel', archivo, titulo) as Nivel;
      if (!NIVELES.includes(nivel)) throw new Error(`Nivel desconocido «${nivel}» en «${titulo}»`);
      const mi = /```[^\n]*\n([\s\S]*?)\n```/.exec(cuerpo);
      if (!mi) throw new Error(`Falta la instrucción en «${titulo}» (${archivo})`);
      const n = (vistos.get(modulo) || 0) + 1;
      vistos.set(modulo, n);
      out.push({
        id: `${modulo.toLowerCase()}-${n}`,
        modulo,
        titulo: titulo.trim(),
        nivel,
        para: campo(cuerpo, 'Para qué sirve', archivo, titulo),
        necesitas: campo(cuerpo, 'Qué necesitas', archivo, titulo),
        instruccion: mi[1].trim(),
        regresa: campo(cuerpo, 'Qué te debe regresar', archivo, titulo),
      });
    }
  }
  cache = out;
  return out;
}

export function piezasDe(nivel: Nivel): Pieza[] {
  return getPiezas().filter((p) => p.nivel === nivel);
}
