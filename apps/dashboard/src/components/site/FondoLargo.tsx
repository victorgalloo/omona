'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { conAjuste, LISTA } from '@/lib/composiciones';
import { esmerila } from './esmerilado';
import { textos } from './Fondo';
import { latir, quieto } from './latir';
import s from './Fondo.module.css';

/** El segundo de las imágenes fijas (`scripts/fondos.mjs`) y en el que el dibujo queda quieto debajo del encabezado. */
const SEGUNDO_FIJO = 14;
/** Alto de cada tramo, en pixeles de CSS. */
const TRAMO = 720;
/** Pixeles de todos los tramos juntos: unos 20 MB de memoria, sin importar lo larga que sea la página. */
const MAX_PIXELES = 5_000_000;
/** Lo que las líneas siguen después del lema, ya debajo del arco que las funde (`Lista.module.css`). */
const FUNDIDO = 160;

const espera = () => new Promise<void>((r) => { if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(() => r(), { timeout: 300 }); else window.setTimeout(r, 16); });

/**
 * El fondo blanco de una lista larga: un solo dibujo (`LISTA`) que baja desde el encabezado, pasa detrás de las notas y termina en el lema del pie.
 * Se pinta una vez, por tramos, y queda quieto: al bajar no se dibuja nada. Solo el encabezado se mueve. Cada placa de vidrio
 * (`[data-placa]`) recibe su pedazo ya desenfocado, así que el celular tampoco desenfoca al bajar. Sin WebGL queda la imagen fija y el
 * desenfoque lo pone el navegador.
 */
export function FondoLargo() {
  const ruta = usePathname() || '/';
  const caja = useRef<HTMLDivElement>(null);
  const tramos = useRef<HTMLDivElement>(null);
  const vivo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const [c, hueco, l] = [caja.current, tramos.current, vivo.current], md = c?.closest('.md'), lema = md?.querySelector('[data-lema]'), main = md?.querySelector('main');
    if (!c || !hueco || !l || !md || !main || !lema) return;
    const placas = [...md.querySelectorAll<HTMLElement>('[data-placa]')];
    let [vuelta, medida, cita] = [0, '', 0], soltar = () => {};
    const dibujo = conAjuste(LISTA, ruta);

    const armar = async () => {
      const esta = ++vuelta, sigue = () => esta === vuelta;
      const { montarVidrio } = await import('./vidrioLiquido');
      const [w, vista, o] = [c.clientWidth, window.innerHeight, c.getBoundingClientRect().top];
      const fin = Math.ceil(lema.getBoundingClientRect().bottom - o + FUNDIDO), n = Math.ceil(fin / TRAMO);
      const zonas = [...textos(c, main, '[data-placa],[data-vidrio]'), ...textos(c, lema)];
      const cajas = placas.map((p) => { const r = p.getBoundingClientRect(); return { p, x: r.left, y: r.top - o, w: r.width, h: r.height }; });
      const cabeza = Math.round(cajas[0]?.y ?? vista), calma: [number, number] = [cabeza * 0.45, cabeza - 24];
      // Un número entero de pixeles por tramo: si no, se vería la costura.
      const escala = Math.max(1, Math.floor(TRAMO * Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELES / (w * n * TRAMO))))) / TRAMO;

      const taller = document.createElement('canvas'), pinta = montarVidrio(taller, dibujo, true);
      if (!pinta || !sigue()) return;
      const nuevos: HTMLCanvasElement[] = [];
      const niebla = esmerila(w, fin);
      for (let i = 0; i < n; i++) {
        await espera();
        if (!sigue()) return;
        const t = document.createElement('canvas');
        pinta.medir(1, vista, zonas, { w, h: TRAMO, desde: i * TRAMO, escala, calma });
        pinta.pintar(SEGUNDO_FIJO);
        [t.width, t.height] = [taller.width, taller.height];
        t.getContext('2d', { alpha: false })?.drawImage(taller, 0, 0);
        t.style.cssText = `top:${i * TRAMO}px;height:${TRAMO}px`;
        nuevos.push(t);
        niebla?.suma(t, i * TRAMO, TRAMO);
      }
      taller.getContext('webgl')?.getExtension('WEBGL_lose_context')?.loseContext();
      await espera();
      if (!sigue()) return;
      niebla?.cuaja();
      hueco.style.height = `${fin}px`;
      hueco.replaceChildren(...nuevos);
      for (const x of niebla ? cajas : []) {
        const copia = x.p.querySelector('canvas');
        if (copia && niebla?.placa(copia, x.x, x.y, x.w, x.h)) x.p.setAttribute('data-lista', '');
      }
      c.setAttribute('data-listo', '');

      // El encabezado, encima de su tramo quieto: arranca en el mismo cuadro y se calma antes de la primera nota.
      soltar();
      soltar = () => {};
      if (quieto()) { l.removeAttribute('data-listo'); return; }
      l.style.height = `${cabeza}px`;
      const vidrio = montarVidrio(l, dibujo, true);
      if (!vidrio) return;
      let [calidad, t] = [1, 0];
      const medir = () => {
        const e = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(1_000_000 / (w * cabeza))) * calidad;
        vidrio.medir(1, vista, zonas, { w, h: cabeza, desde: 0, escala: e, calma });
        vidrio.pintar(SEGUNDO_FIJO + t);
      };
      medir();
      l.setAttribute('data-listo', '');
      const parar = latir(l, (x) => { t = x; vidrio.pintar(SEGUNDO_FIJO + t); }, () => { if (calidad > 0.5) { calidad *= 0.8; medir(); } });
      const perdido = () => { parar(); l.removeAttribute('data-listo'); }; // debajo queda el tramo quieto
      l.addEventListener('webglcontextlost', perdido);
      soltar = () => { parar(); l.removeEventListener('webglcontextlost', perdido); };
    };

    const pronto = () => {
      window.clearTimeout(cita);
      cita = window.setTimeout(() => {
        // Solo si cambió el acomodo: que en el celular se esconda la barra del navegador no vuelve a dibujar.
        const ahora = [c.clientWidth, ...[...placas, lema].map((x) => Math.round(x.getBoundingClientRect().bottom - c.getBoundingClientRect().top))].join();
        if (ahora === medida) return;
        medida = ahora;
        armar().catch(() => {});
      }, medida ? 250 : 0);
    };
    // Primero el texto. Safari no trae `requestIdleCallback`.
    const conPausa = typeof window.requestIdleCallback === 'function';
    const talla = new ResizeObserver(pronto);
    const empezar = () => { talla.observe(main); talla.observe(c); };
    const luego = conPausa ? window.requestIdleCallback(empezar, { timeout: 2500 }) : window.setTimeout(empezar, 400);
    return () => { vuelta++; if (conPausa) window.cancelIdleCallback(luego); else window.clearTimeout(luego); window.clearTimeout(cita); talla.disconnect(); soltar(); };
  }, [ruta]);

  return (
    <div ref={caja} aria-hidden="true" data-fondo="lista" className={s.largo}>
      <div ref={tramos} className={s.tramos} />
      <canvas ref={vivo} />
    </div>
  );
}
