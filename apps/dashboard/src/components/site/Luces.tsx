'use client';

import { useEffect, useRef } from 'react';
import { latir, quieto } from './latir';
import { luzDeFondo } from './luzDeFondo';
import { cometa, suave, trazo, turnos, type Tono, type Trazo } from './luzFina';
import { TRAZOS, type Encuadre, type Vuelta } from './trazosLuz';
import s from './Portada.module.css';

/** Segundos: lo que tarda una vuelta por un contorno, un viaje entre puntos, y el respiro después de cada uno. */
const [CONTORNO, VIAJE, PAUSA] = [8, 4.5, 1.8];
/** Cuántas vueltas da el dibujo antes de pasar la luz, y cuánto se queda la luz en cada renglón (igual que en el CSS). */
const RITMO = { torre: { vueltas: 1, renglon: 3.6 }, mexico: { vueltas: 3, renglon: 2.2 } };
/** La luz del dibujo: azul Omona, delgada, con un halo apenas. */
const TONO: Tono = [[6, '60 110 255', 0.16], [1.5, '20 70 255', 0.7]];

/**
 * Una luz fina que recorre lo que la foto ya tiene dibujado: los contornos de la torre, el filo del globo, el camino entre sus puntos.
 * Hay una sola luz por sección: al terminar su vuelta pasa a las cintas del fondo (`luzDeFondo.ts`), de ahí a la lista de junto (`data-luz`
 * en cada renglón; el CSS la dibuja) y regresa.
 * Va después de `Foto`, solo con su versión para fondo blanco. Sin JS o con movimiento reducido queda la foto sola.
 */
