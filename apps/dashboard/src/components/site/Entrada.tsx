'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { montarVidrio, type Caja } from './vidrioLiquido';
import s from './Portada.module.css';

/** Segundo del que sale la imagen fija de respaldo (`public/portada/base/vidrio-*.webp`): el shader arranca ahí y no salta. */
const SEGUNDO_FIJO = 14;

/** La entrada: vidrio líquido negro a pantalla completa y el texto en su zona oscura. Fuera de pantalla no se dibuja. */
export function Entrada({ children }: { children: ReactNode }) {
  const escena = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const [e, l] = [escena.current, lienzo.current];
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
    let [cuadro, t, antes, calidad, cuenta, suma] = [0, SEGUNDO_FIJO, 0, 1, 0, 0];
    const pintar = (ahora: number) => {
      const paso = antes ? ahora - antes : 0;
      antes = ahora;
      t += Math.min(paso, 50) / 1000;
      // Equipo lento: baja la resolución del vidrio, no los cuadros.
      if (paso && paso < 250) { suma += paso; cuenta++; }
      if (cuenta === 45) {
        if (suma / cuenta > 26 && calidad > 0.6) { calidad *= 0.8; vidrio.medir(calidad, zonas()); }
        suma = cuenta = 0;
      }
      vidrio.pintar(t);
      cuadro = requestAnimationFrame(pintar);
    };
    const vigia = new IntersectionObserver(([x]) => {
      cancelAnimationFrame(cuadro);
      antes = 0;
      if (x.isIntersecting) cuadro = requestAnimationFrame(pintar);
    });
    // Con movimiento reducido se dibuja un solo cuadro, el mismo de la imagen fija.
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) vigia.observe(e);
    const talla = new ResizeObserver(() => { vidrio.medir(calidad, zonas()); vidrio.pintar(t); l.setAttribute('data-listo', ''); });
    talla.observe(l);
    e.querySelectorAll('h1').forEach((x) => talla.observe(x));
    const parar = () => {
      cancelAnimationFrame(cuadro);
      vigia.disconnect();
      talla.disconnect();
      l.removeAttribute('data-listo'); // queda la imagen fija
    };
    l.addEventListener('webglcontextlost', parar);
    return () => { parar(); l.removeEventListener('webglcontextlost', parar); };
  }, []);

  return (
    <div ref={escena} data-entrada className={s.entrada}>
      <div aria-hidden="true" className={s.vidrio}><canvas ref={lienzo} /></div>
      {children}
    </div>
  );
}
