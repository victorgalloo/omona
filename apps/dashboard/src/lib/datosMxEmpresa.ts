/**
 * Datos MX · página por empresa (omona.tech/datos/empresa/<RFC>). Convierte lo que contesta el Worker
 * (`/v1/empresa?rfc=…&detalle=completo`) en HECHOS en español claro, cada uno con institución, corte y liga oficial.
 *
 * Exactitud legal (no se relaja):
 * - La situación va con las palabras de la fuente («Presunto», «Definitivo», «Desvirtuado», «Sentencia Favorable»,
 *   el nombre de cada lista del SAT). Ningún adjetivo propio. «Lista negra» solo como la forma en que se busca, con
 *   la explicación legal en la misma frase.
 * - Lo favorable (desvirtuado, sentencia favorable, ya no aparece en una lista) va ARRIBA.
 * - Fuentes derivadas por Omona (`sat-empresa`, `compras-empresa`) y coincidencias probables (`ifecom` por nombre)
 *   NO se usan aquí: solo registros oficiales ligados por RFC.
 * Hechos = registros independientes (mismas reglas que agentes/abrir/b/generar.py): cada etapa publicada del 69-B,
 * el 69-B bis, cada lista del art. 69, el resumen de ComprasMX (2 si suma 2 contratos o más), cada tabla de
 * donatarias, cada padrón, cada autorización de tercero y cada lista estatal. Se indexa con 2 hechos o más.
 */
import { fechaCorte } from './datosMx';

type Fila = Record<string, unknown>;
export type RespuestaEmpresa = {
  encontrado?: boolean; rfc?: string[]; razon_social?: string; fuentes_consultadas?: string[];
  resultados?: { registros?: number; registros_totales?: number; fuente: string; nombre?: string; institucion?: string; corte?: string; liga_oficial?: string; tablas?: Record<string, Fila[]> }[];
} | null;
type Evento = { fecha: string; es: string; en: string };
function evento(valor: unknown, es: string, en: string): Evento[] {
  const fecha = t(valor);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return [];
  const d = new Date(fecha);
  return Number.isFinite(d.valueOf()) && d.toISOString().slice(0, 10) === fecha ? [{ fecha, es, en }] : [];
}
export type Bloque = {
  eventos?: Evento[]; referencia?: string; actualizado?: string;
  fuente: string; nombreFuente: string; institucion: string; corte: string; liga: string;
  titulo: string; frases: string[]; datos: [string, string][]; favorable: boolean; hechos: number; orden: number; lista?: string;
};
export type Molde = '69b' | '69' | 'compras' | 'registros';
export type FichaEmpresa = {
  rfc: string; nombre: string; bloques: Bloque[]; hechos: number; indexable: boolean; molde: Molde;
  titulo: string; descripcion: string; pregunta: string; respuesta: string[]; situaciones: string[];
  no69b: string | null; corte: string; explica: string | null;
};

