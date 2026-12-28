'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, type CSSProperties } from 'react';
import { composicionDe, conAjuste } from '@/lib/composiciones';
import { latir, quieto } from './latir';
import type { Caja } from './vidrioLiquido';
import s from './Fondo.module.css';

/** El segundo del que salen las imágenes fijas de `public/portada/fondos` (`scripts/fondos.mjs`): el shader arranca ahí. */
const SEGUNDO_FIJO = 14;
/** El shader atenúa hasta 18 cajas; las que sobran se juntan con la que menos crece. */
const MAX_CAJAS = 18;

/** Las cajas de todo el texto que cae sobre el lienzo, medidas desde su esquina. `salvo`: lo que ya trae su propia placa detrás. */
export function textos(lienzo: HTMLElement, raiz: Element, salvo?: string): Caja[] {
  const o = lienzo.getBoundingClientRect(), r = document.createRange(), cajas: Caja[] = [];
  const junta = (a: Caja, b: Caja): Caja => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])];
  const area = (c: Caja) => (c[2] - c[0]) * (c[3] - c[1]);
  const paso = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  for (let n = paso.nextNode(), i = 0; n && i < 1500; n = paso.nextNode(), i++) {
    if (!n.nodeValue?.trim() || (salvo && n.parentElement?.closest(salvo))) continue;
    r.selectNodeContents(n);
    const c = r.getBoundingClientRect();
    if (!c.width || c.bottom < o.top || c.top > o.bottom || c.right < o.left || c.left > o.right) continue;
    const nueva: Caja = [c.left - o.left, c.top - o.top, c.right - o.left, c.bottom - o.top];
    // Lo que va pegado (palabras de un renglón, renglones de un párrafo) es una sola caja.
    const k = cajas.findIndex((x) => nueva[0] < x[2] + 16 && nueva[2] > x[0] - 16 && nueva[1] < x[3] + 10 && nueva[3] > x[1] - 10);
    if (k < 0) cajas.push(nueva); else cajas[k] = junta(cajas[k], nueva);
  }
  while (cajas.length > MAX_CAJAS) {
    let [mejor, a, b] = [Infinity, 0, 1];
    for (let i = 0; i < cajas.length; i++) for (let j = i + 1; j < cajas.length; j++) {
      const crece = area(junta(cajas[i], cajas[j])) - area(cajas[i]) - area(cajas[j]);
      if (crece < mejor) [mejor, a, b] = [crece, i, j];
    }
    cajas[a] = junta(cajas[a], cajas[b]);
    cajas.splice(b, 1);
  }
  return cajas;
}

/**
 * El fondo de una página interior. La composición sale de la ruta (`lib/composiciones.ts`): la misma página lleva siempre la misma.
 * El shader baja después del texto y se detiene fuera de la pantalla, al bajar, con el menú abierto y mientras un globo se mueve
 * (`latir.ts`). Con movimiento reducido se dibuja una vez y queda quieto.
 */
export function Fondo({ hasta = 'cabeza', n: suya, claro }: { hasta?: 'cabeza' | 'globo'; n?: number; claro?: boolean }) {
  const ruta = usePathname() || '/';
  const n = suya ?? composicionDe(ruta);
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const l = lienzo.current, raiz = l?.closest('.md')?.querySelector('main');
    if (!l || !raiz) return;
    let soltar = () => {}, fuera = false;
    const montar = async () => {
      const { montarVidrio } = await import('./vidrioLiquido');
      const vidrio = !fuera && montarVidrio(l, conAjuste(n, ruta), claro);
      if (!vidrio) return;
      let [calidad, t, cita] = [1, 0, 0];
      const medir = () => { cita = 0; vidrio.medir(calidad, l.clientHeight, textos(l, raiz)); vidrio.pintar(SEGUNDO_FIJO + t); l.setAttribute('data-listo', ''); };
      const pronto = () => { cita ||= requestAnimationFrame(medir); };
      const parar = quieto() ? () => {} : latir(l, (x) => { t = x; vidrio.pintar(SEGUNDO_FIJO + t); }, () => { if (calidad > 0.5) { calidad *= 0.8; medir(); } });
      const talla = new ResizeObserver(pronto), texto = new MutationObserver(pronto);
      talla.observe(l);
      talla.observe(raiz);
      texto.observe(raiz, { childList: true, characterData: true, subtree: true });
      const perdido = () => soltar(); // queda la imagen fija
      l.addEventListener('webglcontextlost', perdido);
      soltar = () => { parar(); cancelAnimationFrame(cita); talla.disconnect(); texto.disconnect(); l.removeEventListener('webglcontextlost', perdido); l.removeAttribute('data-listo'); };
    };
    // Primero el texto y lo que la persona vino a usar. Safari no trae `requestIdleCallback`.
    const conPausa = typeof window.requestIdleCallback === 'function';
    const luego = conPausa ? window.requestIdleCallback(montar, { timeout: 2500 }) : window.setTimeout(montar, 400);
    return () => { fuera = true; if (conPausa) window.cancelIdleCallback(luego); else window.clearTimeout(luego); soltar(); };
  }, [n, ruta, claro]);

  const fija = (forma: string) => `url(/portada/fondos/${claro ? 'claro-' : ''}${n}-${forma}.webp)`;
  return (
    <div aria-hidden="true" data-fondo={n} data-hasta={hasta} className={s.fondo} style={{ '--ancho': fija('ancho'), '--alto': fija('alto') } as CSSProperties}>
      <canvas ref={lienzo} />
    </div>
  );
}
