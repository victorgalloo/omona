'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Logo } from '../shared/Logo';
import { OFERTA, agenda } from '@/lib/oferta';

/**
 * La barra (DESIGN_SYSTEM.md). La usan la portada, el blog, /open-source,
 * /about y las páginas legales: lo que se arregle aquí se arregla en todas.
 *
 * Sistema «Trama»: 64 px, pegada arriba, en papel (sin desenfoque) con una
 * raya inferior eléctrica de 1 px. Marca a la izquierda (el glyph + `omona`
 * en eléctrico), enlaces de 16 px en tinta y 500 (el activo subrayado en
 * eléctrico; al pasar el cursor, subrayado) y a la derecha una liga de texto
 * y un solo botón lleno en eléctrico, rectangular y en MAYÚSCULAS.
 *
 * 22-nov-2026: omona.tech es el laboratorio open source de Victor, no un
 * producto. Sin Demo, sin Aplicar, sin «Cómo trabajo». v2: + Ahora (/now).
 * 24-nov-2026: + Seguridad (/seguridad, /en/security): servicio defensivo de la empresa.
 * 7-dic-2026: + Showroom (/showroom, /en/showroom), primera. Con ella, ocho enlaces + «Agendar llamada» + el botón
 * ya no cabían en los 1184 px útiles a 1280 (≈1234 px en español): sale Ahora/Now de la barra (sigue en el pie).
 * 12-dic-2026 (sistema «Trama», giro a ciberseguridad): en TODAS las páginas «Seguridad» / «Security» es la primera
 * liga. Barra en papel con raya inferior eléctrica de 1 px; el glyph y «omona» en eléctrico. Portada: Seguridad, Qué
 * hacemos (#pasos), Todo lo que ya funciona (#todo), Notas + «Revisa mi negocio gratis» (#verificador). Demás páginas
 * en español: botón «Revisa tu negocio» → /#verificador; en inglés: «Check your business» → /en/security#diagnostico.
 */
const LINKS = {
  // 12-dic-2026 (corrida 4): el MISMO menú que la portada en todas las páginas en español; Showroom, Open source y
  // About siguen en el pie (HomeFooter).
  es: [
    { href: '/seguridad', label: 'Seguridad' },
    { href: '/#pasos', label: 'Qué hacemos' },
    { href: '/#todo', label: 'Todo lo que ya funciona' },
    { href: '/comercial-ia', label: 'Comercial + IA' },
    { href: '/blog', label: 'Notas' },
  ],
  en: [
    { href: '/en/security', label: 'Security' },
    { href: '/en/showroom', label: 'Showroom' },
    { href: '/en/commercial-ai', label: 'Commercial + AI' },
    { href: '/en/speed-to-lead-checker', label: 'Diagnostic' },
    { href: '/en/open-source', label: 'Open source' },
    { href: '/blog', label: 'Notes' },
    { href: '/about', label: 'About' },
  ],
};

/**
 * Portada (Hito 9, 1-dic-2026, estructura de ClickFunnels): pocas ligas y UN solo botón, el mismo del héroe y del
 * cierre. Las demás páginas siguen con la barra completa.
 */
const LINKS_PORTADA = LINKS.es.map((l) => (l.href.startsWith('/#') ? { ...l, href: l.href.slice(1) } : l));
const BOTON_PORTADA = 'Revisa mi negocio gratis'; // = HERO_SEG.boton de lib/portada.ts (páginas fuera de la oferta)

const AGENDA_MAILTO =
  'mailto:victor@omona.tech?subject=Agendar%20revisi%C3%B3n%20de%20arquitectura%20y%20agentes%20IA%20%E2%80%94%20Omona';

/** `lang="en"` solo cambia a dónde apunta Open source (páginas /about y /en/open-source). */
export function LandingNav({ lang = 'es', portada = false }: { lang?: 'es' | 'en'; portada?: boolean } = {}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || '/';
  const links = portada ? LINKS_PORTADA : LINKS[lang];
  // Corrida 12 (oferta para startups): en la portada y en /seguridad · /en/security el botón es el único llamado,
  // agendar la videollamada (Calendly, con el bloque «menu» en la liga). Las demás páginas siguen igual.
  const oferta = portada || pathname === '/seguridad' || pathname === '/en/security';
  const botonHref = oferta
    ? agenda(lang === 'en' ? 'menu-en' : portada ? 'menu' : 'menu-seguridad')
    : lang === 'en' ? '/en/security#diagnostico' : '/#verificador';
  const botonTexto = oferta ? OFERTA[lang].boton : lang === 'en' ? 'Check your business' : BOTON_PORTADA;
  const activo = (href: string) => !href.includes('#') && (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <nav aria-label={lang === 'en' ? 'Main' : 'Principal'} className="sticky top-0 z-50 h-16 border-b border-noche bg-paper">
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-4 px-6 lg:px-12">
        <div className="flex min-w-0 items-center gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-2 rounded-[3px]" aria-label={lang === 'en' ? 'Omona — home' : 'Omona — inicio'}>
            <Logo size={20} className="shrink-0 text-electrico" />
            <span className="text-[19px] font-medium leading-[1.2] tracking-[-0.03em] text-electrico">omona</span>
          </Link>
          {/* Los enlaces de 16 px, la liga y el botón en MAYÚSCULAS caben juntos desde xl; abajo, menú. */}
          <div className="hidden items-center gap-1 xl:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={activo(l.href) ? 'page' : undefined}
                className={`whitespace-nowrap rounded-[3px] px-2.5 py-2 text-base font-medium text-obsidian decoration-electrico decoration-1 underline-offset-[6px] ${
                  activo(l.href) ? 'underline' : 'hover:underline'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="hidden shrink-0 items-center gap-5 xl:flex">
          {lang === 'en' && !oferta && (
            <a href={AGENDA_MAILTO} className="whitespace-nowrap rounded-[3px] py-2 text-base font-medium text-obsidian decoration-electrico decoration-1 underline-offset-[6px] hover:underline">
              {lang === 'en' ? 'Book review' : 'Agendar llamada'}
            </a>
          )}
          <Link href={botonHref} className="btn-fill btn-chico whitespace-nowrap">
            {botonTexto}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] text-electrico transition-shadow hover:shadow-anillo motion-reduce:transition-none xl:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={lang === 'en' ? (open ? 'Close menu' : 'Open menu') : open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div id="menu-movil" className="border-b border-linea bg-paper px-6 pb-6 pt-2 xl:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href} className="border-b border-dotted border-linea last:border-b-0">
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={activo(l.href) ? 'page' : undefined}
                  className={`block py-3 text-body font-medium text-obsidian decoration-electrico decoration-1 underline-offset-[6px] ${activo(l.href) ? 'underline' : 'hover:underline'}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2">
            <Link href={botonHref} onClick={() => setOpen(false)} className="btn-fill w-full">
              {botonTexto}
            </Link>
            {lang === 'en' && !oferta && (
              <a href={AGENDA_MAILTO} className="btn-ghost w-full">
                {lang === 'en' ? 'Book review' : 'Agendar llamada'}
              </a>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
