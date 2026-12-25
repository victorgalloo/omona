'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { animarQuieto, girarAnillo } from './recorridoEntrada';
import type { Tema } from './Ritmo';
import { montarVidrio, type Caja } from './vidrioLiquido';
import s from './Portada.module.css';

/** Segundo del que sale la imagen fija de respaldo (`public/portada/base/vidrio-*.webp`): el shader arranca ahí y no salta. */
const SEGUNDO_FIJO = 14;

/**
 * La entrada son dos pantallas que suben con la página: el titular sobre vidrio líquido negro y los apoyos sobre el anillo de
 * Omona. Nada depende del scroll; mientras la página se mueve o quedan fuera de pantalla, los lienzos no se dibujan.
 */
export function Entrada({ children, apoyos, sale }: { children: ReactNode; apoyos: ReactNode; /** El tema de lo que sigue. */ sale: Tema }) {
  const primera = useRef<HTMLDivElement>(null);
  const escena = useRef<HTMLDivElement>(null);
  const cielo = useRef<HTMLCanvasElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const [e, l] = [primera.current, lienzo.current];
    const vidrio = l && montarVidrio(l);
    if (!e || !l || !vidrio) return;
    // Detrás de cada renglón (también el menú) el brillo se atenúa: el shader recibe las cajas del texto.
    const zonas = (): Caja[] => {
      const o = l.getBoundingClientRect();
      return [...document.querySelectorAll('[data-entrada] :is(a, h1, h2)')].flatMap((x) => {
        const g = document.createRange();
        g.selectNodeContents(x);
        return (x.tagName === 'H1' ? [...g.getClientRects()] : [g.getBoundingClientRect()])
          .map((c): Caja => [c.left - o.left, c.top - o.top, c.right - o.left, c.bottom - o.top]);
      });
    };
    let [t, calidad, cuenta, suma] = [SEGUNDO_FIJO, 1, 0, 0];
    const pintar = (paso: number) => {
      t += Math.min(paso, 60) / 1000;
      // Equipo lento: baja la resolución del vidrio, no los cuadros.
      if (paso < 250) { suma += paso; cuenta++; }
      if (cuenta === 30) {
        if (suma / cuenta > 42 && calidad > 0.6) { calidad *= 0.8; vidrio.medir(calidad, zonas()); }
        suma = cuenta = 0;
      }
      vidrio.pintar(t);
    };
    // Con movimiento reducido se dibuja un solo cuadro, el mismo de la imagen fija.
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches ? () => {} : animarQuieto(e, pintar);
    const talla = new ResizeObserver(() => { vidrio.medir(calidad, zonas()); vidrio.pintar(t); l.setAttribute('data-listo', ''); });
    talla.observe(l);
    e.querySelectorAll('h1').forEach((x) => talla.observe(x));
    const parar = () => {
      quieto();
      talla.disconnect();
      l.removeAttribute('data-listo'); // queda la imagen fija
    };
    l.addEventListener('webglcontextlost', parar);
    return () => { parar(); l.removeEventListener('webglcontextlost', parar); };
  }, []);

  useEffect(() => {
    if (escena.current && cielo.current) return girarAnillo(escena.current, cielo.current);
  }, []);

  return (
    <div data-tema="negro" data-sale={sale} className={s.entrada}>
      <div ref={primera} data-entrada className={s.primera}>
        <div aria-hidden="true" className={s.vidrio}><canvas ref={lienzo} /></div>
        {children}
      </div>
      <div ref={escena} className={s.escena}>
        <div aria-hidden="true" className={s.azul}><div data-aro className={s.aro} /></div>
        <canvas ref={cielo} aria-hidden="true" />
        {apoyos}
      </div>
    </div>
  );
}
