/**
 * Datos MX · búsqueda por RFC. Consulta a la vez las dos rutas públicas de la página, `/datos/v1/buscar` (padrones con
 * filtros) y `/datos/v1/directorio` (el directorio completo), y las junta en una sola empresa. Une solo por RFC
 * idéntico, nunca por nombre. Todo se muestra con las palabras de la API: aquí no se califica a nadie.
 */
import { RFC12, RFC13, rfcValido } from './datosMxIdentidad';
import { entidadLei, FUENTE_LEI, significadoLei, situacionLei } from './datosMxLei';
import type { Empresa, FuenteMeta } from './datosMxModelo';

export type Hecho = {
  lei?: string;
  fecha_constancia?: string;
  fecha_inicial?: string;
  tema: string;
  institucion: string;
  situacion?: string;
  estado?: string;
  anio?: number | string;
  registros: number;
  fuente: string;
  licencia: string;
  licencia_url?: string;
  actualizado_al: string;
  url: string;
};
export type Registro = { nota?: string; rfc: string; nombre: string; hechos: Hecho[]; parcial?: boolean };
type HechoDir = Record<string, unknown> & {
  fuente: string;
  institucion: string;
  conjunto: string;
  corte: string;
  licencia: string;
  licencia_url?: string;
  url: string;
};
type EmpresaDir = {
  tipo: string;
  rfc: string;
  nombre: string | null;
  otros_nombres?: { nombre: string; fuente: string }[];
  aviso_nombre?: string;
  aviso_69b?: string;
  a_favor?: string[];
  estados?: string[];
  hechos: HechoDir[];
  hechos_total: number;
};
type PaginaDir = {
  resultados: EmpresaDir[];
  total: number;
  avisos?: string[];
  nota?: string;
  cobertura: { empresas: number; parcial?: boolean; listas_sat?: { corte: string } };
};
export type PaginaBuscar = {
  empresas: Registro[];
  total: number;
  parcial: boolean;
  cobertura: {
    parcial?: boolean;
    empresas: number;
    registros: number;
    fuentes: number;
    actualizado_al: string;
  };
};
export type Dato = {
  titulo: string;
  institucion: string;
  situacion?: string;
  significado?: string;
  aclaracion?: string;
  /** Etiqueta, valor y, si hace falta, un aviso de la API que se lee junto al valor. */
  campos: [string, string, string?][];
  corte: string;
  fuente: string;
  url: string;
  licencia: string;
  licencia_url?: string;
};
export type EmpresaRfc = {
  rfc: string;
  nombre: string;
  avisoNombre?: string;
  otros: string[];
  aFavor: string[];
  avisos: string[];
  datos: Dato[];
  nota: string;
  fila: Empresa;
  metas: Record<string, FuenteMeta>;
};
export type PorRfc = {
  rfc: string;
  empresa: EmpresaRfc | null;
  /** Lo que no contestó: con algo aquí no se puede afirmar que la empresa no aparece. */
  falta: ('padrones' | 'directorio')[];
  buscar?: PaginaBuscar;
  directorio?: PaginaDir;
};

/** Un RFC se copia con espacios, guiones o puntos: se quitan solo para reconocerlo. */
export function rfcEn(q: string): { rfc: string } | 'persona' | 'mal' | null {
  const s = q
    .normalize('NFC')
    .toUpperCase()
    .replace(/[\s.\u00AD\u200B-\u200D\u2010-\u2015\u2212\uFEFF-]/g, '');
  return RFC13.test(s) ? 'persona' : rfcValido(s) ? { rfc: s } : RFC12.test(s) ? 'mal' : null;
}

export function validar(e: Registro, excluido: (s: string) => boolean = () => false) {
  if (!rfcValido(e.rfc) || !e.nombre || excluido(e.nombre) || !e.hechos?.length) throw Error();
  for (const h of e.hechos)
    if (!h.fuente || !h.institucion || !h.licencia || !h.actualizado_al || !Number.isSafeInteger(h.registros))
      throw Error();
  return e;
}

