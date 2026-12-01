/**
 * La portada (DESIGN_SYSTEM.md). Desde el 1-dic-2026 (Hito 9) lleva la estructura de ClickFunnels: ver
 * «Portada v8» abajo y ~/.hermes/omona/pitch/estructura-clickfunnels.md. Lo de abajo es historia.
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
import { AVISO, BOTON, HERO_DATO, HERO_DESC, HERO_FRASES, HERO_LIGA, HERO_TENSION, SECCIONES, producto } from '@/lib/portada';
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
import { DiagnosticoEmbudo } from './DiagnosticoEmbudo';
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
        {sub && <p className="mt-2.5 text-body text-stone">{sub}</p>}
      </div>
      {more && (
        <Link href={more.href} className="liga shrink-0 text-base">
          {more.label} →
        </Link>
      )}
    </div>
  );
}

// ── 1. Portada v7 (sistema «Galería», 30-nov-2026) ──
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
      { href: '/blog/informe-negocios-hispanos-estados-unidos-2026', label: 'Informe 2026: 534 negocios hispanos' },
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
      { href: '/blog/informe-negocios-hispanos-estados-unidos-2026', label: 'Informe 2026: 534 negocios hispanos' },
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

/**
 * Tramos del proceso comercial con página o herramienta viva (eje, 30-nov-2026). Desde el Hito 9 (1-dic-2026,
 * estructura de ClickFunnels) cada tramo es una pestaña «Tu …» de la portada: tramo nuevo = una línea aquí y su
 * muestra en `MuestraTramo`. `id` es el ancla (#posicionamiento, #agentes y #defensa siguen vivas).
 */
const TRAMOS: { id: string; tu: string; linea: string; href: string; pagina: string }[] = [
  { id: 'agentes', tu: 'Tu primera respuesta', linea: producto('agentes').linea, href: '/comercial-ia', pagina: 'Ver cómo funciona' },
  { id: 'posicionamiento', tu: 'Tu posicionamiento', linea: producto('posicionamiento').linea, href: '/verificador-visibilidad-ia', pagina: 'Revisa gratis si te encuentran' },
  { id: 'seguimiento', tu: 'Tu seguimiento', linea: 'Cada mañana te dice a quién le toca escribir y te deja el mensaje listo, para que no te dejen en visto.', href: '/agente-seguimiento-whatsapp', pagina: 'Ver el agente de seguimiento' },
  { id: 'ficha', tu: 'Tu ficha de Google', linea: 'Un agente publica cada semana en tu ficha de Google y contesta cada reseña en el idioma del cliente.', href: '/agente-ficha-google', pagina: 'Ver el agente de tu ficha' },
  { id: 'buzon', tu: 'Tu llamada perdida', linea: 'Tu buzón saluda en los dos idiomas y le manda un texto a quien no alcanzaste a contestar.', href: '/generador-saludo-buzon-de-voz', pagina: 'Haz tu saludo gratis' },
  { id: 'citas', tu: 'Tus citas', linea: 'La confirmación y el recordatorio quedan listos para mandar, para que tus clientes sí lleguen.', href: '/mensaje-confirmacion-cita', pagina: 'Haz tu recordatorio gratis' },
  { id: 'defensa', tu: 'Tus pagos seguros', linea: producto('defensa').linea, href: '/seguridad', pagina: 'Ver qué cubrimos' },
];

/** Liga dentro de una frase: azul 600 subrayada. */
const ligaCls = 'liga underline decoration-1 underline-offset-[3px]';
/** Liga de cierre de bloque: azul 600 con flecha, sin subrayado. */
const fondoCls = 'liga text-body';

function FranjasHero({ filas }: { filas: { n: string; paso: string; dato: string }[] }) {
  return (
    <ol className="mt-3 divide-y divide-hair border-y border-hair">
      {filas.map((x) => (
        <li key={x.n} className="grid grid-cols-[2rem_minmax(0,1fr)] items-baseline gap-x-2 gap-y-1 py-3 sm:grid-cols-[2rem_minmax(0,1fr)_auto]">
          <span className="mono-label tabular-nums text-graphite">{x.n}</span>
          <span className="text-body font-medium text-obsidian">{x.paso}</span>
          <span className="col-start-2 text-base tabular-nums text-charcoal sm:col-start-3 sm:text-right">{x.dato}</span>
        </li>
      ))}
    </ol>
  );
}

