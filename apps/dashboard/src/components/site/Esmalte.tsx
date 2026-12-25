'use client';

import { useEffect, useRef } from 'react';
import { montarEsmalte } from './esmalteBlanco';
import s from './Portada.module.css';

/** Segundo del que sale la imagen fija (`public/portada/base/esmalte-*.webp`): el shader arranca ahí. */
const SEGUNDO_FIJO = 14;
const recta = (a: number, b: number, x: number) => Math.min(1, Math.max(0, (x - a) / (b - a)));

/**
 * El fondo de un bloque blanco: un lienzo del alto de la pantalla que acompaña al scroll dentro del bloque. Sin WebGL, sin
 * JavaScript o con movimiento reducido queda la imagen fija y los cambios de tema son un corte limpio. `une`: arriba llega de
 * la escena de los apoyos, ya en blanco puro.
 */
export function Esmalte({ une }: { une: boolean }) {
  const caja = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const [c, l] = [caja.current, lienzo.current];
    if (!c || !l || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const esmalte = montarEsmalte(l);
    if (!esmalte) return;
    let [cuadro, antes, t] = [0, 0, SEGUNDO_FIJO];
    const pintar = () => {
      const [b, y, h] = [c.getBoundingClientRect(), l.getBoundingClientRect(), innerHeight];
      const { paddingTop, paddingBottom } = getComputedStyle(c.parentElement!);
      const [sube, baja] = [parseFloat(paddingTop) || 0, parseFloat(paddingBottom) || 0];
      esmalte.pintar({
        t, arriba: y.top - b.top, alto: b.height, amanece: sube, anochece: baja, une,
        sol: recta(0, 1, (h - b.top) / (h + sube * 0.4)), noche: recta(0, 1, (h - b.bottom + baja) / (h + baja * 0.4)),
      });
    };
    const correr = (ahora: number) => {
      if (antes) t += Math.min(ahora - antes, 50) / 1000;
      antes = ahora;
      pintar();
      cuadro = requestAnimationFrame(correr);
    };
    const vigia = new IntersectionObserver(([x]) => {
      cancelAnimationFrame(cuadro);
      antes = 0;
      if (x.isIntersecting) cuadro = requestAnimationFrame(correr);
    }, { rootMargin: '10%' });
    const talla = new ResizeObserver(() => { esmalte.medir(); pintar(); l.setAttribute('data-listo', ''); });
    const parar = () => { cancelAnimationFrame(cuadro); vigia.disconnect(); talla.disconnect(); l.removeAttribute('data-listo'); };
    vigia.observe(c); talla.observe(l);
    l.addEventListener('webglcontextlost', parar);
    return () => { parar(); l.removeEventListener('webglcontextlost', parar); };
  }, [une]);
  return <div ref={caja} aria-hidden="true" className={s.esmalte}><div><canvas ref={lienzo} /></div></div>;
}
