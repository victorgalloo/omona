'use server';

import { buscarEmpresas, leer, metasDe, type ListaFuentes } from './datosMx';
import { validaConsulta } from './datosMxIdentidad';
import type { Resultado } from './datosMxModelo';

// La página recibe campos seleccionados, no el contenido bruto del índice.
export async function consultar(q: string): Promise<Resultado> {
  const error = typeof q !== 'string' || q.length > 80 ? 'invalida' : validaConsulta(q);
  if (error) return { q: '', tipo: error, empresas: [], leidos: 0, total_aprox: 0 };
  return buscarEmpresas(q, metasDe(await leer<ListaFuentes>('/v1/fuentes')));
}
