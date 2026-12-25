/**
 * Mapa por municipio (/datos/mapa). Aquí viven los textos, las fuentes y las cuentas de pantalla; los datos de cada
 * estado están en data/mapa/<clave>.json (los arma construir.py y los coteja cotejar.py, fuera de la página).
 * Otro estado = otro JSON con la misma forma y un renglón en mapaMunicipalDatos.ts.
 * `null` es «sin dato»: la fuente no lo trae. Nunca se dibuja ni se escribe como cero.
 */
type Neg = { v: number; n: number; giros: [string, number][] };
type Emp = { v: number; n: number; antes: number; sal: number };
type Eco = { v: number; n: number; ue: number; sec?: string; secn?: number };
type Rem = { v: number; n: number; antes: number };
type Pbz = { v: number; n: number; ext: number; a15: number | null; a10: number | null };
type Fed = { v: number; n: number; obra: number; fort: number };
type Viv = { v: number; n: number; nueva: number; usada: number; mejora: number; otros: number };
type Comunes = { n: string; pob: number; neg: Neg | null; emp: Emp | null; eco: Eco | null; rem: Rem | null; pbz: Pbz | null; fed: Fed | null; viv: Viv | null };
export type Municipio = Comunes & { c: string; s: string; of?: string; seq: { v: number; d1: number } | null; d: string; x: number; y: number };
export type Estado = Comunes & { seq: { sin: number; d0: number; d1: number } };
export type Datos = { ent: string; slug: string; estado: Estado; alto: number; cortes: Record<string, number[]>; imssSuelto: [string, number][]; municipios: Municipio[] };

export type TemaId = 'neg' | 'emp' | 'eco' | 'rem' | 'pbz' | 'seq' | 'fed' | 'viv';
export type Tema = {
  id: TemaId; clave: string; nombre: string; /** Qué pinta el mapa. */ medida: string; periodo: string; institucion: string; producto: string; url: string;
  terminos: string; consultado: string; /** Se ve siempre. */ aviso?: string; /** «Cómo leerlo». */ nota: string; cambios: string;
};

const INEGI = 'https://www.inegi.org.mx/inegi/terminos.html';
const LINEAMIENTOS = 'https://www.dof.gob.mx/nota_detalle.php?codigo=5767742&fecha=11/09/2025';