const ETAPA: [string, string][] = [
  ['presuncion', 'Presunción'],
  ['desvirtuado', 'Desvirtuado'],
  ['definitivo', 'Definitivo'],
  ['sentencia_favorable', 'Sentencia favorable'],
];
// En este orden se leen. Un campo que la API agregue después sale al final con su propio nombre: no se pierde.
const CAMPOS: [string, string][] = [
  ['supuesto', 'Supuesto'],
  ['primera_publicacion', 'Primera publicación'],
  ['fecha_acto', 'Fecha del acto'],
  ['monto', 'Monto'],
  ['fecha_publicacion_monto', 'Publicación del monto'],
  ['ejercicio', 'Ejercicio'],
  ['periodo', 'Periodo'],
  ['corte_anterior', 'Corte anterior'],
  ['situacion_fecha', 'Fecha de la situación'],
  ...ETAPA.flatMap(([k, n]): [string, string][] => [
    [k + '_pub_sat', n + ': publicación en el SAT'],
    [k + '_oficio_sat', n + ': oficio del SAT'],
    [k + '_pub_dof', n + ': publicación en el DOF'],
    [k + '_oficio_dof', n + ': oficio en el DOF'],
  ]),
  ['nota', 'Nota de la fuente'],
  ['lei', 'LEI'],
  ['estado_entidad', 'Estado de la entidad'],
  ['forma_juridica', 'Forma jurídica'],
  ['constitucion', 'Constitución'],
  ['alta_lei', 'Alta del LEI'],
  ['actividad', 'Actividad'],
  ['publicacion', 'Publicación'],
  ['fecha_oficio', 'Fecha del oficio'],
  ['directorios', 'Directorios'],
  ['ejercicios', 'Ejercicios'],
  ['constancia', 'Fecha de la constancia'],
  ['desde', 'Desde'],
  ['hasta', 'Hasta'],
  ['periodos', 'Periodos'],
  ['ciudad', 'Ciudad'],
  ['estado', 'Estado'],
  ['actualizado_al', 'Actualizado al'],
];
// Van en el título, en la cita o en su propio renglón. `registro` repite la situación con una clave interna.
const APARTE = new Set(
  'lista lista_descripcion situacion significado aclaracion aviso_constitucion registro fuente institucion conjunto corte licencia licencia_url url'.split(
    ' ',
  ),
);
const texto = (v: unknown): string =>
  Array.isArray(v)
    ? v.map(texto).filter(Boolean).join(', ')
    : typeof v === 'number'
      ? String(v)
      : typeof v === 'string'
        ? v.trim()
        : '';
const llano = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
const unicos = (a: (string | undefined)[]) => Array.from(new Set(a.filter((v): v is string => !!v)));

const situacionDir = (h: HechoDir) =>
  h.fuente === FUENTE_LEI ? situacionLei(texto(h.situacion)) : texto(h.situacion);
// En los padrones la fuente llega con su nombre, no con su clave.
const deGleif = (h: Hecho) => h.institucion === 'GLEIF';
const situacionPadron = (h: Hecho) => (h.situacion && deGleif(h) ? situacionLei(h.situacion) : h.situacion);

function datoDir(h: HechoDir): Dato {
  if (!h.fuente || !h.institucion || !h.corte || !h.licencia || !h.url) throw Error();
  const conocidos = new Set(CAMPOS.map(([k]) => k));
  const campos = [
    ...CAMPOS,
    ...Object.keys(h)
      .filter((k) => !conocidos.has(k) && !APARTE.has(k))
      .map((k): [string, string] => [k, k.replace(/_/g, ' ')]),
  ]
    .map(([k, n]): [string, string, string?] => [
      // La fecha de constitución y el estado de la entidad son los que da esa institución: se dice cuál.
      k === 'constitucion' || k === 'estado_entidad' ? `${n} según ${h.institucion.split(/ [—(·]/)[0].trim()}` : n,
      k === 'monto' && typeof h[k] === 'number'
        ? (h[k] as number).toLocaleString('es-MX')
        : k === 'estado_entidad'
          ? entidadLei(texto(h[k]))
          : texto(h[k]),
      k === 'constitucion' ? texto(h.aviso_constitucion) || undefined : undefined,
    ])
    .filter(([, v]) => v);
  return {
    titulo: texto(h.lista_descripcion) || texto(h.lista) || h.conjunto,
    institucion: h.institucion,
    situacion: situacionDir(h) || undefined,
    significado:
      texto(h.significado) || (h.fuente === FUENTE_LEI && h.situacion ? significadoLei(texto(h.situacion)) : undefined),
    aclaracion: texto(h.aclaracion) || undefined,
    campos,
    corte: h.corte,
    fuente: h.conjunto,
    url: h.url,
    licencia: h.licencia,
    licencia_url: h.licencia_url,
  };
}
function datoPadron(h: Hecho): Dato {
  return {
    titulo: h.tema,
    institucion: h.institucion,
    situacion: situacionPadron(h),
    significado: h.situacion && deGleif(h) ? significadoLei(h.situacion) : undefined,
    campos: (
      [
        ['LEI', h.lei],
        ['Fecha inicial del registro', h.fecha_inicial && h.fecha_inicial + '. No acredita vigencia.'],
        ['Fecha de la constancia', h.fecha_constancia],
        ['Año', texto(h.anio)],
        ['Estado', h.estado],
        ['Registros', String(h.registros)],
      ] as [string, string | undefined][]
    ).filter((x): x is [string, string] => !!x[1]),
    corte: h.actualizado_al,
    fuente: h.fuente,
    url: h.url,
    licencia: h.licencia,
    licencia_url: h.licencia_url,
  };
}
/** El mismo renglón de la misma fuente en las dos rutas: mismo LEI, misma constancia o misma fecha inicial del mismo padrón. */
const repetido = (h: Hecho, dir: HechoDir[]) =>
  dir.some((d) =>
    h.lei
      ? d.fuente === 'gleif-lei-mexico' && d.lei === h.lei
      : h.fecha_constancia
        ? d.fuente === 'cdmx-padron-proveedores' && d.constancia === h.fecha_constancia
        : !!h.fecha_inicial &&
          d.fuente === 'puebla-capital-padron-proveedores' &&
          d.desde === h.fecha_inicial &&
          texto(d.situacion).split(' ')[0] === (h.situacion || '').split(' ')[0],
  );
