import type { ReactNode } from 'react';
import s from './Portada.module.css';

/* Esquemas propios de la sección Datos, decorativos y sin texto: línea de 1 px sobre negro. */

/* Proyección isométrica: x a la derecha y al frente, y a la izquierda y al frente, z hacia arriba. */
type P3 = [number, number, number];
const iso = (cx: number, cy: number) => ([x, y, z]: P3) =>
  `${(cx + (x - y) * 0.866).toFixed(1)} ${(cy + (x + y) * 0.5 - z).toFixed(1)}`;
const trazo = (p: (a: P3) => string, pts: P3[], cierra = false) => `M${pts.map(p).join('L')}${cierra ? 'Z' : ''}`;
const punto = (p: (a: P3) => string, a: P3, r = 4) => {
  const [cx, cy] = p(a).split(' ');
  return <circle cx={cx} cy={cy} r={r} className={s.punto} />;
};

function Losa({ p, x = 0, y = 0, z, w, d, g }: { p: (a: P3) => string; x?: number; y?: number; z: number; w: number; d: number; g: number }) {
  return (
    <g>
      <path d={trazo(p, [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z - g], [x, y + d, z - g]], true)} />
      <path d={trazo(p, [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z - g], [x + w, y, z - g]], true)} />
      <path d={trazo(p, [[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]], true)} />
    </g>
  );
}

const Esquema = ({ children }: { children: ReactNode }) => (
  <svg aria-hidden="true" className={s.esquema} viewBox="0 0 360 220">{children}</svg>
);

export function DibujoFuentes() {
  const a = iso(120, 74), b = iso(218, 100);
  return (
    <Esquema>
      <path className={s.cable} d="M212 166V190H360" />
      <path className={s.cable} d="M118 152V190H214" />
      <Losa p={a} z={0} w={90} d={70} g={7} />
      {[16, 34, 52].map((y) => <path key={y} d={trazo(a, [[14, y, 0], [y === 52 ? 46 : 76, y, 0]])} />)}
      {punto(a, [66, 52, 0])}
      <Losa p={b} z={0} w={86} d={54} g={7} />
      <path d={trazo(b, [[18, 0, 0], [18, 54, 0]])} /><path d={trazo(b, [[30, 0, 0], [30, 54, 0]])} />
      <path d={trazo(b, [[48, 40, 0], [74, 40, 0]])} />
      {punto(b, [66, 16, 0])}
    </Esquema>
  );
}

export function DibujoBase() {
  const p = iso(180, 26);
  return (
    <Esquema>
      <path className={s.cable} d="M0 190H93M360 190H267" />
      {[-80, -48, -16].map((z) => <Losa key={z} p={p} z={z + 16} w={100} d={100} g={20} />)}
      {[25, 50, 75].map((v) => (
        <g key={v}><path d={trazo(p, [[v, 0, 0], [v, 100, 0]])} /><path d={trazo(p, [[0, v, 0], [100, v, 0]])} /></g>
      ))}
      {punto(p, [62.5, 37.5, 0])}{punto(p, [37.5, 62.5, 0])}{punto(p, [87.5, 87.5, 0])}
      {punto(p, [14, 100, -42], 3)}{punto(p, [14, 100, -74], 3)}
    </Esquema>
  );
}

export function DibujoFicha() {
  return (
    <Esquema>
      <path className={s.cable} d="M0 190H98" />
      <g transform="translate(98 42) skewY(-8)">
        <rect x="14" y="14" width="176" height="150" rx="8" />
        <rect width="176" height="150" rx="8" />
        <circle cx="30" cy="30" r="14" /><path d="M56 25h70M56 37h42M0 60h176" />
        <path d="M28 82v46" />
        {[82, 105, 128].map((y, i) => <g key={y}><path d={`M46 ${y}h${[92, 70, 82][i]}`} /><circle cx="28" cy={y} r="4.5" className={s.punto} /></g>)}
      </g>
    </Esquema>
  );
}
