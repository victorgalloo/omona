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
 * 64px, pegada arriba, blanca al 85 % con desenfoque de 20px y línea fina
 * abajo. Marca a la izquierda (el glyph negro + `omona`), enlaces de 16 px en
 * tinta (el activo en píldora negra) y a la derecha un ghost y un botón azul.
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
    <nav aria-label={lang === 'en' ? 'Main' : 'Principal'} className="sticky top-0 z-50 h-16 border-b border-hair bg-white/85 backdrop-blur-[20px]">
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-4 px-6 lg:px-12">
        <div className="flex min-w-0 items-center gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-2 rounded-[12px]" aria-label={lang === 'en' ? 'Omona — home' : 'Omona — inicio'}>
            <Logo size={20} className="shrink-0 text-black" />
            <span className="text-[17px] font-semibold tracking-[-0.03em] text-obsidian">omona</span>
          </Link>
          {/* Siete enlaces de 16 px y dos botones de 44 px caben juntos desde xl; abajo, menú. */}
          <div className="hidden items-center gap-0.5 xl:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={activo(l.href) ? 'page' : undefined}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-base transition-colors ${
                  activo(l.href) ? 'bg-black font-semibold text-white' : 'text-obsidian hover:bg-[#f5f5f7]'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <a href={AGENDA_MAILTO} className="btn-ghost whitespace-nowrap">
            {lang === 'en' ? 'Book review' : 'Agendar llamada'}
          </a>
          <Link href={lang === 'en' ? '/en/speed-to-lead-checker' : '/#verificador'} className="btn-fill whitespace-nowrap">
            {lang === 'en' ? 'Check your site →' : 'Mide tu negocio →'}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-obsidian hover:bg-[#f5f5f7] xl:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={lang === 'en' ? (open ? 'Close menu' : 'Open menu') : open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div id="menu-movil" className="border-b border-hair bg-white px-6 pb-6 pt-2 xl:hidden">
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
