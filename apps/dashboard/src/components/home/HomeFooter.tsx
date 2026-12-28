import Link from 'next/link';
import { Logo } from '../shared/Logo';
import { IMPLEMENTAR, LEMA } from '@/lib/portada';
import { POSICIONAMIENTO } from '@/lib/servicioPosicionamiento';
import s from '../site/Lista.module.css';

/**
 * El pie (DESIGN_SYSTEM.md, sistema «Trama»). Componente de servidor: sin
 * estado. En papel, con raya superior eléctrica; un renglón por grupo de ligas
 * (rótulo «//» del grupo en mono y en eléctrico) con filetes punteados entre
 * ellos, ligas en eléctrico de 16 px. «Seguridad» va primero (12-dic-2026). Si
 * encima va una banda, el pie sigue en papel y sin raya.
 *
 * 22-nov-2026: omona.tech es el laboratorio open source de Victor Gallo, sin
 * producto. Aquí solo van el laboratorio (open source, blog, about) y los
 * perfiles de Victor. La liga a victorgallo.com es discreta: la microlínea
 * final; el rel="author" va en el recuadro de autor de cada nota.
 */
const COLUMNAS: { titulo: string; links: { href: string; label: string; ext?: boolean }[] }[] = [
  {
    // Las ligas de seguridad que vivían en «Herramientas» e «In English», con sus mismas etiquetas, más el kit.
    titulo: 'Seguridad',
    links: [
      { href: '/seguridad', label: 'Ciberseguridad e IA' },
      { href: '/kit-anti-desvio-pagos', label: 'Kit anti-desvío de pagos' },
      { href: '/verificador-dmarc-spf', label: 'Verificador SPF/DMARC' },
      { href: '/verificador-registro-spf', label: 'Verificador de registro SPF' },
      { href: '/verificador-cabeceras-seguridad', label: 'Verificador de cabeceras de seguridad' },
      { href: '/en/security', label: 'Security (EN)' },
      { href: '/en/dmarc-spf-checker', label: 'SPF/DMARC Checker (EN)' },
      { href: '/en/spf-record-checker', label: 'SPF Record Checker (EN)' },
      { href: '/en/security-headers-checker', label: 'Security Headers Checker (EN)' },
    ],
  },
  {
    titulo: 'Más servicios',
    links: [
      { href: '/servicios#ventas', label: 'Ventas' },
      { href: '/servicios#datos', label: 'Datos' },
      { href: '/servicios#marketing', label: 'Marketing' },
      { href: '/soc-2-iso-27001', label: 'SOC 2 e ISO 27001' },
    ],
  },
  {
    titulo: 'Laboratorio',
    links: [
      { href: '/open-source', label: 'Open source' },
      { href: '/en/open-source', label: 'Open source (EN)' },
      { href: '/datos', label: 'Datos MX' },
      { href: '/en/data', label: 'Datos MX (EN)' },
      { href: '/now', label: 'Ahora' },
      { href: '/conocimiento', label: 'Conocimiento' },
      { href: '/en/knowledge', label: 'Knowledge (EN)' },
      { href: '/cursos', label: 'Cursos' },
      { href: '/blog', label: 'Blog' },
      { href: '/showroom', label: 'Showroom' },
      { href: '/casos/superleads', label: 'Caso SuperLeads' },
      { href: '/about', label: 'About' },
    ],
  },
  {
    titulo: 'Herramientas',
    links: [
      { href: IMPLEMENTAR.es.href, label: IMPLEMENTAR.es.label },
      { href: POSICIONAMIENTO.es.href, label: POSICIONAMIENTO.es.label },
      { href: '/comercial-ia', label: 'Procesos comerciales + IA' },
      { href: '/comercial-ia/contratistas', label: 'Recepcionista bilingüe para contratistas' },
      { href: '/comercial-ia/seguros-e-impuestos', label: 'Recepcionista para seguros e impuestos' },
      { href: '/verificador-embudo-bilingue', label: 'Verificador de respuesta rápida' },
      { href: '/generador-saludo-buzon-de-voz', label: 'Generador de saludo de buzón' },
      { href: '/mensaje-confirmacion-cita', label: 'Recordatorio de cita' },
      { href: '/verificador-visibilidad-ia', label: 'Verificador de visibilidad en IA' },
      { href: '/blog/como-saber-si-chatgpt-recomienda-tu-negocio', label: 'Cómo saber si ChatGPT recomienda tu negocio' },
      { href: '/blog/como-aparecer-en-chatgpt-contratistas', label: 'Cómo aparecer en ChatGPT si eres contratista' },
    ],
  },
  {
    titulo: 'In English',
    links: [
      { href: IMPLEMENTAR.en.href, label: 'AI Implementation Services (EN)' },
      { href: POSICIONAMIENTO.en.href, label: 'AI SEO Agency (EN)' },
      { href: '/en/commercial-ai', label: 'Commercial + AI (EN)' },
      { href: '/en/commercial-ai/contractors', label: 'Contractor Answering Service (EN)' },
      { href: '/en/commercial-ai/insurance-agencies', label: 'Insurance Agent Answering Service (EN)' },
      { href: '/en/speed-to-lead-checker', label: 'Speed-to-Lead Checker (EN)' },
      { href: '/en/voicemail-greeting-generator', label: 'Voicemail Greeting Generator (EN)' },
      { href: '/en/appointment-reminder-template', label: 'Appointment reminders (EN)' },
      { href: '/en/ai-visibility-checker', label: 'AI Visibility Checker (EN)' },
      { href: '/blog/how-contractors-show-up-on-chatgpt', label: 'Contractor business on ChatGPT (EN)' },
      { href: '/en/showroom', label: 'Showroom (EN)' },
      { href: '/en/case-studies/superleads', label: 'SuperLeads case' },
    ],
  },
  {
    titulo: 'Victor',
    links: [
      { href: 'https://github.com/victorgalloo', label: 'GitHub', ext: true },
      { href: 'https://www.linkedin.com/in/victorgalloo/', label: 'LinkedIn', ext: true },
      { href: 'https://x.com/victorgallomx', label: 'X', ext: true },
      { href: 'https://builder.aws.com/community/@victorgalloo', label: 'AWS Builder Center', ext: true },
    ],
  },
  {
    titulo: 'Feeds',
    links: [
      { href: '/blog/rss.xml', label: 'RSS del blog' },
      { href: '/now/rss.xml', label: 'RSS de Ahora' },
      { href: '/llms.txt', label: 'llms.txt' },
      { href: '/llms-full.txt', label: 'llms-full.txt' },
    ],
  },
];

