/**
 * p-021 · imprime en JSON lo que lee src/lib/informeAnuncios.ts de los archivos dados:
 *   ../../node_modules/.bin/tsx scripts/informe-anuncios-lectura.ts <archivo.csv> [<archivo.csv> …]
 * Lo usa ~/.hermes/omona/pmf/entrega/p-021/generar.py --self-test para comparar Python contra el TS (paridad).
 */
import { readFileSync } from 'fs';
import { decodificar, juntar, leer } from '../src/lib/informeAnuncios';

const lecturas = process.argv.slice(2).map((f) => leer(decodificar(new Uint8Array(readFileSync(f)))));
process.stdout.write(JSON.stringify({ lecturas, junto: juntar(lecturas) }));