export const TEMAS: Tema[] = [
  {
    id: 'neg', clave: 'negocios', nombre: 'Negocios', medida: 'Negocios y otros locales por cada mil habitantes', periodo: '25 de noviembre de 2026',
    institucion: 'INEGI', producto: 'Directorio Estadístico Nacional de Unidades Económicas (DENUE) 11/2026', url: 'https://www.inegi.org.mx/app/mapa/denue/', terminos: INEGI, consultado: '25 de diciembre de 2026',
    nota: 'Cada local cuenta por separado: dos sucursales son dos. Incluye escuelas, templos y oficinas de gobierno. No incluye a quien trabaja sin local fijo.',
    cambios: 'Contamos los locales por municipio y giro, calculamos la tasa y acortamos el nombre de los giros.',
  },
  {
    id: 'emp', clave: 'empleo', nombre: 'Empleo formal', medida: 'Empleos en el IMSS por cada 100 habitantes', periodo: '30 de noviembre de 2026',
    institucion: 'IMSS', producto: 'Asegurados (ASG)', url: 'https://datos.imss.gob.mx/dataset/asg-2026', terminos: LINEAMIENTOS, consultado: '11 de diciembre de 2026',
    aviso: 'Cuenta el municipio donde está registrado el patrón, no donde vive la persona.',
    nota: 'No incluye empleo informal ni a quien cotiza en el ISSSTE. El salario es el que el patrón reporta al IMSS, con tope de 25 UMA. Donde solo hay 1 o 2 empleos ocultamos el salario y no entra en el promedio.',
    cambios: 'Sumamos por municipio con la clave del INEGI y calculamos tasa, diferencia y promedio.',
  },
  {
    id: 'eco', clave: 'economia', nombre: 'Economía', medida: 'Personas ocupadas en negocios por cada 100 habitantes', periodo: 'año 2023',
    institucion: 'INEGI', producto: 'Censos Económicos 2024, resultados definitivos', url: 'https://www.inegi.org.mx/programas/ce/2024/', terminos: INEGI, consultado: '11 de diciembre de 2026',
    nota: 'Cuenta a quienes trabajan en negocios del municipio, con o sin seguro. No cubre agricultura, ganadería ni gobierno. No es la misma cuenta que el DENUE: cambian la fecha y lo que incluye cada uno.',
    cambios: 'Calculamos la tasa, buscamos la actividad con más personal entre las que el INEGI publica y acortamos su nombre.',
  },
  {
    id: 'rem', clave: 'remesas', nombre: 'Remesas', medida: 'Dólares por habitante en 12 meses', periodo: 'octubre de 2025 a septiembre de 2026',
    institucion: 'Banco de México', producto: 'Sistema de Información Económica, cuadro CE166 (www.banxico.org.mx)', url: 'https://www.banxico.org.mx/SieInternet/consultarDirectorioInternetAction.do?accion=consultarCuadro&idCuadro=CE166&locale=es',
    terminos: 'https://www.banxico.org.mx/footer-es/salvedad-politicas-uso-banco-.html', consultado: '11 de diciembre de 2026',
    nota: 'Es el municipio donde se cobra el envío, no siempre donde vive quien lo recibe. El último trimestre puede ajustarse.',
    cambios: 'Sumamos cuatro trimestres y dividimos entre la población.',
  },
  {
    id: 'pbz', clave: 'pobreza', nombre: 'Pobreza', medida: 'Porcentaje de la población en pobreza', periodo: 'año 2020',
    institucion: 'CONEVAL', producto: 'Medición de la pobreza a nivel municipio 2010-2020', url: 'https://www.coneval.org.mx/Medicion/Paginas/Pobreza-municipio-2010-2020.aspx',
    terminos: 'https://www.coneval.org.mx/Paginas/Pie/terminos-uso-libre.aspx', consultado: '12 de diciembre de 2026',
    aviso: 'Es de 2020: puede haber cambiado desde entonces.',
    nota: 'Está en pobreza quien no tiene ingreso suficiente y además carece de al menos un derecho, como salud, educación o vivienda digna. Es una estimación y usa la población que calculó el CONEVAL.',
    cambios: 'Redondeamos a un decimal.',
  },
  {
    id: 'seq', clave: 'sequia', nombre: 'Sequía', medida: 'Situación en el Monitor de Sequía', periodo: '30 de noviembre de 2026',
    institucion: 'Servicio Meteorológico Nacional (SMN), CONAGUA', producto: 'Monitor de Sequía en México', url: 'https://smn.conagua.gob.mx/es/climatologia/monitor-de-sequia/monitor-de-sequia-en-mexico',
    terminos: 'https://smn.conagua.gob.mx/es/terminos-y-condiciones', consultado: '12 de diciembre de 2026',
    nota: '«Anormalmente seco» es un aviso, todavía no es sequía. El Monitor no mide el agua de las presas ni de los pozos.',
    cambios: 'Contamos en cuántos reportes de los últimos 12 meses hubo sequía.',
  },
  {
    id: 'fed', clave: 'dinero-federal', nombre: 'Dinero federal', medida: 'Pesos por habitante de dos fondos federales', periodo: 'año 2025',
    institucion: 'Secretaría de Hacienda (SHCP)', producto: 'Transparencia Presupuestaria, recursos federales transferidos 2025, informe definitivo', url: 'https://www.transparenciapresupuestaria.gob.mx/Datos-Abiertos', terminos: 'https://www.transparenciapresupuestaria.gob.mx/Datos-Abiertos', consultado: '11 de diciembre de 2026',
    aviso: 'Es lo que el estado le pagó al municipio de dos fondos: FAISMUN y FORTAMUN.',
    nota: 'Elegimos estos dos porque llegan a todos los municipios y se pueden comparar. No es todo el dinero federal: faltan las participaciones y los apoyos directos a personas, como pensiones y becas. Son pesos de 2025 y no dicen en qué se gastó.',
    cambios: 'Sumamos los dos fondos una sola vez y dividimos entre la población.',
  },
  {
    id: 'viv', clave: 'vivienda', nombre: 'Vivienda', medida: 'Créditos y apoyos de vivienda por cada 10 mil habitantes', periodo: 'año 2025',
    institucion: 'SEDATU', producto: 'Sistema Nacional de Información e Indicadores de Vivienda (SNIIV), financiamientos', url: 'https://sniiv.sedatu.gob.mx/Reporte/Datos_abiertos', terminos: 'https://sniiv.sedatu.gob.mx/Reporte/Datos_abiertos', consultado: '12 de diciembre de 2026',
    nota: 'Cuenta créditos, cofinanciamientos y subsidios. Una misma vivienda puede contar más de una vez. No son casas construidas.',
    cambios: 'Sumamos por municipio y tipo, y calculamos la tasa.',
  },
];
export const BASES = [
  { nombre: 'Población', institucion: 'INEGI', producto: 'Censo de Población y Vivienda 2020', periodo: 'marzo de 2020', url: 'https://www.inegi.org.mx/programas/ccpv/2020/', terminos: INEGI, cambios: 'Con esta población calculamos las cifras por habitante.' },
  { nombre: 'Límites del mapa', institucion: 'INEGI', producto: 'Marco Geoestadístico', periodo: 'diciembre de 2025', url: 'https://www.inegi.org.mx/temas/mg/', terminos: INEGI, cambios: 'Simplificamos el contorno para que el mapa pese poco. No sirve para deslindar terrenos.' },
];

