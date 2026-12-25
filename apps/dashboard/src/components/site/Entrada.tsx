'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { seguirScroll } from './recorridoEntrada';
import type { Tema } from './Ritmo';
import { montarVidrio, type Caja } from './vidrioLiquido';
import s from './Portada.module.css';

/** Segundo del que sale la imagen fija de respaldo (`public/portada/base/vidrio-*.webp`): el shader arranca ahí y no salta. */
const SEGUNDO_FIJO = 14;

/**
 * La entrada en dos momentos y una sola escena: el titular sobre vidrio líquido negro y, al bajar, los apoyos sobre el
 * anillo de Omona en vidrio azul
 * (`recorridoEntrada.ts`). Fuera de pantalla no se dibuja.
 */
export function Entrada({ children, apoyos, sale }: { children: ReactNode; apoyos: ReactNode; /** El tema de lo que sigue. */ sale: Tema }) {
  const entrada = useRef<HTMLDivElement>(null);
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
      if (!entrada.current?.hasAttribute('data-sin-vidrio')) vidrio.pintar(t);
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

  useEffect(() => {
    if (entrada.current && escena.current && cielo.current) return seguirScroll(entrada.current, escena.current, cielo.current, sale);
  }, [sale]);

  return (
    <div ref={entrada} data-tema="negro" data-sale={sale} className={s.entrada}>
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
