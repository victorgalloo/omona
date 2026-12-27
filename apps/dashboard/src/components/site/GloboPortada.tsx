'use client';

import { useEffect, useRef, useState } from 'react';
import s from './GloboPortada.module.css';

/**
 * El globo de /datos/en-vivo junto al titular de la entrada. Lleva su propio rótulo porque está al lado de «Ciberseguridad»: nadie debe
 * leer sus puntos como ataques. La pieza, el mapa y los datos bajan cuando la página ya cargó y está libre, para no estorbarle al titular;
 * mientras, el hueco ya mide lo que va a medir y dibuja la orilla del planeta. Sin JavaScript, o si la pieza no baja, queda eso y la liga.
 */
export function GloboPortada() {
  const hueco = useRef<HTMLDivElement>(null);
  const [Pieza, setPieza] = useState<typeof import('./envivo/Globo').Globo | null>(null), [falla, setFalla] = useState(false);

  useEffect(() => {
    let [fuera, pedida] = [false, false], espera: ReturnType<typeof setTimeout> | undefined;
    // Quien llega por un ancla de más abajo, o pasa de largo, no baja nada.
    const vigia = new IntersectionObserver((xs) => {
      clearTimeout(espera);
      if (!xs[xs.length - 1].isIntersecting) return;
      espera = setTimeout(() => {
        vigia.disconnect();
        import('./envivo/Globo').then((m) => setPieza(() => m.Globo), () => setFalla(true));
      }, 350);
    }, { rootMargin: '400px 0px' });
    const empezar = () => { if (!fuera && hueco.current) vigia.observe(hueco.current); };
    const libre = () => {
      if (pedida) return;
      pedida = true;
      if ('requestIdleCallback' in window) requestIdleCallback(empezar, { timeout: 3000 });
      else setTimeout(empezar, 600); // Safari
    };
    const tope = setTimeout(libre, 8000); // una imagen que no termina de bajar no lo deja esperando
    if (document.readyState === 'complete') libre();
    else addEventListener('load', libre, { once: true });
    return () => { fuera = true; clearTimeout(tope); clearTimeout(espera); vigia.disconnect(); removeEventListener('load', libre); };
  }, []);

  return (
    <section id="en-vivo" aria-labelledby="en-vivo-rotulo" className={s.vivo}>
      <div data-zona className={s.rotulo}>
        <h2 id="en-vivo-rotulo">Datos MX en vivo: barcos, sismos y cámaras públicas</h2>
        <p>Son datos públicos, no ataques informáticos.</p>
      </div>
      <div ref={hueco} className={s.hueco}>
        {/* Lo que va debajo del planeta: ahí el vidrio de la entrada se atenúa (`Entrada.tsx`), también antes de que cargue. */}
        <i data-zona aria-hidden="true" className={s.bajo} />
        {Pieza && !falla ? <Pieza enPortada alFallar={() => setFalla(true)} /> : (
          <div className={s.espera}>
            <i aria-hidden="true" />
            {falla && <p>El globo no cargó. <a href="/datos/en-vivo">Ábrelo en su página</a>.</p>}
            <noscript><p>El globo necesita JavaScript.</p></noscript>
          </div>
        )}
      </div>
      <a className={s.completo} href="/datos/en-vivo">Abrir el globo completo</a>
    </section>
  );
}
