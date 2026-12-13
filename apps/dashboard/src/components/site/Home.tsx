/**
 * La portada (DESIGN_SYSTEM.md, sistema «Contraste» desde el 2-dic-2026; antes «Papel»). Desde el 1-dic-2026 (Hito 9) lleva la estructura de
 * ClickFunnels, y desde la v9 (mismo día) cuenta una sola historia: ver «Portada v9» abajo y
 * ~/.hermes/omona/pitch/estructura-clickfunnels.md. Lo de abajo es historia.
 *
 * Antes: el laboratorio open source de Victor Gallo.
 *
 * 22-nov-2026: omona.tech dejó de presentar un producto. Victor: «ahorita
 * omona.tech literalmente nada más es los PR abiertos y yo, como mi GitHub
 * personal». La portada es eso: quién, qué está aportando (con el estado real
 * de GitHub, de data/oss/oss.json), las últimas notas y sus perfiles.
 *
 * Reglas: nada de «merged» si GitHub no lo dice; sin clientes, cifras de
 * negocio, precios ni llamadas a comprar. Componentes de servidor.
 */
import { Fragment } from 'react';
import Link from 'next/link';
import { getImageProps } from 'next/image';
import { ArrowDown, ArrowRight, Check, ChevronDown, Search } from 'lucide-react';
import {
  AVISO,
  BOTON,
  CASO_FRANJA,
  CIERRE_SEG,
  OFERTA,
  agenda,
  CIFRAS,
  HERO_SEG,
  OPERAMOS,
  ENCUENTRAN_TITULAR,
  GIROS,
  HERO_CAMPO_INTRO,
  HERO_DATO,
  HERO_DESC,
  HERO_SEGURIDAD,
  HERO_FRASES,
  HERO_GIROS_INTRO,
  HERO_LIGA,
  HERO_OFERTA,
  HERO_PRODUCTOS,
  HERO_SUB,
  IMPLEMENTAR,
  INCLUIDO_PLANES,
  PLANES,
  PLANES_INCLUYE,
  PLANES_INTRO,
  PLANES_LLAMADO,
  PLANES_TITULAR,
  SECCIONES,
  TRAMOS,
  PROFUNDO,
  producto,
} from '@/lib/portada';
import { PLANES_EN, PLANES_EN_INCLUYE, PLANES_EN_INTRO_PAGINA, PLANES_EN_LLAMADO } from '@/lib/planesEn';
import { MUESTRA as MUESTRA_SEGUIMIENTO } from '@/lib/seguimiento';
import { armarSaludo, armarTexto, type DatosBuzon } from '@/lib/buzon';
import { armarMensaje, type DatosRecordatorio } from '@/lib/recordatorio';
import MUESTRA_FICHA from '../../../data/agente-ficha/muestra.json';
import { Logo } from '@/components/shared/Logo';
import { AUTOR } from '@/lib/entidad';
import { fechaCorta, getNotas } from '@/lib/notas';
import { getTemas, type Tema } from '@/lib/conocimiento';
import { AVISO_LOGOS, CONSTRUYO_SOBRE, CONTRIBUYO, FILOSOFIA, NOMBRE_LEGAL, REDES, TIRA_MARCAS, type Marca } from '@/lib/perfil';
import ossData from '../../../data/oss/oss.json';
import nowData from '../../../data/now/now.json';
import { StateBadge } from './Blog';
import { DiagnosticoSaaS } from './DiagnosticoSaaS';
import { EquipoFranja } from './Protagonistas';
import { DavidVivo } from './DavidVivo';
import { InvestigadorDominio } from './InvestigadorDominio';
import { BuzoSeccion } from './BuzoSeccion';
import { FaroHero } from './FaroHero';
import { IcebergHero } from './IcebergHero';
import { HeroProductos, RevelarAbajo, type ProductoHero } from './HeroProductos';
import { cartel } from '@/lib/fuentes';
import { GRUPO, VerMas, sumCls } from './VerMas';

type Pr = {
  key: string; repo: string; number: number; title: string; url: string; state: string;
  createdAt: string; additions: number; deletions: number; changedFiles: number; area: string | null; es: string; post: string | null;
};
type Issue = {
  key: string; repo: string; number: number; url: string; state: string; createdAt: string; es: string;
  fixedBy: { pr: string; url: string; author: string; state?: string } | null;
};
type Project = { repo: string; url: string; language: string | null; license: string | null; pushedAt: string; es: string };
type Oss = { generatedAt: string; author: string; stats: Record<string, number>; prs: Pr[]; issues: Issue[]; projects?: Project[] };

const oss = ossData as unknown as Oss;

export type NowItem = { date: string; kind: string; es: string; en: string; url: string | null; ref: string };
export type Now = { generatedAt: string; updated: string; foco: { es: string; en: string; url?: string }[]; items: NowItem[] };
export const now = nowData as unknown as Now;

export const TIPO: Record<string, string> = {
  pr: 'PR',
  merged: 'merged',
  cerrado: 'cerrado',
  reporte: 'reporte',
  nota: 'nota',
  evento: 'evento',
  programa: 'programa',
  sitio: 'sitio',
  laboratorio: 'lab',
};
export const TIPO_EN: Record<string, string> = { ...TIPO, cerrado: 'closed', reporte: 'issue', nota: 'note', evento: 'event', programa: 'program', sitio: 'site' };

const CARGO_CORTO = 'superleads · ventas + ia';

export function Wrap({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-6 lg:px-12 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, muted = false }: { children: React.ReactNode; muted?: boolean }) {
  return <p className={`eyebrow mb-3 ${muted ? 'eyebrow-muted' : ''}`}>{children}</p>;
}

const fecha = (iso: string) =>
  new Date(iso).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'America/Mexico_City' });

const corto = (repo: string) => repo.split('/')[1] ?? repo;

/** Nota del blog que cita este PR o issue (frontmatter `prs:`), si existe. */
function notaDe(key: string, post?: string | null): string | null {
  if (post) return post;
  const n = getNotas().find((x) => x.prs.some((p) => p.key === key));
  return n ? n.slug : null;
}

function Cmd({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-start gap-2">
      <Logo size={11} className="mt-[0.3em] shrink-0 text-black" />
      <span className="min-w-0 break-words">{children}</span>
    </p>
  );
}

/** Estado en la salida del CLI: verde solo si GitHub dice merged. */
function Estado({ state }: { state: string }) {
  return <span className={`w-[7ch] shrink-0 ${state === 'merged' ? 'ok' : 'text-obsidian'}`}>{state}</span>;
}

export function Seccion({ id, eyebrow, h, sub, more }: { id: string; eyebrow?: string; h: string; sub?: string; more?: { href: string; label: string } }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div className="max-w-[44rem]">
        <h2 id={id} className="text-titular text-obsidian">{h}</h2>
        {sub && <p className="mt-2.5 text-body text-obsidian">{sub}</p>}
      </div>
      {more && (
        <Link href={more.href} className="liga shrink-0 text-base">
          {more.label} →
        </Link>
      )}
    </div>
  );
}

// ── 1. Portada v8 (sistema «Papel», 1-dic-2026): una sola historia con el mismo cliente de ejemplo ──
// Héroe centrado en blanco (tensión, titular, dato, un botón) → el verificador
// debajo, sin caja → banda de bruma con los tres productos en tarjetas blancas
// → «Para saber más». Los textos no cambian: solo dónde y cómo se pintan.
//
// Héroe v6: tres productos, una línea cada uno, «ver más» ──
// 27-nov-2026, Victor: «Replantea la landing de omona en base a lo aprendido en
// mi base de conocimiento» («Poco texto, pero potente»: arriba solo la idea, el
// detalle existe pero no estorba) «y el nuevo producto también de
// posicionamiento seo geo chatgpt, claude, gemini». Tres productos con el mismo
// peso: rótulo + una línea en <h2> + «ver más» nativo (acordeón exclusivo con
// name="producto"). Todo el detalle vive en el HTML del servidor.

// Textos de B y C aprobados por Victor (antes «Sub héroe» v2, 26-nov-2026): se
// mueven, no se reescriben.
type AreaHero = {
  porque: string;
  mas: { href: string; label: string };
  filas: { hoy: string; con: string }[];
  guias: { href: string; label: string }[];
};

const AREAS_HERO: AreaHero[] = [
  {
    porque: 'En Estados Unidos gana el contrato quien contesta en el primer minuto.',
    mas: { href: '/comercial-ia', label: 'Ver cómo funciona' },
    filas: [
      {
        hoy: 'Un cliente escribe por WhatsApp fuera de horario y nadie contesta.',
        con: 'Recibe respuesta en menos de 60 segundos, en español o en inglés.',
      },
      {
        hoy: 'Cada quien da un precio o un estimado distinto.',
        con: 'El agente solo cotiza lo que está en tu lista de precios.',
      },
      {
        hoy: 'Tu vendedor vuelve a preguntarle todo al cliente.',
        con: 'Le llega un resumen del caso, listo para cerrar.',
      },
    ],
    guias: [
      { href: '/blog/recepcionista-bilingue-ia-negocios-latinos', label: 'Recepcionista bilingüe con IA' },
      { href: '/comercial-ia/contratistas', label: 'Para contratistas' },
      { href: '/blog/traspaso-ia-a-vendedor-humano-candados-precios', label: 'Traspaso a humano sin inventar precios' },
      { href: '/blog/procesos-comerciales-ia-whatsapp-arquitectura', label: 'Arquitectura comercial con IA' },
      { href: '/blog/agentes-en-jerarquia-gerentes-subagentes', label: 'Agentes en jerarquía' },
      { href: '/verificador-embudo-bilingue', label: 'Mide tu sitio gratis' },
      { href: '/generador-saludo-buzon-de-voz', label: 'Saludo de buzón bilingüe' },
      { href: '/blog/informe-negocios-hispanos-estados-unidos-2026', label: 'Informe 2026 de negocios hispanos' },
    ],
  },
  {
    porque: 'El FBI documentó $2,770 millones USD perdidos en 2024 por correos que suplantan a un proveedor o a un jefe.',
    mas: { href: '/seguridad', label: 'Ver qué cubrimos' },
    filas: [
      {
        hoy: 'Un cliente recibe una factura a tu nombre con otra cuenta de banco.',
        con: 'Tu dominio rechaza los correos que te suplantan y tu buzón pide doble verificación.',
      },
      {
        hoy: 'La FTC (Safeguards Rule), el IRS (plan WISP) o tu aseguradora te piden controles.',
        con: 'Dejamos en orden el cifrado, los accesos y los respaldos que exigen.',
      },
      {
        hoy: 'Conectaste un agente de IA a WhatsApp y a tu CRM.',
        con: 'Revisamos que no pueda filtrar datos de clientes ni ser manipulado.',
      },
    ],
    guias: [
      { href: '/blog/ciberseguridad-negocios-latinos-estados-unidos', label: 'Negocios latinos en EE. UU.' },
      { href: '/blog/plan-wisp-irs-ftc-safeguards-preparadores-impuestos', label: 'Plan WISP del IRS' },
      { href: '/blog/fraude-ach-wire-facturas-falsas-contratistas', label: 'Fraude ACH y wire' },
      { href: '/blog/seguridad-agentes-ia-aws-bedrock-mcp', label: 'Agentes seguros en AWS' },
      { href: '/blog/informe-negocios-hispanos-estados-unidos-2026', label: 'Informe 2026 de negocios hispanos' },
    ],
  },
];

const FLUJO_HERO: { n: string; paso: string; dato: string }[] = [
  { n: '01', paso: 'Entra un mensaje', dato: 'WhatsApp · web · SMS' },
  { n: '02', paso: 'Primera respuesta', dato: '< 60 seg · ES / EN' },
  { n: '03', paso: 'Calificación', dato: '1 pregunta por turno' },
  { n: '04', paso: 'Candados en código', dato: '0 precios inventados' },
  { n: '05', paso: 'Traspaso a tu vendedor', dato: 'resumen bilingüe' },
];

const DEFENSA_HERO: { n: string; paso: string; dato: string }[] = [
  { n: '01', paso: 'Correo y pagos', dato: 'SPF · DKIM · DMARC' },
  { n: '02', paso: 'Web y cumplimiento', dato: 'HTTPS · CSP · FTC / WISP' },
  { n: '03', paso: 'Accesos y agentes', dato: 'IAM · MFA · MCP' },
];

// `TRAMOS` (las pestañas «Tu …») vive en lib/portada.ts desde el 2-dic-2026: el plan «Completo» los cuenta.

/** Liga dentro de una frase: tinta con subrayado fino (clase `.liga` de globals.css). */
const ligaCls = 'liga';
/** Nombre de producto dentro de un registro de precios: la misma liga, en 600 (`!`: `.liga` fija 400 y le gana a la utilidad). */
const ligaNombreCls = 'liga !font-semibold';
/** Liga de cierre de bloque. */
const fondoCls = 'liga text-body';

/** Flecha de las ligas: icono dibujado (lucide), en el color del texto, nunca un glifo. */
function Flecha({ abajo = false }: { abajo?: boolean }) {
  const Icono = abajo ? ArrowDown : ArrowRight;
  return <Icono aria-hidden strokeWidth={1.75} className="inline-block h-4 w-4 shrink-0" />;
}

/** Palomita verde (lucide): lo que el agente ya hizo. */
function Hecho({ className = 'h-4 w-4' }: { className?: string }) {
  return <Check aria-hidden strokeWidth={2.25} className={`inline-block shrink-0 text-verde ${className}`} />;
}

type LineaRegistro = { tipo: 'entra' | 'hecho'; texto: React.ReactNode; n?: string; dato?: string };

/**
 * Panel de registro (`.cli`): Geist Mono, una línea por evento. `›` en tinta para lo que entra; ✓ en verde para lo
 * que hizo el agente. El dato de cada línea va a la derecha (abajo en celular).
 */