export function Luces({ foto }: { foto: keyof typeof TRAZOS }) {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const fondo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const l = lienzo.current;
    const g = l?.getContext('2d');
    const seccion = l?.parentElement;
    const [img, figura, lista] = ['picture img', 'figure', 'figure ol'].map((q) => seccion?.querySelector<HTMLElement>(q));
    if (!l || !fondo.current || !g || !seccion || !img || !figura || !lista || quieto()) return;
    const [celular, escritorio] = ['(max-width: 899px)', '(min-width: 1100px)'].map((q) => matchMedia(q));
    const ritmo = RITMO[foto];

    const turno = turnos([l, seccion, lista], [fondo.current]);
    const pararFondo = luzDeFondo(seccion, fondo.current, turno);

    let trazos: (Trazo & { vuelta: Vuelta })[] = [];
    let [z, x0, y0, d] = [1, 0, 0, 1]; // de pixeles de la foto a pixeles del lienzo
    const medir = () => {
      const e: Encuadre = celular.matches ? TRAZOS[foto].alto : (escritorio.matches && TRAZOS[foto].escritorio) || TRAZOS[foto].ancho;
      const [c, o, estilo] = [img.getBoundingClientRect(), seccion.getBoundingClientRect(), getComputedStyle(img)];
      if (!c.width || !c.height) return;
      // El mismo encuadre que la foto tiene en este ancho: recortada, completa o corrida.
      const escala = Math[estilo.objectFit === 'contain' ? 'min' : 'max'](c.width / e.w, c.height / e.h);
      const [px, py] = estilo.objectPosition.split(' ').map((v) => parseFloat(v) / 100);
      const [fx, fy] = [c.left - o.left + (c.width - e.w * escala) * px, c.top - o.top + (c.height - e.h * escala) * py];
      // El lienzo mide lo que el dibujo, no la pantalla.
      const [xs, ys] = [0, 1].map((k) => e.vueltas.flatMap(({ linea }) => linea.filter((_, i) => i % 2 === k)));
      const [izq, der] = [Math.max(0, fx + Math.min(...xs) * escala - 12), Math.min(o.width, fx + Math.max(...xs) * escala + 12)];
      const [arriba, abajo] = [fy + Math.min(...ys) * escala - 12, fy + Math.max(...ys) * escala + 12];
      const [w, h] = [der - izq, abajo - arriba];
      if (w <= 0) return;
      Object.assign(l.style, { left: `${izq}px`, top: `${arriba}px`, width: `${w}px`, height: `${h}px` });
      d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1_300_000 / (w * h)));
      l.width = Math.round(w * d);
      l.height = Math.round(h * d);
      [z, x0, y0] = [escala * d, (fx - izq) * d, (fy - arriba) * d];
      trazos = e.vueltas.map((vuelta) => ({
        vuelta,
        ...trazo(vuelta.linea, (x, y) => [x0 + x * z, y0 + y * z,
          (e.pie ? 1 - suave(e.pie[0], e.pie[1], y / e.h) : 1) * (e.orilla ? suave(e.orilla[0], e.orilla[1], (fx + x * escala) / o.width) : 1)]),
      }));
    };

    let [cual, va, dadas, sucio] = [0, 0, 0, false];
    const pintar = () => {
      if (sucio) g.clearRect(0, 0, l.width, l.height);
      sucio = false;
      const t = trazos[cual % trazos.length];
      if (!t || !va) return;
      const { ventanas, centro } = t.vuelta;
      const dura = centro ? VIAJE : CONTORNO;
      const estela = Math.min(0.4 * t.largo, 230 * d);
      const llega = (parte: number) => (parte * t.largo * dura) / (t.largo + estela); // en qué segundo pasa la luz por ahí
      sucio = true;

      // Unas cuantas ventanas se aclaran apenas al paso de la luz.
      ventanas?.forEach(([parte, ...v]) => {
        const x = va - llega(parte);
        const fuerza = 0.42 * suave(-0.1, 0.6, x) * (1 - suave(0.8, 2.6, x));
        if (fuerza < 0.01) return;
        g.fillStyle = `rgb(120 170 255 / ${fuerza.toFixed(3)})`;
        g.beginPath();
        for (let i = 0; i < 8; i += 2) g.lineTo(x0 + v[i] * z, y0 + v[i + 1] * z);
        g.fill();
      });
      const brillo = centro ? suave(-0.2, 0.5, va - llega(1)) * (1 - suave(0.7, 2.2, va - llega(1))) : 0;
      if (centro && brillo > 0.01) {
        const r = 30 * d;
        g.globalAlpha = 0.3 * brillo;
        g.drawImage(luz, x0 + centro[0] * z - r, y0 + centro[1] * z - r, 2 * r, 2 * r);
        g.globalAlpha = 1;
      }

      cometa(g, t, (va / dura) * (t.largo + estela), estela, d, TONO);
    };

    // El brillo del punto central: un destello de orilla suave, dibujado una sola vez.
    const luz = document.createElement('canvas');
    luz.width = luz.height = 96;
    const b = luz.getContext('2d')!;
    const halo = b.createRadialGradient(48, 48, 0, 48, 48, 48);
    for (const [x, c] of [[0, 'rgb(60 115 255)'], [0.22, 'rgb(60 115 255 / 0.7)'], [0.5, 'rgb(80 135 255 / 0.25)'], [1, 'rgb(105 155 255 / 0)']] as const) halo.addColorStop(x, c);
    b.fillStyle = halo;
    b.fillRect(0, 0, 96, 96);

    let antes = 0;
    const pararDibujo = latir(l, (t) => {
      const paso = t - antes;
      antes = t;
      if (!turno.toca(l)) { if (sucio) { va = 0; pintar(); } return; }
      va += paso;
      pintar();
      if (va < (trazos[cual % trazos.length]?.vuelta.centro ? VIAJE : CONTORNO) + PAUSA) return;
      va = 0;
      cual++;
      if (++dadas % ritmo.vueltas === 0) turno.sigue(l);
    });

    // La lista: un renglón a la vez, cuando ya terminó de entrar.
    const renglones = [...lista.children];
    let [renglon, espera, previo] = [-1, 2, 0];
    const pararLista = latir(lista, (t) => {
      const paso = t - previo;
      previo = t;
      if (!turno.toca(lista) || figura.dataset.paso !== 'entra') return;
      espera -= paso;
      if (espera > 0) return;
      renglones[renglon]?.removeAttribute('data-luz');
      renglon++;
      if (renglon < renglones.length) { renglones[renglon].setAttribute('data-luz', ''); espera = ritmo.renglon; return; }
      [renglon, espera] = [-1, PAUSA];
      turno.sigue(lista);
    });

    const talla = new ResizeObserver(() => { medir(); pintar(); });
    [img, seccion].forEach((x) => talla.observe(x));
    return () => { pararDibujo(); pararLista(); pararFondo(); turno.soltar(); talla.disconnect(); renglones.forEach((x) => x.removeAttribute('data-luz')); };
  }, [foto]);

  return (
    <>
      <canvas ref={fondo} aria-hidden="true" className={`${s.luces} ${s.reflejo}`} />
      <canvas ref={lienzo} aria-hidden="true" className={s.luces} />
    </>
  );
}
