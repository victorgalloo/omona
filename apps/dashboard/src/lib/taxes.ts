import reglasJson from '../../data/agente-documentos-taxes/reglas.json';
import muestraJson from '../../data/agente-documentos-taxes/muestra.json';

/**
 * Producto p-013 «Agente de documentos para hacer taxes» · motor de la herramienta gratis (0 tokens, corre en el
 * navegador, sin IA y sin guardar nada). Reglas y plantillas viven en data/agente-documentos-taxes/reglas.json y las
 * lee IGUAL la entrega (~/.hermes/omona/pmf/entrega/p-013/motor.py): `documentosDe`, `organizer` y `listaCelular`
 * son la misma regla en los dos lados (el self-test de agente.py compara contra este archivo vía tsx).
 * data/agente-documentos-taxes/muestra.json es salida real de `agente.py muestra` (oficina ficticia); no se edita a mano.
 */

export type Lang = 'es' | 'en';
type Txt = Record<Lang, string>;
export type Documento = {
  id: string;
  es: string;
  en: string;
  pide_es: string;
  pide_en: string;
  quien_es: string;
  quien_en: string;
  irs: string;
  opcional: boolean;
};
export type Tipo = { id: string; es: string; en: string; ayuda_es: string; ayuda_en: string; documentos: string[] };

const R = reglasJson as unknown as {
  anio_fiscal: number;
  meses: Record<Lang, string[]>;
  documentos: Documento[];
  firma: Documento;
  tipos: Tipo[];
  canal_lista_def: Txt;
  oficina_vacia: Txt;
  cliente_vacio: Txt;
  preguntas: Record<Lang, string[]>;
  aviso_seguro: Txt;
  organizer: Record<Lang, string[]>;
  organizer_doc: Txt;
  lista_celular: Record<Lang, string[]>;
  lista_doc: Txt;
  prorroga_irs: string;
};

export const TIPOS = R.tipos;
export const DOCUMENTOS = R.documentos;
export const FIRMA = R.firma;
export const ANIO_FISCAL = R.anio_fiscal;
export const AVISO_SEGURO = R.aviso_seguro;
export const PRORROGA_IRS = R.prorroga_irs;

export type Datos = {
  oficina?: string;
  cliente?: string;
  tipos: string[];
  /** cómo te mandan los papeles; vacío = «Súbelos al portal de la oficina o tráelos en persona.» */
  canal?: string | Partial<Txt>;
};

const poner = (t: string, rep: [string, string][]) => {
  for (const [k, v] of rep) t = t.split(k).join(v);
  return t;
};

/** Tipos de cliente → documentos sin repetir, en el orden de reglas.json. Igual que motor.documentos_de. */
export function documentosDe(tipos: string[]): Documento[] {
  const ids = new Set<string>();
  for (const tid of tipos || []) {
    const t = R.tipos.find((x) => x.id === tid);
    if (t) t.documentos.forEach((d) => ids.add(d));
  }
  return R.documentos.filter((d) => ids.has(d.id));
}

function txt(v: string | Partial<Txt> | undefined, idioma: Lang, vacio: Txt): string {
  const s = (typeof v === 'string' ? v : (v || {})[idioma] || '').trim();
  return s || vacio[idioma];
}

function canal(v: string | Partial<Txt> | undefined, idioma: Lang): string {
  const s = (typeof v === 'string' ? v : (v || {})[idioma] || '').trim();
  if (!s) return R.canal_lista_def[idioma];
  const c = s[0].toUpperCase() + s.slice(1);
  return c.endsWith('.') ? c : c + '.';
}

/** El organizer en texto, en el idioma pedido. Misma regla que motor.organizer. */
export function organizer(idioma: Lang, d: Datos): string {
  const docs = documentosDe(d.tipos);
  const lineas = docs
    .map((x) =>
      poner(R.organizer_doc[idioma], [
        ['{nombre}', x[idioma]],
        ['{quien}', idioma === 'es' ? x.quien_es : x.quien_en],
        ['{irs}', x.irs],
      ]),
    )
    .join('\n');
  const preg = R.preguntas[idioma].map((p) => `[ ] ${p}`).join('\n');
  return poner(R.organizer[idioma].join('\n'), [
    ['{anio}', String(R.anio_fiscal)],
    ['{oficina}', txt(d.oficina, idioma, R.oficina_vacia)],
    ['{cliente}', txt(d.cliente, idioma, R.cliente_vacio)],
    ['{documentos}', lineas || '-'],
    ['{preguntas}', preg],
    ['{canal}', canal(d.canal, idioma)],
    ['{aviso}', R.aviso_seguro[idioma]],
  ]);
}

/** La lista corta que el cliente marca en su celular (va en la liga wa.me). Sin ligas ni números personales. */
export function listaCelular(idioma: Lang, d: Datos): string {
  const lineas = documentosDe(d.tipos)
    .map((x) => R.lista_doc[idioma].split('{nombre}').join(x[idioma]))
    .join('\n');
  return poner(R.lista_celular[idioma].join('\n'), [
    ['{anio}', String(R.anio_fiscal)],
    ['{oficina}', txt(d.oficina, idioma, R.oficina_vacia)],
    ['{documentos}', lineas || '-'],
    ['{canal}', canal(d.canal, idioma)],
    ['{aviso}', R.aviso_seguro[idioma]],
  ]);
}

/** wa.me sin número: abre WhatsApp con el texto y el preparador elige el chat. */
export const ligaWhatsApp = (texto: string) => `https://wa.me/?text=${encodeURIComponent(texto)}`;

/* ───────── la muestra: el correo de una mañana, salida real de agente.py ───────── */
export type ItemManana = {
  id: string;
  cliente: string;
  idioma: Lang;
  papel: string;
  papel_es: string;
  papel_en: string;
  faltan_es: string[];
  faltan_en: string[];
  texto: string;
  liga: string;
  cita?: string;
  ics?: string;
  irs?: string;
  avisos_antes?: number;
};
export type Seccion = 'nada' | 'falta' | 'sin_respuesta' | 'firma' | 'prorroga';
export const SECCIONES: Seccion[] = ['nada', 'falta', 'sin_respuesta', 'firma', 'prorroga'];
export type Manana = {
  oficina: string;
  ciudad: string;
  preparador: string;
  idioma: Lang;
  fecha: string;
  corte: string;
  encabezado: Txt;
  secciones: Record<Lang, Record<Seccion | 'hechos', string>>;
  hechos: Txt;
  pie: Txt;
} & Record<Seccion, ItemManana[]>;
export const MUESTRA = muestraJson as unknown as { fecha: string; nota: string; manana: Manana };

/** La muestra se publica sin los números ficticios: la liga abre WhatsApp con el texto y eliges el chat. */
export const sinNumero = (liga: string) => liga.replace(/^https:\/\/wa\.me\/\d+/, 'https://wa.me/');

/** «2027-02-22» → «22 de febrero de 2027» · «February 22, 2027». */
export function fechaLarga(iso: string, idioma: Lang): string {
  const [y, m, d] = iso.split('-').map(Number);
  const mes = R.meses[idioma][m - 1];
  return idioma === 'es' ? `${d} de ${mes} de ${y}` : `${mes} ${d}, ${y}`;
}