/** Una sola convención de liga en todo el pie (2-dic-2026): la `.liga` del sistema, subrayada siempre. */
function Liga({ l }: { l: { href: string; label: string; ext?: boolean } }) {
  const cls = 'liga text-base';
  return l.ext ? (
    <a href={l.href} target="_blank" rel="noopener noreferrer me" className={cls}>
      {l.label}
    </a>
  ) : (
    <Link href={l.href} className={cls}>
      {l.label}
    </Link>
  );
}

/**
 * Un grupo del pie = un renglón: el sello del grupo en mono a la izquierda y sus ligas seguidas, que se
 * acomodan solas a lo ancho. Cuatro renglones en lugar de cuatro columnas altas: el pie pesa menos que el
 * contenido y conserva todas sus ligas (son para buscadores).
 */
function Grupo({ c, sinCaso }: { c: (typeof COLUMNAS)[number]; sinCaso?: boolean }) {
  const links = sinCaso ? c.links.filter((l) => !CASO.test(l.href)) : c.links;
  return (
    <div id={c.titulo === 'In English' ? 'in-english' : undefined} className="grid gap-y-2 border-b border-dotted !border-white py-4 last:border-b-0 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-x-8">
      {/* Rótulo de un renglón (nunca se parte: «// HERRAMIENTAS» cabe en 12rem), en blanco sobre la banda negra. */}
      <p className="sello whitespace-nowrap pt-[2px] !text-[14px] !text-white">{c.titulo}</p>
      <ul className="flex flex-wrap gap-x-5 gap-y-1">
        {links.map((l) => (
          <li key={l.href}>
            <Liga l={l} />
          </li>
        ))}
      </ul>
    </div>
  );
}

// Orden de los renglones: lo que más se busca primero.
const ORDEN = ['Seguridad', 'Más servicios', 'Herramientas', 'In English', 'Laboratorio', 'Victor', 'Feeds'];
const GRUPOS = ORDEN.map((t) => COLUMNAS.find((c) => c.titulo === t)).filter((c): c is (typeof COLUMNAS)[number] => Boolean(c));

/**
 * `trasBanda`: el pie va justo debajo de una banda a todo lo ancho (el cierre de la portada). Ahí no lleva el filo
 * superior ni el margen de sección (quedaba una raya bajo la banda y ~120 px de blanco vacío): arranca con su aire.
 */
