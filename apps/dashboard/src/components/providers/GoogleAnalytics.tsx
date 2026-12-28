'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Google Analytics 4 (propiedad «omona.tech», flujo «omona.tech web»). El ID de
// medición es público: viaja en el HTML de cualquier sitio que use GA.
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-YSX0GFQS97';

// Solo se mide el sitio público. El panel (login, inbox, leads…) queda fuera:
// lo que pasa ahí dentro no es tráfico de marketing ni debe salir a terceros.
const PRIVADAS = [
  '/login', '/signup', '/forgot-password', '/auth', '/onboarding', '/admin',
  '/analytics', '/broadcast', '/calendar', '/handoff', '/inbox', '/leads',
  '/settings', '/tasks', '/test',
];

const esPrivada = (ruta: string) => PRIVADAS.some((p) => ruta === p || ruta.startsWith(`${p}/`));

// Medición de valor (frente 7): GA solo veía vistas de página. La medición
// mejorada nunca dispara `form_submit` porque los formularios de React no
// recargan la página. Aquí se escucha la respuesta de las rutas propias:
//   - verificadores (/api/embudo, /api/visibilidad, …) y `tipo: 'uso'` → `tool_use`
//   - solicitudes de producto (`tipo: 'solicitud'`) → `generate_lead`
// Los dos son eventos clave en GA. Solo viaja el nombre de la herramienta o del
// producto: nunca el dominio, el correo ni lo que escribió la persona.
// `?prueba=1` y los correos de prueba (@resend.dev) no se miden.
const HERRAMIENTAS = ['embudo', 'visibilidad', 'cabeceras', 'spf', 'diagnostico'];

type Gtag = (...args: unknown[]) => void;

function medirRespuesta(input: RequestInfo | URL, init: RequestInit | undefined, ok: boolean) {
  if (!ok || (init?.method || 'GET').toUpperCase() !== 'POST') return;
  if (/[?&]prueba=1\b/.test(window.location.search)) return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag !== 'function') return;
  const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
  const destino = new URL(url, window.location.origin);
  if (destino.origin !== window.location.origin) return;
  const m = destino.pathname.match(/^\/api\/([a-z-]+)\/?$/);
  if (!m) return;
  if (HERRAMIENTAS.includes(m[1])) {
    gtag('event', 'tool_use', { herramienta: m[1] });
    return;
  }
  if (m[1] !== 'interes' || typeof init?.body !== 'string') return;
  let cuerpo: { tipo?: string; producto?: string; correo?: string };
  try { cuerpo = JSON.parse(init.body); } catch { return; }
  if (cuerpo.correo && /@resend\.dev$/i.test(cuerpo.correo)) return;
  const producto = String(cuerpo.producto || '').slice(0, 20);
  if (cuerpo.tipo === 'uso') gtag('event', 'tool_use', { herramienta: producto });
  else if (cuerpo.tipo === 'solicitud') gtag('event', 'generate_lead', { producto });
}

function useMedirHerramientas(activo: boolean) {
  useEffect(() => {
    if (!activo) return;
    const w = window as unknown as { __omonaMedido?: boolean };
    if (w.__omonaMedido) return;
    w.__omonaMedido = true;
    const original = window.fetch.bind(window);
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const respuesta = await original(input, init);
      try { medirRespuesta(input, init, respuesta.ok); } catch { /* medir nunca rompe la página */ }
      return respuesta;
    };
  }, [activo]);
}

export function GoogleAnalytics() {
  const pathname = usePathname() || '/';
  const privada = esPrivada(pathname);
  useMedirHerramientas(!!GA_ID && !privada);

  // Interruptor oficial de GA (`ga-disable-<ID>`). Se fija durante el render,
  // antes de que Next escriba la nueva URL en el historial, para que la vista
  // de página automática de una ruta privada nunca llegue a enviarse.
  if (typeof window !== 'undefined') {
    (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = privada;
  }

  if (!GA_ID || privada) return null;

  return (
    <>
      {/* Al final de la carga: con `afterInteractive`, Next lo pedía por adelantado y le quitaba tiempo al titular. */}
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { allow_google_signals: false, allow_ad_personalization_signals: false });`}
      </Script>
    </>
  );
}
