'use server';

import { leer, type ListaFuentes } from './datosMx';
import { fichaDe, type RespuestaEmpresa } from './datosMxEmpresa';
import { excluido, ligaPublica, rfcValido } from './datosMxIdentidad';

/** Proyección para el panel. No expone respuestas en bruto, resúmenes por nombre ni texto libre de notas. */
export async function consultarDetalle(rfc: string) {
  if (typeof rfc !== 'string' || !rfcValido(rfc)) return null;
  const fs = await leer<ListaFuentes>('/v1/fuentes');
  const r = await leer<RespuestaEmpresa>(`/v1/empresa?rfc=${encodeURIComponent(rfc)}&detalle=completo`);
  if (!r) throw new Error('Datos MX: servicio no disponible');
  if (!r.encontrado || !r.resultados) return null;
  const corte69 = fs?.fuentes.find((x) => x.slug === 'sat-lista-69')?.corte?.slice(0, 10);
  const resultados = r.resultados.map((res) => ({ ...res, tablas: Object.fromEntries(
    Object.entries(res.tablas || {}).map(([k, filas]) => [k, filas.filter((x) =>
      x.rfc === rfc && typeof x.razon_social === 'string' && !excluido(x.razon_social.split('//')[0]))]),
  ) }));
  const ficha = fichaDe(rfc, { encontrado: true, resultados }, { 'sat-lista-69': corte69 || '' }, true);
  if (!ficha || excluido(ficha.nombre)) return null;
  const parcial = ficha.bloques.length > 20 || resultados.some((x) => (x.registros_totales ?? 0) > (x.registros ?? 0));
  const bloques = ficha.bloques.slice(0, 20).map((b) => ({
    fuente: b.fuente, institucion: b.institucion, liga: ligaPublica(b.liga), corte: b.corte,
    titulo: b.fuente === 'comprasmx-contratos' ? 'ComprasMX · resumen histórico del proveedor' :
      b.titulo.replace('directorio vigente del SAT', 'directorio del SAT al corte'),
    favorable: b.favorable, comparado: b.favorable && b.lista ? corte69 : undefined, referencia: b.referencia, actualizado: b.actualizado,
    eventos: (b.eventos || []).filter((ev) => ev.fecha <= b.corte && (!b.actualizado || ev.fecha <= b.actualizado)),
    datos: b.fuente === 'comprasmx-contratos' ? [] : b.datos.filter(([campo, valor]) =>
      !/^(Motivo|Autoridad|Documento del SAT|Fechas publicadas|Directorio|Municipio|Actividad|Plazo o fecha)$/.test(campo) &&
      !/@|\b[A-ZÑ&]{4}\d{6}[A-Z0-9]{3}|\b\d{10,}\b/i.test(valor) && valor.length < 140),
  }));
  return { nombre: ficha.nombre.split('//')[0], molde: ficha.molde, bloques, parcial };
}