// Las páginas del curso (/cursos/*) no nombran empresas ni clientes: ahí el pie va sin las ligas al caso.
const CASO = /\/(casos|case-studies)\//;

/**
 * `sinCaso`: sin las ligas al caso de cliente (páginas del curso, que no nombran empresas ni clientes).
 * `luz`: en una página blanca, el blanco y sus líneas llegan hasta el lema; de ahí un arco de luz azul lo lleva a negro, donde van las ligas.
 */
export function HomeFooter({ trasBanda = false, sinCaso = false, luz }: { trasBanda?: boolean; sinCaso?: boolean; luz?: boolean } = {}) {
  const caja = 'mx-auto w-full max-w-[1280px] px-6 lg:px-12';
  const lema = (
    <>
        {/* El filo superior va dentro de la caja (no a sangre), como los demás filetes del pie. */}
        <div data-lema={luz || undefined} className={`flex flex-col gap-3 pt-8 sm:flex-row sm:items-baseline sm:justify-between ${trasBanda ? '' : 'border-t border-linea'}`}>
          <a href="/" className="flex w-fit items-center gap-2 rounded-[3px]" aria-label="Omona — inicio">
            <Logo size={18} className="text-white" />
            <span className="text-body font-medium text-white">omona</span>
          </a>
          <p className="max-w-[60ch] text-balance text-base font-medium text-obsidian sm:text-right">
            {/* El lema se parte solo entre sus tres frases, nunca a media frase. */}
            {LEMA.es.split(/(?<=\.)\s+/).map((f, i) => [
              i ? ' ' : null,
              <span key={i} className="whitespace-nowrap">
                {f}
              </span>,
            ])}
          </p>
        </div>
    </>
  );
  const resto = (
    <>
        {/* Raya blanca arriba y abajo; entre renglones, filete punteado. */}
        <div className="mt-6 border-y border-linea py-2">
          {GRUPOS.map((c) => (
            <Grupo key={c.titulo} c={c} sinCaso={sinCaso} />
          ))}
        </div>

        {/* El correo va aparte, no como una liga más de un grupo. */}
        <p className="mt-6 text-base text-obsidian">
          <a href="mailto:victor@omona.tech" className="liga">
            victor@omona.tech
          </a>
        </p>

        {/* Ficha en el directorio PickAnAgency (frente 4, enlaces): su liga de vuelta en el pie de la portada vuelve dofollow la que apunta a omona.tech. */}
        <p className="mt-2 text-base text-obsidian">
          Estamos en{' '}
          <a
            href="https://www.pickanagency.com/agencies/omona?ref=pa-859f84a8a0c45d615c1a33a2bb7dafb3"
            target="_blank"
            rel="noopener"
            className="liga"
          >
            Pick an Agency
          </a>
          {/* AgentLocker (frente 4, 5-dic-2026): ficha del agente de seguimiento; la liga de vuelta adelanta su aprobación a 24 h. */}
          {' '}y en{' '}
          <a
            href="https://agentlocker.ai/agent/omona-quote-follow-up-agent"
            target="_blank"
            rel="noopener"
            className="liga"
          >
            AgentLocker
          </a>
          .
        </p>

        {/* Copyright y aviso legal: metadatos, en blanco sobre la banda negra. */}
        <div className="mt-4 flex flex-col gap-2 text-base text-white sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Omona · León, México</p>
          <p className="sm:text-right">
            Logos de sus dueños; no implica patrocinio. Omona es el laboratorio de{' '}
            <a href="https://victorgallo.com" className="liga">
              Victor Gallo
            </a>
            .
          </p>
        </div>
    </>
  );
  if (luz) return (
    <footer className="mt-[var(--section-gap)] pt-4">
      <div className={caja}>{lema}</div>
      <div data-tema="negro" className={s.noche}>
        <div aria-hidden="true" data-arco="anochece" className={s.anochece} />
        <div aria-hidden="true" className={s.orilla} />
        <div className={caja}>{resto}</div>
      </div>
    </footer>
  );
  return (
    // Corrida 6 (12-dic-2026): el pie es una banda NEGRA a sangre en todo el sitio (blanco, negro y azul «brillantes»):
    // toda página cierra con contraste duro. Dentro, todo en blanco (`.panel-noche`).
    <footer className={`panel-noche pb-24 ${trasBanda ? 'pt-10' : 'mt-[var(--section-gap)] pt-4'}`}>
      <div className={caja}>
        {lema}
        {resto}
      </div>
    </footer>
  );
}
