import { getNotas, type Nota } from './notas';

/** Notas por página de la lista del blog (Fer, 28-dic-2026). */
export const POR_PAGINA = 5;

export const totalPaginas = () => Math.max(1, Math.ceil(getNotas().length / POR_PAGINA));
export const notasDe = (pagina: number): Nota[] => getNotas().slice((pagina - 1) * POR_PAGINA, pagina * POR_PAGINA);
export const rutaPagina = (pagina: number) => (pagina === 1 ? '/blog' : `/blog/pagina/${pagina}`);

/** Un número o unos puntos. `solo`: se ve nada más en compu o nada más en celular, donde las vecinas de la actual no caben. */
export type Paso = { n: number | null; solo?: 'compu' | 'cel' };

/** «1 2 … 6 … 11 12»: las dos primeras, las dos últimas, la actual y, en compu, sus vecinas. */
export function pasos(actual: number, total: number): Paso[] {
  const hay = (l: number[]) => new Set(l.filter((n) => n >= 1 && n <= total));
  const cel = hay([1, 2, actual, total - 1, total]), compu = hay([...cel, actual - 1, actual + 1]);
  const salen: Paso[] = [];
  let [enCel, enCompu] = [0, 0];
  for (const n of [...compu].sort((a, b) => a - b)) {
    const [faltaCompu, faltaCel] = [n - enCompu > 1, cel.has(n) && n - enCel > 1];
    if (faltaCompu || faltaCel) salen.push({ n: null, solo: faltaCompu && faltaCel ? undefined : faltaCompu ? 'compu' : 'cel' });
    salen.push({ n, solo: cel.has(n) ? undefined : 'compu' });
    enCompu = n;
    if (cel.has(n)) enCel = n;
  }
  return salen;
}
