'use client';

import { useEffect, useRef } from 'react';
import { latir, quieto } from './latir';
import s from './Portada.module.css';

/** Latitud y longitud de los nodos que ya trae dibujados la foto `fibra`. Es una ilustración: no traza cables reales. */
const NODOS: Record<string, [number, number]> = {
  cdmx: [19.4, -99.1], qro: [20.6, -100.4], mty: [25.7, -100.3], cancun: [21.1, -86.8], maz: [23.2, -106.4], mia: [25.8, -80.2],
  nyc: [40.7, -74], ash: [39, -77.5], dal: [32.8, -96.8], la: [34, -118.2], chi: [41.9, -87.6], hfx: [44.6, -63.6], rey: [64.1, -21.9],
  lon: [51.5, -0.1], bil: [43.3, -2.9], lis: [38.7, -9.1], mrs: [43.3, 5.4], fra: [50.1, 8.7], dub: [53.3, -6.3], dkr: [14.7, -17.5],
  lag: [6.5, 3.4], cpt: [-33.9, 18.4], for: [-3.7, -38.5], rio: [-22.9, -43.2], sao: [-23.9, -46.3], bue: [-34.6, -58.4], bog: [4.7, -74.1],
  pan: [9, -79.5], lim: [-12, -77], val: [-33, -71.6], ccs: [10.5, -66.9], sju: [18.5, -66.1], gua: [14.6, -90.5],
};
const TRAMOS = 'cdmx-mia cdmx-dal qro-ash cdmx-bog cdmx-la qro-lis mty-chi cancun-mia cancun-nyc maz-la mia-for mia-lis mia-rio nyc-lon nyc-bil ash-fra nyc-dub ash-mrs hfx-rey rey-lon for-dkr for-lis for-lag for-cpt rio-cpt rio-bue sao-nyc bue-val lim-pan val-lim pan-la pan-cancun gua-cdmx ccs-mia sju-lis bog-for chi-lon'
  .split(' ').map((x) => x.split('-'));
/** Encuadre del globo en cada archivo: ancho, alto, centro, radio y longitud al frente (latitud 20). Ver `IMAGENES-CREDITOS.md`. */
const ANCHO = { w: 2400, h: 1500, x: 1660, y: 850, r: 740, lon: -80, pie: [0.58, 0.9] };
const ALTO = { w: 960, h: 1080, x: 500, y: 520, r: 425, lon: -84, pie: [0.8, 0.97] };
/** Cada cuánto sale de México una onda nueva, en segundos. */
const ONDA = 2.7;
const PUNTOS = 56;

type V = [number, number, number];
const rad = Math.PI / 180;
const en = ([la, lo]: [number, number]): V => [Math.cos(la * rad) * Math.cos(lo * rad), Math.cos(la * rad) * Math.sin(lo * rad), Math.sin(la * rad)];
const por = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const suave = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const angulo = (a: string, b: string) => Math.acos(por(en(NODOS[a]), en(NODOS[b])));

/** El orden del viaje: la onda nace en México y cada ciudad la pasa a sus vecinas en cuanto le llega. */
const VIAJES = (() => {
  const llega: Record<string, number> = { cdmx: 0, qro: 0.1, mty: 0.3, cancun: 0.35, maz: 0.3 };
  const viajes: { de: string; a: string; sale: number; dura: number }[] = [];
  const quedan = TRAMOS.map(([a, b]) => ({ a, b, dura: 0.7 + 1.25 * angulo(a, b) }));
  while (quedan.length) {
    let [mejor, sale] = [-1, Infinity];
    quedan.forEach(({ a, b }, i) => { const t = Math.min(llega[a] ?? Infinity, llega[b] ?? Infinity); if (t < sale) [mejor, sale] = [i, t]; });
    if (mejor < 0) break;
    const [{ a, b, dura }] = quedan.splice(mejor, 1);
    const [de, hasta] = (llega[a] ?? Infinity) <= (llega[b] ?? Infinity) ? [a, b] : [b, a];
    viajes.push({ de, a: hasta, sale, dura });
    llega[hasta] = Math.min(llega[hasta] ?? Infinity, sale + dura);
  }
  return viajes;
})();
const FIN = Math.max(...VIAJES.map((v) => v.sale + v.dura)) + 1;