// Cómo se lee una situación fuera de su ficha: con el nombre de la lista delante.
const situacionDe = (h: HechoDir) => {
  const lista = texto(h.lista_descripcion) || texto(h.lista),
    s = situacionDir(h);
  return lista && s ? `${lista} · ${s}` : lista || s;
};
const FAVORABLE = /Desvirtuado|Sentencia Favorable|Ya no aparece/;

export function unir(
  rfc: string,
  viejo: Registro | null,
  dir: EmpresaDir | null,
  pagina?: PaginaDir,
): EmpresaRfc | null {
  if (!viejo && !dir) return null;
  const hechos = dir?.hechos || [],
    sueltos = (viejo?.hechos || []).filter((h) => !repetido(h, hechos));
  const datos = [...hechos.map(datoDir), ...sueltos.map(datoPadron)];
  const nombre = dir?.nombre || viejo?.nombre || '';
  const vistos = new Set([llano(nombre)]);
  const otros = [...(dir?.otros_nombres || []).map((x) => x.nombre), ...(viejo ? [viejo.nombre] : [])].filter(
    (n) => !vistos.has(llano(n)) && vistos.add(llano(n)),
  );
  const situaciones = unicos([...hechos.map(situacionDe), ...sueltos.map(situacionPadron)]);
  const metas: Record<string, FuenteMeta> = Object.create(null);
  for (const h of hechos)
    metas[h.fuente] = {
      slug: h.fuente,
      nombre: h.conjunto,
      institucion: h.institucion,
      corte: h.corte,
      liga: h.url,
      licencia: h.licencia,
      filas: 0,
    };
  const visible = nombre || 'Nombre no publicado';
  return {
    rfc,
    nombre: visible,
    avisoNombre: nombre ? undefined : dir?.aviso_nombre,
    otros,
    aFavor: dir?.a_favor || [],
    avisos: [...(pagina?.avisos || []), ...(dir?.aviso_69b ? [dir.aviso_69b] : [])],
    datos,
    nota: unicos([dir ? pagina?.nota : undefined, sueltos.length ? viejo?.nota : undefined]).join(' '),
    metas,
    fila: {
      id: rfc,
      rfc,
      nombre: visible,
      ficha: false,
      detalle: [],
      // Lo que consta a favor va primero: la tabla solo muestra la primera situación y cuántas más hay.
      situaciones: [
        ...situaciones.filter((s) => FAVORABLE.test(s)),
        ...situaciones.filter((s) => !FAVORABLE.test(s)),
      ],
      estado: unicos([...(dir?.estados || []), ...sueltos.map((h) => h.estado)]).join(', ') || null,
      fuentes: unicos([...hechos.map((h) => h.fuente), ...sueltos.map((h) => h.fuente)]),
      temas: [],
      anios: [],
      corte: datos
        .map((d) => d.corte)
        .sort()
        .reverse()[0],
      registros: datos.length,
    },
  };
}

/** `leer` baja una ruta de /datos/v1/ y falla si no contesta bien. Esta función nunca falla: dice qué faltó. */
export async function buscarRfc(rfc: string, leer: <T>(ruta: string) => Promise<T>): Promise<PorRfc> {
  const q = 'q=' + encodeURIComponent(rfc);
  const [a, b] = await Promise.allSettled([
    // Los padrones solo tienen RFC que pasan el dígito verificador; el directorio trae algunos que no, tal como los publica la fuente.
    rfcValido(rfc)
      ? leer<PaginaBuscar>(`buscar?${q}&offset=0&limite=25`).then((x) => {
          const e = x.empresas.map((y) => validar(y)).find((y) => y.rfc === rfc) || null;
          if (!x.cobertura || !Number.isSafeInteger(x.total) || (!e && x.total > 0 && !x.parcial)) throw Error();
          return { x, e };
        })
      : null,
    leer<PaginaDir>(`directorio?${q}`).then((x) => {
      const e = x.resultados.find((y) => y.tipo === 'empresa' && y.rfc === rfc) || null;
      if (!x.cobertura || !Number.isSafeInteger(x.total) || !!e !== x.total > 0) throw Error();
      if (e && (!e.hechos?.length || e.hechos.length !== e.hechos_total)) throw Error();
      e?.hechos.forEach(datoDir);
      return { x, e };
    }),
  ]);
  const viejo = a.status === 'fulfilled' ? a.value : null,
    dir = b.status === 'fulfilled' ? b.value : null;
  return {
    rfc,
    empresa: unir(rfc, viejo?.e || null, dir?.e || null, dir?.x),
    falta: [
      ...(a.status === 'rejected' || viejo?.x.parcial ? (['padrones'] as const) : []),
      ...(!dir ? (['directorio'] as const) : []),
    ],
    buscar: viejo?.x,
    directorio: dir?.x,
  };
}