function Registro({ titulo, lineas, className = '' }: { titulo?: string; lineas: LineaRegistro[]; className?: string }) {
  return (
    <figure className={`cli ${className}`}>
      {titulo ? <figcaption className="sello mb-3">{titulo}</figcaption> : null}
      <ol className="grid gap-2">
        {lineas.map((l, i) => (
          <li key={i} className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-2 sm:grid-cols-[1.25rem_minmax(0,1fr)_auto] sm:gap-x-5">
            <span aria-hidden className={l.tipo === 'hecho' ? 'ok' : 'text-obsidian'}>
              {l.tipo === 'hecho' ? '✓' : '›'}
            </span>
            <span className="min-w-0">
              <span className="sr-only">{l.tipo === 'hecho' ? 'Hecho: ' : 'Entra: '}</span>
              {l.n ? <span className="dim mr-2">{l.n}</span> : null}
              {l.texto}
            </span>
            {/* El dato (precio o medida) en mono y en tinta, no en el tenue de `.dim`. */}
            {l.dato ? <span className="col-start-2 font-medium text-obsidian sm:col-start-3 sm:text-right">{l.dato}</span> : null}
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** Viñeta corta con guion, como en /conocimiento. */
function Vin({ children }: { children: React.ReactNode }) {
  return (
    <li className="text-pretty text-body text-charcoal">
      <span aria-hidden className="mr-2 text-obsidian">
        –
      </span>
      {children}
    </li>
  );
}

/**
 * Una franja plegable de «Para saber más»: rótulo a la izquierda (desde md),
 * la línea en <h2> y «Ver más ›» pegado a ella, no al otro lado de la página.
 */
export function Franja({ id, rotulo, linea, children }: { id: string; rotulo: string; linea: React.ReactNode; children: React.ReactNode }) {
  return (
    <details id={id} className={`${GRUPO[0]} scroll-mt-24`}>
      {/* El <h2> lleva solo la línea (titular limpio para buscadores y lectores de pantalla); «Ver más» va de hermano. */}
      <summary className={`${sumCls} block py-5 md:grid md:grid-cols-[16ch_minmax(0,1fr)] md:items-baseline md:gap-x-8 md:py-6`}>
        <span className="sello mb-1.5 block md:mb-0">{rotulo}</span>
        <span className="block">
          <h2 className="inline text-body text-obsidian sm:text-sub">{linea}</h2>
          <span className="max-md:-ml-3 max-md:mt-1.5 max-md:block">
            <VerMas nivel={0} />
          </span>
        </span>
      </summary>
      <div className="pb-8 pt-1">{children}</div>
    </details>
  );
}

/** Segundo nivel de «ver más» dentro de una pestaña. */
function VerMasInterno({ titulo, children }: { titulo: React.ReactNode; children: React.ReactNode }) {
  return (
    <details className={`${GRUPO[1]} mt-4`}>
      <summary className={`${sumCls} inline-flex min-h-[44px] flex-wrap items-center text-body font-medium text-obsidian`}>
        {titulo}
        <VerMas nivel={1} />
      </summary>
      <div className="pt-2">{children}</div>
    </details>
  );
}

/** «Hoy» → «Con Omona» de un área, como registro: lo que entra hoy y lo que hace el agente. */
function lineasHoy(a: AreaHero): LineaRegistro[] {
  return a.filas.flatMap((f): LineaRegistro[] => [
    { tipo: 'entra', texto: f.hoy },
    { tipo: 'hecho', texto: f.con },
  ]);
}

/** Los pasos de un flujo como registro numerado: el primero entra, los demás los hace el agente. */
function PasosRegistro({ filas }: { filas: { n: string; paso: string; dato: string }[] }) {
  return <Registro lineas={filas.map((x, i): LineaRegistro => ({ tipo: i === 0 ? 'entra' : 'hecho', n: x.n, texto: x.paso, dato: x.dato }))} />;
}

/**
 * Las guías de un área: un renglón compacto al pie del panel, a todo lo ancho. La liga a la página del área
 * (`a.mas`) ya va junto al botón de la pestaña (`TRAMOS[].href`, misma página), así que aquí no se repite.
 */
function Guias({ a, className = 'mt-8' }: { a: AreaHero; className?: string }) {
  return (
    <div className={`${className} grid gap-y-2 border-t border-linea pt-5 md:grid-cols-[5rem_minmax(0,1fr)] md:gap-x-6`}>
      <p className="sello pt-[2px]">Guías</p>
      <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-base">
        {a.guias.map((g) => (
          <li key={g.href}>
            <Link href={g.href} className="liga">
              {g.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── Portada v9: la misma estructura (Hito 9), contada como una sola historia (sistema «Papel», 1-dic-2026) ──
// El orden no cambia: aviso → menú con un botón → logos → héroe con el campo → pestañas «Tu …» → prueba →
// para quién → método → la idea → todo lo que ya funciona → cierre → pie. Lo que cambia es que cada sección
// enseña un momento de la misma historia: Laura (clienta de un negocio de ejemplo) busca de noche y encuentra al
// negocio (pestaña 01 «Tu posicionamiento»; el héroe es el faro desde el 1-dic-2026), le escribe y el agente le contesta (pestaña «Tu primera respuesta»), le llega su seguimiento (pestaña «Tu seguimiento», muestra real de muestra.json) y
// recorre las cinco etapas del método. Un solo eje a la izquierda. Nada inventado: lo que es ejemplo lo dice.

/**
 * El llamado «Investiga mi sitio gratis» (`BOTON`): siempre al campo del investigador y con el mismo texto. Desde el
 * 12-dic-2026 ese campo vive en «Lo que ya operamos» (`#investigar`); `#verificador` es ahora la revisión de seguridad
 * del héroe.
 */
function Boton({ className = '' }: { className?: string }) {
  return (
    <a href="#investigar" className={`btn-fill ${className}`}>
      {BOTON}
    </a>
  );
}

/** 0 · Barra de aviso: lo último que se lanzó, solo los 14 días que siguen a su fecha. */
export function BarraAviso() {
  const dias = (Date.now() - new Date(`${AVISO.fecha}T12:00:00-06:00`).getTime()) / 86_400_000;
  if (dias > 14) return null;
  return (
    <section data-seccion="aviso" aria-label="Lo más nuevo" className="banda banda-aviso">
      <Wrap>
        <p className="py-2.5 text-base text-white">
          {AVISO.texto}{' '}
          <Link href={AVISO.liga.href} className="liga inline-flex items-center gap-1 whitespace-nowrap">
            {AVISO.liga.label} <Flecha />
          </Link>
        </p>
      </Wrap>
    </section>
  );
}

/**
 * Muestra real de lo que entrega un agente (salida de su muestra.json o de su herramienta), con un negocio de ejemplo.
 * Sin contorno propio (2-dic-2026, pasada 2): el panel de la pestaña ya lo lleva; la muestra se separa con una raya
 * arriba y aire. Máximo dos niveles de contorno: panel → burbuja.
 */
function Muestra({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <figure className="border-t border-linea pt-4 sm:pt-5">
      <figcaption className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="sello">Ejemplo</span>
        <span className="text-base text-obsidian">{titulo}</span>
      </figcaption>
      <div className="mt-4 grid gap-3">{children}</div>
    </figure>
  );
}

/**
 * Burbuja de conversación. `entra`: lo que escribe el cliente (izquierda, blanca con contorno negro). `sale`: lo que
 * deja listo el agente (derecha, en tinta con letra blanca). La palomita de «hecho» va en blanco sobre la tinta: el
 * verde #297a3a sobre #171717 no llega a leerse (3.3:1).
 */
function Burbuja({ quien, lado = 'sale', children }: { quien: string; lado?: 'entra' | 'sale'; children: React.ReactNode }) {
  const sale = lado === 'sale';
  return (
    <div className={`flex ${sale ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[36rem] rounded-[3px] px-4 py-3 ${sale ? 'bg-obsidian text-white' : 'bg-white text-obsidian shadow-anillo'}`}>
        <p className="flex items-center gap-1.5 text-base font-medium">
          {sale ? <Check aria-hidden strokeWidth={2.25} className="inline-block h-4 w-4 shrink-0 text-white" /> : null}
          <span>{quien}</span>
        </p>
        <p className="mt-1 whitespace-pre-line text-pretty text-body [overflow-wrap:anywhere]">{children}</p>
      </div>
    </div>
  );
}

const SEGUIMIENTO_EJEMPLO = MUESTRA_SEGUIMIENTO.items.find((x) => x.idioma === 'es' && x.tipo === 'toque') ?? MUESTRA_SEGUIMIENTO.items[0];
const RESENA_EJEMPLO = (MUESTRA_FICHA as { tipo: string; idioma?: string; estrellas?: number; resena?: string; respuesta?: string }[]).find(
  (x) => x.tipo === 'resena' && x.idioma === 'es' && (x.estrellas ?? 0) >= 4,
);
const BUZON_EJEMPLO: DatosBuzon = { negocio: 'Rivera Plumbing & HVAC', giro: 'plomeria', momento: 'ocupado', promesa: 'hora', orden: 'es', textoDeVuelta: true };
const CITA_EJEMPLO: DatosRecordatorio = {
  negocio: 'Clínica Dental Sonrisa',
  giro: 'clinica',
  momento: 'dia-antes',
  canal: 'sms',
  orden: 'es',
  cliente: 'Ana',
  hora: '10:00',
  direccion: '100 Main St, Houston, TX',
};

/** Lo que va dentro de cada pestaña, junto a su línea: una muestra real, en burbujas o en registro. */
function MuestraTramo({ id }: { id: string }) {
  switch (id) {
    case 'agentes':
      return <ConversacionLaura />;
    case 'posicionamiento':
      return (
        <>
          <BusquedaLaura />
          <div className="mt-5">
            <PosicionamientoMas />
          </div>
        </>
      );
    case 'seguimiento':
      return (
        <Muestra titulo="el mensaje que el agente dejó listo (negocio de ejemplo)">
          <Burbuja quien={`Para ${SEGUIMIENTO_EJEMPLO.nombre} · ${SEGUIMIENTO_EJEMPLO.situacion_es}`}>{SEGUIMIENTO_EJEMPLO.texto}</Burbuja>
        </Muestra>
      );
    case 'ficha':
      return RESENA_EJEMPLO ? (
        <Muestra titulo="una reseña y la respuesta del agente (negocio de ejemplo)">
          <Burbuja lado="entra" quien={`Reseña de ${RESENA_EJEMPLO.estrellas} estrellas`}>
            {RESENA_EJEMPLO.resena}
          </Burbuja>
          <Burbuja quien="Respuesta">{RESENA_EJEMPLO.respuesta}</Burbuja>
        </Muestra>
      ) : null;
    case 'buzon': {
      const saludo = armarSaludo(BUZON_EJEMPLO).es ?? '';
      const sms = armarTexto(BUZON_EJEMPLO).es ?? '';
      return (
        <Muestra titulo="lo que arma la herramienta para un plomero">
          <Burbuja quien="Saludo del buzón">{saludo}</Burbuja>
          {sms ? <Burbuja quien="Texto de vuelta a quien llamó">{sms}</Burbuja> : null}
        </Muestra>
      );
    }
    case 'citas':
      return (
        <Muestra titulo="recordatorio un día antes, por texto (clínica de ejemplo)">
          <Burbuja quien="Para Ana">{armarMensaje(CITA_EJEMPLO).es ?? ''}</Burbuja>
        </Muestra>
      );
    case 'defensa':
      return <Defensa />;
    default:
      return null;
  }
}

/**
 * La conversación de Laura que hasta el 1-dic-2026 era la escena del héroe (`ESCENA`), ahora la muestra de «Tu
 * primera respuesta», en claro: la tarjeta invertida queda solo en el héroe.
 */
function ConversacionLaura() {
  return (
    <Muestra titulo="Laura escribe de noche por WhatsApp (negocio de ejemplo)">
      {ESCENA.map((b, i) => (
        <Burbuja key={i} lado={b.lado} quien={`${b.lado === 'sale' ? 'Agente' : 'Laura'} · ${b.nota ? `${b.nota} · ` : ''}${b.hora}`}>
          {b.texto}
        </Burbuja>
      ))}
      <p className="flex items-start gap-2 font-mono text-[14px] text-obsidian">
        <Hecho className="mt-[3px] h-4 w-4" />
        <span>Visita agendada: jueves, 10:00</span>
      </p>
    </Muestra>
  );
}

/**
 * El detalle de posicionamiento que vivía en su tarjeta (candado del 27-nov-2026: sin nombre, plan, clientes ni
 * resultados). Desde que la búsqueda de Laura es la muestra de la pestaña (1-dic-2026) va en la columna de la frase,
 * bajo el botón.
 */
function Posicionamiento() {
  return (
      <Registro
        className="mt-6"
        titulo="SEO + GEO"
        lineas={[
          { tipo: 'entra', texto: 'SEO es Google. GEO son los asistentes de IA: ChatGPT, Claude y Gemini.' },
          {
            tipo: 'hecho',
            texto: (
              <>
                <Link href="/kit-visibilidad-ia" className={ligaNombreCls}>Kit de visibilidad en IA bilingüe</Link>: los archivos corregidos de tu sitio
                en español e inglés
              </>
            ),
            dato: 'USD 149 una vez',
          },
          {
            tipo: 'hecho',
            texto: (
              <>
                <Link href="/perfil-google-suspendido" className={ligaNombreCls}>¿Google suspendió tu Perfil de Negocio?</Link> Diagnóstico gratis con las
                reglas de Google y expediente de apelación en español e inglés
              </>
            ),
            dato: 'USD 49 una vez',
          },
          {
            tipo: 'hecho',
            texto: (
              <>
                <Link href="/verificacion-google-mi-negocio" className={ligaNombreCls}>¿Google rechaza tu video de verificación?</Link> Diagnóstico gratis y
                guion de una sola toma en español e inglés
              </>
            ),
            dato: 'USD 39 una vez',
          },
          {
            tipo: 'hecho',
            texto: (
              <>
                <Link href="/quitar-resena-yelp" className={ligaNombreCls}>¿Una reseña falsa en Yelp?</Link> Revisión gratis con las reglas de Yelp y
                el texto del reporte en español e inglés
              </>
            ),
            dato: 'USD 49 una vez',
          },
          {
            tipo: 'hecho',
            texto: (
              <>
                <Link href="/informe-de-anuncios" className={ligaNombreCls}>¿Pagas anuncios que no traen clientes?</Link> Revisión gratis de tu archivo de
                Google, Facebook o TikTok y lista de qué cambiar primero
              </>
            ),
            dato: 'USD 79 una vez',
          },
          {
            tipo: 'hecho',
            texto: (
              <>
                <Link href="/quitar-resena-falsa-google" className={ligaNombreCls}>¿Una reseña falsa en Google?</Link> Revisión gratis con las reglas de
                Google y el texto del reporte y de la apelación en español e inglés
              </>
            ),
            dato: 'USD 49 una vez',
          },
          {
            tipo: 'hecho',
            texto: (
              <>
                <Link href="/cambiar-direccion-negocio-google" className={ligaNombreCls}>¿Te vas a mudar o cambias de nombre?</Link> Revisión gratis de qué pasa con tus reseñas en Google y plan de cambio en español e inglés
              </>
            ),
            dato: 'USD 49 una vez',
          },
          {
            tipo: 'hecho',
            texto: (
              <>
                <Link href="/blog/como-aparecer-en-chatgpt-negocio" className={ligaCls}>Cómo aparecer en ChatGPT con tu negocio</Link>: Business
                Hub, Bing y Yelp.
              </>
            ),
          },
        ]}
      />
  );
}

/**
 * Lo que iba debajo del registro de posicionamiento: va bajo la muestra (la búsqueda de Laura), en la columna derecha,
 * columna de la frase, para que no quede media columna vacía junto al registro.
 */
function PosicionamientoMas() {
  return (
    <>
      <VerMasInterno titulo="La muestra del método es este mismo sitio.">
        <ul className="mt-1 grid gap-1.5 border-l border-hair pl-4">
          <Vin>
            <a href="/llms.txt" className={ligaCls}>llms.txt</a> y <a href="/llms-full.txt" className={ligaCls}>llms-full.txt</a>: el sitio
            explicado para modelos de IA.
          </Vin>
          <Vin>
            <Link href="/blog" className={ligaCls}>Notas con medición propia</Link>.
          </Vin>
          <Vin>
            <Link href="/conocimiento" className={ligaCls}>Base de conocimiento</Link>: una línea por idea.
          </Vin>
        </ul>
      </VerMasInterno>
      <p className="mt-2">
        <a href="mailto:victor@omona.tech" className={`${fondoCls} inline-flex min-h-[44px] items-center gap-1.5`}>
          Contacto: victor@omona.tech <Flecha />
        </a>
      </p>
    </>
  );
}

/** Respaldo (ciberseguridad): el detalle que vivía en #defensa, con el diagnóstico de dominio y su ancla #diagnostico. */
function Defensa() {
  return (
    <Registro
      titulo="Hoy · Con Omona"
      lineas={[
        ...lineasHoy(AREAS_HERO[1]),
        {
          tipo: 'hecho',
          texto: (
            <>
              <Link href="/kit-anti-desvio-pagos" className={ligaNombreCls}>Kit anti-desvío de pagos</Link>: tus registros SPF, DKIM y DMARC y el
              protocolo de llamada antes de pagar
            </>
          ),
        },
      ]}
    />
  );
}

/**
 * Lo que va bajo el botón, en la columna de la frase: el porqué del área y sus pasos (agentes y pagos), o el
 * registro «SEO + GEO» (posicionamiento).
 */
function IzquierdaTramo({ id, parte }: { id: string; parte: 'porque' | 'pasos' }) {
  if (id === 'posicionamiento') return parte === 'pasos' ? <Posicionamiento /> : null;
  const a = id === 'agentes' ? AREAS_HERO[0] : id === 'defensa' ? AREAS_HERO[1] : null;
  if (!a) return null;
  if (parte === 'porque') return <p className="mt-5 max-w-[44ch] text-pretty text-body text-charcoal">{a.porque}</p>;
  return (
    <VerMasInterno titulo={id === 'agentes' ? 'Los 5 pasos' : 'Las 3 capas'}>
      <PasosRegistro filas={id === 'agentes' ? FLUJO_HERO : DEFENSA_HERO} />
      {/* El «Hoy · Con Omona» de agentes era la muestra de su pestaña; desde el 1-dic-2026 la muestra es la
          conversación de Laura y este registro queda aquí, plegado, para no alargar la columna de la muestra. */}
      {id === 'agentes' ? <Registro className="mt-3" titulo="Hoy · Con Omona" lineas={lineasHoy(a)} /> : null}
    </VerMasInterno>
  );
}

/**
 * Pie de la columna de la frase (solo agentes; el de posicionamiento va bajo su muestra): en escritorio va en la segunda fila de la rejilla,
 * pegado abajo, junto a la muestra que ocupa las dos filas; así el espacio que sobra queda entre bloques y no como
 * media columna vacía. En celular el orden no cambia: frase, muestra y luego esto.
 */
function PieIzquierda({ id }: { id: string }) {
  if (id === 'agentes') return <Guias a={AREAS_HERO[0]} className="mt-0" />;
  return null;
}
const CON_PIE_IZQUIERDA = new Set(['agentes']);

/** El pie del panel, a todo lo ancho: en pagos, las guías y el diagnóstico de dominio (#diagnostico). */
function PieTramo({ id }: { id: string }) {
  if (id !== 'defensa') return null;
  return (
    <>
      <Guias a={AREAS_HERO[1]} />
      {/* Chrome abre los <details> que lo contienen al llegar por /#diagnostico. */}
      <div className="mt-8">
        <DiagnosticoSaaS lang="es" />
      </div>
    </>
  );
}

/** Ceja del héroe desde el 2-dic-2026 (encargo «Implementa inteligencia artificial en tu negocio»). */
const CEJA_HERO = 'Programas que hacen tareas de tu negocio';


/**
 * La conversación de Laura con el agente, hasta que queda agendada. Hasta el 1-dic-2026 era la escena del héroe;
 * ahora es la muestra de la pestaña «Tu primera respuesta» (`ConversacionLaura`). Las dos primeras burbujas y el cierre salen de
 * datos que ya existen (la pregunta de Laura, la primera respuesta en menos de un minuto con una pregunta por turno
 * de `FLUJO_HERO`, el minisplit de 1 tonelada de la muestra de seguimiento, la revisión del jueves a las 10 de la
 * muestra de citas). Lo demás es ejemplo, corto y sin precios.
 */
const ESCENA: { lado: 'entra' | 'sale'; hora: string; texto: string; nota?: string }[] = [
  { lado: 'entra', hora: '22:47', texto: '¿Cuánto el minisplit instalado?' },
  { lado: 'sale', hora: '22:47', texto: 'Hola, Laura. ¿Casa o negocio?', nota: 'en menos de 1 minuto' },
  { lado: 'entra', hora: '22:48', texto: 'Casa. Es para un cuarto.' },
  { lado: 'sale', hora: '22:48', texto: 'Te cotizo uno de 1 tonelada. ¿Visita el jueves a las 10?' },
  { lado: 'entra', hora: '22:49', texto: 'Sí, el jueves.' },
];

/**
 * La búsqueda de Laura, muestra de la pestaña 01 «Tu posicionamiento» (hasta el 1-dic-2026 era la escena del héroe,
 * en tarjeta negra; el héroe ahora es el faro). Laura busca de noche quién le instale un minisplit y encuentra a
 * Climas Rivera (negocio ficticio de `data/agente-seguimiento/muestra.json`) en Google y en ChatGPT. En claro, como
 * las muestras de las otras pestañas. Un dibujo sobrio, no una captura: solo los NOMBRES de los buscadores, sin
 * logos, colores de marca, posición, estrellas ni cifras. Menos de 45 palabras. Mide lo que mide su contenido (estirada
 * al alto de la columna dejaba huecos entre bloques); debajo va «La muestra del método» y el contacto. El pie enlaza con la pestaña 02 (22:47: le escribe).
 */
const RESULTADOS_ESCENA: { donde: string; titulo?: string; texto: string }[] = [
  { donde: 'Google', titulo: 'Climas Rivera', texto: 'Instalación de minisplit. Atiende en español e inglés.' },
  { donde: 'ChatGPT', texto: 'Climas Rivera instala minisplits en casa y negocio. Contesta por WhatsApp.' },
];

function BusquedaLaura() {
  return (
    <figure
      aria-label="Ejemplo: Laura busca un minisplit de noche y encuentra a Climas Rivera"
      className="border-t border-linea pt-4 sm:pt-5"
    >
      <figcaption className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="sello">Ejemplo</span>
        <span className="text-base text-obsidian">Laura busca en su celular · 22:41</span>
      </figcaption>
      <div className="mt-4 grid gap-4">
        {/* Lo que escribe: un renglón de búsqueda genérico, sin la cara de ningún buscador. Sin caja: una raya debajo,
            como un campo de texto (dentro del panel no va otro contorno redondeado). */}
        <p className="flex items-center gap-2.5 border-b border-linea pb-3 text-body text-obsidian">
          <Search aria-hidden strokeWidth={2} className="h-4 w-4 shrink-0 text-obsidian" />
          <span className="min-w-0">minisplit instalado cerca de mí</span>
        </p>
        {RESULTADOS_ESCENA.map((r) => (
          <div key={r.donde}>
            <p className="sello">{r.donde}</p>
            {/* Google y ChatGPT: el resultado en texto, con una línea a la izquierda (sin caja). */}
            <div className="mt-2 border-l border-linea py-1 pl-4">
              {r.titulo ? <p className="text-body font-semibold text-obsidian">{r.titulo}</p> : null}
              <p className="text-pretty text-body text-charcoal">{r.texto}</p>
            </div>
          </div>
        ))}
        {/* Cómo termina: la encontró y le escribe (la conversación sigue en la pestaña 02, «Tu primera respuesta»). */}
        <p className="flex items-start gap-2 font-mono text-[14px] text-obsidian">
          <Hecho className="mt-[3px] h-4 w-4" />
          <span>Laura te encontró. 22:47: te escribe.</span>
        </p>
      </div>
    </figure>
  );
}

/**
 * 2 · Héroe (Victor, 2-dic-2026 10:50: «saca un nuevo diseño que diga eso: "Implementamos inteligencia artificial en
 * tu negocio, en cualquier proceso"»; 10:34: «concentrarlo en cualquier industria, literal… lo de las cartas no me
 * encantó»). Una columna centrada: ceja, h1, «En cualquier industria.», la oferta (`HERO_OFERTA`, liga a #planes), el
 * dato con su fuente y el campo del verificador. Sin rejilla ni fichas de giros (los giros con página siguen en «Para
 * quién»). El h1 va un renglón por frase (`<span class="block">`, tres en escritorio; cuatro a 390 px porque la
 * primera se parte en «Implementamos / inteligencia artificial»). `clamp(32px,5.2vw,76px)`: la frase más larga,
 * «Implementamos inteligencia artificial», mide ~15.2 em ≈ 1140 px a 75 px (1440) y ≈ 1010 px a 67 px (1280), dentro
 * de los 1184 del `Wrap`; a 360 px «inteligencia artificial» (~9.4 em ≈ 300 px a 32 px) cabe en un renglón. Sin la
 * rejilla de giros el campo y su botón quedan completos arriba del pliegue a 1440×900 y a 1280×800. Abajo, 72 px o
 * más de blanco antes de la banda azul. Tamaños con `!` donde una clase de globals.css (`.sello`, `.md h1`) les ganaría.
 *
 * 7-dic-2026 (Victor: «modifica el header para que tenga la misma aura que el de te encuentran y empleados
 * digitales»; a dos entregas dijo «Puedes hacerlo mejor» y mandó de referencia una portada toda en azul sobre papel gris
 * claro, con titular condensado enorme, centrado, y el arte en franja ancha; guardada en
 * `~/.hermes/omona/diseno/2026-12-07-heroe-cartel/ref-victor-3.jpg`). A esa versión, en azul sobre gris con marco
 * azul, contestó: «ok pero en lugar del azul negro brillante y fondo blanco brillante». El héroe es una HOJA (`.hoja`)
 * en blanco pleno `#FFFFFF`, sin marco, con TODO en negro pleno `#000000`: ceja, h1, cifras, texto, ligas, raya,
 * grabado y botón. Nada de azul ni de gris aquí; el azul empieza en «Te encuentran.».
 * Una columna centrada, como el anuncio del faro. El h1 va en la letra de cartel de los anuncios (`--font-cartel`,
 * Sofia Sans Extra Condensed, peso 500, interlínea 0.97), un renglón por frase desde 1024 px: `7.4vw` ≈ 106 px a 1440
 * (la frase larga mide ~1200 px, dentro de la hoja). Al pie, el iceberg (`IcebergHero`): la punta en el blanco de la
 * hoja y el mar negro a sangre, con los siete tramos de la portada junto a la sonda (Victor: «algo simulando un
 * iceberg y el conocimiento, artístico conceptual»). Mismas palabras y mismo orden. La hoja sigue en `CasoFranja`.
 */
const TINTA_HOJA = 'text-black';

/**
 * Ceja de la sección del faro, la del anuncio que Victor aprobó (1-dic-2026: «Uf súper cool»); hasta el 2-dic-2026
 * era la del héroe. La frase larga `HERO_TENSION` sigue en portada.ts para el pitch.
 */
const CEJA_ENCUENTRAN = 'Que te vean';

/**
 * 3 · Pestañas «Tu …»: una por tramo vivo (`TRAMOS`), leídas como niveles de profundidad de los empleados digitales
 * (cada título lleva su «01» … «07»). Cada una es un <details name="tu"> (acordeón exclusivo, sin
 * JS, todo en el HTML del servidor). La primera llega abierta con su muestra. Hasta 1023 px son un acordeón de una
 * columna; desde 1024 px son pestañas: los siete títulos en fila (dos renglones de 4 + 3 hasta 1279 px, uno solo
 * desde 1280), la abierta en tinta, y su panel a todo lo ancho debajo (`.pestanas` en globals.css, con
 * `::details-content`). Panel: frase, botón y pasos a la izquierda; la muestra a la derecha; las guías al pie.
 * Arriba, el zoom out (`HERO_DESC`) con el buzo del anuncio «A fondo» (`BuzoSeccion`).
 */
const CEJA_EMPLEADOS = 'A fondo';

/**
 * Ceja y grabado de cada producto del héroe, como las piezas de la serie de anuncios (12-dic-2026). Cejas ya publicadas:
 * la del faro («Que te vean»), la del buzo («A fondo») y la liga «Seguridad» del menú. Grabados: el faro y el buzo de sus
 * secciones, y la cerradura Bramah (lámina de 1814, Lowry sculp., dominio público; taller `~/Recursos-Omona/anuncios/candado/`).
 */
const CARTEL_PRODUCTO: Record<string, { ceja: string; arte: { src: string; ancho: number; alto: number } }> = {
  posicionamiento: { ceja: CEJA_ENCUENTRAN, arte: { src: '/portada/faro-blanco.webp', ancho: 907, alto: 1220 } },
  agentes: { ceja: CEJA_EMPLEADOS, arte: { src: '/portada/buzo-blanco.webp', ancho: 950, alto: 1084 } },
  defensa: { ceja: 'Seguridad', arte: { src: '/portada/candado-blanco.webp', ancho: 1000, alto: 656 } },
};

/**
 * a · HÉROE de la portada de ciberseguridad (12-dic-2026, sistema «Trama»). Único h1. Desde 1024 px dos columnas: a la
 * izquierda el rótulo «// Seguridad», el h1 enorme en la condensada, la frase del campo, el campo (la revisión pública
 * de /seguridad: `DiagnosticoSaaS` con `campo`, ancla `#verificador`) y el pie chico; a la derecha un panel lavanda con
 * marco eléctrico de 1 px y el grabado del candado en trama (`/marca/candado-azul.png`, 1330 × 900, pintado a ≤ 560 px).
 * Todo arriba del pliegue a 1440 × 900: el panel termina antes de y ≈ 828 (el botón de WhatsApp). En celular va
 * apilado: el campo arriba del pliegue a 390 × 844 y el arte después. El resultado del campo sale debajo, en un panel
 * blanco. Textos literales en `HERO_SEG` (lib/portada.ts).
 */
export function Heroe() {
  return (
    // Corrida 7 (Victor, 12-dic-2026 17:18: «Saca una foto con ese software y ponla de header»): el arte principal del
    // encabezado es el David de Miguel Ángel en partículas blancas, hecho con GATHER (gather.be-of-dao.com) sobre la foto
    // del vaciado KAS2232 del SMK (dominio público + CC0). Banda NEGRA plena (`.banda-david`: el fondo de la imagen es
    // #000 hasta el borde, sin costura), titular blanco y el eléctrico en el botón. Desde 1280 la imagen va a sangre,
    // detrás, pegada a la derecha (la cara a partir de ~x 60 %); antes va en flujo (ver `ArteDavid`).
    // Victor y Pepe siguen en el encabezado (orden de las 14:15), en la franja compacta del pie (`EquipoFranja`).
    <header data-seccion="heroe" id="heroe" className="banda banda-david relative isolate overflow-hidden">
      {/* Tres acomodos: celular, el arte bajo el campo; 1024–1279, dos columnas (texto | el David vertical); desde 1280,
          el David horizontal a sangre detrás, anclado a la derecha (posición absoluta respecto a este div). */}
      <div className="relative xl:flex xl:min-h-[clamp(640px,50vw,740px)] xl:items-center">
        <Wrap className="pt-[clamp(32px,4vw,64px)] lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)] lg:items-center lg:gap-x-8 xl:block xl:pb-[clamp(40px,4vw,64px)]">
          <div className="relative z-10 min-w-0 xl:max-w-[640px]">
            {/* Corrida 12 (oferta para startups, Victor 12-dic-2026 20:42): titular, bajada con los 4 frentes, UN botón
                (agendar la videollamada) y, bajo él, el paso sin riesgo y la liga al verificador gratis, que bajó a la
                banda de los pasos (`#verificador`). Textos en `OFERTA` (lib/portada.ts). */}
            <p className="sello rotulo-blanco">{OFERTA.es.rotulo}</p>
            <h1 className="mt-3 text-balance text-[length:clamp(60px,7.4vw,116px)] !leading-[0.9] text-white xl:text-[length:clamp(104px,8.8vw,132px)]">{OFERTA.es.titular}</h1>
            <div className="mt-[clamp(18px,2vw,28px)] max-w-[560px]">
              <p id="oferta-bajada" className="text-pretty text-sub leading-[1.4] text-white [text-shadow:0_1px_12px_#000]">
                {OFERTA.es.bajada}
              </p>
              <p className="mt-6">
                <a href={agenda('encabezado')} className="btn-fill" data-cta="agenda-encabezado">
                  {OFERTA.es.boton}
                </a>
              </p>
              <p className="mt-3 text-pretty text-base leading-[1.5] text-white [text-shadow:0_1px_12px_#000]">{OFERTA.es.riesgo}</p>
              <p className="mt-4 text-base leading-[1.5] text-white [text-shadow:0_1px_12px_#000]">
                {OFERTA.es.verificador.pregunta}{' '}
                <a href="#verificador" className="liga">
                  {OFERTA.es.verificador.liga}
                </a>
              </p>
            </div>
          </div>
          {/* Después del texto en el DOM: en celular queda bajo el campo. */}
          <ArteDavid />
        </Wrap>
      </div>
      <EquipoFranja />
    </header>
  );
}

/**
 * El David en partículas (corrida 7; vivo desde la corrida 9 con `DavidVivo` encima). Imagen fija con dirección de arte: hasta 1023 px el encuadre
 * vertical (1000 × 1200, la cara completa) en flujo: bajo el campo en celular y en la columna derecha de 1024 a 1279;
 * desde 1280 px el horizontal (2400 × 1500) detrás del texto, a sangre y anclado a la derecha (a 1024 el horizontal
 * se encimaba con el párrafo y el botón). Los dos tienen el fondo en #000 hasta el borde. Receta en el repo de diseño
 * (`arte/david/ELECCION.md`) y en DESIGN_SYSTEM.md §7.
 */
function ArteDavid() {
  const alt = 'El David de Miguel Ángel formado por partículas';
  const {
    props: { srcSet: escritorio },
  } = getImageProps({ alt, src: '/marca/david-particulas.webp', width: 2400, height: 1500, quality: 80, sizes: '80vw', priority: true });
  const { props: movil } = getImageProps({ alt, src: '/marca/david-particulas-movil.webp', width: 1000, height: 1200, quality: 75, sizes: '(min-width: 1024px) 40vw, (min-width: 640px) 640px, 100vw', priority: true });
  // Corrida 9: la caja (posicionada) lleva la imagen fija y, encima, el lienzo de `DavidVivo`, que se mide contra la
  // imagen; la imagen se apaga cuando el lienzo ya pintó (y vuelve si el lienzo falla). La caja recibe el dedo
  // (arrastrar gira la cabeza; `touch-pan-y` deja libre el desplazamiento vertical) y, en celular, deja 72 px de aire
  // abajo para que el botón flotante de WhatsApp no quede encima de la cabeza.
  return (
    <div className="relative mb-[72px] touch-pan-y select-none [-webkit-touch-callout:none] lg:mb-0 xl:absolute xl:bottom-0 xl:right-0 xl:top-[clamp(24px,3vw,48px)] xl:w-[80%]">
      <picture className="block xl:h-full">
        <source media="(min-width: 1280px)" srcSet={escritorio} sizes="80vw" width={2400} height={1500} />
        <img
          {...movil}
          alt={alt}
          draggable={false}
          className="mx-auto block h-auto w-full max-w-[640px] transition-opacity duration-1000 xl:h-full xl:max-w-none xl:object-cover xl:object-[100%_0%] xl:[mask-image:linear-gradient(to_bottom,#000_86%,transparent)]"
        />
      </picture>
      <DavidVivo />
    </div>
  );
}

/**
 * Panel lavanda con el grabado del candado (héroe de la portada y de /seguridad · /en/security). Desde 1024 px se
 * estira al alto de la columna de texto (las dos columnas terminan parejas) y el grabado va al centro sin deformarse
 * (`object-contain`). En celular va después del campo, a su proporción.
 */
export function ArteCandado({ className = '', tono = 'papel' }: { className?: string; tono?: 'papel' | 'banda' }) {
  if (tono === 'banda') {
    // Sobre la banda eléctrica: semitono de puntos blancos (el rayado fino vibra sobre azul), sin panel ni marco.
    return (
      <figure className={`m-0 w-full max-w-[600px] justify-self-center lg:justify-self-end ${className}`}>
        <img
          src="/marca/candado-banda.png"
          width={1330}
          height={900}
          alt=""
          decoding="async"
          fetchPriority="high"
          className="block h-auto w-full"
        />
      </figure>
    );
  }
  return (
    <figure
      className={`panel-arte m-0 w-full max-w-[560px] justify-self-center overflow-hidden lg:flex lg:h-full lg:items-center lg:justify-center lg:justify-self-end ${className}`}
    >
      {/* Trama de 1 bit al doble del tamaño en que se pinta: <img> normal (reescalar con next/image da moaré). */}
      <img
        src="/marca/candado-azul.png"
        width={1330}
        height={900}
        alt=""
        decoding="async"
        fetchPriority="high"
        style={{ imageRendering: 'auto' }}
        className="block h-auto w-full object-contain lg:max-h-full"
      />
    </figure>
  );
}

/**
 * e · Por qué ciberseguridad: panel noche a todo lo ancho. Cuatro cifras en rejilla (2 × 2 en escritorio): la cifra
 * enorme en la condensada en blanco, la frase debajo y al pie su fuente como liga lavanda. La nota de «ransomware»
 * cierra en lavanda-meta. Textos y URL en `CIFRAS` (lib/portada.ts).
 */
export function Cifras() {
  return (
    <section data-seccion="cifras" id="cifras" aria-labelledby="cifras-h" className="panel-noche py-[calc(var(--section-gap)/2)]">
      <Wrap>
        <p className="sello">{CIFRAS.rotulo}</p>
        <h2 id="cifras-h" className="mt-3 max-w-[20ch] text-balance text-titular">
          {CIFRAS.titular}
        </h2>
        <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
          {CIFRAS.cifras.map((c) => {
            // La cifra grande es solo el número con «%»; lo que va antes («Cerca del») sale en un renglón chico encima.
            // El renglón existe en las cuatro (vacío en las demás): las cuatro cifras quedan a la misma altura.
            const corte = c.cifra.search(/[\d.,]+\s?%$/);
            const antes = corte > 0 ? c.cifra.slice(0, corte).trim() : '';
            const numero = corte >= 0 ? c.cifra.slice(corte) : c.cifra;
            return (
              <li key={c.frase} className="flex flex-col border-t border-dotted border-lavanda py-7">
                <p className="titular-cartel text-white tabular-nums">
                  <span
                    aria-hidden={antes ? undefined : true}
                    className="block min-h-[1.4em] font-sans text-[20px] font-medium leading-[1.4] tracking-normal"
                  >
                    {antes}
                  </span>
                  <span className="mt-1 block text-[length:clamp(64px,8vw,120px)]">{numero}</span>
                </p>
                <p className="mt-3 max-w-[40ch] text-pretty text-[18px] leading-[1.5]">{c.frase}</p>
                <p className="mt-auto pt-4">
                  <a href={c.fuente.href} target="_blank" rel="noopener noreferrer" className="font-mono text-[16px] !text-lavanda">
                    {c.fuente.label}
                  </a>
                </p>
              </li>
            );
          })}
        </ul>
        <p className="meta-noche mt-6 max-w-[64ch] text-pretty text-[16px] leading-[1.5]">{CIFRAS.nota}</p>
      </Wrap>
    </section>
  );
}

/**
 * Corrida 6 · el bloque del iceberg, a sangre, justo después de protagonistas y credenciales (Victor, 12-dic-2026
 * 16:50: «lo de los empleados digitales que llegan tan profundo como quieras y lo del iceberg estaba cool»). Arriba, el
 * cielo BLANCO: rótulo «// A fondo» y el titular literal enorme en negro (`PROFUNDO`; la frase puente hacia la
 * seguridad se probó y se quitó: dos lecturas con ojos la leyeron como texto de otra sección). En medio, el iceberg (`IcebergHero`) con sus siete letreros eléctricos, cada uno a su página. Abajo, el
 * mar NEGRO (`.panel-noche`, mismo #000 del dibujo, sin costura): «Lo que ya operamos» con los siete empleados digitales
 * en índice de filete punteado y UN botón eléctrico a «Todo lo que ya funciona» (#todo).
 */
export function Profundo() {
  return (
    <section data-seccion="profundo" id="profundo" aria-labelledby="profundo-h" className="scroll-mt-24">
      <div className="bg-white pt-[var(--section-gap)]">
        <Wrap>
          <p className="sello">{PROFUNDO.rotulo}</p>
          <h2 id="profundo-h" className="mt-3 text-balance text-[length:clamp(52px,8.4vw,136px)] !leading-[0.9] !text-black">
            {PROFUNDO.titular}
          </h2>
        </Wrap>
        <div className="mt-[clamp(28px,4vw,56px)]">
          <IcebergHero />
        </div>
      </div>
      <div id="operamos" className="panel-noche scroll-mt-24 pb-[calc(var(--section-gap)/2)] pt-[clamp(24px,3vw,48px)]">
        <Wrap>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <p className="sello">{OPERAMOS.rotulo}</p>
              <h3 className="titular-cartel mt-3 text-balance text-[length:clamp(48px,5.4vw,80px)] text-white">{OPERAMOS.titular}</h3>
              <p className="mt-5 max-w-[44ch] text-pretty text-[18px] leading-[1.5] text-white sm:text-[20px]">{OPERAMOS.frase}</p>
              <a href={PROFUNDO.boton.href} className="btn-fill mt-8 !bg-electrico !text-white hover:!bg-white hover:!text-black">
                {PROFUNDO.boton.label} <Flecha abajo />
              </a>
            </div>
            <ol className="border-t border-dotted border-lavanda">
              {TRAMOS.map((t, i) => (
                <li key={t.id} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-b border-dotted border-lavanda py-4">
                  <span className="paso-num pt-[5px] text-white">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <Link href={t.href} className="liga text-[20px] !font-semibold">
                      {t.tu}
                    </Link>
                    <p className="mt-1 max-w-[56ch] text-pretty text-base leading-[1.5] text-white">{t.linea}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Wrap>
      </div>
    </section>
  );
}

/**
 * f · Lo que ya operamos (papel): rótulo, h2 y frase; debajo, en este orden, los planes (`#planes`), «Todo lo que ya
 * funciona» (`#todo`), el investigador con la frase literal de Victor (`HERO_CAMPO_INTRO`, ancla `#investigar`, el
 * `BOTON` de siempre) y un plegado «Cómo trabajan, paso a paso» con las secciones de la portada anterior, en su orden
 * (sus anclas siguen en el HTML: el navegador abre el plegado al llegar a una).
 */
export function Operamos() {
  return (
    <section
      data-seccion="operamos-planes"
      aria-label="Planes y todo lo que ya funciona"
      className="scroll-mt-24 pt-[calc(var(--section-gap)/2)]"
    >
      {/* Corrida 6: el rótulo, el titular y la frase de «Lo que ya operamos» viven en el mar del iceberg (`Profundo`);
          aquí quedan los planes, «Todo lo que ya funciona», el investigador y el plegado. */}
      <Planes sub />
      <Todo sub />
      <Wrap className="pb-12">
        <div className="max-w-[600px]">
          <p className="mb-2 text-pretty text-base font-semibold text-obsidian">{HERO_CAMPO_INTRO}</p>
          <InvestigadorDominio lang="es" id="investigar" boton={BOTON} llamado={PLANES_LLAMADO} />
        </div>
      </Wrap>
      <details className="group/plegado border-y border-dotted border-linea">
        <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
          <Wrap className="flex min-h-[72px] items-center justify-between gap-4 py-5">
            <span className="titular-cartel text-[length:clamp(32px,3.4vw,44px)] text-electrico">{OPERAMOS.plegado}</span>
            <ChevronDown
              aria-hidden
              strokeWidth={2}
              className="h-6 w-6 shrink-0 text-electrico transition-transform duration-200 motion-reduce:transition-none group-open/plegado:rotate-180"
            />
          </Wrap>
        </summary>
        <div className="pb-[var(--section-gap)]">
          <CasoFranja />
          <Encuentran />
          <Pestanas />
          <Prueba />
          <ParaQuien />
          <Metodo />
          <LaIdea />
        </div>
      </details>
    </section>
  );
}

export function Hero() {
  const dato = (
    <>
      {HERO_DATO.texto.split(/(\d[\d.,]*(?: de cada \d+)?)/).map((s, i) =>
        i % 2 ? (
          <strong key={i} className="whitespace-nowrap font-semibold">
            {s}
          </strong>
        ) : (
          s
        ),
      )}{' '}
      <Link href={HERO_DATO.fuente.href} className="liga whitespace-nowrap font-mono !text-[16px] !font-normal !text-grafito">
        {HERO_DATO.fuente.label}
      </Link>
    </>
  );
  const productos: ProductoHero[] = HERO_PRODUCTOS.map((p) => ({
    ...p,
    frase: p.id === 'posicionamiento' ? dato : p.linea,
    ...CARTEL_PRODUCTO[p.id],
  }));
  return (
    <header data-seccion="heroe">
      <RevelarAbajo />
      {/* 12-dic-2026: el héroe vuelve a ser lo primero bajo los logos y lleva el único h1 (la banda «Te encuentran.» va
          justo después). Arriba, 20–36 px de aire bajo la tira de logos, como antes del 8-dic. */}
      <div className={`hoja px-[clamp(20px,4vw,48px)] pt-[clamp(14px,1.1vw,16px)] text-center ${TINTA_HOJA}`}>
        <div className="mx-auto max-w-[1184px]">
          <p className="sello font-medium !text-[length:clamp(14px,1.15vw,16px)] !tracking-[0.1em] max-sm:!tracking-[0.04em]">{CEJA_HERO}</p>
          {/* El h1 de la portada (`HERO_FRASES`, frase de Victor, ni una letra distinta). En la letra de cartel, centrado.
              Desde 1024 px va en DOS renglones (la primera frase sola; «en tu negocio, en cualquier proceso.» juntas) para
              que el campo y los tres productos quepan arriba del pliegue a 1440×900; en celular, como siempre. */}
          <h1
            style={{ fontFamily: 'var(--font-cartel), "Arial Narrow", sans-serif', fontWeight: 500 }}
            className={`titular-hoja ${cartel.variable} mt-[clamp(8px,1vw,14px)] text-[length:clamp(36px,10.4vw,76px)] !leading-[0.97] !tracking-[0] text-black lg:text-[length:clamp(56px,5.55vw,84px)]`}
          >
            <span className="block text-balance lg:whitespace-nowrap">{HERO_FRASES[0]}</span>{' '}
            <span className="block text-balance lg:whitespace-nowrap">
              {HERO_FRASES[1]} {HERO_FRASES[2]}
            </span>
          </h1>
          <p className="mx-auto mt-[clamp(8px,1vw,14px)] text-balance text-sub font-medium text-black">{HERO_GIROS_INTRO}</p>
          {/* Se empieza desde el héroe: el campo del investigador, con el mismo botón de toda la página (ancla
              #verificador). Alineado a la izquierda dentro de sus 600 px, igual que su resultado. */}
          <div className="mx-auto mt-[clamp(12px,1.4vw,20px)] max-w-[600px] text-left">
            <p className="mb-2 text-balance text-center text-base font-semibold text-black">{HERO_CAMPO_INTRO}</p>
            <InvestigadorDominio lang="es" id="verificador" boton={BOTON} llamado={PLANES_LLAMADO} />
          </div>
          {/* Los tres productos como una pieza: renglones con número, nombre y precio; el elegido enseña su línea, su liga
              y cómo trabaja. Rota solo, despacio (ver HeroProductos). Después del campo: el precio va después de lo que
              se puede usar. */}
          <div className={`${cartel.variable} mx-auto mt-[clamp(14px,2.6vw,40px)] max-w-[1184px]`}>
            <HeroProductos productos={productos} rotulo="Productos" />
          </div>
          {/* La oferta, como antes, ya debajo del pliegue (el dato pasó al panel de posicionamiento). */}
          <div data-revelar="" className="mx-auto mt-[clamp(40px,4vw,64px)] max-w-[760px]">
            <p className="text-balance text-base leading-[1.5]">
              {HERO_OFERTA}{' '}
              <a href="#planes" className="liga whitespace-nowrap !text-black">
                Ver planes <Flecha abajo />
              </a>
            </p>
          </div>
        </div>
      </div>
      {/* El iceberg cierra el héroe: el blanco de la hoja es su cielo y el mar negro va a sangre. Aparece al llegar y
          se corre unos px al bajar, como el arte de la referencia. */}
      <div data-revelar="" className="hoja pt-[clamp(20px,2.4vw,36px)]">
        <div data-paralaje="">
          <IcebergHero />
        </div>
      </div>
    </header>
  );
}

/**
 * 2a · Franja del caso SuperLeads (encargo del 3-dic-2026): justo debajo del héroe y antes de la banda azul del faro.
 * En computadora un solo renglón (ceja mono + frase + liga con flecha), en celular dos o tres. No es tarjeta: sin
 * imagen ni logo. Texto en `CASO_FRANJA` (lib/portada.ts). Desde el 7-dic-2026 es el último renglón de la HOJA del
 * héroe (mismo blanco, misma tinta negra), bajo el mar negro del iceberg; después viene la banda azul.
 */
export function CasoFranja() {
  return (
    <section data-seccion="caso" data-revelar="" aria-label={CASO_FRANJA.ceja}>
      <div className={`hoja px-[clamp(24px,4vw,48px)] pb-[clamp(36px,4vw,56px)] pt-[clamp(28px,3vw,44px)] ${TINTA_HOJA}`}>
        <p className="mx-auto flex max-w-[1184px] flex-col items-center gap-y-1.5 text-center text-base lg:flex-row lg:items-baseline lg:justify-start lg:gap-x-5 lg:text-left">
          <span className="sello !text-black">{CASO_FRANJA.ceja}</span>
          <span className="text-pretty">{CASO_FRANJA.texto}</span>
          <Link href={CASO_FRANJA.liga.href} className="liga inline-flex w-fit items-center gap-1.5 whitespace-nowrap font-medium !text-black lg:ml-auto">
            {CASO_FRANJA.liga.label} <Flecha />
          </Link>
        </p>
      </div>
    </section>
  );
}

/**
 * 1 · HEADER desde el 8-dic-2026 (Victor, con captura de esta banda: «pon ésto de header por favor»): va primero bajo
 * la tira de logos y lleva el ÚNICO h1 de la portada («Te encuentran.»); la hoja «Implementamos…» va debajo con su
 * titular en h2. Nada de la banda cambió: mismo texto, tamaños, botón, liga y faro. Antes:
 * 2b · «Te encuentran.»: la pieza del faro, que fue el héroe del 1-dic-2026 (Victor: «Me encanta, esto debe de ser el
 * header»; boceto y estilos medidos en `.encargo/faro/`), entera y con el mismo acomodo, tamaños y espaciados, justo
 * después del héroe. Ceja, h2 (el tamaño del h1 de entonces), la frase de Victor (`HERO_SUB`), el botón único de la
 * página (ancla #verificador, en lugar del campo y el dato, que se quedaron en el héroe), el faro y la liga a los
 * empleados digitales. `overflow-x-clip`: los rayos del faro se salen de su caja; el botón y la liga van encima de
 * los rayos (`relative z-[2]`).
 *
 * «Contraste» (2-dic-2026, pasada 2): es la primera banda azul de la portada (`.banda`, color en `--banda`), a todo
 * lo ancho, como la pieza de referencia: ceja, titular y frase en blanco, botón blanco con texto `--banda-boton-texto`
 * y el faro en semitono de puntos blancos (`FaroHero noche`), plano, sin rayos ni resplandor. El cambio de blanco a
 * azul es en seco; la banda termina con aire bajo la liga.
 */
export function Encuentran() {
  return (
    <section
      data-seccion="encuentran"
      id="te-encuentran"
      aria-labelledby="te-encuentran-h"
      className="banda overflow-hidden pb-0 pt-[clamp(40px,3vw,48px)]"
    >
      <Wrap className="text-center">
        <p className="sello font-medium !text-[length:clamp(14px,1.15vw,16px)] !tracking-[0.1em]">{CEJA_ENCUENTRAN}</p>
        {/* h2 desde el 12-dic-2026 (el h1 volvió al héroe, que va arriba): se ve igual que cuando era h1. */}
        <h2 id="te-encuentran-h" className="mt-[14px] text-[length:clamp(46px,8.2vw,112px)] !leading-none !tracking-[-0.05em] text-white">
          {ENCUENTRAN_TITULAR}
        </h2>
        {/* La frase de Victor, tal cual (`producto('posicionamiento').linea`), en blanco pleno. */}
        <p className="mx-auto mt-[clamp(16px,1.8vw,24px)] max-w-[31ch] text-balance text-[length:clamp(19px,1.9vw,25px)] font-[450] leading-[1.36] text-white">
          {HERO_SUB}
        </p>
        <p className="relative z-[2] mt-[clamp(22px,2.4vw,32px)]">
          <Boton />
        </p>
        <p className="relative z-[2] mt-3">
          <a href={HERO_LIGA.href} className="liga inline-flex min-h-[44px] items-center gap-1.5 text-base font-medium">
            {HERO_LIGA.label} <Flecha abajo />
          </a>
        </p>
        {/* El faro cierra la banda y sangra por abajo, como en un cartel: el archivo termina en el suelo del grabado. */}
        <div className="mt-[clamp(20px,1.6vw,24px)]">
          <FaroHero noche />
        </div>
      </Wrap>
    </section>
  );
}


export function Pestanas() {
  const [idea, ...resto] = HERO_DESC.split(/(?<=\.)\s+/);
  return (
    <section data-seccion="pestanas" aria-labelledby="hero-description" className="pb-[var(--section-gap)] pt-[var(--section-gap)]">
      <Wrap>
        {/* Como el anuncio «A fondo»: ceja, la idea en grande, la explicación en tinta y el buzo. En escritorio el
            texto va a la izquierda, centrado al alto del grabado; en celular el buzo baja después del texto. */}
        <div className="grid items-center gap-x-12 gap-y-5 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className="sello">{CEJA_EMPLEADOS}</p>
            <h2
              id="hero-description"
              className="mt-4 max-w-[17em] scroll-mt-24 text-balance text-[30px] leading-[1.05] text-obsidian sm:text-[44px]"
            >
              {idea}
            </h2>
            <p className="mt-5 max-w-[34em] text-pretty text-[18px] font-[450] leading-[1.5] text-obsidian sm:text-[20px]">{resto.join(' ')}{' '}{HERO_SEGURIDAD.texto}{' '}
              <Link href={HERO_SEGURIDAD.liga.href} className="liga">{HERO_SEGURIDAD.liga.label}</Link>
            </p>
          </div>
          <BuzoSeccion className="w-[min(340px,84vw)] lg:w-[380px] xl:w-[420px]" />
        </div>
        {/* 64 px entre el desvanecido de abajo del buzo y la fila de pestañas. */}
        <div className="pestanas mt-16">
          {TRAMOS.map((t, i) => (
            <details key={t.id} id={t.id} name="tu" open={i === 0} className={`${GRUPO[0]} scroll-mt-24`}>
              <summary className={sumCls}>
                {/* El nivel de profundidad delante del título, en mono chico y en tinta (`.nivel`: en la pestaña abierta,
                    sobre tinta, va en blanco en globals.css). */}
                <h3 className="whitespace-nowrap text-body font-semibold text-obsidian">
                  <span className="nivel mr-1.5 font-mono text-[14px] font-medium tabular-nums text-electrico">{String(i + 1).padStart(2, '0')}</span>
                  {t.tu}
                </h3>
                <ChevronDown
                  aria-hidden
                  strokeWidth={2}
                  className="h-4 w-4 shrink-0 text-obsidian transition-transform duration-200 motion-reduce:transition-none group-open/n0:rotate-180"
                />
              </summary>
              <div className="panel-tu p-5 sm:p-6 lg:p-8">
                <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-12">
                  <div className="min-w-0 lg:col-start-1 lg:row-start-1">
                    <p className="max-w-[26ch] text-balance text-[22px] font-semibold leading-[1.15] tracking-[-0.03em] text-obsidian sm:text-[24px]">{t.linea}</p>
                    <IzquierdaTramo id={t.id} parte="porque" />
                    <div className="mt-6 flex flex-col items-start gap-x-5 gap-y-2 sm:flex-row sm:items-center">
                      <Boton />
                      <Link href={t.href} className="liga inline-flex min-h-[44px] items-center gap-1.5 text-body">
                        {t.pagina} <Flecha />
                      </Link>
                    </div>
                    <IzquierdaTramo id={t.id} parte="pasos" />
                  </div>
                  <div className={`min-w-0 lg:col-start-2 lg:row-start-1 ${CON_PIE_IZQUIERDA.has(t.id) ? 'lg:row-span-2' : ''}`}>
                    <MuestraTramo id={t.id} />
                  </div>
                  {CON_PIE_IZQUIERDA.has(t.id) ? (
                    <div className="min-w-0 lg:col-start-1 lg:row-start-2 lg:self-end">
                      <PieIzquierda id={t.id} />
                    </div>
                  ) : null}
                </div>
                <PieTramo id={t.id} />
              </div>
            </details>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

/**
 * 3b · Planes (Victor, 2-dic-2026 10:34: «productizar… empleados digitales desde doscientos cincuenta dólares al mes,
 * quinientos, mil… llave en mano»). Después de las pestañas (ahí se ve qué hace cada empleado digital, antes del
 * precio) y antes de la prueba. Fondo blanco; tres columnas separadas por UNA raya negra vertical (en celular,
 * renglones separados por raya horizontal); en cada una: nombre en mono mayúsculas, precio grande en 600, empleados y
 * uso. Sin cajas, sin fichas, sin sombras, sin «más popular». Debajo, `PLANES_INCLUYE` y la liga por WhatsApp (la única
 * excepción al llamado único: no hay cobro en línea). Textos en lib/portada.ts.
 *
 * La reusa la página de servicio (/implementar-inteligencia-artificial-en-tu-negocio y su pareja en inglés, encargo del
 * 2-dic-2026): `lang` cambia a los textos de lib/planesEn.ts (mismos números), `titulo` e `intro` ponen la pregunta y
 * su respuesta, y `ligaServicio` (solo en la portada) agrega junto a `PLANES_INCLUYE` la liga a esa página.
 */
export function Planes({
  lang = 'es',
  titulo,
  intro,
  ligaServicio = true,
  sub = false,
}: { lang?: 'es' | 'en'; titulo?: string; intro?: string; ligaServicio?: boolean; sub?: boolean } = {}) {
  const en = lang === 'en';
  const planes = en ? PLANES_EN : PLANES;
  const incluye = en ? PLANES_EN_INCLUYE : PLANES_INCLUYE;
  const llamado = en ? PLANES_EN_LLAMADO : PLANES_LLAMADO;
  return (
    <section
      data-seccion="planes"
      id="planes"
      aria-labelledby="planes-h"
      className={`scroll-mt-24 ${sub ? 'pb-12' : 'pb-[var(--section-gap)]'}`}
    >
      <Wrap>
        {/* `sub`: subsección de «Lo que ya operamos»; su título baja un paso (`text-heading`, en tinta) para no leerse
            como un segundo titular de sección. Mismo id y mismo texto. */}
        <h2 id="planes-h" className={`max-w-[20em] text-balance ${sub ? 'text-heading !text-electrico' : 'text-titular text-obsidian'}`}>
          {titulo ?? PLANES_TITULAR}
        </h2>
        <p className="mt-4 max-w-[40em] text-pretty text-[18px] font-[450] leading-[1.5] text-obsidian sm:text-[20px]">
          {intro ?? (en ? PLANES_EN_INTRO_PAGINA : PLANES_INTRO)}
        </p>
        {/* Tres columnas desde 1024 px (con «USD 1,000» a 40–48 px no caben tres en tableta); antes, renglones. La
            cifra va grande y «al mes» a su lado en tamaño de cuerpo: el texto es el mismo de `PLANES`. */}
        <ul className="mt-10 grid border-y border-linea lg:grid-cols-3">
          {planes.map((p) => {
            const [cifra, periodo] = p.precio.split(/\s(?=(?:al mes|a month)$)/);
            return (
              <li
                key={p.nombre}
                className="flex flex-col gap-3 border-b border-linea py-7 last:border-b-0 lg:border-b-0 lg:border-l lg:px-8 lg:py-9 lg:first:border-l-0 lg:first:pl-0 xl:px-10"
              >
                <p className="sello">{p.nombre}</p>
                <p className="flex flex-wrap items-baseline gap-x-2 text-obsidian">
                  <span className="whitespace-nowrap text-[length:clamp(40px,3.4vw,48px)] font-semibold leading-none tracking-[-0.045em] tabular-nums">
                    {cifra}
                  </span>
                  {periodo ? <span className="text-body font-medium">{periodo}</span> : null}
                </p>
                <p className="mt-1 text-pretty text-body font-semibold text-obsidian">{p.empleados}</p>
                <p className="text-body text-obsidian">
                  {p.uso.split(/\s(?=\()/).map((t, i) => (
                    <span key={i} className={i ? 'block whitespace-nowrap' : 'block'}>
                      {t}
                    </span>
                  ))}
                </p>
              </li>
            );
          })}
        </ul>
        <div className="mt-6 flex flex-col gap-x-8 gap-y-3 md:flex-row md:items-baseline md:justify-between">
          <p className="max-w-[44em] text-pretty text-body text-obsidian">
            {incluye}
            {ligaServicio ? (
              <>
                {' '}
                <Link href={IMPLEMENTAR[lang].href} className="liga">
                  {IMPLEMENTAR[lang].label}
                </Link>
              </>
            ) : null}
          </p>
          <a
            href={llamado.href}
            target="_blank"
            rel="noopener"
            className="btn-fill shrink-0 self-start md:self-auto"
          >
            {llamado.label} <Flecha />
          </a>
        </div>
      </Wrap>
    </section>
  );
}

/**
 * Frases de clientes: hueco hecho y vacío. No se inventan (candado 2 de la estructura). Se llena el día que haya
 * una frase real con permiso escrito de quien la dijo; hasta entonces no se pinta nada.
 */
const TESTIMONIOS: { frase: string; quien: string; permiso: string }[] = [];

/**
 * 4 · Prueba: solo lo comprobable (medición propia con liga, la cifra de Victor y el código a la vista), en tres celdas
 * con la MISMA estructura: cifra, texto y liga. «30+» es la cifra de Victor («más de 30 empleados digitales, cada uno
 * con una sola meta»; `HERO_DESC` dice qué es uno) y liga a las pestañas, donde se ve qué hace cada uno (`HERO_LIGA`).
 */
export function Prueba() {
  const filas: { cifra: string; texto: string; liga: { href: string; label: string } }[] = [
    { cifra: '595', texto: 'negocios hispanos en EE. UU. que medimos uno por uno, en noviembre de 2026.', liga: HERO_DATO.fuente },
    { cifra: '30+', texto: 'empleados digitales, cada uno con una sola meta.', liga: HERO_LIGA },
    { cifra: 'GitHub', texto: 'lo que construimos queda a la vista de cualquiera.', liga: { href: '/open-source', label: 'Verlo' } },
  ];
  return (
    <section data-seccion="prueba" aria-labelledby="prueba" className="pb-[var(--section-gap)]">
      <Wrap>
        <h2 id="prueba" className="text-titular text-obsidian">
          {SECCIONES.prueba}
        </h2>
        <dl className="mt-8 grid overflow-hidden rounded-[3px] bg-white shadow-anillo md:grid-cols-3">
          {filas.map((f) => (
            <div key={f.cifra} className="flex flex-col gap-3 border-b border-linea p-5 last:border-b-0 sm:p-6 md:border-b-0 md:border-r md:last:border-r-0">
              {/* Las tres al mismo tamaño, uno donde la palabra «GitHub» convive con las cifras sin parecer una. */}
              <dt className="text-[40px] font-semibold leading-none tracking-[-0.045em] text-obsidian tabular-nums">{f.cifra}</dt>
              <dd className="flex flex-1 flex-col gap-3 text-pretty text-body text-charcoal">
                <span>{f.texto}</span>
                <Link href={f.liga.href} className="liga mt-auto inline-flex w-fit items-center gap-1 whitespace-nowrap">
                  {f.liga.label} <Flecha />
                </Link>
              </dd>
            </div>
          ))}
        </dl>
        {TESTIMONIOS.length > 0 && (
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {TESTIMONIOS.map((x) => (
              <li key={x.quien}>
                <blockquote className="text-pretty text-sub text-obsidian">«{x.frase}»</blockquote>
                <p className="mt-2 text-base text-stone">{x.quien}</p>
              </li>
            ))}
          </ul>
        )}
      </Wrap>
    </section>
  );
}

/** La línea de cada página de giro (la de su página), por ruta. */
const QUE_GIRO: Record<string, string> = {
  '/comercial-ia/contratistas': 'Plomería, aire acondicionado, electricidad y techos.',
  '/comercial-ia/seguros-e-impuestos': 'Seguros, impuestos y contabilidad.',
};

/**
 * 5 · Para quién: una tarjeta por giro con página viva, con su línea (la de su página). Los nombres salen de
 * `GIROS_PORTADA` (los que llevan `href`), para que la portada no tenga dos listas de giros distintas.
 */
export function ParaQuien() {
  const giros = GIROS.flatMap((g) => ('href' in g ? [{ href: g.href, label: g.label, que: QUE_GIRO[g.href] }] : []));
  return (
    <section data-seccion="para-quien" aria-labelledby="para-quien" className="pb-[var(--section-gap)]">
      <Wrap>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-end lg:gap-12">
          <h2 id="para-quien" className="max-w-[18em] text-balance text-titular text-obsidian">
            {SECCIONES.paraQuien}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {giros.map((g) => (
              <li key={g.href} className="min-w-0">
                <Link href={g.href} className="tarjeta-blanca group flex h-full flex-col justify-between gap-6 p-5 sm:p-6">
                  <span>
                    {/* Hover de la tarjeta: su contorno engorda a 2 px (`a.tarjeta-blanca:hover`), la regla de todo el sitio. */}
                    <span className="block text-[20px] font-semibold leading-[1.25] tracking-[-0.02em] text-obsidian underline decoration-obsidian decoration-1 underline-offset-[4px]">
                      {g.label}
                    </span>
                    <span className="mt-2 block text-body text-charcoal">{g.que}</span>
                  </span>
                  <ArrowRight
                    aria-hidden
                    strokeWidth={2}
                    className="h-5 w-5 text-obsidian transition-transform duration-200 motion-reduce:transition-none group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Wrap>
    </section>
  );
}

/**
 * 6 · El método en etapas: una línea de tiempo numerada que sigue a Laura, la clienta del ejemplo de las pestañas, de
 * principio a fin. Cada etapa conserva la liga a lo que la opera.
 */
const ETAPAS: { etapa: string; laura: string; href: string }[] = [
  { etapa: 'Te encuentran', laura: 'Laura busca quién instale su minisplit.', href: '/verificador-visibilidad-ia' },
  { etapa: 'Te escriben', laura: 'Te escribe por WhatsApp, de noche.', href: '/verificador-embudo-bilingue' },
  { etapa: 'Les contestas', laura: 'Recibe respuesta en menos de un minuto.', href: '/comercial-ia' },
  { etapa: 'Les das seguimiento', laura: 'Te dejó en visto; le llega tu mensaje.', href: '/agente-seguimiento-whatsapp' },
  { etapa: 'Regresan y te recomiendan', laura: 'Te deja reseña y la contestas.', href: '/agente-ficha-google' },
];

export function Metodo() {
  return (
    <section data-seccion="metodo" aria-labelledby="metodo-h" id="metodo" className="scroll-mt-24 pb-[var(--section-gap)]">
      <Wrap>
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <h2 id="metodo-h" className="text-titular text-obsidian">
            {SECCIONES.metodo}
          </h2>
          <p className="sello">Ejemplo · Laura</p>
        </div>
        {/* Línea de 1 px en tinta, marcador cuadrado de 10 px en tinta y número en mono 600. Los cinco títulos son ligas
            y se ven igual (subrayado fino, 600). Sin altura reservada: la descripción queda a 8 px de su título en los
            cinco (con dos renglones reservados, el 05, que sí se parte, quedaba pegado y los demás no). */}
        <ol className="mt-10 grid md:grid-cols-5 md:gap-6">
          {ETAPAS.map((e, i) => (
            <li key={e.etapa} className="relative border-l border-obsidian pb-8 pl-6 last:pb-0 md:border-l-0 md:border-t md:pb-0 md:pl-0 md:pt-6">
              <span aria-hidden className="absolute -left-[5.5px] top-[4px] h-2.5 w-2.5 rounded-none bg-obsidian md:-top-[5.5px] md:left-0" />
              <p className="font-mono text-[14px] font-semibold leading-[1.4] text-electrico tabular-nums">{String(i + 1).padStart(2, '0')}</p>
              <p className="mt-2 text-[20px] font-semibold leading-[1.25] tracking-[-0.02em]">
                <Link href={e.href} className={ligaNombreCls}>
                  {e.etapa}
                </Link>
              </p>
              <p className="mt-2 max-w-[30ch] text-pretty text-body text-charcoal">{e.laura}</p>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}

/**
 * 7 · La idea: la voz de Victor, con su retrato (la única foto de la portada). Es uno de los tres momentos de
 * contraste de la página (faro, retrato, cierre). La primera frase de `SECCIONES.idea.texto` repite los 5 pasos
 * del método, que acaban de salir arriba: no se pinta (la constante queda entera); la segunda va como cita del dueño.
 * Sin botón: el cierre ya lo trae.
 */
export function LaIdea() {
  const cita = SECCIONES.idea.texto.split(/(?<=\.)\s+/).slice(1).join(' ');
  return (
    <section data-seccion="idea" aria-labelledby="idea" className="pb-[var(--section-gap)]">
      <Wrap>
        {/* La masa oscura de la mitad de la página (pasada 2): tarjeta invertida en TINTA, no en azul (no es banda). */}
        <div className="tarjeta-negra grid gap-8 overflow-hidden sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-stretch md:grid-cols-[15rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)]">
          {/* El retrato en trama a dos tintas (sin filtros), separado del texto por un filo lavanda. */}
          <figure className="m-0 flex flex-col border-b border-lavanda sm:border-b-0 sm:border-r">
            <img
              src="/equipo/victor-trama.png"
              width={412}
              height={512}
              alt="Victor Gallo"
              loading="lazy"
              decoding="async"
              style={{ imageRendering: 'auto' }}
              className="block h-72 w-full border-b border-lavanda object-cover object-top sm:aspect-[412/512] sm:h-auto sm:min-h-0 sm:flex-1"
            />
            <figcaption className="px-5 py-3 text-base text-white sm:px-6">Victor Gallo · quien lo construye</figcaption>
          </figure>
          <div className="flex max-w-[44rem] flex-col justify-center px-5 pb-8 sm:py-10 sm:pl-0 sm:pr-10 lg:py-14 lg:pr-14">
            <h2 id="idea" className="text-balance text-titular text-white">
              {SECCIONES.idea.h}
            </h2>
            <blockquote className="mt-6 border-l border-lavanda pl-5">
              <p className="text-pretty text-[20px] leading-[1.45] tracking-[-0.01em] text-white sm:text-[22px]">«{cita}»</p>
            </blockquote>
          </div>
        </div>
      </Wrap>
    </section>
  );
}

/** 8 · Todo lo que ya funciona: una tarjeta por cosa viva, con lo que hace y el precio pegado al nombre. */
const GRATIS: { href: string; label: string; linea: string }[] = [
  { href: '/verificador-embudo-bilingue', label: '¿Te pueden escribir?', linea: 'Revisa si te pueden escribir al momento.' },
  { href: '/verificador-visibilidad-ia', label: '¿Te encuentran?', linea: 'Lo que Google y ChatGPT ven de tu sitio.' },
  { href: '/generador-saludo-buzon-de-voz', label: 'Saludo de buzón', linea: 'Tu buzón saluda en los dos idiomas.' },
  { href: '/mensaje-confirmacion-cita', label: 'Recordatorio de cita', linea: 'Para que tus clientes sí lleguen.' },
];
/**
 * Los dos agentes de mensualidad ya no se venden sueltos (Victor, 2-dic-2026 ~10:45: «Los absorben»): son empleados
 * digitales de los planes. Van sin precio, con su página.
 */
const EN_PLANES: { href: string; label: string; linea: string }[] = [
  { href: '/agente-seguimiento-whatsapp', label: 'Agente de seguimiento', linea: 'Para que no te dejen en visto.' },
  { href: '/agente-ficha-google', label: 'Agente de tu ficha', linea: 'Contesta cada reseña en el idioma del cliente.' },
  { href: '/agente-recordatorio-de-pago', label: 'Agente de cobranza', linea: 'Te dice a quién cobrarle hoy, con el mensaje listo.' },
  { href: '/agente-contratos-mantenimiento', label: 'Agente de planes de mantenimiento', linea: 'Te avisa cada visita y cada renovación.' },
  { href: '/agente-documentos-taxes', label: 'Agente de documentos para taxes', linea: 'Te dice qué papel le falta a cada cliente.' },
  { href: '/agente-contratos-de-limpieza', label: 'Agente de contratos de limpieza', linea: 'Cada lunes, las licitaciones que sí te convienen.' },
  { href: '/agente-de-anuncios', label: 'Agente de anuncios', linea: 'Te dice en qué se fue el dinero y te deja cada cambio listo.' },
  { href: '/plan-de-marketing', label: 'Agente de marketing y contenido', linea: 'Cada lunes, tus publicaciones listas para tu visto bueno.' },
];
/** Lo de pago único: una fila de 4 (como «Gratis»). */
const CON_PRECIO: { href: string; label: string; precio: string; linea: string }[] = [
  { href: '/kit-visibilidad-ia', label: 'Kit de visibilidad en IA', precio: 'USD 149 una vez', linea: 'Los archivos corregidos de tu sitio.' },
  { href: '/perfil-google-suspendido', label: 'Perfil suspendido', precio: 'USD 49 una vez', linea: 'La carta para pedirle a Google que te regrese tu ficha, en español e inglés.' },
  { href: '/kit-whatsapp-business', label: 'Kit de WhatsApp Business', precio: 'USD 49 una vez', linea: 'Tu WhatsApp listo en dos idiomas, con link y QR.' },
  { href: '/kit-fichas-bing-apple-yelp', label: 'Kit de fichas en Bing, Apple y Yelp', precio: 'USD 79 una vez', linea: 'Para que ChatGPT también te encuentre.' },
  { href: '/kit-seo-contratistas', label: 'Kit de SEO para contratistas', precio: 'USD 149 una vez', linea: 'Tus páginas por servicio y ciudad, para aparecer en Google, en dos idiomas.' },
  { href: '/cambiar-direccion-negocio-google', label: 'Cambio de dirección en Google', precio: 'USD 49 una vez', linea: 'Plan para mudarte o cambiar de nombre en Google.' },
  { href: '/bookkeeping-en-espanol', label: 'Contabilidad mensual en español', precio: 'USD 250 al mes', linea: 'Cada mes sabes cuánto entró, salió y te quedó.' },
  { href: '/quitar-resena-yelp', label: 'Reseña falsa en Yelp', precio: 'USD 49 una vez', linea: 'El texto del reporte, listo para mandarlo tú.' },
  { href: '/quitar-resena-falsa-google', label: 'Reseña falsa en Google', precio: 'USD 49 una vez', linea: 'El reporte y la apelación, listos para mandarlos tú.' },
  { href: '/informe-de-anuncios', label: 'Informe de tus anuncios', precio: 'USD 79 una vez', linea: 'Qué parte de tus anuncios no trajo clientes.' },
];
const PAGOS: { href: string; label: string }[] = [
  { href: '/seguridad-tienda-en-linea', label: 'Alarma de tu tienda en línea, gratis' },
  { href: '/verificador-dmarc-spf', label: 'Revisión de SPF y DMARC, gratis' },
  { href: '/verificador-registro-spf', label: 'Registro SPF, gratis' },
  { href: '/verificador-cabeceras-seguridad', label: 'Cabeceras de seguridad, gratis' },
  { href: '/kit-anti-desvio-pagos', label: 'Kit anti-desvío de pagos' },
  { href: '/seguridad', label: 'Qué cubrimos' },
];

/**
 * Una tarjeta de «Todo lo que ya funciona»: toda la tarjeta es la liga (flecha arriba a la derecha), el nombre,
 * lo que hace y, si tiene, el precio pegado abajo en mono. El grupo («Gratis» / «En los planes» / «Con precio») lo
 * dice su sello. Cada grupo mide lo que su contenido (sin altura mínima común: las «Gratis» no heredan el alto de las
 * de precio); dentro de una fila, `h-full` las empareja.
 */
function TarjetaProducto({ href, label, linea, precio }: { href: string; label: string; linea: string; precio?: string }) {
  return (
    <li className="min-w-0">
      <Link href={href} className="tarjeta-blanca group flex h-full flex-col gap-2 p-5">
        <span className="flex items-start justify-between gap-3">
          <span className="text-body font-semibold text-obsidian">{label}</span>
          <ArrowRight
            aria-hidden
            strokeWidth={2}
            className="mt-[3px] h-4 w-4 shrink-0 text-obsidian transition-transform duration-200 motion-reduce:transition-none group-hover:translate-x-0.5"
          />
        </span>
        <span className="text-pretty text-body text-charcoal">{linea}</span>
        {precio ? <span className="mt-auto whitespace-nowrap pt-3 font-mono text-[16px] font-medium tabular-nums text-obsidian">{precio}</span> : null}
      </Link>
    </li>
  );
}

/** Un grupo de tarjetas: su sello a la izquierda (arriba en celular y tableta) y sus cuatro tarjetas. */
function GrupoTodo({ sello, children }: { sello: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="grid gap-3 lg:grid-cols-[8rem_minmax(0,1fr)] lg:gap-6">
      <p className="sello flex items-center gap-1.5 lg:items-start lg:pt-5">{sello}</p>
      {children}
    </div>
  );
}

export function Todo({ sub = false }: { sub?: boolean } = {}) {
  return (
    <section data-seccion="todo" aria-labelledby="todo" className={sub ? 'pb-12' : 'pb-[var(--section-gap)]'}>
      <Wrap>
        {/* `sub`: subsección de «Lo que ya operamos» (título un paso abajo, en tinta; mismo id y texto). */}
        <h2 id="todo" className={`scroll-mt-24 ${sub ? 'text-heading !text-electrico' : 'text-titular text-obsidian'}`}>
          {SECCIONES.todo}
        </h2>
        {/* «Gratis» (fila de 4), «En los planes» (los dos agentes, sin precio, con la línea que manda a #planes) y
            «Con precio» (lo de pago único, fila de 4). */}
        <div className="mt-8 grid gap-8">
          <GrupoTodo
            sello={
              <span className="flex items-center gap-1.5 text-verde">
                <Hecho />
                Gratis
              </span>
            }
          >
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {GRATIS.map((g) => (
                <TarjetaProducto key={g.href} {...g} />
              ))}
            </ul>
          </GrupoTodo>
          <GrupoTodo sello="En los planes">
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {EN_PLANES.map((g) => (
                <TarjetaProducto key={g.href} {...g} />
              ))}
              {/* La tercera ficha no es un producto: es la puerta a los planes. Invertida, para que se lea distinta. */}
              <li className="min-w-0 sm:col-span-2 lg:col-span-1">
                <a href="#planes" className="group flex h-full flex-col gap-2 rounded-[3px] bg-obsidian p-5 !text-white transition-colors hover:bg-noche">
                  <span className="flex items-start justify-between gap-3">
                    <span className="text-body font-semibold">Ver los planes</span>
                    <ArrowRight aria-hidden strokeWidth={2} className="mt-[3px] h-4 w-4 shrink-0" />
                  </span>
                  <span className="text-pretty text-body">{INCLUIDO_PLANES.es}.</span>
                </a>
              </li>
            </ul>
          </GrupoTodo>
          <GrupoTodo sello="Con precio">
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {CON_PRECIO.map((g) => (
                <TarjetaProducto key={g.href} {...g} />
              ))}
            </ul>
          </GrupoTodo>
        </div>
        <div className="mt-10 divide-y divide-linea border-y border-linea">
          <details className={`${GRUPO[2]}`}>
            <summary className={`${sumCls} flex min-h-[56px] flex-wrap items-center py-3 text-body font-medium text-obsidian`}>
              Pagos seguros: que no te desvíen un pago con un correo falso
              <VerMas nivel={2} />
            </summary>
            <ul className="grid gap-1.5 pb-6">
              {PAGOS.map((g) => (
                <Vin key={g.href}>
                  <Link href={g.href} className={ligaCls}>
                    {g.label}
                  </Link>
                </Vin>
              ))}
            </ul>
          </details>
          <details className={`${GRUPO[3]}`}>
            <summary className={`${sumCls} flex min-h-[56px] flex-wrap items-center py-3 text-body font-medium text-obsidian`}>
              Quién está detrás
              <VerMas nivel={3} />
            </summary>
            <div className="pb-4">
              <LoDemas interno />
            </div>
          </details>
        </div>
      </Wrap>
    </section>
  );
}

/**
 * g · Cierre de la portada de ciberseguridad (12-dic-2026): banda eléctrica a todo lo ancho con el rótulo «// Omona»,
 * el lema literal (`LEMA.es`, vía `CIERRE_SEG`) como h2 blanco en la condensada y UN botón (blanco con texto noche, la
 * regla de `.banda`) que sube al campo del héroe (`#verificador`). Sin campo. Debajo va el pie en papel.
 * Cartel centrado: rótulo en blanco, el lema a todo lo ancho útil (máx. ~18ch por renglón, `text-balance`) y el botón
 * debajo, al centro.
 */
export function Cierre() {
  return (
    <section data-seccion="cierre" id="cierre-seg" aria-labelledby="cierre-h" className="banda py-[var(--section-gap)]">
      <Wrap className="flex flex-col items-center text-center">
        <p className="sello rotulo-blanco">{CIERRE_SEG.rotulo}</p>
        <h2 id="cierre-h" className="mx-auto mt-4 max-w-[18ch] text-balance text-[length:clamp(48px,7.4vw,112px)] text-white">
          {CIERRE_SEG.titular}
        </h2>
        <p className="mt-10">
          <a href={CIERRE_SEG.boton.href} className="btn-fill" data-cta="agenda-cierre">
            {CIERRE_SEG.boton.label}
          </a>
        </p>
      </Wrap>
    </section>
  );
}

/**
 * Cierre anterior (hasta el 12-dic-2026; ya no se monta): el mismo campo y el mismo botón del héroe de entonces (ancla
 * #empieza), en una banda a todo lo ancho (`.banda` en globals.css: campo blanco con contorno blanco, foco en blanco).
 * El botón va en noche (`.banda-cierre`): blanco junto a un campo blanco no se distinguían. Dos columnas parejas en
 * escritorio (titular | campo); apilado en celular. El resultado del investigador sale en un panel blanco.
 */
export function CierreCampo() {
  return (
    <section data-seccion="cierre" aria-labelledby="cierre" className="banda banda-cierre py-[clamp(56px,7vw,112px)]">
      <Wrap>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
          <h2 id="cierre" className="text-pretty text-titular text-white">
            {SECCIONES.cierre}
          </h2>
          <div className="min-w-0">
            <InvestigadorDominio lang="es" id="empieza" boton={BOTON} llamado={PLANES_LLAMADO} herramienta={false} />
          </div>
        </div>
      </Wrap>
    </section>
  );
}

// ── 2. Logos: contribuyo a / construyo sobre ────────────────────
// Uso nominativo: cada logo liga a la evidencia y el pie lo aclara.

function Celda({ m, lang }: { m: Marca; lang: 'es' | 'en' }) {
  const txt = lang === 'en' ? m.en : m.es;
  return (
    <a
      href={m.href}
      className="group flex min-h-[112px] flex-col justify-between gap-4 p-4 transition-shadow hover:shadow-[inset_0_0_0_2px_var(--tinta)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-obsidian motion-reduce:transition-none sm:p-5"
      aria-label={`${m.nombre} (${m.dueno}): ${txt}`}
    >
      <span className="flex h-10 items-center gap-2.5">
        {m.logo ? (
          <img src={m.logo} alt="" aria-hidden="true" width={m.ancho} height={m.alto} style={{ height: m.alto }} className="w-auto" loading="lazy" decoding="async" />
        ) : null}
        {(m.rotulo || !m.logo) && (
          <span
            className={`whitespace-nowrap tracking-[-0.03em] text-obsidian ${m.logo ? 'text-[17px] font-medium' : 'text-[19px] font-semibold'}`}
          >
            {m.rotulo || m.nombre}
          </span>
        )}
      </span>
      <span className="flex flex-col gap-0.5 text-base">
        <span className="text-graphite">{m.dueno}</span>
        <span className="font-semibold text-azul">
          {txt.split(' ').slice(0, -1).join(' ')}{' '}
          <span className="whitespace-nowrap">{txt.split(' ').slice(-1)[0]} →</span>
        </span>
      </span>
    </a>
  );
}

/**
 * Tira de logos de la portada, hasta arriba (Victor, 30-nov-2026: «Los logos sí
 * muéstralos, dan autoridad, y es más, esos en el header»; y después: «se ve raro
 * y hay logos que no son oficiales»). Cada marca va con el arte oficial de su
 * dueño, sin recolorear (`TIRA_MARCAS` en perfil.ts): nunca el nombre escrito con
 * la letra del sitio en lugar del logo. `data-marcas` lo lee claridad.py como
 * «[logos] …»: cada <li> lleva SOLO su logo (el nombre va en `alt`) o logo + nombre.
 * La cuadrícula con cifras y el aviso vive en el «ver más» de «Código abierto».
 */
/** Lugar de cada marca en la rejilla del celular: tres arriba (izquierda, centro, derecha) y dos abajo, cada una al centro de su mitad. */
const LUGAR_TIRA = [
  'col-span-2 justify-self-start',
  'col-span-2 justify-self-center',
  'col-span-2 justify-self-end',
  'col-span-3 justify-self-center',
  'col-span-3 justify-self-center',
];

/**
 * Desde el 12-dic-2026 la tira baja de arriba del héroe a después de las credenciales, separada por cambio de fondo
 * (papel), con su rótulo de siempre («Trabajamos con») y su aviso (`AVISO_LOGOS`). Ningún texto de seguridad dentro
 * de la tira ni pegado a ella. Ritmo: media separación arriba (el cambio de fondo ya separa) y nada abajo: la sección
 * siguiente (`Pasos`) pone la separación entera.
 */
export function TiraMarcas({ rotulo = 'Trabajamos con', aviso = false }: { rotulo?: string; aviso?: boolean } = {}) {
  return (
    <section data-seccion="marcas" aria-label={rotulo} className={aviso ? 'pt-[calc(var(--section-gap)/2)]' : ''}>
      <Wrap>
        <div className="flex flex-col gap-y-3 py-4 lg:flex-row lg:items-center lg:justify-between lg:gap-x-10 lg:py-5">
          <p className="sello shrink-0 whitespace-nowrap !leading-6">{rotulo}</p>
          {/* La altura de cada logo va en em: en pantallas chicas la fila entera baja de tamaño sin deformar ninguno.
              Celular: dos renglones (3 + 2). Tableta: un renglón. Escritorio: el <ul> se disuelve
              (`contents`) y el rótulo y los cinco logos se reparten con el mismo espacio entre todos. */}
          <ul
            data-marcas
            className="grid min-w-0 grid-cols-6 items-center gap-y-3 text-[14px] sm:flex sm:justify-between sm:text-[14px] md:text-[16px] lg:contents"
          >
            {TIRA_MARCAS.map((m, i) => (
              <li key={m.id} className={`shrink-0 ${LUGAR_TIRA[i] ?? ''}`}>
                <a
                  href={m.href}
                  className="flex items-center gap-2 whitespace-nowrap rounded-[3px] hover:underline hover:decoration-obsidian hover:underline-offset-[3px]"
                >
                  <img
                    src={m.src}
                    alt={m.rotulo ? '' : m.nombre}
                    aria-hidden={m.rotulo ? 'true' : undefined}
                    width={m.ancho}
                    height={m.alto}
                    style={{ height: `${m.alto / 16}em`, width: 'auto' }}
                    decoding="async"
                  />
                  {m.rotulo ? (
                    <span className="text-[length:max(16px,1em)] font-semibold tracking-[-0.02em] text-obsidian">{m.rotulo}</span>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {aviso ? <p className="max-w-[72ch] text-pretty text-base text-grafito">{AVISO_LOGOS.es}</p> : null}
      </Wrap>
    </section>
  );
}

export function Marcas({ lang = 'es', compacto = false }: { lang?: 'es' | 'en'; compacto?: boolean } = {}) {
  const en = lang === 'en';
  const Caja = compacto ? Fragment : Wrap;
  return (
    <section aria-labelledby="marcas" className={compacto ? 'mb-8' : 'pb-2'}>
      <Caja>
        <h2 id="marcas" className="sr-only">
          {en ? 'Projects I contribute to and build on' : 'Proyectos a los que contribuyo y sobre los que construyo'}
        </h2>
        <div className="grid border-b border-hair lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-x-8">
          <div className="flex flex-col border-b border-hair lg:border-b-0">
            <p className="titulo-seccion">{en ? 'Contributing to' : 'Contribuyo a'}</p>
            <div className="grid flex-1 grid-cols-1 divide-y divide-hair sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              {CONTRIBUYO.map((m) => (
                <Celda key={m.id} m={m} lang={lang} />
              ))}
            </div>
          </div>
          <div>
            <p className="titulo-seccion max-lg:mt-8">{en ? 'Building on' : 'Construyo sobre'}</p>
            <div className="grid grid-cols-1 divide-y divide-hair sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {CONSTRUYO_SOBRE.map((m) => (
                <Celda key={m.id} m={m} lang={lang} />
              ))}
            </div>
          </div>
        </div>
        <p className="mt-3 text-base text-graphite">{AVISO_LOGOS[lang]}</p>
      </Caja>
    </section>
  );
}

// ── 3. Por qué hago esto ────────────────────────────────────────
// BORRADOR que Victor revisa (lib/perfil.ts → FILOSOFIA).

export function PorQue() {
  return (
    <section className="py-[var(--section-gap)]" aria-labelledby="por-que">
      <Wrap>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
          <div>
            <Eyebrow muted>Filosofía</Eyebrow>
            <h2 id="por-que" className="text-heading text-obsidian">
              Por qué hago esto
            </h2>
            <p className="mt-3 max-w-[36ch] text-body text-stone">En primera persona, y en corto.</p>
          </div>
          <ol className="divide-y divide-hair border-t border-hair">
            {FILOSOFIA.es.map((linea, i) => (
              <li key={linea} className="grid grid-cols-[3ch_minmax(0,1fr)] gap-4 py-4">
                <span className="mono-label pt-1 text-stone">{String(i + 1).padStart(2, '0')}</span>
                <p className="text-pretty text-sub text-obsidian">{linea}</p>
              </li>
            ))}
          </ol>
        </div>
      </Wrap>
    </section>
  );
}

/** Línea de contexto de una sección cuando va dentro de un «ver más» (variante compacta). */
function SubCompacto({ children, more }: { children: React.ReactNode; more?: { href: string; label: string } }) {
  return (
    <p className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-body text-obsidian">
      <span className="max-w-[70ch]">{children}</span>
      {more && (
        <a href={more.href} className="liga shrink-0 text-base">
          {more.label} →
        </a>
      )}
    </p>
  );
}

// ── 4. Ahora: la bitácora que se actualiza sola ─────────────────
// data/now/now.json lo arma scripts/now-refresh.mjs a diario (cron).

export function Ahora({ limite = 6, compacto = false }: { limite?: number; compacto?: boolean }) {
  const items = now.items.slice(0, limite);
  const sub = `Se arma sola cada día desde GitHub, el blog y mi agenda confirmada. Última entrada: ${fecha(`${now.updated}T12:00:00-06:00`)}.`;
  const cuerpo = (
        <div className="grid gap-8 border-t border-hair pt-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]">
          <div className="self-start">
            <p className="mono-label text-graphite">En foco</p>
            <ul className="mt-3 space-y-3">
              {now.foco.map((f) => (
                <li key={f.es} className="flex gap-2.5 text-body text-charcoal">
                  <span aria-hidden className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-obsidian" />
                  {f.url ? (
                    <a href={f.url} className="hover:text-azul">
                      {f.es}
                    </a>
                  ) : (
                    f.es
                  )}
                </li>
              ))}
            </ul>
          </div>
          <ul className="divide-y divide-hair border-y border-hair">
            {items.map((it) => (
              <li key={`${it.kind}${it.ref}`} className="grid grid-cols-[12ch_minmax(0,1fr)] gap-x-3 gap-y-1 py-3 sm:grid-cols-[12ch_8ch_minmax(0,1fr)]">
                <span className="mono-label pt-0.5 text-graphite">{fechaCorta(it.date)}</span>
                <span className="mono-label pt-0.5 text-stone">{TIPO[it.kind] ?? it.kind}</span>
                <p className="col-span-2 min-w-0 text-body text-charcoal sm:col-span-1">
                  {it.url ? (
                    <a href={it.url} className="break-words hover:text-azul">
                      {it.es}
                    </a>
                  ) : (
                    it.es
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
  );
  if (compacto)
    return (
      <>
        <SubCompacto>{sub}</SubCompacto>
        {cuerpo}
      </>
    );
  return (
    <section className="py-[var(--section-gap)]" aria-labelledby="ahora">
      <Wrap>
        <Seccion id="ahora" eyebrow="Ahora" h="Qué estoy haciendo" sub={sub} more={{ href: '/now', label: 'Toda la bitácora' }} />
        {cuerpo}
      </Wrap>
    </section>
  );
}

// ── 5. Actividad: panel CLI con datos de GitHub ─────────────────

export function Actividad({ compacto = false }: { compacto?: boolean } = {}) {
  const s = oss.stats;
  const sub = 'Pull requests a proyectos de terceros y los reportes que los originaron. El estado es el que dice GitHub.';
  const cuerpo = (
        <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="cli min-w-0">
            <p className="mono-label mb-3 font-sans text-graphite">actividad · datos de GitHub</p>
            <Cmd>gh search prs --author {oss.author}</Cmd>
            <ul className="mt-2 space-y-0.5">
              {oss.prs.map((p) => (
                <li key={p.key} className="flex gap-3">
                  <Estado state={p.state} />
                  <a href={p.url} className="min-w-0 flex-1 truncate text-stone hover:text-obsidian sm:w-[22ch] sm:flex-none sm:shrink-0">
                    {corto(p.repo)}#{p.number}
                  </a>
                  <span className="hidden min-w-0 flex-1 truncate sm:block">{p.title}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3">
              <Cmd>gh search issues --author {oss.author}</Cmd>
            </div>
            <ul className="mt-2 space-y-0.5">
              {oss.issues.map((i) => (
                <li key={i.key} className="flex gap-3">
                  <Estado state={i.state} />
                  <a href={i.url} className="min-w-0 flex-1 truncate text-stone hover:text-obsidian sm:w-[22ch] sm:flex-none sm:shrink-0">
                    {corto(i.repo)}#{i.number}
                  </a>
                  <span className="hidden min-w-0 flex-1 truncate sm:block">
                    {i.fixedBy ? `arreglo: #${i.fixedBy.pr.split('#')[1]} de @${i.fixedBy.author}` : 'reporte'}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-hair pt-3">
              <span className="ok">✓</span> <span className="whitespace-nowrap">{s.prs} PRs · {s.merged} merged</span>{' '}
              <span className="whitespace-nowrap">· {s.open} abiertos · {s.issues} reportes</span>{' '}
              <span className="dim whitespace-nowrap">· +{s.additions} −{s.deletions}</span>
            </p>
            {s.merged === 0 && <p className="dim mt-1">→ ninguno merged todavía: todos esperan revisión de los maintainers</p>}
          </div>

          <div className="flex flex-col justify-between gap-6 border-y border-hair py-5 tabular-nums">
            <dl className="grid grid-cols-2 gap-4">
              {(
                [
                  [String(s.prs), 'pull requests'],
                  [String(s.merged), 'merged'],
                  [String(s.issues), 'reportes'],
                  [String(s.repos), 'proyectos'],
                ] as [string, string][]
              ).map(([v, k]) => (
                <div key={k}>
                  <dt className="mono-label text-graphite">{k}</dt>
                  <dd className="mt-2 text-titular-chico font-semibold leading-none text-obsidian">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="text-base text-stone">
              El estado de cada PR es el que reporta GitHub; la lista se regenera a diario. Actualizado el{' '}
              {fecha(oss.generatedAt)}.
            </p>
          </div>
        </div>
  );
  if (compacto)
    return (
      <>
        <p className="mono-label mb-2 text-graphite">Actividad</p>
        <SubCompacto>{sub}</SubCompacto>
        {cuerpo}
      </>
    );
  return (
    <section className="pt-[var(--section-gap)]" aria-labelledby="actividad">
      <Wrap>
        <Seccion id="actividad" eyebrow="Open source" h="Lo que estoy aportando" sub={sub} more={{ href: '/open-source', label: 'Todo en open source' }} />
        {cuerpo}
      </Wrap>
    </section>
  );
}
// ── 6. Qué está aportando (lista completa; la usa /open-source si hace falta) ───────────────────────────────────────

export function Aportes() {
  return (
    <section className="py-[var(--section-gap)]" aria-labelledby="aportes">
      <Wrap>
        <Seccion
          id="aportes"
          eyebrow="Open source"
          h="Lo que estoy aportando"
          sub="Pull requests a proyectos de terceros y los reportes que los originaron. El texto es mío; el título y el estado son los de GitHub."
          more={{ href: '/open-source', label: 'Todo en open source' }}
        />
        <p className="mono-label mb-3 text-graphite">Pull requests · {oss.prs.length}</p>
        <ul className="ring-card divide-y divide-hair">
          {oss.prs.map((p) => {
            const nota = notaDe(p.key, p.post);
            return (
              <li key={p.key} className="grid gap-2 p-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-6">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <a href={p.url} className="liga break-all text-base">
                      {p.repo}#{p.number}
                    </a>
                    <StateBadge state={p.state} />
                  </div>
                  <p className="mt-2 text-body text-obsidian">{p.es}</p>
                  <p className="mt-1 break-words text-base text-stone md:truncate">{p.title}</p>
                </div>
                <p className="flex flex-wrap gap-x-4 gap-y-1 text-base text-stone md:flex-col md:items-end md:gap-1 md:pt-0.5 md:text-right">
                  <span>{fecha(p.createdAt)}</span>
                  <span>
                    {p.area ? `${p.area} · ` : ''}+{p.additions} −{p.deletions}
                  </span>
                  {nota && (
                    <Link href={`/blog/${nota}`} className="liga">
                      Nota →
                    </Link>
                  )}
                </p>
              </li>
            );
          })}
        </ul>

        <p className="mono-label mb-3 mt-10 text-graphite">Reportes · {oss.issues.length}</p>
        <ul className="grid gap-3 md:grid-cols-2">
          {oss.issues.map((i) => {
            const nota = notaDe(i.key);
            return (
              <li key={i.key} className="ring-card flex flex-col p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a href={i.url} className="liga break-all text-base">
                    {i.repo}#{i.number}
                  </a>
                  <StateBadge state={i.state} />
                </div>
                <p className="mt-3 text-body text-charcoal">{i.es}</p>
                <p className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4 text-base text-stone">
                  <span>{fecha(i.createdAt)}</span>
                  {i.fixedBy && (
                    <span>
                      arreglo:{' '}
                      <a href={i.fixedBy.url} className="liga">
                        PR #{i.fixedBy.pr.split('#')[1]}
                      </a>{' '}
                      de <span className="normal-case">@{i.fixedBy.author}</span>
                      {i.fixedBy.state === 'open' ? ' (en revisión)' : i.fixedBy.state ? ` (${i.fixedBy.state})` : ''}
                    </span>
                  )}
                  {nota && (
                    <Link href={`/blog/${nota}`} className="liga">
                      Nota →
                    </Link>
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      </Wrap>
    </section>
  );
}

// ── 7. Proyectos propios ────────────────────────────────────────

export function Proyectos({ compacto = false }: { compacto?: boolean } = {}) {
  const ps = oss.projects ?? [];
  if (!ps.length) return null;
  const sub = 'Herramientas y plantillas abiertas bajo licencia permisiva.';
  const more = { href: AUTOR.github, label: 'Todos en GitHub' };
  const cuerpo = (
        <ul className="divide-y divide-hair border-y border-hair">
          {ps.map((p) => (
            <li key={p.repo} className="grid gap-2 py-5 md:grid-cols-[28ch_minmax(0,1fr)_auto] md:items-baseline md:gap-8">
              <a href={p.url} className="liga break-all text-base">
                {p.repo}
              </a>
              <p className="text-body text-charcoal">{p.es}</p>
              <p className="flex flex-wrap gap-x-4 text-base text-graphite">
                {p.language && <span>{p.language}</span>}
                {p.license && <span>{p.license}</span>}
                <span>actualizado {fecha(p.pushedAt)}</span>
              </p>
            </li>
          ))}
        </ul>
  );
  if (compacto)
    return (
      <>
        <p className="mono-label mb-2 mt-8 text-graphite">Proyectos</p>
        <SubCompacto more={more}>{sub}</SubCompacto>
        {cuerpo}
      </>
    );
  return (
    <section className="py-[var(--section-gap)]" aria-labelledby="proyectos">
      <Wrap>
        <Seccion id="proyectos" h="Repositorios públicos" sub={sub} more={more} />
        {cuerpo}
      </Wrap>
    </section>
  );
}

// ── 8. Últimas notas ────────────────────────────────────────────

export function Notas({ compacto = false }: { compacto?: boolean } = {}) {
  const notas = getNotas().slice(0, 3);
  if (!notas.length) return null;
  const sub = 'Procesos comerciales con IA, seguridad de agentes y mediciones propias en producción.';
  const cuerpo = (
        <div className="divide-y divide-hair border-y border-hair">
          {notas.map((n) => (
            <Link key={n.slug} href={`/blog/${n.slug}`} className="group grid gap-2 py-5 md:grid-cols-[14ch_minmax(0,1fr)_18ch] md:items-baseline md:gap-8">
              <p className="mono-label text-graphite">{fechaCorta(n.date)}</p>
              <div>
                <h3 className="text-body font-semibold text-obsidian group-hover:text-azul">{n.title}</h3>
                <p className="mt-1.5 text-base text-charcoal">{n.description}</p>
              </div>
              <p className="text-base text-stone md:text-right">
                {n.prs.length ? n.prs.map((p) => `#${p.number}`).join(' · ') : n.tags.slice(0, 2).join(' · ')}
              </p>
            </Link>
          ))}
        </div>
  );
  if (compacto)
    return (
      <>
        <SubCompacto>{sub}</SubCompacto>
        {cuerpo}
      </>
    );
  return (
    <section className="py-[var(--section-gap)]" aria-labelledby="notas">
      <Wrap>
        <Seccion id="notas" h="Notas de ingeniería" sub={sub} more={{ href: '/blog', label: 'Todas las notas' }} />
        {cuerpo}
      </Wrap>
    </section>
  );
}

// ── 9. Dirección técnica y respaldo legal ────────────────────────────────────

export function Quien({ compacto = false }: { compacto?: boolean } = {}) {
  const cuerpo = (
        <div className={`grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center ${compacto ? 'border-t border-hair pt-6' : 'border-y border-hair py-8'}`}>
          <div>
            <p className="mono-label text-graphite">Respaldo legal y dirección técnica</p>
            <p id={compacto ? undefined : 'quien'} className="mt-2 max-w-[64ch] text-body text-obsidian">
              Omona atiende de forma remota y bilingüe a negocios hispanos en Estados Unidos y empresas en México; se representa y opera como persona moral formalmente establecida en México (León, Guanajuato), bajo la dirección técnica de {NOMBRE_LEGAL}.
            </p>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-base">
              <Link href="/seguridad" className="liga">Alcance y aviso legal</Link>
              <Link href="/en/security" className="liga">Security (EN-US)</Link>
              <Link href="/about" className="liga">About (EN)</Link>
              <a href={REDES.github} rel="me" className="liga">GitHub</a>
              <a href={REDES.linkedin} rel="me" className="liga">LinkedIn</a>
              <a href={AUTOR.url} rel="author" className="liga">victorgallo.com</a>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="#verificador" className="btn-ghost">
              Medir mi negocio
            </a>
            <a
              href="mailto:victor@omona.tech?subject=Agendar%20revisi%C3%B3n%20de%20arquitectura%20y%20agentes%20IA%20%E2%80%94%20Omona"
              className="btn-fill"
            >
              Agendar llamada →
            </a>
          </div>
        </div>
  );
  if (compacto) return cuerpo;
  return (
    <section className="py-[var(--section-gap)]" aria-labelledby="quien">
      <Wrap>{cuerpo}</Wrap>
    </section>
  );
}

// ── 10. Lo demás, en una línea ──────────────────────────────────
// v6 (27-nov-2026): lo que antes estaba siempre visible (open source, notas,
// ahora, quién) queda plegado tras una línea, con el mismo patrón que los
// productos. Sigue completo en el HTML del servidor.

/** Hasta 5 líneas reales de la bóveda (data/conocimiento/boveda/), una por área, sin repetir la del rótulo. */
function ideasBoveda(): Tema[] {
  const vistas = new Set<string>();
  return getTemas('es')
    .filter((t) => t.origen === 'boveda' && t.slug !== 'boveda-poco-texto-pero-potente')
    .filter((t) => {
      const k = t.area ?? t.slug;
      if (vistas.has(k)) return false;
      vistas.add(k);
      return true;
    })
    .slice(0, 5);
}

function Fondo({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <p className="mt-6">
      <Link href={href} className={fondoCls}>
        {children} →
      </Link>
    </p>
  );
}

/**
 * «Para saber más»: cómo pienso, open source, notas, ahora y quién. Desde el Hito 9 (portada con la estructura de
 * ClickFunnels) va `interno`, plegado dentro de «Todo lo que ya funciona», con sus anclas vivas.
 */
export function LoDemas({ interno = false }: { interno?: boolean } = {}) {
  const nNotas = getNotas().length;
  const ideas = ideasBoveda();
  const franjas = (
        <div className={`divide-y divide-hair ${interno ? 'border-t' : 'mt-8 border-y'} border-hair`}>
          <Franja id="como-pienso" rotulo="Cómo trabajo" linea="Poco texto, pero potente.">
            <ul className="grid gap-1.5">
              {ideas.map((t) => (
                <Vin key={t.slug}>
                  <Link href={`/conocimiento#${t.slug}`} className="hover:text-azul">
                    {t.linea}
                  </Link>
                </Vin>
              ))}
            </ul>
            <Fondo href="/conocimiento">Base de conocimiento completa</Fondo>
          </Franja>

          <Franja id="open-source" rotulo="Código abierto" linea="Uso programas que cualquiera puede revisar y mejorar, y ayudo a arreglarlos.">
            <Marcas compacto />
            <Actividad compacto />
            <Proyectos compacto />
            <Fondo href="/open-source">Todo en open source</Fondo>
          </Franja>

          <Franja id="notas" rotulo="Notas" linea={`${nNotas} guías con números que medimos nosotros.`}>
            <Notas compacto />
            <Fondo href="/blog">Todas las notas</Fondo>
          </Franja>

          <Franja id="ahora" rotulo="En qué ando" linea="Lo que hago hoy, actualizado a diario.">
            <Ahora compacto />
            <Fondo href="/now">Toda la bitácora</Fondo>
          </Franja>

          <Franja id="quien" rotulo="Quién está detrás" linea="La parte técnica la dirige Víctor Alejandro Jiménez Gallo.">
            <Quien compacto />
            <Fondo href="/about">Perfil completo (EN)</Fondo>
          </Franja>
        </div>
  );
  if (interno) return franjas;
  return (
    <section aria-labelledby="lo-demas" className="pb-2 pt-[var(--section-gap)]">
      <Wrap>
        <p id="lo-demas" className="text-titular text-obsidian">
          Para saber más
        </p>
        {franjas}
      </Wrap>
    </section>
  );
}