/** Viñeta corta con guion, como en /conocimiento. */
function Vin({ children }: { children: React.ReactNode }) {
  return (
    <li className="text-pretty text-body text-charcoal">
      <span aria-hidden className="mr-2 text-graphite">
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
    <details id={id} className={`${GRUPO[0]} scroll-mt-20`}>
      {/* El <h2> lleva solo la línea (titular limpio para buscadores y lectores de pantalla); «Ver más» va de hermano. */}
      <summary className={`${sumCls} block py-5 md:grid md:grid-cols-[16ch_minmax(0,1fr)] md:items-baseline md:gap-x-8 md:py-6`}>
        <span className="mono-label mb-1.5 block text-stone md:mb-0">{rotulo}</span>
        <span className="block">
          <h2 className="inline text-body font-semibold text-obsidian sm:text-sub">{linea}</h2>
          <span className="max-md:-ml-3 max-md:mt-1.5 max-md:block">
            <VerMas nivel={0} />
          </span>
        </span>
      </summary>
      <div className="pb-8 pt-1">{children}</div>
    </details>
  );
}

/** Segundo nivel de «ver más» dentro de una franja. */
function VerMasInterno({ titulo, children }: { titulo: React.ReactNode; children: React.ReactNode }) {
  return (
    <details className={`${GRUPO[1]} mt-5`}>
      <summary className={`${sumCls} text-body font-medium text-obsidian`}>
        {titulo}
        <VerMas nivel={1} />
      </summary>
      <div className="pt-1">{children}</div>
    </details>
  );
}

