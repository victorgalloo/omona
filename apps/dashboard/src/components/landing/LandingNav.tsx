'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Logo } from '../shared/Logo';

/**
 * La barra (DESIGN_SYSTEM.md §7). La usan la portada, el blog, /open-source,
 * /about y las páginas legales: lo que se arregle aquí se arregla en todas.
 *
 * Sistema «Contraste»: 64 px, pegada arriba, blanco pleno (sin desenfoque)
 * con un filo inferior de 1 px en tinta. Marca a la izquierda (el glyph +
 * `omona`), enlaces de 16 px en tinta y 500 (el activo subrayado; al pasar el
 * cursor, subrayado) y a la derecha una liga de texto y un solo botón lleno
 * en tinta, radio 6.
 *
 * 22-nov-2026: omona.tech es el laboratorio open source de Victor, no un
 * producto. Sin Demo, sin Aplicar, sin «Cómo trabajo». v2: + Ahora (/now).
 * 24-nov-2026: + Seguridad (/seguridad, /en/security): servicio defensivo de la empresa.
 * 7-dic-2026: + Showroom (/showroom, /en/showroom), primera. Con ella, ocho enlaces + «Agendar llamada» + el botón
 * ya no cabían en los 1184 px útiles a 1280 (≈1234 px en español): sale Ahora/Now de la barra (sigue en el pie).
 */
const LINKS = {
  es: [
    { href: '/showroom', label: 'Showroom' },
    { href: '/comercial-ia', label: 'Comercial + IA' },
    { href: '/seguridad', label: 'Seguridad IA' },
    { href: '/#verificador', label: 'Diagnóstico' },
    { href: '/open-source', label: 'Open source' },
    { href: '/blog', label: 'Notas' },
    { href: '/about', label: 'About' },
  ],
  en: [
    { href: '/en/showroom', label: 'Showroom' },
    { href: '/en/commercial-ai', label: 'Commercial + AI' },
    { href: '/en/security', label: 'AI Security' },
    { href: '/en/speed-to-lead-checker', label: 'Diagnostic' },
    { href: '/en/open-source', label: 'Open source' },
    { href: '/blog', label: 'Notes' },
    { href: '/about', label: 'About' },
  ],
};

/**
 * Portada (Hito 9, 1-dic-2026, estructura de ClickFunnels): pocas ligas y UN solo botón, el mismo de toda la
 * portada. Las demás páginas siguen con la barra completa.
 */
const LINKS_PORTADA = [
  { href: '#metodo', label: 'Cómo funciona' },
  { href: '#todo', label: 'Todo lo que ya funciona' },
  { href: '/blog', label: 'Notas' },
];
const BOTON_PORTADA = 'Investiga mi sitio gratis'; // = BOTON de lib/portada.ts

const AGENDA_MAILTO =
  'mailto:victor@omona.tech?subject=Agendar%20revisi%C3%B3n%20de%20arquitectura%20y%20agentes%20IA%20%E2%80%94%20Omona';

/** `lang="en"` solo cambia a dónde apunta Open source (páginas /about y /en/open-source). */
export function LandingNav({ lang = 'es', portada = false }: { lang?: 'es' | 'en'; portada?: boolean } = {}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || '/';
  const links = portada ? LINKS_PORTADA : LINKS[lang];
  const botonHref = portada ? '#verificador' : lang === 'en' ? '/en/speed-to-lead-checker' : '/#verificador';
  const botonTexto = portada ? BOTON_PORTADA : lang === 'en' ? 'Check your site →' : 'Mide tu negocio →';
  const activo = (href: string) => !href.includes('#') && (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <nav aria-label={lang === 'en' ? 'Main' : 'Principal'} className="sticky top-0 z-50 h-16 border-b border-obsidian bg-white">
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-4 px-6 lg:px-12">
        <div className="flex min-w-0 items-center gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-2 rounded-[6px]" aria-label={lang === 'en' ? 'Omona — home' : 'Omona — inicio'}>
            <Logo size={20} className="shrink-0 text-obsidian" />
            <span className="text-[19px] font-medium leading-[1.2] tracking-[-0.03em] text-obsidian">omona</span>
          </Link>
          {/* Siete enlaces de 16 px, una liga y una píldora de 36 px caben juntos desde xl; abajo, menú. */}
          <div className={`hidden items-center gap-1 ${portada ? 'lg:flex' : 'xl:flex'}`}>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={activo(l.href) ? 'page' : undefined}
                className={`whitespace-nowrap rounded-[6px] px-2.5 py-2 text-base font-medium text-obsidian decoration-1 underline-offset-[6px] ${
                  activo(l.href) ? 'underline' : 'hover:underline'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div className={`hidden shrink-0 items-center gap-5 ${portada ? 'lg:flex' : 'xl:flex'}`}>
          {!portada && (
            <a href={AGENDA_MAILTO} className="whitespace-nowrap rounded-[6px] py-2 text-base font-medium text-obsidian decoration-1 underline-offset-[6px] hover:underline">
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
          className={`inline-flex h-11 w-11 items-center justify-center rounded-[6px] text-obsidian transition-shadow hover:shadow-anillo motion-reduce:transition-none ${portada ? 'lg:hidden' : 'xl:hidden'}`}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={lang === 'en' ? (open ? 'Close menu' : 'Open menu') : open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div id="menu-movil" className={`border-b border-obsidian bg-white px-6 pb-6 pt-2 ${portada ? 'lg:hidden' : 'xl:hidden'}`}>
          <ul className="flex flex-col divide-y divide-hair">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={activo(l.href) ? 'page' : undefined}
                  className={`block py-3 text-body font-medium text-obsidian decoration-1 underline-offset-[6px] ${activo(l.href) ? 'underline' : 'hover:underline'}`}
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
            {!portada && (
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