export const num = (v: number, d = 0) => v.toLocaleString('es-MX', { minimumFractionDigits: d, maximumFractionDigits: d });
export const SEQUIA = ['Sin sequía', 'Anormalmente seco', 'Sequía moderada', 'Sequía severa', 'Sequía extrema', 'Sequía excepcional'];
export const ruta = (d: Pick<Datos, 'slug'>, m: Pick<Municipio, 's'>) => `/datos/mapa/${d.slug}/${m.s}`;
export const INICIAL: Record<string, string> = { guanajuato: 'leon' };

const POR = { neg: 'por cada mil', emp: 'por cada 100', eco: 'por cada 100', viv: 'por cada 10 mil' };
/** El valor que pinta el mapa, con su unidad. */
export function valor(t: TemaId, v: number): string {
  if (t === 'seq') return SEQUIA[v + 1];
  if (t === 'pbz') return `${num(v, 1)} %`;
  if (t === 'rem') return `${num(v)} dólares`; // por habitante: lo dice la leyenda
  if (t === 'fed') return `$${num(v)}`;
  return `${num(v, 1)} ${POR[t]}`;
}
export const valorDe = (m: Comunes & { seq: unknown }, t: TemaId) => (m[t] as { v: number } | null)?.v ?? null;
/** 0 a 4, de menos a más; -1 es «sin dato». */
export function clase(d: Datos, m: Municipio, t: TemaId): number {
  const v = valorDe(m, t);
  if (v === null) return -1;
  return t === 'seq' ? Math.min(v + 1, 4) : d.cortes[t].filter((c) => v >= c).length;
}
/** Los renglones de la leyenda, de menos a más. En sequía solo salen los que hay, más el primero que sí es sequía. */
export function leyenda(d: Datos, t: TemaId): { clase: number; texto: string }[] {
  if (t === 'seq') {
    const max = Math.max(1, ...d.municipios.map((m) => m.seq?.v ?? -1));
    return SEQUIA.slice(0, max + 2).map((texto, i) => ({ clase: Math.min(i, 4), texto }));
  }
  const c = d.cortes[t], dec = c.some((x) => x % 1) ? 1 : 0, f = (x: number) => `${t === 'fed' ? '$' : ''}${num(x, dec)}${t === 'pbz' ? ' %' : ''}`;
  return [...c, null].map((x, i) => ({ clase: i, texto: i === 0 ? `Menos de ${f(c[0])}` : x === null ? `${f(c[i - 1])} o más` : `${f(c[i - 1])} a ${f(x)}` }));
}
export const nombreCompleto = (d: Datos, m: Municipio) => `${m.n}, ${d.estado.n}`;
export const tituloDe = (d: Datos, m: Municipio) => `${nombreCompleto(d, m)}: datos oficiales`;
export function descripcionDe(m: Municipio) {
  const p = [m.neg && `${num(m.neg.n)} negocios y locales (nov 2026)`, m.emp && `${num(m.emp.n)} empleos en el IMSS (nov 2026)`, m.pbz && `${num(m.pbz.v, 1)} % en pobreza (2020)`].filter(Boolean);
  return `${m.n}: ${p.join(', ')} y más, con fuente y fecha.`;
}
