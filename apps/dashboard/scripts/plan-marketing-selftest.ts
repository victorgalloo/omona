/**
 * p-023 · imprime en JSON lo que arma src/lib/planMarketing.ts para cada caso:
 *   ../../node_modules/.bin/tsx scripts/plan-marketing-selftest.ts <casos.json | '[{"datos":…,"desde":"2026-12-14","lang":"es"}]'>
 * Cada caso: { datos: DatosNegocio, desde: 'AAAA-MM-DD', lang: 'es' | 'en', extra?: {servicios, ciudad, giro, redes, nombre} }.
 * Sale una lista de { giro, plan, piezas } (plan y piezas en null si el giro es excluido). La usa
 * ~/.hermes/omona/pmf/entrega/p-023/agente.py --self-test para comparar Python contra el TS (paridad, JSON exacto).
 */
import { readFileSync } from 'fs';
import { armarPlan, completar, elegirGiro, primerasPiezas, type DatosNegocio, type Extra, type Lang } from '../src/lib/planMarketing';

type Caso = { datos: DatosNegocio; desde: string; lang: Lang; extra?: Extra };

const arg = process.argv[2] || '[]';
const casos = JSON.parse(arg.trim().startsWith('[') ? arg : readFileSync(arg, 'utf8')) as Caso[];
const out = casos.map((c) => {
  const datos = c.extra ? completar(c.datos, c.extra) : c.datos;
  const giro = elegirGiro(datos);
  if (giro.excluido) return { giro, plan: null, piezas: null };
  return { giro, plan: armarPlan(datos, giro.giro, c.desde, c.lang), piezas: primerasPiezas(datos, giro.giro, c.desde, c.lang) };
});
process.stdout.write(JSON.stringify(out));
