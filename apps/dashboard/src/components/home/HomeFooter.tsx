import Link from 'next/link';
import { Logo } from '../shared/Logo';

/**
 * El pie (DESIGN_SYSTEM.md §5, sistema «Papel»). Componente de servidor: sin
 * estado. Sobre el mismo papel que la página, un renglón por grupo de ligas con
 * líneas finas entre ellos, texto de 16 px.
 *
 * 22-nov-2026: omona.tech es el laboratorio open source de Victor Gallo, sin
 * producto. Aquí solo van el laboratorio (open source, blog, about) y los
 * perfiles de Victor. La liga a victorgallo.com es discreta: la microlínea
 * final; el rel="author" va en el recuadro de autor de cada nota.
 */
const COLUMNAS: { titulo: string; links: { href: string; label: string; ext?: boolean }[] }[] = [
  {
    titulo: 'Laboratorio',
    links: [
      { href: '/open-source', label: 'Open source' },
      { href: '/en/open-source', label: 'Open source (EN)' },
      { href: '/now', label: 'Ahora' },
      { href: '/conocimiento', label: 'Conocimiento' },
      { href: '/en/knowledge', label: 'Knowledge (EN)' },
      { href: '/blog', label: 'Blog' },
      { href: '/about', label: 'About' },
    ],
  },
  {
    titulo: 'Herramientas',
    links: [
      { href: '/comercial-ia', label: 'Procesos comerciales + IA' },
      { href: '/comercial-ia/contratistas', label: 'Recepcionista bilingüe para contratistas' },
      { href: '/comercial-ia/seguros-e-impuestos', label: 'Recepcionista para seguros e impuestos' },
      { href: '/verificador-embudo-bilingue', label: 'Verificador de respuesta rápida' },
      { href: '/generador-saludo-buzon-de-voz', label: 'Generador de saludo de buzón' },
      { href: '/mensaje-confirmacion-cita', label: 'Recordatorio de cita' },
      { href: '/seguridad', label: 'Ciberseguridad e IA' },
      { href: '/verificador-dmarc-spf', label: 'Verificador SPF/DMARC' },
      { href: '/verificador-registro-spf', label: 'Verificador de registro SPF' },
      { href: '/verificador-cabeceras-seguridad', label: 'Verificador de cabeceras de seguridad' },
      { href: '/verificador-visibilidad-ia', label: 'Verificador de visibilidad en IA' },
    ],
  },
  {
    titulo: 'In English',
    links: [
      { href: '/en/commercial-ai', label: 'Commercial + AI (EN)' },
      { href: '/en/commercial-ai/contractors', label: 'Contractor Answering Service (EN)' },
      { href: '/en/commercial-ai/insurance-agencies', label: 'Insurance Agent Answering Service (EN)' },
      { href: '/en/speed-to-lead-checker', label: 'Speed-to-Lead Checker (EN)' },
      { href: '/en/voicemail-greeting-generator', label: 'Voicemail Greeting Generator (EN)' },
      { href: '/en/appointment-reminder-template', label: 'Appointment reminders (EN)' },
      { href: '/en/security', label: 'Security (EN)' },
      { href: '/en/dmarc-spf-checker', label: 'SPF/DMARC Checker (EN)' },
      { href: '/en/spf-record-checker', label: 'SPF Record Checker (EN)' },
      { href: '/en/security-headers-checker', label: 'Security Headers Checker (EN)' },
      { href: '/en/ai-visibility-checker', label: 'AI Visibility Checker (EN)' },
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

function Liga({ l }: { l: { href: string; label: string; ext?: boolean } }) {
  const cls = 'text-base text-stone transition-colors hover:text-obsidian hover:underline hover:decoration-1 hover:underline-offset-[3px]';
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
function Grupo({ c }: { c: (typeof COLUMNAS)[number] }) {
  return (
    <div className="grid gap-y-2 py-4 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-x-8">
      <p className="sello sello-tenue pt-[3px]">{c.titulo}</p>
      <ul className="flex flex-wrap gap-x-5 gap-y-1">
        {c.links.map((l) => (
          <li key={l.href}>
            <Liga l={l} />
          </li>
        ))}
      </ul>
    </div>
  );
}

// Orden de los renglones: lo que más se busca primero.
const ORDEN = ['Herramientas', 'In English', 'Laboratorio', 'Victor', 'Feeds'];
const GRUPOS = ORDEN.map((t) => COLUMNAS.find((c) => c.titulo === t)).filter((c): c is (typeof COLUMNAS)[number] => Boolean(c));

export function HomeFooter() {
  return (
    <footer className="mt-[var(--section-gap)] border-t border-linea pb-24">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-12">
        <div className="flex flex-col gap-3 pt-8 sm:flex-row sm:items-baseline sm:justify-between">
          <Link href="/" className="flex w-fit items-center gap-2 rounded-[6px]" aria-label="Omona — inicio">
            <Logo size={18} className="text-obsidian" />
            <span className="text-body font-medium tracking-[-0.03em] text-obsidian">omona</span>
          </Link>
          <p className="max-w-[60ch] text-base text-stone sm:text-right">
            Agentes comerciales bilingües con IA y ciberseguridad defensiva para negocios latinos en EE. UU., más laboratorio open source.
          </p>
        </div>

        <div className="mt-6 divide-y divide-linea border-y border-linea">
          {GRUPOS.map((c) => (
            <Grupo key={c.titulo} c={c} />
          ))}
        </div>

        {/* El correo va aparte, no como una liga más de un grupo. */}
        <p className="mt-6 text-base text-charcoal">
          <a href="mailto:victor@omona.tech" className="liga">
            victor@omona.tech
          </a>
        </p>

        <div className="mt-4 flex flex-col gap-2 text-base text-graphite sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Omona · León, México</p>
          <p className="sm:text-right">
            Logos de sus dueños; no implica patrocinio. Omona es el laboratorio de{' '}
            <a href="https://victorgallo.com" className="liga">
              Victor Gallo
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
