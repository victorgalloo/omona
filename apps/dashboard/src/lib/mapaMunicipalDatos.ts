import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { Datos, Pais } from './mapaMunicipal';

/** Solo servidor, al compilar. Un estado está abierto si su archivo está en data/mapa. */
const DIR = join(process.cwd(), 'data', 'mapa');
const lee = <T,>(f: string) => JSON.parse(readFileSync(join(DIR, `${f}.json`), 'utf8')) as T;
export const PAIS = lee<Pais>('pais');
export const ESTADOS: Record<string, Datos> = Object.fromEntries(
  readdirSync(DIR).filter((f) => /^\d\d\.json$/.test(f)).sort().map((f) => lee<Datos>(f.slice(0, 2))).map((d) => [d.slug, d]),
);
export const ABIERTOS = Object.values(ESTADOS).map((d) => d.ent);
export const TOTAL = Object.values(ESTADOS).reduce((n, d) => n + d.municipios.length, 0);
