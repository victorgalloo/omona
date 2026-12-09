/**
 * p-022 · imprime en JSON el borrador que arma src/lib/agenteAnuncios.ts sobre los archivos dados:
 *   ../../node_modules/.bin/tsx scripts/agente-anuncios-borrador.ts <giro> <archivo.csv> [<archivo.csv> …]
 * Lo usa ~/.hermes/omona/pmf/entrega/p-022/agente.py --self-test para comparar Python contra el TS (paridad).
 */
import { readFileSync } from 'fs';
import { decodificar, leer } from '../src/lib/informeAnuncios';
import { preparar } from '../src/lib/agenteAnuncios';

const [giro, ...archivos] = process.argv.slice(2);
const lecturas = archivos.map((f) => leer(decodificar(new Uint8Array(readFileSync(f)))));
process.stdout.write(JSON.stringify(preparar(lecturas, giro)));