const t = (v: unknown) => (typeof v === 'string' ? v.trim() : typeof v === 'number' ? String(v) : '');
const f = (v: unknown) => (/^\d{4}-\d{2}-\d{2}/.test(t(v)) ? fechaCorte(t(v).slice(0, 10)) : t(v));
const pesos = (n: unknown) => (typeof n === 'number' ? `$${n.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '');
const num = (n: unknown) => (typeof n === 'number' ? n.toLocaleString('es-MX') : t(n));
/** «… y N por otros procedimientos» cuando los tres tipos no suman el total. */
const otros = (x: Fila, n: number) => { const s = [x.contratos_ad, x.contratos_licitacion, x.contratos_invitacion].reduce<number>((a, v) => a + (typeof v === 'number' ? v : 0), 0); return n > s ? `; ${(n - s).toLocaleString('es-MX')} por otros procedimientos` : ''; };
const par = (k: string, v: unknown): [string, string] | null => (t(v) ? [k, f(v)] : null);
const pares = (l: ([string, string] | null)[]) => l.filter(Boolean) as [string, string][];

export const LISTA69: Record<string, string> = {
  firmes: 'Créditos fiscales firmes', exigibles: 'Créditos exigibles', no_localizados: 'No localizados',
  sentencias: 'Sentencia condenatoria por delito fiscal', cancelados: 'Créditos cancelados',
  condonados_146b: 'Condonados en concurso mercantil (art. 146-B)', condonados_art21: 'Reducción de recargos (art. 21)',
  condonados_decreto_2015: 'Condonados por decreto 2015', condonados_2007_2015: 'Condonados 2007–2015',
  cancelados_146a_2007_2015: 'Cancelados 2007–2015 (art. 146-A)', reduccion_multas_art74: 'Reducción de multas (art. 74)',
  retorno_inversiones: 'Retorno de inversiones', csd_sin_efectos: 'Certificado de sello digital sin efectos',
  entes_publicos_omisos: 'Entes públicos omisos',
};
/** Listas que el SAT publicó en dos cortes cargados (3 feb y 11 dic 2026): solo en ellas «ya no aparece» es un hecho. */
const CON_HISTORIA = new Set(['firmes', 'exigibles', 'no_localizados', 'sentencias', 'cancelados', 'csd_sin_efectos', 'entes_publicos_omisos']);
/** Listas del art. 69 que la gente busca como «lista negra» (las fracciones del art. 69); las demás (condonaciones,
 * reducciones de multas o recargos, retorno de inversiones) son publicaciones del mismo apartado y NO definen el molde. */
export const INCUMPLIDOS = new Set(['firmes', 'exigibles', 'no_localizados', 'sentencias', 'cancelados', 'csd_sin_efectos', 'entes_publicos_omisos']);

const SIGNIFICA_69B: Record<string, string> = {
  presunto: '«Presunto» es la primera etapa: el SAT presume que la empresa emitió comprobantes sin contar con los activos, el personal, la infraestructura o la capacidad material para prestar los servicios o entregar los bienes que amparan (o que no la localizó), y le da un plazo para aportar pruebas. No es una resolución definitiva.',
  desvirtuado: '«Desvirtuado» quiere decir que la empresa aportó pruebas y el SAT resolvió que desvirtuó los hechos de la presunción.',
  definitivo: '«Definitivo» quiere decir que el SAT resolvió que la empresa no desvirtuó la presunción; según el artículo 69-B, las operaciones de los comprobantes que emitió no producen ni produjeron efecto fiscal.',
  'sentencia favorable': '«Sentencia Favorable» quiere decir que la empresa obtuvo una resolución o sentencia a su favor respecto de lo que el SAT le había determinado con base en el artículo 69-B.',
};
const ETAPAS: [string, string][] = [['presuncion', 'Presunción'], ['desvirtuado', 'Desvirtuado'], ['definitivo', 'Definitivo'], ['sentencia_favorable', 'Sentencia favorable']];
export const LISTA_NEGRA_69B = 'A este listado se le suele llamar «lista negra del SAT»: es el que el SAT publica con base en el artículo 69-B del Código Fiscal de la Federación sobre operaciones que presume inexistentes; es un procedimiento administrativo, no una sentencia penal.';
export const LISTA_NEGRA_69 = 'A estas listas también se les suele llamar «lista negra del SAT»: son las que el artículo 69 del Código Fiscal de la Federación (y artículos relacionados) permite al SAT publicar, por ejemplo contribuyentes con créditos fiscales firmes o cancelados, no localizados o con certificado de sello digital sin efectos.';

const MESES: Record<string, string> = { ENERO: '01', FEBRERO: '02', MARZO: '03', ABRIL: '04', MAYO: '05', JUNIO: '06', JULIO: '07', AGOSTO: '08', SEPTIEMBRE: '09', OCTUBRE: '10', NOVIEMBRE: '11', DICIEMBRE: '12' };
/** Fecha (AAAA-MM-DD) de la publicación del directorio vigente de donatarias («… DOF DE 03 DE ENERO DE 2025.»); si no la trae, el corte. */
function fechaDirectorio(x: Fila): string {
  const m = t(x.publicacion).toUpperCase().match(/(\d{1,2}) DE ([A-Z]+) DE (\d{4})/);
  return m && MESES[m[2]] ? `${m[3]}-${MESES[m[2]]}-${m[1].padStart(2, '0')}` : t(x.corte).slice(0, 10);
}
/** Fecha más nueva de los avisos de baja o revocación: la mayor entre las fechas dd/mm/aaaa del detalle y el 31-dic del
 * último año del aviso («revocada_2022_2024» → 2024-12-31). Vacía si no hay ninguna. */
function fechaBaja(fs: Fila[]): string {
  const out: string[] = [];
  for (const x of fs) {
    for (const m of t(x.detalle).matchAll(/(\d{2})\/(\d{2})\/(\d{4})/g)) out.push(`${m[3]}-${m[2]}-${m[1]}`);
    const a = t(x.evento).match(/(\d{4})$/);
    if (a) out.push(`${a[1]}-12-31`);
  }
  return out.sort().pop() || '';
}

export function fichaDe(rfc: string, r: RespuestaEmpresa, cortes: Record<string, string> = {}, soloComparacionVerificada = false): FichaEmpresa | null {
  if (!r?.encontrado || !r.resultados?.length) return null;
  const nombreDe = (fs: Fila[]) => fs.map((x) => t(x.razon_social)).find(Boolean) || '';
  let nombre = '';
  const bloques: Bloque[] = [];
  for (const res of r.resultados) {
    const base = { fuente: res.fuente, nombreFuente: res.nombre || res.fuente, institucion: res.institucion || '', liga: res.liga_oficial || '' };
    const filas = (k: string) => (res.tablas?.[k] || []).filter((x) => t(x.rfc).toUpperCase() === rfc);
    const corteDe = (fs: Fila[]) => fs.map((x) => t(x.corte).slice(0, 10)).sort().pop() || (res.corte || '').slice(0, 10);
    if (res.fuente === 'sat-lista-69b' || res.fuente === 'sat-lista-69b-bis') {
      const bis = res.fuente === 'sat-lista-69b-bis';
      for (const x of filas(bis ? 'contribuyentes_69b_bis' : 'contribuyentes_69b')) {
        // el SAT a veces publica una nota pegada a la razón social («… // En cumplimiento a la sentencia …»): se separa
        const [nom, ...resto] = t(x.razon_social).split(/\s*\/\/\s*/); const nota = resto.join(' // ').trim();
        nombre ||= nom;
        const sit = t(x.situacion), k = sit.toLowerCase();
        const etapas = ETAPAS.filter(([p]) => t(x[`${p}_pub_sat`]) || t(x[`${p}_pub_dof`]) || t(x[`${p}_fecha_oficio`]));
        const datos = pares([par('Situación', sit), par('Listado actualizado al', x.actualizado_al)]);
        for (const [p, n] of etapas) datos.push(...pares([par(`${n} · oficio del SAT`, x[`${p}_oficio_sat`]), par(`${n} · fecha del oficio`, x[`${p}_fecha_oficio`]),
          par(`${n} · publicado por el SAT`, x[`${p}_pub_sat`]), par(`${n} · publicado en el DOF`, x[`${p}_pub_dof`])]));
        const eventos = etapas.flatMap(([p, n]) => [
          ...evento(x[`${p}_fecha_oficio`], `${n} · oficio SAT`, `${n} · SAT notice`),
          ...evento(x[`${p}_pub_sat`], `${n} · publicación SAT`, `${n} · SAT publication`),
          ...evento(x[`${p}_pub_dof`], `${n} · publicación DOF`, `${n} · Federal Official Gazette`),
        ]);
        const fav = /desvirtuado|sentencia favorable/.test(k);
        bloques.push({ ...base, eventos, referencia: t(x.presuncion_oficio_sat), actualizado: t(x.actualizado_al), corte: corteDe([x]), favorable: fav, hechos: bis ? 1 : Math.max(1, etapas.length), orden: fav ? 0 : 1,
          titulo: bis ? `Listado del artículo 69-B Bis del CFF: «${sit}»` : `Listado del artículo 69-B del CFF: «${sit}»`,
          frases: [
            `El SAT publica a ${nom} (RFC ${rfc}) en el listado del artículo 69-B${bis ? ' Bis' : ''} del Código Fiscal de la Federación con situación «${sit}»${t(x.actualizado_al) ? ` (listado actualizado al ${f(x.actualizado_al)})` : ''}.`,
            bis ? 'El artículo 69-B Bis trata de la transmisión indebida de pérdidas fiscales (reestructuras, escisiones, fusiones o cambios de accionistas).' : SIGNIFICA_69B[k] || '',
            nota ? `Junto al nombre, el SAT publica esta nota: «${nota}»` : '',
          ].filter(Boolean),
          datos });
      }
    } else if (res.fuente === 'sat-lista-69') {
      const fs = filas('contribuyentes_69');
      nombre ||= nombreDe(fs);
      const ultimo = (cortes['sat-lista-69'] || res.corte || '').slice(0, 10);
      const porLista = new Map<string, Fila[]>();
      for (const x of fs) porLista.set(t(x.lista), [...(porLista.get(t(x.lista)) || []), x]);
      for (const [l, xs] of porLista) {
        const orden = [...xs].sort((a, b) => t(b.corte).localeCompare(t(a.corte)));
        const x = orden[0], c = t(x.corte).slice(0, 10), nom = LISTA69[l] || l.replace(/_/g, ' ');
        const salio = CON_HISTORIA.has(l) && !!ultimo && c < ultimo && (!soloComparacionVerificada || (
          res.registros_totales !== undefined && res.registros_totales === res.registros && c === '2026-02-03' && cortes['sat-lista-69'] === '2026-12-11'
        ));
        const frases = salio
          ? [`Aparecía en la lista «${nom}» del SAT en la publicación con corte al ${fechaCorte(c)}; en la publicación con corte al ${fechaCorte(ultimo)} ya no aparece.`]
          : [`Aparece en la lista «${nom}» que publica el SAT (publicación con corte al ${fechaCorte(c)}).`];
        if (t(x.monto)) frases.push(`Monto que publica el SAT: ${pesos(x.monto)}.`);
        bloques.push({ ...base, lista: l, corte: c, eventos: [
          ...evento(x.fecha_primera_publicacion, 'Primera publicación SAT', 'First SAT publication'),
          ...evento(x.fecha_acto, 'Fecha del acto', 'Date of the act'),
        ], favorable: salio, hechos: 1, orden: salio ? 0 : INCUMPLIDOS.has(l) ? 2 : 4, titulo: salio ? `Ya no aparece en la lista «${nom}»` : `Lista del SAT: «${nom}»`, frases,
          datos: pares([par('Lista', nom), par('Supuesto (palabras del SAT)', x.supuesto), par('Primera publicación', x.fecha_primera_publicacion), par('Fecha del acto', x.fecha_acto),
            par('Monto', pesos(x.monto)), par('Ejercicio', x.ejercicio), par('Entidad', x.entidad), par('Corte de la publicación', c)]) });
      }
    } else if (res.fuente === 'comprasmx-contratos') {
      for (const x of filas('proveedor_resumen')) {
        const n = typeof x.contratos === 'number' ? x.contratos : 0;
        if (!n) continue;
        nombre ||= t(x.razon_social);
        const otra = typeof x.contratos_otra_moneda === 'number' && x.contratos_otra_moneda > 0 ? ` (más ${num(x.contratos_otra_moneda)} en otra moneda, que no se suman)` : '';
        bloques.push({ ...base, corte: corteDe([x]), favorable: false, hechos: n >= 2 ? 2 : 1, orden: 3,
          titulo: `${num(n)} contrato${n === 1 ? '' : 's'} en ComprasMX`,
          frases: [
            `ComprasMX (compras públicas del gobierno federal) registra ${num(n)} contrato${n === 1 ? '' : 's'} con esta empresa por un total de ${pesos(x.monto_mxn)} MXN${otra}, ${t(x.primera_fecha) === t(x.ultima_fecha) ? `con fecha del ${f(x.primera_fecha)}` : `con fechas de contrato entre el ${f(x.primera_fecha)} y el ${f(x.ultima_fecha)}`}, con ${num(x.dependencias)} dependencia${x.dependencias === 1 ? '' : 's'} o entidad${x.dependencias === 1 ? '' : 'es'}.`,
            `Por tipo de procedimiento: ${num(x.contratos_ad)} por adjudicación directa, ${num(x.contratos_licitacion)} por licitación y ${num(x.contratos_invitacion)} por invitación${otros(x, n)}.`,
            'Las sumas las hace Omona con los datos abiertos de ComprasMX; el detalle de cada contrato está en la liga oficial.',
          ],
          datos: pares([par('Contratos', num(n)), par('Monto en pesos', pesos(x.monto_mxn)), par('Fecha de contrato más antigua', x.primera_fecha), par('Fecha de contrato más reciente', x.ultima_fecha),
            par('Dependencias o entidades', num(x.dependencias)), par('Tamaño declarado', x.estratificacion), par('Folio RUPC', x.folio_rupc)]) });
      }
    } else if (res.fuente === 'sat-donatarias') {
      const v = filas('donatarias'), h = filas('donatarias_directorio_historico'), b = filas('donatarias_bajas');
      nombre ||= nombreDe([...v, ...h, ...b]);
      // Lo vigente arriba solo si el aviso de baja o revocación es ANTERIOR a la publicación del directorio vigente
      // (= donatariaVigenteArriba de agentes/abrir/b/generar.py). Si el aviso es más nuevo o no trae fecha, va primero.
      const dirFecha = v[0] ? fechaDirectorio(v[0]) : '';
      const bajaFecha = b.length ? fechaBaja(b) : '';
      const arriba = !!(v[0] && b[0] && dirFecha && bajaFecha && bajaFecha < dirFecha);
      if (v[0]) bloques.push({ ...base, eventos: evento(v[0].fecha_oficio, 'Oficio de autorización', 'Authorization notice'), corte: corteDe(v), favorable: false, hechos: 1, orden: arriba ? 2 : 4, titulo: 'Donataria autorizada (directorio vigente del SAT)',
        frases: [`Aparece en el directorio de donatarias autorizadas del SAT${t(v[0].actividad) ? `, en la actividad «${t(v[0].actividad)}»` : ''}.`],
        datos: pares([par('Actividad', v[0].actividad), par('Oficio de autorización', v[0].oficio_autorizacion), par('Fecha del oficio', v[0].fecha_oficio), par('Entidad', v[0].entidad), par('Municipio', v[0].municipio),
          ...(arriba ? [par('Directorio', v[0].publicacion)] : [])]) });
      if (h[0]) {
        const anios = [...new Set(h.map((x) => t(x.anio_directorio)).filter(Boolean))].sort();
        bloques.push({ ...base, corte: corteDe(h), favorable: false, hechos: 1, orden: 4, titulo: 'Directorios anteriores de donatarias autorizadas',
          frases: [`Aparece en los directorios de donatarias autorizadas del SAT de ${anios.join(', ')}.`], datos: pares([par('Años', anios.join(', '))]) });
      }
      if (b[0] && arriba) bloques.push({ ...base, corte: corteDe(b), favorable: false, hechos: 1, orden: 3, titulo: 'Antes: aviso del SAT sobre su autorización como donataria',
        frases: [`Antes de ese directorio, el SAT la publicó con el aviso «${t(b[0].evento).replace(/_/g, ' ')}»${t(b[0].detalle) ? `; fechas que publica: ${t(b[0].detalle)}` : ''}.`,
          `Ese aviso es anterior al directorio vigente (${fechaCorte(dirFecha)}), donde sí aparece.`],
        datos: pares([par('Aviso', t(b[0].evento).replace(/_/g, ' ')), par('Fechas publicadas', b[0].detalle), par('Documento del SAT', b[0].fuente_url)]) });
      else if (b[0]) bloques.push({ ...base, corte: corteDe(b), favorable: false, hechos: 1, orden: 2, titulo: 'Aviso del SAT sobre su autorización como donataria',
        frases: [`El SAT la publica con el aviso «${t(b[0].evento).replace(/_/g, ' ')}»${t(b[0].detalle) ? `; fechas que publica: ${t(b[0].detalle)}` : ''}.`],
        datos: pares([par('Aviso', t(b[0].evento).replace(/_/g, ' ')), par('Fechas publicadas', b[0].detalle)]) });
    } else if (res.fuente === 'sat-padrones-empresas') {
      for (const x of filas('padron_empresas')) {
        nombre ||= t(x.razon_social);
        bloques.push({ ...base, eventos: evento(x.fecha_publicacion, 'Publicación del padrón', 'Register publication'), actualizado: t(x.actualizado_al), corte: corteDe([x]), favorable: false, hechos: 1, orden: 4, titulo: `Padrón del SAT: ${t(x.subpadron) || t(x.padron)}`,
          frases: [`Aparece en el padrón público del SAT «${t(x.subpadron) || t(x.padron)}»${t(x.categoria) ? ` (${t(x.categoria)})` : ''}.`],
          datos: pares([par('Padrón', x.subpadron || x.padron), par('Categoría', x.categoria), par('Número de autorización', x.numero_autorizacion), par('Publicación', x.fecha_publicacion), par('Actualizado al', x.actualizado_al)]) });
      }
    } else if (res.fuente === 'sat-terceros-autorizados') {
      for (const x of filas('tercero')) {
        nombre ||= t(x.razon_social);
        const tipo = t(x.tipo).replace(/_/g, ' ');
        bloques.push({ ...base, eventos: [...evento(x.fecha_autorizacion, 'Autorización', 'Authorization'), ...evento(x.fecha_baja, 'Baja', 'Removal')], corte: corteDe([x]), favorable: false, hechos: 1, orden: 4, titulo: `Tercero autorizado por el SAT: ${tipo}`,
          frases: [`Aparece en la relación de terceros autorizados del SAT como «${tipo}»${t(x.fecha_baja) ? `, con fecha de baja ${f(x.fecha_baja)}` : ''}.`],
          datos: pares([par('Tipo', tipo), par('Oficio o número', x.oficio_o_numero), par('Fecha de autorización', x.fecha_autorizacion), par('Fecha de baja', x.fecha_baja)]) });
      }
    } else if (res.fuente === 'gto-padron-proveedores') {
      for (const x of filas('listas_estatales')) {
        nombre ||= t(x.razon_social);
        bloques.push({ ...base, corte: corteDe([x]), favorable: false, hechos: 1, orden: 2, titulo: `Gobierno de Guanajuato: lista de proveedores «${t(x.lista)}»`,
          frases: [`El Gobierno del Estado de Guanajuato la publica en su lista de proveedores «${t(x.lista)}»${t(x.motivo) ? ` por «${t(x.motivo)}»` : ''}${t(x.plazo_o_fecha) ? `, plazo «${t(x.plazo_o_fecha)}»` : ''}.`],
          datos: pares([par('Lista', x.lista), par('Procedimiento', x.tipo_procedimiento), par('Motivo', x.motivo), par('Plazo o fecha', x.plazo_o_fecha), par('Autoridad', x.autoridad), par('Ejercicio', x.ejercicio)]) });
      }
    }
  }
  if (!bloques.length) return null;
  nombre ||= r.razon_social || rfc;
  bloques.sort((a, b) => a.orden - b.orden);
  const hechos = bloques.reduce((s, b) => s + b.hechos, 0);
  const b69b = bloques.find((b) => b.fuente.startsWith('sat-lista-69b'));
  const l69 = bloques.filter((b) => b.fuente === 'sat-lista-69' && INCUMPLIDOS.has(b.lista || ''));
  const otras69 = bloques.filter((b) => b.fuente === 'sat-lista-69' && !INCUMPLIDOS.has(b.lista || '')).map((b) => b.titulo.match(/«(.+)»/)?.[1] || '');
  const compras = bloques.find((b) => b.fuente === 'comprasmx-contratos');
  const molde: Molde = b69b ? '69b' : l69.length ? '69' : compras ? 'compras' : 'registros';
  const sit69b = b69b ? b69b.titulo.match(/«(.+)»/)?.[1] || '' : '';
  const vigentes = l69.filter((b) => !b.favorable).map((b) => b.titulo.match(/«(.+)»/)?.[1] || '');
  const fuera = l69.filter((b) => b.favorable).map((b) => b.titulo.match(/«(.+)»/)?.[1] || '');
  const corte = bloques.map((b) => b.corte).sort().pop() || '';
  const consultada69b = (r.fuentes_consultadas || []).includes('sat-lista-69b');
  const no69b = !b69b && consultada69b ? `No aparece en el listado del artículo 69-B del SAT con corte al ${fechaCorte(cortes['sat-lista-69b'] || corte)}.` : null;
  const corto = nombre.length > 48 ? `${nombre.slice(0, 46).trim()}…` : nombre;
  let titulo = '', descripcion = '', pregunta = '';
  const respuesta: string[] = [];
  if (molde === '69b') {
    titulo = `${corto} (RFC ${rfc}): lista 69-B del SAT · ${sit69b}`;
    descripcion = `El SAT publica a ${nombre} en el listado del artículo 69-B del CFF con situación «${sit69b}». Fechas, oficios y liga oficial.`;
    pregunta = `¿${nombre} está en la lista 69-B del SAT?`;
    respuesta.push(`Sí, con situación «${sit69b}». ${b69b!.frases[1] || ''}`.trim());
    const nota = b69b!.frases.find((x) => x.startsWith('Junto al nombre'));
    if (nota) respuesta.push(nota);
  } else if (molde === '69') {
    const pri = vigentes[0] || fuera[0];
    titulo = `${corto} (RFC ${rfc}): listas del SAT, art. 69 · ${vigentes[0] ? pri : `ya no aparece en ${pri}`}`;
    descripcion = `Listas públicas del SAT donde aparece ${nombre}: ${[...vigentes, ...fuera.map((x) => `${x} (ya no aparece)`), ...otras69].join('; ')}. Qué significa cada una y liga oficial.`.slice(0, 300);
    pregunta = `¿${nombre} está en las listas del SAT?`;
    if (fuera.length) respuesta.push(`Ya no aparece en ${fuera.map((x) => `«${x}»`).join(', ')} en la publicación más reciente del SAT.`);
    if (vigentes.length) respuesta.push(`Aparece en ${vigentes.length === 1 ? 'la lista' : `${vigentes.length} listas`} del SAT: ${vigentes.map((x) => `«${x}»`).join(', ')}.`);
    if (otras69.length) respuesta.push(`También aparece en ${otras69.length === 1 ? 'esta publicación' : 'estas publicaciones'} del SAT: ${otras69.map((x) => `«${x}»`).join(', ')}.`);
  } else if (molde === 'compras') {
    const n = compras!.datos.find(([k]) => k === 'Contratos')?.[1] || '';
    titulo = `${corto} (RFC ${rfc}): ${n} contrato${n === '1' ? '' : 's'} con el gobierno federal`;
    descripcion = `${compras!.frases[0]} Fuente y liga oficial.`.slice(0, 300);
    pregunta = `¿${nombre} es proveedor del gobierno?`;
    respuesta.push(compras!.frases[0]);
  } else {
    const pri = bloques[0].titulo;
    titulo = `${corto} (RFC ${rfc}): ${pri.charAt(0).toLowerCase()}${pri.slice(1)}`;
    descripcion = `Registros públicos del SAT donde aparece ${nombre}: ${bloques.map((b) => b.titulo).join('; ')}. Con su liga oficial.`.slice(0, 300);
    pregunta = `¿Qué registros públicos tiene ${nombre}?`;
    respuesta.push(...bloques.slice(0, 2).map((b) => b.frases[0]));
  }
  if (no69b && molde !== '69b') respuesta.push(no69b);
  const situaciones = bloques.filter((b) => b.orden <= 2).map((b) => b.titulo);
  // «lista negra» solo donde la gente lo busca así y la empresa SÍ está en una de esas listas (no si fue desvirtuada,
  // ganó sentencia o ya no aparece)
  const explica = molde === '69b' && !b69b!.favorable ? LISTA_NEGRA_69B : molde === '69' && vigentes.length ? LISTA_NEGRA_69 : null;
  return { rfc, nombre, bloques, hechos, indexable: hechos >= 2, molde, titulo, descripcion, pregunta, respuesta, situaciones, no69b, corte, explica };
}

/** Claves de los listados (data/datos-mx/empresas/listas.json) que corresponden a cada hecho, en orden de la página. */
export function clavesDe(fi: FichaEmpresa): string[] {
  const out: string[] = [];
  for (const b of fi.bloques) {
    const sit = b.titulo.match(/«(.+)»/)?.[1] || '';
    if (b.fuente === 'sat-lista-69b') out.push(`sat-69b-${sit.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-')}`);
    else if (b.fuente === 'sat-lista-69' && b.lista) out.push(b.favorable ? 'sat-69-ya-no-aparecen' : `sat-69-${b.lista.replace(/_/g, '-')}`);
    else if (b.fuente === 'comprasmx-contratos') out.push('compras-gobierno-federal');
    else if (b.fuente === 'sat-donatarias' && b.titulo.startsWith('Donataria autorizada')) out.push('sat-donatarias-autorizadas');
    else if (['sat-padrones-empresas', 'sat-terceros-autorizados', 'gto-padron-proveedores'].includes(b.fuente)) out.push(b.fuente);
  }
  return [...new Set(out)];
}
