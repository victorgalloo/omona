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
    // Se espera un momento a que siga cerca: quien pasa de largo no baja nada.
    let espera: ReturnType<typeof setTimeout> | undefined;
    const vigia = new IntersectionObserver((xs) => {
      clearTimeout(espera);
      if (!xs[xs.length - 1].isIntersecting) return;
      espera = setTimeout(() => {
        vigia.disconnect();
        import('./envivo/Globo').then((m) => setPieza(() => m.Globo), () => setFalla(true));
      }, 350);
    }, { rootMargin: '700px 0px' });
    vigia.observe(hueco.current);
    return () => { clearTimeout(espera); vigia.disconnect(); };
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
          {Pieza && !falla ? <Pieza enPortada alFallar={() => setFalla(true)} /> : (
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
