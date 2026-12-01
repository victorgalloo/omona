/**
 * La portada: el laboratorio open source de Victor Gallo (DESIGN_SYSTEM.md).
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
import { HERO_DATO, HERO_DESC, HERO_FRASES, HERO_TENSION, producto, rotuloProducto, type ProductoId } from '@/lib/portada';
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

/** Tramos del proceso comercial con página o herramienta viva (eje, 30-nov-2026). */
const TRAMOS: { href: string; label: string; que: string }[] = [
  { href: '/verificador-visibilidad-ia', label: 'Posicionamiento', que: 'que te encuentren en Google y en ChatGPT, Claude y Gemini' },
  { href: '/comercial-ia', label: 'Primera respuesta', que: 'en menos de 60 segundos, en el idioma de tu cliente' },
  { href: '/agente-seguimiento-whatsapp', label: 'Seguimiento por WhatsApp', que: 'cada mañana, a quién le toca y su mensaje ya escrito, para que no te dejen en visto' },
  { href: '/agente-ficha-google', label: 'Ficha de Google', que: 'un agente publica cada semana y contesta cada reseña en su idioma' },
  { href: '/generador-saludo-buzon-de-voz', label: 'Buzón y llamada perdida', que: 'saludo bilingüe y SMS de vuelta cuando no contestas' },
  { href: '/mensaje-confirmacion-cita', label: 'Recordatorios de cita', que: 'confirmación y recordatorio listos para mandar, para que sí lleguen' },
  { href: '/blog/traspaso-ia-a-vendedor-humano-candados-precios', label: 'Seguimiento y traspaso', que: 'a tu vendedor con resumen y sin precios inventados' },
  { href: '/comercial-ia/contratistas', label: 'Por giro', que: 'contratistas: plomería, HVAC, electricidad, techos' },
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

/**
 * Tarjeta de producto: blanca sobre la banda de bruma, radio 28, sin borde ni
 * sombra. Promesa + nombre, la línea en <h2> y «Ver más ›» al pie. Es un
 * <details name="producto"> (acordeón exclusivo): en escritorio las tres van
 * en fila y la abierta baja a todo lo ancho.
 */
function Producto({ id, children }: { id: ProductoId; children: React.ReactNode }) {
  const p = producto(id);
  return (
    <details
      id={id}
      name="producto"
      className={`${GRUPO[0]} tarjeta-blanca min-w-0 scroll-mt-20 lg:flex-1 lg:basis-[300px] lg:open:order-last lg:open:basis-full`}
    >
      {/* El <h2> lleva solo la línea (titular limpio para buscadores y lectores de pantalla); «Ver más» va de hermano. */}
      {/* Cerrada, el resumen llena la tarjeta (las tres miden lo mismo) y «Ver más» queda al pie. */}
      <summary className={`${sumCls} flex flex-col !rounded-[28px] p-7 lg:h-full lg:p-8 lg:group-open/n0:h-auto`}>
        <span className="block text-body font-semibold text-obsidian">{p.promesa}</span>
        <span className="mono-label mt-0.5 block text-stone">{p.nombre}</span>
        <h2 className="mt-4 block text-balance text-[24px] font-semibold leading-[1.17] text-obsidian">{p.linea}</h2>
        <span className="-ml-3 mt-auto block pt-5">
          <VerMas nivel={0} />
        </span>
      </summary>
      <div className="px-7 pb-8 lg:px-8">{children}</div>
    </details>
  );
}

/**
 * Los tres productos, después del verificador, en una banda de bruma: el zoom
 * out (HERO_DESC) como titular de la banda, con su primera frase en tinta y el
 * resto en gris, y una tarjeta blanca por producto.
 */
export function Productos() {
  const [idea, ...resto] = HERO_DESC.split(/(?<=\.)\s+/);
  return (
    <section className="banda-bruma py-[var(--section-gap)]">
      <Wrap>
        <p id="hero-description" className="mx-auto max-w-[34em] text-pretty text-center text-[21px] font-semibold leading-[1.19] text-stone sm:text-[28px] sm:leading-[1.14]">
          <span className="text-obsidian">{idea}</span> {resto.join(' ')}
        </p>
        <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:flex-wrap">
      <Producto id="agentes">
        <FilasHoy a={AREAS_HERO[0]} />
        {/* Hito 6 (30-nov-2026): solo los tramos del proceso que ya tienen página o herramienta viva. Recordatorios de cita, prospección y contenido entran cuando se publiquen. */}
        <p className="mono-label mt-6 text-stone">Los tramos que ya operan</p>
        <ul className="mt-2 grid gap-1.5">
          {TRAMOS.map((t) => (
            <Vin key={t.href}>
              <Link href={t.href} className={ligaCls}>
                {t.label}
              </Link>
              : {t.que}
            </Vin>
          ))}
        </ul>
        <VerMasInterno titulo="Los 5 pasos">
          <FranjasHero filas={FLUJO_HERO} />
        </VerMasInterno>
        <FondoArea a={AREAS_HERO[0]} />
      </Producto>

      <Producto id="posicionamiento">
        {/* Candado (encargo 27-nov-2026): sin nombre, precio, plan, clientes, resultados, cifras ni plazos. */}
        <ul className="grid gap-1.5">
          <Vin>Un producto con agente: que tu negocio aparezca cuando alguien pregunta.</Vin>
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
          <li>
            <details className={GRUPO[1]}>
              <summary className={`${sumCls} text-pretty text-body text-charcoal`}>
                <span aria-hidden className="mr-2 text-graphite">
                  –
                </span>
                La muestra del método es este mismo sitio.
                <VerMas nivel={1} />
              </summary>
              <ul className="mt-2 grid gap-1.5 border-l border-hair pl-4">
                <Vin>
                  <a href="/llms.txt" className={ligaCls}>llms.txt</a> y <a href="/llms-full.txt" className={ligaCls}>llms-full.txt</a>: el sitio
                  explicado para modelos de IA.
                </Vin>
                <Vin>
                  Verificadores gratuitos que contestan una pregunta real:{' '}
                  <Link href="/verificador-visibilidad-ia" className={ligaCls}>visibilidad en Google y asistentes de IA</Link>,{' '}
                  <Link href="/verificador-embudo-bilingue" className={ligaCls}>respuesta rápida</Link>,{' '}
                  <Link href="/generador-saludo-buzon-de-voz" className={ligaCls}>saludo de buzón bilingüe</Link>,{' '}
                  <Link href="/verificador-dmarc-spf" className={ligaCls}>SPF/DMARC</Link>,{' '}
                  <Link href="/verificador-registro-spf" className={ligaCls}>registro SPF</Link> y{' '}
                  <Link href="/verificador-cabeceras-seguridad" className={ligaCls}>cabeceras de seguridad</Link>.
                </Vin>
                <Vin>
                  <Link href="/blog" className={ligaCls}>Notas con medición propia</Link>.
                </Vin>
                <Vin>
                  <Link href="/conocimiento" className={ligaCls}>Base de conocimiento</Link>: una línea por idea.
                </Vin>
              </ul>
            </details>
          </li>
        </ul>
        <p className="mt-6">
          <a href="mailto:victor@omona.tech" className={fondoCls}>
            Contacto: victor@omona.tech →
          </a>
        </p>
      </Producto>

      <Producto id="defensa">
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
        {/* Hito 6: el diagnóstico de dominio vive aquí, con su ancla #diagnostico (id de su <section>); Chrome abre el <details> al llegar por /#diagnostico. */}
        <div className="mt-8">
          <DiagnosticoSaaS lang="es" />
        </div>
      </Producto>
        </div>
      </Wrap>
    </section>
  );
}

// Orden del pitch: tensión → titular (el resultado) → dato propio → un botón →
// verlo (el verificador, justo debajo y sin caja) → zoom out y productos (banda
// de bruma). Todo centrado sobre blanco: el titular es lo único grande de la
// pantalla. El texto vive en lib/portada.ts.
export function Hero() {
  return (
    <header className="pb-12 pt-10 text-center sm:pb-16 sm:pt-16 lg:pt-24">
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
          )}
        </p>
        <p className="mt-3 text-base text-stone">
          <Link href={HERO_DATO.fuente.href} className="underline decoration-1 underline-offset-[3px] transition-colors hover:text-obsidian">
            {HERO_DATO.fuente.label}
          </Link>
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-x-7 gap-y-3 sm:mt-8 sm:flex-row">
          <a href="#verificador" className="btn-fill w-full sm:w-auto">
            Mide tu negocio gratis
          </a>
          <Link href="/comercial-ia" className="liga inline-flex min-h-[44px] items-center text-body">
            Ver cómo funciona →
          </Link>
        </div>
      </Wrap>
    </header>
  );
}

/** Lo que se ve y se usa después del héroe: el verificador del proceso comercial (ancla #verificador), centrado sobre blanco y sin tarjeta que lo encierre. */
export function Diagnostico() {
  return (
    <section className="pb-[var(--section-gap)] pt-4 sm:pt-8">
      <Wrap>
        <div className="mx-auto max-w-[860px]">
          <DiagnosticoEmbudo lang="es" compacto />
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

export function LoDemas() {
  const nNotas = getNotas().length;
  const ideas = ideasBoveda();
  return (
    <section aria-labelledby="lo-demas" className="pb-2 pt-[var(--section-gap)]">
      <Wrap>
        <p id="lo-demas" className="text-titular text-obsidian">
          Para saber más
        </p>
        <div className="mt-8 divide-y divide-hair border-y border-hair">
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
      </Wrap>
    </section>
  );
}
