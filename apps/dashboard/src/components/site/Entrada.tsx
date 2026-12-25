'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { montarAnillo } from './anilloApoyos';
import { montarVidrio, type Caja } from './vidrioLiquido';
import s from './Portada.module.css';

/** Segundo del que sale la imagen fija de respaldo (`public/portada/base/vidrio-*.webp`): el shader arranca ahí y no salta. */
const SEGUNDO_FIJO = 14;

/**
 * Dibuja a 30 cuadros por segundo mientras el lienzo está en pantalla y la página quieta: el movimiento es lento, la pausa no se nota
 * y todo el equipo queda para el dedo. Lo único que mueve el dibujo es el tiempo. `lento` avisa si el equipo no da ni para eso.
 */
function latir(lienzo: HTMLCanvasElement, pintar: (segundos: number) => void, lento?: () => void): () => void {
  let [cuadro, antes, t, cuenta, suma, movio] = [0, 0, 0, 0, 0, -1e4];
  const alMover = () => { movio = performance.now(); };
  const correr = (ahora: number) => {
    cuadro = requestAnimationFrame(correr);
    if (performance.now() - movio < 260) { antes = 0; return; }
    const paso = antes ? ahora - antes : 34;
    if (paso < 30) return;
    antes = ahora;
    t += Math.min(paso, 100) / 1000;
    if (paso < 250) { suma += paso; cuenta++; }
    if (cuenta === 30) { if (suma / cuenta > 48) lento?.(); suma = cuenta = 0; }
    pintar(t);
  };
  const vigia = new IntersectionObserver(([x]) => {
    cancelAnimationFrame(cuadro);
    antes = 0;
    if (x.isIntersecting) cuadro = requestAnimationFrame(correr);
  });
  addEventListener('scroll', alMover, { passive: true });
  vigia.observe(lienzo);
  return () => { cancelAnimationFrame(cuadro); vigia.disconnect(); removeEventListener('scroll', alMover); };
}
const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * La entrada: el titular sobre vidrio líquido negro y, en la pantalla siguiente, los apoyos con el anillo de Omona en ese mismo
 * vidrio. Las líneas son un solo lienzo de principio a fin que sube con la página.
 */
export function Entrada({ children, apoyos }: { children: ReactNode; apoyos: ReactNode }) {
  const entrada = useRef<HTMLDivElement>(null);
  const lineas = useRef<HTMLCanvasElement>(null);
  const anillo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const [e, l] = [entrada.current, lineas.current];
    const vidrio = l && !quieto() && montarVidrio(l);
    if (!e || !l || !vidrio) return;
    // Detrás de cada renglón (también el menú) y de cada logo el brillo se atenúa: el shader recibe sus cajas.
    const zonas = (): Caja[] => {
      const o = l.getBoundingClientRect();
      return [...document.querySelectorAll('[data-entrada] :is(a, h1, h2), [data-apoyos] :is(p, li > span)')].flatMap((x) => {
        const g = document.createRange();
        g.selectNodeContents(x);
        return (x.tagName === 'H1' ? [...g.getClientRects()] : [x.querySelector('img') ? x.getBoundingClientRect() : g.getBoundingClientRect()])
          .map((c): Caja => [c.left - o.left, c.top - o.top, c.right - o.left, c.bottom - o.top]);
      });
    };
    let [calidad, t] = [1, 0];
    const medir = () => { vidrio.medir(calidad, (e.firstElementChild as HTMLElement).offsetHeight, zonas()); vidrio.pintar(SEGUNDO_FIJO + t); };
    const parar = latir(l, (x) => { t = x; vidrio.pintar(SEGUNDO_FIJO + t); }, () => { if (calidad > 0.6) { calidad *= 0.8; medir(); } });
    const talla = new ResizeObserver(() => { medir(); l.setAttribute('data-listo', ''); });
    talla.observe(l);
    e.querySelectorAll('h1, [data-apoyos]').forEach((x) => talla.observe(x));
    const soltar = () => { parar(); talla.disconnect(); l.removeAttribute('data-listo'); }; // queda la imagen fija
    l.addEventListener('webglcontextlost', soltar);
    return () => { soltar(); l.removeEventListener('webglcontextlost', soltar); };
  }, []);

  useEffect(() => {
    const l = anillo.current;
    if (!l || quieto()) return;
    let parar = () => {};
    const aro = montarAnillo(l, () => {
      let t = 0;
      const talla = new ResizeObserver(() => { aro?.medir(); aro?.pintar(t); l.setAttribute('data-listo', ''); });
      talla.observe(l);
      const pausa = latir(l, (x) => { t = x; aro?.pintar(t); });
      parar = () => { pausa(); talla.disconnect(); };
    });
    const soltar = () => { parar(); aro?.soltar(); l.removeAttribute('data-listo'); };
    l.addEventListener('webglcontextlost', soltar);
    return () => { soltar(); l.removeEventListener('webglcontextlost', soltar); };
  }, []);

  return (
    <div ref={entrada} data-tema="negro" className={s.entrada}>
      <div data-entrada className={s.primera}>{children}</div>
      <div className={s.escena}>
        <div aria-hidden="true" className={s.aro}><canvas ref={anillo} /></div>
        {apoyos}
      </div>
      <div aria-hidden="true" className={s.vidrio}><canvas ref={lineas} /></div>
    </div>
  );
}
