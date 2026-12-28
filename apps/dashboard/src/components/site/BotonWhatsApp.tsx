'use client';

import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import { esIngles, whatsappHref } from '@/lib/whatsapp';
import { VidrioFlotante } from './Flotante';
import f from './Flotante.module.css';

// Botón flotante de WhatsApp en todo el sitio público (Victor, 30-nov-2026).
// Abre el chat con su número y un saludo que dice desde qué página llegan, la
// misma práctica que recomienda el verificador de embudo. El número y el
// destino viven en `lib/whatsapp.ts` (la portada los usa desde el servidor).
// Es de vidrio, como el menú (Fer, 28-dic-2026): `Flotante.module.css`. Conserva la clase `fixed`: con
// `a.fixed[data-evento=whatsapp]` lo esconden las páginas con mapa, globo o tabla.

// El panel (login, inbox, leads…) queda fuera: ahí el botón estorba a quien
// opera y ya existe su propio contacto de soporte.
const PRIVADAS = [
  '/login', '/signup', '/forgot-password', '/auth', '/onboarding', '/admin',
  '/analytics', '/broadcast', '/calendar', '/handoff', '/inbox', '/leads',
  '/settings', '/tasks', '/test',
];

const esPrivada = (ruta: string) => PRIVADAS.some((p) => ruta === p || ruta.startsWith(`${p}/`));

export function BotonWhatsApp() {
  const pathname = usePathname() || '/';
  const boton = useRef<HTMLAnchorElement>(null);
  if (pathname === '/' || esPrivada(pathname)) return null;

  const en = esIngles(pathname);
  const rotulo = en ? 'Chat on WhatsApp' : 'Escríbeme por WhatsApp';

  return (
    <a
      href={whatsappHref(pathname)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={rotulo}
      data-evento="whatsapp"
      data-tema={/^\/blog(\/|$)/.test(pathname) ? 'blanco' : undefined} // el blog abre en blanco; luego lo dice `VidrioFlotante`
      ref={boton}
      className={`fixed ${f.flotante}`}
    >
      <VidrioFlotante de={boton} />
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
        <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.03c0-5.2 4.23-9.42 9.43-9.42 2.52 0 4.88.98 6.66 2.76a9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.23 9.43-9.42 9.44zm8.02-17.46A11.27 11.27 0 0 0 12.05.75C5.8.75.72 5.83.72 12.07c0 2 .52 3.94 1.51 5.66L.62 23.6l6.01-1.58a11.3 11.3 0 0 0 5.41 1.38h.01c6.24 0 11.32-5.08 11.33-11.32 0-3.03-1.18-5.87-3.31-8.01z" />
      </svg>
      <span className={f.palabra}>WhatsApp</span>
    </a>
  );
}
