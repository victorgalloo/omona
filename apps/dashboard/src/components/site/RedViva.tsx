'use client';

import { useEffect, useRef } from 'react';
import { latir, quieto } from './latir';
import { luzDeFondo } from './luzDeFondo';
import { cometa, suave, trazo, turnos, type Tono, type Trazo } from './luzFina';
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
/** Dos luces por vuelta, la segunda un poco después; cada una sale de México y va de ciudad en ciudad hasta donde acaba su camino. */
const [LUCES, DESPUES, PAUSA] = [2, 2.4, 1.8];
const LENTO = 2.1;
const PUNTOS = 40;
/** Más clara que las líneas de la foto, que ya son azul Omona: encima de ellas se lee como luz. */
const TONO: Tono = [[5, '70 130 255', 0.2], [1.8, '90 150 255', 0.9]];

type V = [number, number, number];
const rad = Math.PI / 180;
const en = ([la, lo]: [number, number]): V => [Math.cos(la * rad) * Math.cos(lo * rad), Math.cos(la * rad) * Math.sin(lo * rad), Math.sin(la * rad)];
const por = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const angulo = (a: string, b: string) => Math.acos(por(en(NODOS[a]), en(NODOS[b])));

type Tramo = { de: string; a: string; dura: number };
/** Los caminos completos: de México, por la vía más corta, a cada ciudad donde la red termina. Van salteados para que dos seguidos no se parezcan. */
const CAMINOS: Tramo[][] = (() => {
  const hasta: Record<string, Tramo[]> = { cdmx: [], qro: [], mty: [], cancun: [], maz: [] };
  const quedan = TRAMOS.map(([a, b]) => ({ a, b, dura: LENTO * (0.7 + 1.25 * angulo(a, b)) }));
  const tarda = (x: string) => hasta[x]?.reduce((s, y) => s + y.dura, 0) ?? Infinity;
  while (quedan.length) {
    const i = quedan.reduce((m, { a, b }, k) => (Math.min(tarda(a), tarda(b)) < Math.min(tarda(quedan[m].a), tarda(quedan[m].b)) ? k : m), 0);
    const [{ a, b, dura }] = quedan.splice(i, 1);
    const [de, al] = tarda(a) <= tarda(b) ? [a, b] : [b, a];
    if (tarda(de) + dura < tarda(al)) hasta[al] = [...hasta[de], { de, a: al, dura }];
  }
  const todos = Object.values(hasta).filter((c) => c.length);
  const puntas = todos.filter((c) => !todos.some((o) => o.length > c.length && o[c.length - 1].a === c[c.length - 1].a));
  return puntas.map((_, i) => puntas[(i * 7) % puntas.length]);
})();

/** La luz que recorre la red de fibra, encima de la foto, por turnos con la de las cintas del fondo. Sin JS o con movimiento reducido queda la foto sola. */
export function RedViva() {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const fondo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const l = lienzo.current;
    const g = l?.getContext('2d');
    const seccion = l?.parentElement;
    if (!l || !g || !seccion || !fondo.current || quieto()) return;
    const turno = turnos([l, seccion], [fondo.current]);
    const pararFondo = luzDeFondo(seccion, fondo.current, turno);
    const vertical = matchMedia('(max-width: 899px)');
    let caminos: (Trazo & { dura: number })[] = [];
    let d = 1;

    const medir = () => {
      const [w, h] = [l.clientWidth, l.clientHeight];
      if (!w || !h) return;
      const f = vertical.matches ? ALTO : ANCHO;
      d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1_300_000 / (w * h)));
      l.width = Math.round(w * d);
      l.height = Math.round(h * d);
      // El mismo encuadre que `object-fit: cover` le da a la foto.
      const z = Math.max(w / f.w, h / f.h);
      const [ox, oy] = [(w - f.w * z) * (vertical.matches ? 0.5 : 0.7), (h - f.h * z) / 2];
      const frente = en([20, f.lon]);
      const este: V = [-Math.sin(f.lon * rad), Math.cos(f.lon * rad), 0];
      const norte: V = [frente[1] * este[2] - frente[2] * este[1], frente[2] * este[0] - frente[0] * este[2], frente[0] * este[1] - frente[1] * este[0]];
      const arco = ({ de, a }: Tramo) => {
        const [p, q, mide] = [en(NODOS[de]), en(NODOS[a]), angulo(de, a)];
        return Array.from({ length: PUNTOS + 1 }, (_, i) => {
          const u = i / PUNTOS;
          const alza = (1 + (0.05 + 0.2 * mide) * Math.sin(Math.PI * u) ** 0.9) / Math.sin(mide);
          const m = p.map((c, n) => (Math.sin((1 - u) * mide) * c + Math.sin(u * mide) * q[n]) * alza) as V;
          const [x, y, fondo] = [por(m, este), por(m, norte), por(m, frente)];
          const [ix, iy] = [f.x + x * f.r, f.y - y * f.r];
          const seVe = fondo > 0 || x * x + y * y > 1 ? Math.min(1, Math.max(0.15, 0.45 + fondo * 1.1)) : 0;
          return { x: (ox + ix * z) * d, y: (oy + iy * z) * d, a: seVe * (1 - suave(f.pie[0], f.pie[1], iy / f.h)) * (1 - suave(0.93, 1, ix / f.w)) };
        });
      };
      caminos = CAMINOS.map((c) => {
        const puntos = c.flatMap(arco);
        return { dura: c.reduce((s, x) => s + x.dura, 0), ...trazo(puntos.flatMap((p) => [p.x, p.y]), (x, y, i) => [x, y, puntos[i].a]) };
      });
    };

    let [vuelta, va, antes] = [0, 0, 0];
    const suyos = () => (caminos.length ? Array.from({ length: LUCES }, (_, i) => caminos[(vuelta * LUCES + i) % caminos.length]) : []);
    const pintar = () => {
      g.clearRect(0, 0, l.width, l.height);
      if (!va) return;
      suyos().forEach((c, i) => {
        const estela = Math.min(0.5 * c.largo, 150 * d);
        const u = (va - i * DESPUES) / c.dura;
        if (u > 0 && u < 1) cometa(g, c, u * (c.largo + estela), estela, d, TONO);
      });
    };

    const talla = new ResizeObserver(() => { medir(); pintar(); });
    talla.observe(l);
    const parar = latir(l, (t) => {
      const paso = t - antes;
      antes = t;
      if (!turno.toca(l)) { if (va) { va = 0; pintar(); } return; }
      va += paso;
      pintar();
      if (va < Math.max(...suyos().map((c, i) => c.dura + i * DESPUES)) + PAUSA) return;
      va = 0;
      vuelta++;
      turno.sigue(l);
    });
    return () => { parar(); pararFondo(); turno.soltar(); talla.disconnect(); };
  }, []);

  return (
    <>
      <canvas ref={fondo} aria-hidden="true" className={`${s.luces} ${s.reflejo}`} />
      <canvas ref={lienzo} aria-hidden="true" className={`${s.foto} ${s.red}`} />
    </>
  );
}
