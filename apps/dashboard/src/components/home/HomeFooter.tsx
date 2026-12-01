import Link from 'next/link';
import { Logo } from '../shared/Logo';

/**
 * El pie (DESIGN_SYSTEM.md §5). Componente de servidor: sin estado. Banda de
 * bruma a todo lo ancho, líneas finas entre sus tres pisos, texto de 16 px.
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
    titulo: 'Áreas',
    links: [
      { href: '/comercial-ia', label: 'Procesos comerciales + IA' },
      { href: '/en/commercial-ai', label: 'Commercial + AI (EN)' },
      { href: '/comercial-ia/contratistas', label: 'Recepcionista bilingüe para contratistas' },
      { href: '/en/commercial-ai/contractors', label: 'Contractor Answering Service (EN)' },
      { href: '/comercial-ia/seguros-e-impuestos', label: 'Recepcionista para seguros e impuestos' },
      { href: '/en/commercial-ai/insurance-agencies', label: 'Insurance Agent Answering Service (EN)' },
      { href: '/verificador-embudo-bilingue', label: 'Verificador de respuesta rápida' },
      { href: '/en/speed-to-lead-checker', label: 'Speed-to-Lead Checker (EN)' },
      { href: '/generador-saludo-buzon-de-voz', label: 'Generador de saludo de buzón' },
      { href: '/en/voicemail-greeting-generator', label: 'Voicemail Greeting Generator (EN)' },
      { href: '/mensaje-confirmacion-cita', label: 'Recordatorio de cita' },
      { href: '/en/appointment-reminder-template', label: 'Appointment reminders (EN)' },
      { href: '/seguridad', label: 'Ciberseguridad e IA' },
      { href: '/en/security', label: 'Security (EN)' },
      { href: '/verificador-dmarc-spf', label: 'Verificador SPF/DMARC' },
      { href: '/en/dmarc-spf-checker', label: 'SPF/DMARC Checker (EN)' },
      { href: '/verificador-registro-spf', label: 'Verificador de registro SPF' },
      { href: '/en/spf-record-checker', label: 'SPF Record Checker (EN)' },
      { href: '/verificador-cabeceras-seguridad', label: 'Verificador de cabeceras de seguridad' },
      { href: '/en/security-headers-checker', label: 'Security Headers Checker (EN)' },
      { href: '/verificador-visibilidad-ia', label: 'Verificador de visibilidad en IA' },
      { href: '/en/ai-visibility-checker', label: 'AI Visibility Checker (EN)' },
      { href: 'mailto:victor@omona.tech', label: 'victor@omona.tech' },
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
  const cls = 'text-base text-stone transition-colors hover:text-obsidian hover:underline hover:underline-offset-[3px]';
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

function Columna({ c }: { c: (typeof COLUMNAS)[number] }) {
  return (
    <div>
      <p className="mb-3 text-base font-semibold text-obsidian">{c.titulo}</p>
      <ul className="space-y-2">
        {c.links.map((l) => (
          <li key={l.href}>
            <Liga l={l} />
          </li>
        ))}
      </ul>
    </div>
  );
}

// «Áreas» es la columna larga (19 ligas): va en su propia fila, repartida en
// columnas de texto, para que las ligas no se partan en dos renglones.
const CORTAS = COLUMNAS.filter((c) => c.titulo !== 'Áreas');
const AREAS = COLUMNAS.find((c) => c.titulo === 'Áreas');

export function HomeFooter() {
  return (
    <footer className="banda-bruma mt-[var(--section-gap)] pb-24">
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-12">
        <div className="pt-12">
          {/* Misma retícula de tres columnas que «Áreas», para que los dos pisos caigan en los mismos ejes. */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-3">
            <div className="col-span-2 lg:col-span-1">
              <Link href="/" className="flex w-fit items-center gap-2 rounded-[12px]" aria-label="Omona — inicio">
                <Logo size={18} className="text-obsidian" />
                <span className="text-body font-semibold tracking-[-0.03em] text-obsidian">omona</span>
              </Link>
              <p className="mt-3 max-w-[38ch] text-base text-stone">
                Agentes comerciales bilingües con IA y ciberseguridad defensiva para negocios latinos en EE. UU., más laboratorio open source.
              </p>
            </div>
            <Columna c={CORTAS[0]} />
            <div className="flex flex-col gap-8">
              {CORTAS.slice(1).map((c) => (
                <Columna key={c.titulo} c={c} />
              ))}
            </div>
          </div>

          {AREAS && (
            <div className="mt-8 border-t border-hair pt-6">
              <p className="mb-3 text-base font-semibold text-obsidian">{AREAS.titulo}</p>
              <ul className="gap-x-8 sm:columns-2 lg:columns-3">
                {AREAS.links.map((l) => (
                  <li key={l.href} className="mb-2 break-inside-avoid">
                    <Liga l={l} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 flex flex-col gap-2 border-t border-hair pt-6 text-base text-graphite sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Omona · León, México</p>
            <p className="sm:text-right lg:whitespace-nowrap">
              Logos de sus dueños; no implica patrocinio. Omona es el laboratorio de{' '}
              <a href="https://victorgallo.com" className="liga">
                Victor Gallo
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
