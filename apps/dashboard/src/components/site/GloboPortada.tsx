'use client';

import { useEffect, useRef, useState } from 'react';
import base from './Portada.module.css';
import s from './GloboPortada.module.css';

/**
 * El globo de /datos/en-vivo, dentro de la portada. La pieza, el mapa y los datos bajan hasta que la sección se acerca; mientras, el hueco
 * ya mide lo que va a medir y dibuja la orilla del planeta. Sin JavaScript, o si la pieza no baja, queda eso y la liga.
 */
export function GloboPortada() {
  const hueco = useRef<HTMLDivElement>(null);
  const [Pieza, setPieza] = useState<typeof import('./envivo/Globo').Globo | null>(null), [falla, setFalla] = useState(false);

  useEffect(() => {
    if (!hueco.current) return;
    const vigia = new IntersectionObserver((xs) => {
      if (!xs.some((x) => x.isIntersecting)) return;
      vigia.disconnect();
      import('./envivo/Globo').then((m) => setPieza(() => m.Globo), () => setFalla(true));
    }, { rootMargin: '700px 0px' });
    vigia.observe(hueco.current);
    return () => vigia.disconnect();
  }, []);

  return (
    <section id="en-vivo" className={s.seccion}>
      <div className={`${base.marco} ${s.marco}`}>
        <div className={`${base.texto} ${s.texto}`}>
          <p className={base.autor}><a href="/datos">Datos MX</a> · En vivo</p>
          <h3>El mundo, en este momento</h3>
          <p>Gira el globo y toca un punto: hay barcos, sismos y cámaras públicas.</p>
          <a className={`btn-fill ${base.boton}`} href="/datos/en-vivo">Abrir el globo completo</a>
        </div>
        <div ref={hueco} className={s.hueco}>
          {Pieza ? <Pieza enPortada /> : (
            <div className={s.espera}>
              <i aria-hidden="true" />
              {falla && <p>El globo no cargó. Ábrelo en su página.</p>}
              <noscript><p>El globo necesita JavaScript.</p></noscript>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
