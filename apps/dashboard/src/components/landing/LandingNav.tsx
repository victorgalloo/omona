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
 * 52px, pegada arriba, blanca al 80 % con desenfoque de 20px y un filo de
 * 1 px abajo. Marca a la izquierda (el glyph + `omona`), enlaces de 16 px en
 * tinta tenue (el activo en tinta plena y 600, sin caja) y a la derecha una
 * liga de texto y una sola píldora azul compacta.
 *
 * 22-nov-2026: omona.tech es el laboratorio open source de Victor, no un
 * producto. Sin Demo, sin Aplicar, sin «Cómo trabajo». v2: + Ahora (/now).
 * 24-nov-2026: + Seguridad (/seguridad, /en/security): servicio defensivo de la empresa.
 */
const LINKS = {
  es: [
    { href: '/comercial-ia', label: 'Comercial + IA' },
    { href: '/seguridad', label: 'Seguridad IA' },
    { href: '/#verificador', label: 'Diagnóstico' },
    { href: '/open-source', label: 'Open source' },
    { href: '/blog', label: 'Notas' },
    { href: '/now', label: 'Ahora' },
    { href: '/about', label: 'About' },
  ],
  en: [
    { href: '/en/commercial-ai', label: 'Commercial + AI' },
    { href: '/en/security', label: 'AI Security' },
    { href: '/en/speed-to-lead-checker', label: 'Diagnostic' },
    { href: '/en/open-source', label: 'Open source' },
    { href: '/blog', label: 'Notes' },
    { href: '/now', label: 'Now' },
    { href: '/about', label: 'About' },
  ],
};

const AGENDA_MAILTO =
  'mailto:victor@omona.tech?subject=Agendar%20revisi%C3%B3n%20de%20arquitectura%20y%20agentes%20IA%20%E2%80%94%20Omona';

/** `lang="en"` solo cambia a dónde apunta Open source (páginas /about y /en/open-source). */
export function LandingNav({ lang = 'es' }: { lang?: 'es' | 'en' } = {}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || '/';
  const links = LINKS[lang];
  const activo = (href: string) => !href.includes('#') && (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <nav aria-label={lang === 'en' ? 'Main' : 'Principal'} className="sticky top-0 z-50 h-[52px] border-b border-control bg-white/80 backdrop-blur-[20px] backdrop-saturate-[1.8]">
      <div className="mx-auto flex h-[52px] w-full max-w-[1280px] items-center justify-between gap-4 px-6 lg:px-12">
        <div className="flex min-w-0 items-center gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-2 rounded-[12px]" aria-label={lang === 'en' ? 'Omona — home' : 'Omona — inicio'}>
            <Logo size={20} className="shrink-0 text-obsidian" />
            <span className="text-[19px] font-semibold leading-[1.21] tracking-[0.012em] text-obsidian">omona</span>
          </Link>
          {/* Siete enlaces de 16 px, una liga y una píldora de 36 px caben juntos desde xl; abajo, menú. */}
          <div className="hidden items-center gap-1 xl:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={activo(l.href) ? 'page' : undefined}
                className={`whitespace-nowrap rounded-[10px] px-2.5 py-2 text-base transition-colors ${
                  activo(l.href) ? 'font-semibold text-obsidian' : 'text-obsidian/80 hover:text-obsidian'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="hidden shrink-0 items-center gap-5 xl:flex">
          <a href={AGENDA_MAILTO} className="whitespace-nowrap rounded-[10px] py-2 text-base text-obsidian/80 transition-colors hover:text-obsidian">
            {lang === 'en' ? 'Book review' : 'Agendar llamada'}
          </a>
          <Link href={lang === 'en' ? '/en/speed-to-lead-checker' : '/#verificador'} className="btn-fill btn-chico whitespace-nowrap">
            {lang === 'en' ? 'Check your site →' : 'Mide tu negocio →'}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-obsidian hover:bg-bruma xl:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={lang === 'en' ? (open ? 'Close menu' : 'Open menu') : open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div id="menu-movil" className="border-b border-control bg-escarcha px-6 pb-6 pt-2 xl:hidden">
          <ul className="flex flex-col divide-y divide-hair">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={activo(l.href) ? 'page' : undefined}
                  className={`block py-3 text-body ${activo(l.href) ? 'font-semibold text-obsidian' : 'text-obsidian hover:text-azul'}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2">
            <Link
              href={lang === 'en' ? '/en/speed-to-lead-checker' : '/#verificador'}
              onClick={() => setOpen(false)}
              className="btn-fill w-full"
            >
              {lang === 'en' ? 'Check your site →' : 'Mide tu negocio →'}
            </Link>
            <a href={AGENDA_MAILTO} className="btn-ghost w-full">
              {lang === 'en' ? 'Book review' : 'Agendar llamada'}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
