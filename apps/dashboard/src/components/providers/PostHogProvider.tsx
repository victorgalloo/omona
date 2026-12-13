'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { allowed, key, measure, origin, preference, sessionId, type Choice } from '@/lib/visitaPublica';

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;
const replay = process.env.NEXT_PUBLIC_OMONA_REPLAY === '1';
const button = 'border border-black bg-white text-black px-3 py-2 text-sm hover:underline';

export function PHProvider() {
  const path = usePathname();
  const [ready, setReady] = useState(false);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);
  const visit = useRef('');
  const stop = useRef(() => {});
  const safe = allowed(path);
  const en = path.startsWith('/en/') || path === '/about';

  useEffect(() => {
    if (!token || !/^phc_[a-zA-Z0-9_-]{25,}$/.test(token) || location.origin !== origin) return;
    function sync() {
      setChoice(preference());
      setOpen(false);
    }
    sync();
    setReady(true);
    window.addEventListener('storage', sync);
    window.addEventListener('pageshow', sync);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('pageshow', sync);
    };
  }, []);

  useEffect(() => {
    if (!ready || !safe || !token || !choice || choice === 'off') {
      visit.current = '';
      return;
    }
    const run = () => {
      visit.current ||= sessionId();
      stop.current = measure(path, token, choice, visit.current, replay);
    };
    // No contar el montaje de comprobación de React ni rutas ya sustituidas.
    const timer = setTimeout(run, 0);
    return () => { clearTimeout(timer); stop.current(); };
  }, [path, choice, ready, safe]);

  if (!ready || (!safe && path !== '/privacidad')) return null;
  function choose(next: Choice) {
    if (choice !== next || preference() !== next) {
      stop.current();
      visit.current = '';
      try { localStorage.setItem(key, next); }
      catch { setChoice('off'); setOpen(false); return; }
      setChoice(next);
    }
    setOpen(false);
  }
  return (
    <aside lang={en ? 'en' : 'es'} data-private="" aria-label={en ? 'Analytics privacy' : 'Privacidad de medición'}
      className="fixed bottom-3 left-3 z-[100] max-w-[min(32rem,calc(100vw-1.5rem))] text-black">
      {!open && (choice || !safe) ? (
        <button type="button" className={button} onClick={() => setOpen(true)}>
          {en ? 'Privacy settings' : 'Ajustes de privacidad'}
        </button>
      ) : (
        <div className="max-h-[75dvh] overflow-auto border border-black bg-white p-4 text-sm leading-relaxed shadow-lg">
          <p>{en ? 'May we use PostHog (US) to see visits, clicks, scroll depth and exits on public pages?'
            : '¿Nos permites medir visitas, clics, desplazamiento y salidas en páginas públicas con PostHog (EE. UU.)?'}
            {replay && (en ? ' Optional replay shows clicks and scrolling on a masked outline, without text, images or forms. Replay is kept for 30 days.'
              : ' La grabación opcional muestra clics y desplazamiento sobre un esquema sin textos, imágenes ni formularios. Se conserva 30 días.')}
            {en ? ' You can decline or change this anytime in Privacy settings. ' : ' Puedes rechazar o cambiar tu decisión en Ajustes de privacidad cuando quieras. '}
            <a className="underline" href={en ? '/privacidad#privacy' : '/privacidad#medicion'}>{en ? 'Details' : 'Detalles'}</a>
          </p>
          {choice && <p className="mt-2 font-semibold" aria-live="polite">
            {en ? 'Current setting: ' : 'Decisión actual: '}
            {choice === 'off' ? (en ? 'Off' : 'Desactivado') :
              choice === 'replay' && replay ? (en ? 'Analytics and recording' : 'Medición y grabación') :
                (en ? 'Analytics only' : 'Solo medición')}
          </p>}
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className={button} onClick={() => choose('off')}>{en ? 'Reject all' : 'Rechazar todo'}</button>
            <button type="button" className={button} onClick={() => choose('stats')}>{en ? 'Analytics only' : 'Solo medición'}</button>
            {replay && <button type="button" className={button} onClick={() => choose('replay')}>{en ? 'Allow analytics and recording' : 'Aceptar medición y grabación'}</button>}
          </div>
        </div>
      )}
    </aside>
  );
}
