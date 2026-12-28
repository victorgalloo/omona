'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { montarAnillo } from './anilloApoyos';
import { latir, quieto } from './latir';
import type { Tema } from './Ritmo';
import { montarVidrio, type Caja } from './vidrioLiquido';
import s from './Portada.module.css';

/** Segundo del que sale la imagen fija de respaldo (`public/portada/base/{,claro-}vidrio-*.webp`): el shader arranca ahí y no salta. */
const SEGUNDO_FIJO = 14;

/**
 * La entrada: el titular sobre vidrio líquido y, si la página los lleva, en la pantalla siguiente los apoyos con el anillo de Omona en ese
 * mismo vidrio. Las líneas son un solo lienzo de principio a fin que sube con la página.
 */
export function Entrada({ children, apoyos, tema = 'blanco' }: { children: ReactNode; apoyos?: ReactNode; tema?: Tema }) {
  const claro = tema === 'blanco';
  const entrada = useRef<HTMLDivElement>(null);
  const lineas = useRef<HTMLCanvasElement>(null);
  const anillo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const [e, l] = [entrada.current, lineas.current];
    const vidrio = l && !quieto() && montarVidrio(l, undefined, claro);
    if (!e || !l || !vidrio) return;
    // Detrás de cada texto (hasta `MAX_ZONAS`) y de cada logo el brillo se atenúa: el shader recibe sus cajas.
    const zonas = (): Caja[] => {
      const o = l.getBoundingClientRect();
      return [...document.querySelectorAll('[data-entrada] :is(a, h1 > span, h2, p), [data-apoyos] :is(p, li > span)')].map((x) => {
        const g = document.createRange();
        g.selectNodeContents(x);
        const c = x.querySelector('img') ? x.getBoundingClientRect() : g.getBoundingClientRect();
        return [c.left - o.left, c.top - o.top, c.right - o.left, c.bottom - o.top];
      });
    };
    // La luz se compone en la primera pantalla, igual que en la imagen fija; lo que siga de la entrada lo recorren las mismas cintas.
    const vista = () => parseFloat(getComputedStyle(l.parentElement!, '::before').height) || innerHeight;
    let [calidad, t] = [1, 0];
    const medir = () => { vidrio.medir(calidad, vista(), zonas()); vidrio.pintar(SEGUNDO_FIJO + t); };
    const parar = latir(l, (x) => { t = x; vidrio.pintar(SEGUNDO_FIJO + t); }, () => { if (calidad > 0.6) { calidad *= 0.8; medir(); } });
    const talla = new ResizeObserver(() => { medir(); l.setAttribute('data-listo', ''); });
    talla.observe(l);
    e.querySelectorAll('h1, [data-apoyos]').forEach((x) => talla.observe(x));
    const soltar = () => { parar(); talla.disconnect(); l.removeAttribute('data-listo'); }; // queda la imagen fija
    l.addEventListener('webglcontextlost', soltar);
    return () => { soltar(); l.removeEventListener('webglcontextlost', soltar); };
  }, [claro]);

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
    }, claro);
    const soltar = () => { parar(); aro?.soltar(); l.removeAttribute('data-listo'); };
    l.addEventListener('webglcontextlost', soltar);
    return () => { soltar(); l.removeEventListener('webglcontextlost', soltar); };
  }, [claro]);

  return (
    <div ref={entrada} data-tema={tema} className={s.entrada}>
      <div data-entrada className={s.primera}>{children}</div>
      {apoyos && (
        <div className={s.escena}>
          <div aria-hidden="true" className={s.aro}><canvas ref={anillo} /></div>
          {apoyos}
        </div>
      )}
      <div aria-hidden="true" className={s.vidrio}><canvas ref={lineas} /></div>
    </div>
  );
}
