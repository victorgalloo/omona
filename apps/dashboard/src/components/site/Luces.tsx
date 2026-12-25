'use client';

import { useEffect, useRef } from 'react';
import { latir, quieto } from './latir';
import { TRAZOS, type Encuadre, type Vuelta } from './trazosLuz';
import s from './Portada.module.css';

/** Segundos: lo que tarda una vuelta por un contorno, un viaje entre puntos, y el respiro después de cada uno. */
const [CONTORNO, VIAJE, PAUSA] = [8, 4.5, 1.8];
/** Cuántas vueltas da el dibujo antes de pasarle la luz a la lista, y cuánto se queda la luz en cada renglón (igual que en el CSS). */
const RITMO = { torre: { vueltas: Infinity, renglon: 3 }, mexico: { vueltas: 3, renglon: 2.2 } };
const PUNTOS = 160;

const suave = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

type Trazo = { x: Float32Array; y: Float32Array; a: Float32Array; largo: number; vuelta: Vuelta };

/**
 * Una luz fina que recorre lo que la foto ya tiene dibujado: los contornos de la torre, el filo del globo, el camino entre sus puntos.
 * Hay una sola luz por sección: al terminar su vuelta pasa a la lista de junto (`data-luz` en cada renglón; el CSS la dibuja) y regresa.
 * Va después de `Foto`, solo con su versión para fondo blanco. Sin JS o con movimiento reducido queda la foto sola.
 */
export function Luces({ foto }: { foto: keyof typeof TRAZOS }) {
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const l = lienzo.current;
    const g = l?.getContext('2d');
    const seccion = l?.parentElement;
    const [img, figura, lista] = ['picture img', 'figure', 'figure ol'].map((q) => seccion?.querySelector<HTMLElement>(q));
    if (!l || !g || !seccion || !img || !figura || !lista || quieto()) return;
    const [celular, escritorio] = ['(max-width: 899px)', '(min-width: 1100px)'].map((q) => matchMedia(q));
    const ritmo = RITMO[foto];

    // De quién es el turno. Si el otro no está en pantalla, la luz se queda con quien sí se ve.
    const visibles = new Set<Element>();
    const vigia = new IntersectionObserver((xs) => xs.forEach((x) => visibles[x.isIntersecting ? 'add' : 'delete'](x.target)));
    vigia.observe(l);
    vigia.observe(lista);
    let turno: Element = l;
    const toca = (yo: Element, otro: Element) => { if (turno !== yo && !visibles.has(otro)) turno = yo; return turno === yo; };

    let trazos: Trazo[] = [];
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
      trazos = e.vueltas.map((vuelta) => {
        const p = vuelta.linea;
        const tramos = [0];
        for (let i = 2; i < p.length; i += 2) tramos.push(tramos[tramos.length - 1] + Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]));
        const largo = tramos[tramos.length - 1];
        const t: Trazo = { x: new Float32Array(PUNTOS + 1), y: new Float32Array(PUNTOS + 1), a: new Float32Array(PUNTOS + 1), largo: largo * z, vuelta };
        for (let i = 0, k = 1; i <= PUNTOS; i++) {
          const va = (i / PUNTOS) * largo;
          while (k < tramos.length - 1 && tramos[k] < va) k++;
          const u = (va - tramos[k - 1]) / (tramos[k] - tramos[k - 1] || 1);
          const [x, y] = [0, 1].map((q) => p[2 * k - 2 + q] + (p[2 * k + q] - p[2 * k - 2 + q]) * u);
          t.x[i] = x0 + x * z;
          t.y[i] = y0 + y * z;
          t.a[i] = (e.pie ? 1 - suave(e.pie[0], e.pie[1], y / e.h) : 1) * (e.orilla ? suave(e.orilla[0], e.orilla[1], (fx + x * escala) / o.width) : 1);
        }
        return t;
      });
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
        g.globalAlpha = 0.45 * brillo;
        g.drawImage(luz, x0 + centro[0] * z - r, y0 + centro[1] * z - r, 2 * r, 2 * r);
        g.globalAlpha = 1;
      }

      const cabeza = (va / dura) * (t.largo + estela);
      const [fin, inicio] = [Math.min(t.largo, cabeza), Math.max(0, cabeza - estela)];
      if (inicio >= t.largo) return;
      const en = (x: number) => { const k = (x / t.largo) * PUNTOS; const i = Math.min(PUNTOS - 1, Math.floor(k)); const u = k - i; return [t.x[i] + (t.x[i + 1] - t.x[i]) * u, t.y[i] + (t.y[i + 1] - t.y[i]) * u, t.a[i]]; };
      const PASOS = 28;
      g.lineCap = 'butt'; // con punta redonda los tramos translúcidos se enciman y parecen cuentas
      for (const [grueso, color, fuerza] of [[5, '60 110 255', 0.13], [1.5, '20 70 255', 0.62]] as const) {
        let p = en(inicio);
        for (let j = 1; j <= PASOS; j++) {
          const x = inicio + ((fin - inicio) * j) / PASOS;
          const q = en(x);
          const f = (1 - (cabeza - x) / estela) ** 1.7 * fuerza * q[2];
          if (f > 0.01) {
            g.strokeStyle = `rgb(${color} / ${f.toFixed(3)})`;
            g.lineWidth = grueso * d;
            g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke();
          }
          p = q;
        }
      }
      if (cabeza <= t.largo) {
        const [x, y, a] = en(cabeza);
        const r = 6 * d;
        g.globalAlpha = 0.6 * a * suave(0, 0.06, cabeza / t.largo);
        g.drawImage(luz, x - r, y - r, 2 * r, 2 * r);
        g.globalAlpha = 1;
      }
    };

    // Un destello de orilla suave, dibujado una sola vez.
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
      if (!toca(l, lista)) { if (sucio) { va = 0; pintar(); } return; }
      va += paso;
      pintar();
      if (va < (trazos[cual % trazos.length]?.vuelta.centro ? VIAJE : CONTORNO) + PAUSA) return;
      va = 0;
      cual++;
      if (++dadas % ritmo.vueltas === 0) turno = lista;
    });

    // La lista: un renglón a la vez, cuando ya terminó de entrar.
    const renglones = [...lista.children];
    let [renglon, espera, previo] = [-1, 2, 0];
    const pararLista = latir(lista, (t) => {
      const paso = t - previo;
      previo = t;
      if (!toca(lista, l) || figura.dataset.paso !== 'entra') return;
      espera -= paso;
      if (espera > 0) return;
      renglones[renglon]?.removeAttribute('data-luz');
      renglon++;
      if (renglon < renglones.length) { renglones[renglon].setAttribute('data-luz', ''); espera = ritmo.renglon; return; }
      [renglon, espera] = [-1, PAUSA];
      turno = l;
    });

    const talla = new ResizeObserver(() => { medir(); pintar(); });
    [img, seccion].forEach((x) => talla.observe(x));
    return () => { pararDibujo(); pararLista(); vigia.disconnect(); talla.disconnect(); renglones.forEach((x) => x.removeAttribute('data-luz')); };
  }, [foto]);

  return <canvas ref={lienzo} aria-hidden="true" className={s.luces} />;
}