/** La luz que recorre la red de fibra, encima de la foto. Sin JS o con movimiento reducido queda la foto sola. */
export function RedViva() {
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const l = lienzo.current;
    const g = l?.getContext('2d');
    if (!l || !g || quieto()) return;
    const vertical = matchMedia('(max-width: 899px)');
    let rutas: { x: number; y: number; a: number }[][] = [];
    let [k, t] = [1, 0];

    const medir = () => {
      const [w, h] = [l.clientWidth, l.clientHeight];
      if (!w || !h) return;
      const f = vertical.matches ? ALTO : ANCHO;
      const densidad = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1_300_000 / (w * h)));
      l.width = Math.round(w * densidad);
      l.height = Math.round(h * densidad);
      // El mismo encuadre que `object-fit: cover` le da a la foto.
      const z = Math.max(w / f.w, h / f.h);
      const [ox, oy] = [(w - f.w * z) * (vertical.matches ? 0.5 : 0.7), (h - f.h * z) / 2];
      const frente = en([20, f.lon]);
      const este: V = [-Math.sin(f.lon * rad), Math.cos(f.lon * rad), 0];
      const norte: V = [frente[1] * este[2] - frente[2] * este[1], frente[2] * este[0] - frente[0] * este[2], frente[0] * este[1] - frente[1] * este[0]];
      k = densidad * Math.min(1.7, Math.max(1, (f.r * z) / 190));
      rutas = VIAJES.map(({ de, a }) => {
        const [p, q, arco] = [en(NODOS[de]), en(NODOS[a]), angulo(de, a)];
        return Array.from({ length: PUNTOS + 1 }, (_, i) => {
          const u = i / PUNTOS;
          const alza = (1 + (0.05 + 0.2 * arco) * Math.sin(Math.PI * u) ** 0.9) / Math.sin(arco);
          const m = p.map((c, n) => (Math.sin((1 - u) * arco) * c + Math.sin(u * arco) * q[n]) * alza) as V;
          const [x, y, fondo] = [por(m, este), por(m, norte), por(m, frente)];
          const [ix, iy] = [f.x + x * f.r, f.y - y * f.r];
          const seVe = fondo > 0 || x * x + y * y > 1 ? Math.min(1, Math.max(0.15, 0.45 + fondo * 1.1)) : 0;
          return { x: (ox + ix * z) * densidad, y: (oy + iy * z) * densidad, a: seVe * (1 - suave(f.pie[0], f.pie[1], iy / f.h)) * (1 - suave(0.93, 1, ix / f.w)) };
        });
      });
    };

    const aro = (p: { x: number; y: number; a: number }, edad: number, radio: number) => {
      if (edad < 0 || edad > 1 || !p.a) return;
      g.strokeStyle = `rgb(20 20 230 / ${(0.38 * p.a * (1 - edad) ** 1.6).toFixed(3)})`;
      g.lineWidth = 1.2 * k;
      g.beginPath();
      g.arc(p.x, p.y, (3 + radio * (1 - (1 - edad) ** 3)) * k, 0, 7);
      g.stroke();
    };
    const pintar = () => {
      g.clearRect(0, 0, l.width, l.height);
      g.lineCap = 'butt'; // con punta redonda los tramos translúcidos se enciman y parecen cuentas
      for (let n = Math.max(0, Math.floor((t - FIN) / ONDA)); n * ONDA <= t; n++) {
        const onda = t - n * ONDA;
        const mexico = rutas[VIAJES.findIndex((v) => v.de === 'cdmx')]?.[0];
        if (mexico) { aro(mexico, onda / 1.6, 26); aro(mexico, (onda - 0.3) / 1.6, 17); }
        VIAJES.forEach(({ sale, dura }, i) => {
          // Cada onda toma tres de cada cinco caminos: siempre hay luz en la red y ninguna ciudad se satura.
          if ((i * 2 + n * 3) % 5 > 2) return;
          const u = (onda - sale) / dura;
          const r = rutas[i];
          if (!r || u < 0 || u > 1.9) return;
          aro(r[PUNTOS], ((u - 1) * dura) / 0.9, 9);
          // Una estela que se afina hacia atrás; la cola alcanza a la cabeza al llegar.
          const [cabeza, cola] = [Math.min(1, u) * PUNTOS, Math.max(0, u - 0.5) * PUNTOS];
          if (cola >= PUNTOS) return;
          const en1 = (x: number) => { const [i0, z] = [Math.min(PUNTOS - 1, Math.floor(x)), x - Math.min(PUNTOS - 1, Math.floor(x))]; const [p, q] = [r[i0], r[i0 + 1]]; return { x: p.x + (q.x - p.x) * z, y: p.y + (q.y - p.y) * z, a: Math.min(p.a, q.a) }; };
          const PASOS = 18;
          for (const [grueso, color, fuerza] of [[6, '50 130 255', 0.22], [2.4, '0 96 255', 1]] as const) {
            let p = en1(cola);
            for (let j = 1; j <= PASOS; j++) {
              const q = en1(cola + ((cabeza - cola) * j) / PASOS);
              const fuerte = (j / PASOS) ** 2 * fuerza * q.a;
              if (fuerte > 0.02) {
                g.strokeStyle = `rgb(${color} / ${fuerte.toFixed(3)})`;
                g.lineWidth = grueso * k * (0.2 + (0.8 * j) / PASOS);
                g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke();
              }
              p = q;
            }
          }
          if (u <= 1) {
            const p = en1(cabeza);
            g.globalAlpha = p.a;
            g.drawImage(luz, p.x - 12 * k, p.y - 12 * k, 24 * k, 24 * k);
            g.globalAlpha = 1;
          }
        });
      }
    };

    // La cabeza de cada viaje: un destello de orilla suave, dibujado una sola vez.
    const luz = document.createElement('canvas');
    luz.width = luz.height = 96;
    const d = luz.getContext('2d')!;
    const brillo = d.createRadialGradient(48, 48, 0, 48, 48, 48);
    for (const [x, c] of [[0, 'rgb(0 96 255)'], [0.16, 'rgb(0 96 255)'], [0.26, 'rgb(20 110 255 / 0.7)'], [0.5, 'rgb(50 130 255 / 0.28)'], [1, 'rgb(90 150 255 / 0)']] as const) brillo.addColorStop(x, c);
    d.fillStyle = brillo;
    d.fillRect(0, 0, 96, 96);

    const talla = new ResizeObserver(() => { medir(); pintar(); });
    talla.observe(l);
    const parar = latir(l, (x) => { t = x; pintar(); });
    return () => { parar(); talla.disconnect(); };
  }, []);

  return <canvas ref={lienzo} aria-hidden="true" className={`${s.foto} ${s.red}`} />;
}