function FilasHoy({ a }: { a: AreaHero }) {
  return (
    <>
      <p className="max-w-[52ch] text-pretty text-body text-stone">{a.porque}</p>
      <div className="mt-5 hidden grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] items-end gap-x-6 border-b border-acero pb-2 text-base font-semibold text-obsidian sm:grid">
        <span>Hoy</span>
        <span>Con Omona</span>
      </div>
      <dl className="mt-4 divide-y divide-hair border-y border-hair sm:mt-0 sm:border-t-0">
        {a.filas.map((f) => (
          <div key={f.hoy} className="grid content-start gap-y-1.5 py-3.5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] sm:gap-x-6">
            <dt className="text-pretty text-base text-stone">{f.hoy}</dt>
            <dd className="flex gap-2 text-body font-medium text-obsidian">
              <span aria-hidden className="text-stone sm:hidden">→</span>
              <span className="text-pretty">{f.con}</span>
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function FondoArea({ a }: { a: AreaHero }) {
  return (
    <>
      <p className="mt-6">
        <Link href={a.mas.href} className={fondoCls}>
          {a.mas.label} →
        </Link>
      </p>
      <ul className="mt-4 flex flex-col gap-y-2 text-base sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-1.5">
        <li className="mono-label text-stone">Guías</li>
        {a.guias.map((g) => (
          <li key={g.href}>
            <Link href={g.href} className="liga">
              {g.label} →
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

// ── Portada v8: la estructura de ClickFunnels (Hito 9, 1-dic-2026) ──
// Victor: «básate en ClickFunnels de Russell Brunson… no del diseño, sino de la
// estructura». Orden (pitch/estructura-clickfunnels.md): aviso → menú con un
// botón → héroe con el campo → pestañas «Tu …» → prueba → para quién → método →
// la idea → todo lo que ya funciona → cierre → pie. Un solo llamado (`BOTON`),
// el mismo en toda la página; cada sección, 60 palabras visibles o menos con
// todo cerrado. Diseño «Galería» sin cambio. Nada inventado: sin testimonios,
// contadores ni logos de prensa.

/** El llamado de la portada: siempre al campo del héroe y con el mismo texto. */
function Boton({ className = '' }: { className?: string }) {
  return (
    <a href="#verificador" className={`btn-fill ${className}`}>
      {BOTON}
    </a>
  );
}

/** 0 · Barra de aviso: lo último que se lanzó, solo los 14 días que siguen a su fecha. */
export function BarraAviso() {
  const dias = (Date.now() - new Date(`${AVISO.fecha}T12:00:00-06:00`).getTime()) / 86_400_000;
  if (dias > 14) return null;
  return (
    <section data-seccion="aviso" aria-label="Lo más nuevo" className="banda-bruma">
      <Wrap>
        <p className="py-2.5 text-center text-base text-charcoal">
          {AVISO.texto}{' '}
          <Link href={AVISO.liga.href} className="liga whitespace-nowrap">
            {AVISO.liga.label} →
          </Link>
        </p>
      </Wrap>
    </section>
  );
}

/** Muestra real de lo que entrega un agente (salida de su muestra.json o de su herramienta), con un negocio de ejemplo. */
function Muestra({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <figure className="escenario mt-5">
      <figcaption className="mono-label text-stone">{titulo}</figcaption>
      <div className="mt-3 grid gap-3">{children}</div>
    </figure>
  );
}

function Burbuja({ quien, children }: { quien: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-base font-semibold text-obsidian">{quien}</p>
      <p className="mt-1 whitespace-pre-line text-pretty text-body text-charcoal [overflow-wrap:anywhere]">{children}</p>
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

/** Lo que va dentro de cada pestaña, después de su línea: una muestra real o el detalle que ya existía. */
function MuestraTramo({ id }: { id: string }) {
  switch (id) {
    case 'agentes':
      return (
        <>
          <FilasHoy a={AREAS_HERO[0]} />
          <VerMasInterno titulo="Los 5 pasos">
            <FranjasHero filas={FLUJO_HERO} />
          </VerMasInterno>
          <FondoArea a={AREAS_HERO[0]} />
        </>
      );
    case 'posicionamiento':
      return <Posicionamiento />;
    case 'seguimiento':
      return (
        <Muestra titulo="Muestra: el mensaje que el agente dejó listo (negocio de ejemplo)">
          <Burbuja quien={`Para ${SEGUIMIENTO_EJEMPLO.nombre} · ${SEGUIMIENTO_EJEMPLO.situacion_es}`}>{SEGUIMIENTO_EJEMPLO.texto}</Burbuja>
        </Muestra>
      );
    case 'ficha':
      return RESENA_EJEMPLO ? (
        <Muestra titulo="Muestra: una reseña y la respuesta del agente (negocio de ejemplo)">
          <Burbuja quien={`Reseña de ${RESENA_EJEMPLO.estrellas} estrellas`}>{RESENA_EJEMPLO.resena}</Burbuja>
          <Burbuja quien="Respuesta">{RESENA_EJEMPLO.respuesta}</Burbuja>
        </Muestra>
      ) : null;
    case 'buzon': {
      const saludo = armarSaludo(BUZON_EJEMPLO).es ?? '';
      const sms = armarTexto(BUZON_EJEMPLO).es ?? '';
      return (
        <Muestra titulo="Muestra: lo que arma la herramienta para un plomero">
          <Burbuja quien="Saludo del buzón">{saludo}</Burbuja>
          {sms ? <Burbuja quien="Texto de vuelta a quien llamó">{sms}</Burbuja> : null}
        </Muestra>
      );
    }
    case 'citas':
      return (
        <Muestra titulo="Muestra: recordatorio un día antes, por texto (clínica de ejemplo)">
          <Burbuja quien="Para Ana">{armarMensaje(CITA_EJEMPLO).es ?? ''}</Burbuja>
        </Muestra>
      );
    case 'defensa':
      return <Defensa />;
    default:
      return null;
  }
}

/** El detalle de posicionamiento que vivía en su tarjeta (candado del 27-nov-2026: sin nombre, plan, clientes ni resultados). */
function Posicionamiento() {
  return (
    <>
      <ul className="grid gap-1.5">
        <Vin>SEO es Google. GEO son los asistentes de IA: ChatGPT, Claude y Gemini.</Vin>
        <Vin>
          <Link href="/kit-visibilidad-ia" className={ligaCls}>Kit de visibilidad en IA bilingüe</Link>: los archivos corregidos de tu
          sitio en español e inglés, USD 149 una vez.
        </Vin>
        <Vin>
          <Link href="/perfil-google-suspendido" className={ligaCls}>¿Google suspendió tu Perfil de Negocio?</Link> Diagnóstico gratis con
          las reglas de Google y expediente de apelación en español e inglés, USD 49 una vez.
        </Vin>
        <Vin>
          <Link href="/blog/como-aparecer-en-chatgpt-negocio" className={ligaCls}>Cómo aparecer en ChatGPT con tu negocio</Link>: Business Hub,
          Bing y Yelp, con el dato de 596 negocios hispanos.
        </Vin>
      </ul>
      <VerMasInterno titulo="La muestra del método es este mismo sitio.">
        <ul className="mt-2 grid gap-1.5 border-l border-hair pl-4">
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
      <p className="mt-6">
        <a href="mailto:victor@omona.tech" className={fondoCls}>
          Contacto: victor@omona.tech →
        </a>
      </p>
    </>
  );
}

/** Respaldo (ciberseguridad): el detalle que vivía en #defensa, con el diagnóstico de dominio y su ancla #diagnostico. */
function Defensa() {
  return (
    <>
      <FilasHoy a={AREAS_HERO[1]} />
      <ul className="mt-4 grid gap-1.5">
        <Vin>
          <Link href="/kit-anti-desvio-pagos" className={ligaCls}>Kit anti-desvío de pagos</Link>: tus registros SPF, DKIM y DMARC y
          el protocolo de llamada antes de pagar, USD 199 una vez.
        </Vin>
      </ul>
      <VerMasInterno titulo="Las 3 capas">
        <FranjasHero filas={DEFENSA_HERO} />
      </VerMasInterno>
      <FondoArea a={AREAS_HERO[1]} />
      {/* Chrome abre los <details> que lo contienen al llegar por /#diagnostico. */}
      <div className="mt-8">
        <DiagnosticoSaaS lang="es" />
      </div>
    </>
  );
}

/** 2 · Héroe: tensión → h1 de Victor (sin cambio) → la cifra con su fuente → el campo que corre el verificador ahí mismo → liga chica al método. */
export function Hero() {
  return (
    <header data-seccion="heroe" className="pb-12 pt-10 text-center sm:pb-16 sm:pt-16 lg:pt-24">
      <Wrap>
        <p className="mx-auto max-w-[36ch] text-balance text-[19px] font-semibold leading-[1.21] tracking-[0.012em] text-obsidian sm:text-[21px] sm:leading-[1.19] md:max-w-none">
          {HERO_TENSION}
        </p>
        {/* Una frase por renglón en todos los anchos: una por producto, mismo peso. Lo comparte la imagen que sale al compartir el dominio. */}
        {/* Tamaños en utilidades (no la clase .text-display de globals.css, que le gana a las variantes por ancho). */}
        <h1 className="mt-4 text-[length:clamp(28px,8.4vw,34px)] font-semibold text-obsidian sm:mt-5 sm:text-display-hero">
          {HERO_FRASES.map((f, i) => (
            <Fragment key={f}>
              {i > 0 ? ' ' : null}
              <span className="block">{f}</span>
            </Fragment>
          ))}
        </h1>
        {/* El dato propio va en texto llano bajo el titular: las cifras en tinta y 600, lo demás en gris. */}
        <p className="mx-auto mt-5 max-w-[54ch] text-pretty text-body text-stone sm:mt-6 sm:text-sub sm:leading-[1.38]">
          {HERO_DATO.texto.split(/(\d[\d.,]*(?: de cada \d+)?)/).map((s, i) =>
            i % 2 ? (
              <strong key={i} className="font-semibold text-obsidian">
                {s}
              </strong>
            ) : (
              s
            ),
          )}{' '}
          <Link href={HERO_DATO.fuente.href} className="whitespace-nowrap text-base underline decoration-1 underline-offset-[3px] transition-colors hover:text-obsidian">
            {HERO_DATO.fuente.label}
          </Link>
        </p>
        {/* Se empieza desde el héroe: el campo del verificador del proceso comercial, con el mismo botón de toda la página (ancla #verificador). */}
        <div className="mt-7 sm:mt-9">
          <DiagnosticoEmbudo lang="es" campo id="verificador" boton={BOTON} />
        </div>
        <p className="mt-3">
          <a href={HERO_LIGA.href} className="liga inline-flex min-h-[44px] items-center text-base">
            {HERO_LIGA.label} ↓
          </a>
        </p>
      </Wrap>
    </header>
  );
}

/** Abre/cierra de una pestaña: solo el galón, sin texto (cada palabra visible cuenta en el tope de la sección). */
function Galon() {
  return (
    <span aria-hidden className="ml-2 inline-block text-azul transition-transform motion-reduce:transition-none group-open/n0:rotate-90">
      ›
    </span>
  );
}

/**
 * 3 · Pestañas «Tu …»: una por tramo vivo (`TRAMOS`). Cada una es un <details name="tu"> (acordeón exclusivo, sin
 * JS, todo en el HTML del servidor): cerradas van en fila como pestañas y la abierta baja a todo lo ancho con su
 * línea, una muestra real y el mismo botón. Arriba, el zoom out (`HERO_DESC`): qué es un agente, en llano.
 */
export function Pestanas() {
  const [idea, ...resto] = HERO_DESC.split(/(?<=\.)\s+/);
  return (
    <section data-seccion="pestanas" aria-labelledby="hero-description" className="banda-bruma py-[var(--section-gap)]">
      <Wrap>
        <h2 id="hero-description" className="mx-auto max-w-[34em] text-pretty text-center text-[21px] font-semibold leading-[1.19] text-stone sm:text-[28px] sm:leading-[1.14]">
          <span className="text-obsidian">{idea}</span> {resto.join(' ')}
        </h2>
        {/* Cerradas: una fila de pestañas centrada (se parte en dos renglones si no cabe). La abierta baja a todo lo ancho. */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {TRAMOS.map((t) => (
            <details
              key={t.id}
              id={t.id}
              name="tu"
              className={`${GRUPO[0]} tarjeta-blanca w-full min-w-0 flex-none scroll-mt-20 open:order-last open:w-full sm:w-auto`}
            >
              <summary className={`${sumCls} flex items-center justify-between !rounded-[28px] px-6 py-4`}>
                <h3 className="text-body font-semibold text-obsidian">{t.tu}</h3>
                <Galon />
              </summary>
              <div className="px-6 pb-8 lg:px-8">
                <p className="max-w-[40ch] text-balance text-[24px] font-semibold leading-[1.17] text-obsidian">{t.linea}</p>
                <div className="mt-5">
                  <MuestraTramo id={t.id} />
                </div>
                <div className="mt-7 flex flex-col items-start gap-x-6 gap-y-3 sm:flex-row sm:items-center">
                  <Boton />
                  <Link href={t.href} className="liga inline-flex min-h-[44px] items-center text-body">
                    {t.pagina} →
                  </Link>
                </div>
              </div>
            </details>
          ))}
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

/** 4 · Prueba: solo lo comprobable (medición propia con liga, la cifra de Victor y el código a la vista). */
export function Prueba() {
  const filas: { cifra: string; texto: string; liga?: { href: string; label: string } }[] = [
    { cifra: '593', texto: 'negocios hispanos en EE. UU. que medimos uno por uno, en noviembre de 2026.', liga: HERO_DATO.fuente },
    { cifra: '30+', texto: 'agentes en operación diaria.' },
    { cifra: 'GitHub', texto: 'lo que construimos queda a la vista de cualquiera.', liga: { href: '/open-source', label: 'Verlo' } },
  ];
  return (
    <section data-seccion="prueba" aria-labelledby="prueba" className="py-[var(--section-gap)]">
      <Wrap>
        <h2 id="prueba" className="text-titular text-obsidian">
          {SECCIONES.prueba}
        </h2>
        <dl className="mt-8 grid divide-y divide-hair border-y border-hair md:grid-cols-3 md:divide-x md:divide-y-0">
          {filas.map((f) => (
            <div key={f.cifra} className="py-6 md:px-6 md:first:pl-0">
              <dt className="text-titular font-semibold tabular-nums text-obsidian">{f.cifra}</dt>
              <dd className="mt-2 text-pretty text-body text-charcoal">
                {f.texto}{' '}
                {f.liga ? (
                  <Link href={f.liga.href} className="liga whitespace-nowrap">
                    {f.liga.label} →
                  </Link>
                ) : null}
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

/** 5 · Para quién: los giros que ya tienen página viva. */
export function ParaQuien() {
  const giros = [
    { href: '/comercial-ia/contratistas', label: 'Contratistas', que: 'plomería, aire acondicionado, electricidad y techos' },
    { href: '/comercial-ia/seguros-e-impuestos', label: 'Agencias de seguros y oficinas de impuestos', que: '' },
  ];
  return (
    <section data-seccion="para-quien" aria-labelledby="para-quien" className="banda-bruma py-[var(--section-gap)]">
      <Wrap>
        <h2 id="para-quien" className="max-w-[24em] text-balance text-titular text-obsidian">
          {SECCIONES.paraQuien}
        </h2>
        <ul className="mt-6 grid gap-2">
          {giros.map((g) => (
            <li key={g.href} className="text-body text-charcoal">
              <Link href={g.href} className={ligaCls}>
                {g.label}
              </Link>
              {g.que ? `: ${g.que}.` : '.'}
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

/** 6 · El método en etapas: solo etapas con algo vivo, cada una ligada a lo que la opera. */
const ETAPAS: { etapa: string; que: string; href: string }[] = [
  { etapa: 'Te encuentran', que: 'en Google, en ChatGPT y en tu ficha.', href: '/verificador-visibilidad-ia' },
  { etapa: 'Te escriben', que: 'porque tienen cómo hacerlo al momento.', href: '/verificador-embudo-bilingue' },
  { etapa: 'Les contestas', que: 'en menos de un minuto, en su idioma.', href: '/comercial-ia' },
  { etapa: 'Les das seguimiento', que: 'a cotizaciones y citas, sin dejarlos en visto.', href: '/agente-seguimiento-whatsapp' },
  { etapa: 'Regresan y te recomiendan', que: 'y cada reseña recibe respuesta.', href: '/agente-ficha-google' },
];

export function Metodo() {
  return (
    <section data-seccion="metodo" aria-labelledby="metodo-h" id="metodo" className="scroll-mt-20 py-[var(--section-gap)]">
      <Wrap>
        <h2 id="metodo-h" className="text-titular text-obsidian">
          {SECCIONES.metodo}
        </h2>
        <ol className="mt-8 grid list-decimal gap-y-1 border-y border-hair py-4 pl-6 marker:font-semibold marker:text-graphite md:grid-cols-5 md:gap-x-8 md:pl-0 md:[list-style:none]">
          {ETAPAS.map((e) => (
            <li key={e.etapa} className="py-2 text-body text-charcoal md:py-3">
              <Link href={e.href} className="font-semibold text-obsidian hover:text-azul">
                {e.etapa}
              </Link>{' '}
              <span className="md:block">{e.que}</span>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <Boton />
        </div>
      </Wrap>
    </section>
  );
}

/** 7 · La idea: la forma de pensar, de `FILOSOFIA` (líneas 1 y 2), sin frases de clientes. */
export function LaIdea() {
  return (
    <section data-seccion="idea" aria-labelledby="idea" className="banda-bruma py-[var(--section-gap)]">
      <Wrap>
        <div className="mx-auto max-w-[44rem] text-center">
          <h2 id="idea" className="text-balance text-titular text-obsidian">
            {SECCIONES.idea.h}
          </h2>
          <p className="mt-4 text-pretty text-sub text-charcoal">{SECCIONES.idea.texto}</p>
          <div className="mt-8">
            <Boton />
          </div>
        </div>
      </Wrap>
    </section>
  );
}

/** 8 · Todo lo que ya funciona: rejilla de lo vivo, una línea cada cosa, con su precio a la vista. */
const GRATIS: { href: string; label: string }[] = [
  { href: '/verificador-embudo-bilingue', label: '¿Te pueden escribir?' },
  { href: '/verificador-visibilidad-ia', label: '¿Te encuentran?' },
  { href: '/generador-saludo-buzon-de-voz', label: 'Saludo de buzón' },
  { href: '/mensaje-confirmacion-cita', label: 'Recordatorio de cita' },
];
const CON_PRECIO: { href: string; label: string; precio: string }[] = [
  { href: '/agente-seguimiento-whatsapp', label: 'Agente de seguimiento', precio: 'USD 49 al mes' },
  { href: '/agente-ficha-google', label: 'Agente de tu ficha', precio: 'USD 99 al mes' },
  { href: '/kit-visibilidad-ia', label: 'Kit de visibilidad en IA', precio: 'USD 149' },
  { href: '/perfil-google-suspendido', label: 'Perfil suspendido', precio: 'USD 49' },
];
const PAGOS: { href: string; label: string }[] = [
  { href: '/verificador-dmarc-spf', label: 'Revisión de SPF y DMARC, gratis' },
  { href: '/verificador-registro-spf', label: 'Registro SPF, gratis' },
  { href: '/verificador-cabeceras-seguridad', label: 'Cabeceras de seguridad, gratis' },
  { href: '/kit-anti-desvio-pagos', label: 'Kit anti-desvío de pagos, USD 199' },
  { href: '/seguridad', label: 'Qué cubrimos' },
];

export function Todo() {
  return (
    <section data-seccion="todo" aria-labelledby="todo" className="py-[var(--section-gap)]">
      <Wrap>
        <h2 id="todo" className="scroll-mt-20 text-titular text-obsidian">
          {SECCIONES.todo}
        </h2>
        <div className="mt-8 grid gap-8 border-t border-hair pt-6 md:grid-cols-2 md:gap-12">
          <div>
            <p className="mono-label text-stone">Gratis</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {GRATIS.map((g) => (
                <li key={g.href}>
                  <Link href={g.href} className="liga text-body">
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono-label text-stone">Con precio</p>
            <ul className="mt-3 grid gap-2">
              {CON_PRECIO.map((g) => (
                <li key={g.href} className="flex flex-wrap items-baseline justify-between gap-x-4 text-body">
                  <Link href={g.href} className="liga">
                    {g.label}
                  </Link>
                  <span className="tabular-nums text-charcoal">{g.precio}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 divide-y divide-hair border-y border-hair">
          <details className={`${GRUPO[2]}`}>
            <summary className={`${sumCls} py-4 text-body font-semibold text-obsidian`}>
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
            <summary className={`${sumCls} py-4 text-body font-semibold text-obsidian`}>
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

/** 9 · Cierre: el mismo campo y el mismo botón del héroe (ancla #empieza). */
export function Cierre() {
  return (
    <section data-seccion="cierre" aria-labelledby="cierre" className="banda-bruma py-[var(--section-gap)] text-center">
      <Wrap>
        <h2 id="cierre" className="mx-auto max-w-[22em] text-balance text-titular text-obsidian">
          {SECCIONES.cierre}
        </h2>
        <div className="mt-8">
          <DiagnosticoEmbudo lang="es" campo id="empieza" boton={BOTON} />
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
      className="group flex min-h-[112px] flex-col justify-between gap-4 p-4 transition-colors hover:bg-[#f5f5f7] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-azul/30 sm:p-5"
      aria-label={`${m.nombre} (${m.dueno}): ${txt}`}
    >
      <span className="flex h-10 items-center gap-2.5 transition-[filter] group-hover:brightness-[0.25]">
        {m.logo ? (
          <img src={m.logo} alt="" aria-hidden="true" width={m.ancho} height={m.alto} style={{ height: m.alto }} className="w-auto" loading="lazy" decoding="async" />
        ) : null}
        {(m.rotulo || !m.logo) && (
          <span
            className={`whitespace-nowrap tracking-[-0.03em] text-graphite ${m.logo ? 'text-[17px] font-medium' : 'text-[19px] font-semibold'}`}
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

export function TiraMarcas() {
  return (
    <section aria-label="Trabajamos con">
      <Wrap>
        <div className="flex flex-col gap-y-2.5 py-2.5 lg:flex-row lg:items-center lg:justify-between lg:py-3">
          <p className="shrink-0 whitespace-nowrap text-base leading-6 text-graphite">Trabajamos con</p>
          {/* La altura de cada logo va en em: en pantallas chicas la fila entera baja de tamaño sin deformar ninguno.
              Celular: dos renglones (3 + 2). Tableta: un renglón. Escritorio: el <ul> se disuelve
              (`contents`) y el rótulo y los cinco logos se reparten con el mismo espacio entre todos. */}
          <ul
            data-marcas
            className="grid min-w-0 grid-cols-6 items-center gap-y-3 text-[13px] sm:flex sm:justify-between sm:text-[14px] md:text-[16px] lg:contents"
          >
            {TIRA_MARCAS.map((m, i) => (
              <li key={m.id} className={`shrink-0 ${LUGAR_TIRA[i] ?? ''}`}>
                <a
                  href={m.href}
                  className="flex items-center gap-2 whitespace-nowrap opacity-90 transition-opacity hover:opacity-100"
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
                    <span className="text-[1em] font-semibold tracking-[-0.02em] text-obsidian">{m.rotulo}</span>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </div>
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
    <p className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-body text-stone">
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
