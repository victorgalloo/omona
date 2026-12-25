'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';
import type { Datos } from '@/lib/mapaMunicipal';
import base from './Portada.module.css';
import s from './MapaPortada.module.css';

type Mapa = ComponentType<{ datos: Datos; inicial: string; titular: 'h4'; enPortada: true }>;

/**
 * El mapa por municipio de /datos/mapa, dentro de la portada: se toca y se busca aquí mismo. El componente y los datos del estado bajan
 * hasta que la sección se acerca; mientras, el hueco ya mide lo que va a medir, para que nada brinque. Sin JavaScript queda la liga.
 */
export function MapaPortada() {
  const hueco = useRef<HTMLDivElement>(null);
  const [mapa, setMapa] = useState<{ Ver: Mapa; datos: Datos } | null>(null);

  useEffect(() => {
    if (!hueco.current) return;
    const vigia = new IntersectionObserver((xs) => {
      if (!xs.some((x) => x.isIntersecting)) return;
      vigia.disconnect();
      Promise.all([import('./MapaMunicipal'), import('../../../data/mapa/11.json')])
        .then(([m, d]) => setMapa({ Ver: m.MapaMunicipal, datos: d.default as unknown as Datos }))
        .catch(() => { /* queda la liga a la página completa */ });
    }, { rootMargin: '1000px 0px' });
    vigia.observe(hueco.current);
    return () => vigia.disconnect();
  }, []);

  return (
    <section id="mapa" className={s.seccion}>
      <div className={base.marco}>
        <div className={base.texto}>
          <p className={base.autor}><a href="/datos">Datos MX</a> · Mapa por municipio</p>
          <h3>Así está tu municipio</h3>
          <p>Tócalo en el mapa o búscalo por nombre. Empezamos con Guanajuato: 46 municipios.</p>
        </div>
        <div ref={hueco} className={s.hueco} data-listo={mapa ? '' : undefined}>{mapa && <mapa.Ver datos={mapa.datos} inicial="leon" titular="h4" enPortada />}</div>
        <a className={`btn-fill ${base.boton}`} href="/datos/mapa">Ver el mapa completo</a>
      </div>
    </section>
  );
}
