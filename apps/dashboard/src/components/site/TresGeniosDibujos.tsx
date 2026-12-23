import type { ReactNode } from 'react';
import s from './TresGenios.module.css';

/* Dibujos propios de la portada, todos decorativos y sin texto: los esquemas de Datos y el collage de Marketing. */

const LILA = '#c4baff', LIMA = '#e4ff97', ROSA = '#ffc9c1', AQUA = '#c7f8fb';

function Pieza({ clase, w, h, children }: { clase: string; w: number; h: number; children: ReactNode }) {
  return <svg className={`${s.pieza} ${clase}`} viewBox={`0 0 ${w} ${h}`}>{children}</svg>;
}

/* Cuartos de círculo del mosaico: esquina de la que nace cada uno, en una loseta de 80. */
const CUARTOS = ['M0 0h80a80 80 0 0 1-80 80Z', 'M80 0v80a80 80 0 0 1-80-80Z', 'M80 80H0a80 80 0 0 1 80-80Z', 'M0 80V0a80 80 0 0 1 80 80Z'];
const LOSETAS: [string, string, number][] = [
  [LILA, '#000', 0], ['#000', LIMA, 2], [ROSA, '#000', 1], [AQUA, LILA, 3], ['#000', ROSA, 0],
  [LIMA, '#000', 3], [AQUA, '#000', 1], ['#000', LILA, 3], [LIMA, ROSA, 2], [LILA, '#000', 1],
];

/** Piezas de campaña inventadas: carteles, historia vertical, anuncio, paleta de marca, mosaico y calcomanía. */
export function Collage() {
  return (
    <div aria-hidden="true" className={s.collage}>
      <Pieza clase={s.cartel} w={300} h={400}>
        <rect width="300" height="400" fill={LILA} />
        {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx="150" cy="78" rx="25" ry="56" fill={i % 2 ? '#fff' : LIMA} transform={`rotate(${i * 30} 150 158)`} />)}
        <circle cx="150" cy="158" r="44" />
        <rect x="26" y="318" width="190" height="20" /><rect x="26" y="350" width="124" height="20" />
        <circle cx="258" cy="352" r="16" fill="none" stroke="#000" strokeWidth="5" />
      </Pieza>
      <Pieza clase={s.mosaico} w={400} h={160}>
        <rect width="400" height="160" />
        {LOSETAS.map(([fondo, tinta, giro], i) => (
          <svg key={i} x={(i % 5) * 80} y={Math.floor(i / 5) * 80} width="80" height="80"><rect width="80" height="80" fill={fondo} /><path d={CUARTOS[giro]} fill={tinta} /></svg>
        ))}
      </Pieza>
      <Pieza clase={s.historia} w={220} h={390}>
        <rect width="220" height="390" rx="26" fill={AQUA} />
        {[0, 1, 2].map((i) => <rect key={i} x={18 + i * 63} y="18" width="57" height="5" rx="2.5" opacity={i ? 0.25 : 1} />)}
        <circle cx="34" cy="50" r="15" /><rect x="58" y="46" width="70" height="8" rx="4" />
        <circle cx="110" cy="198" r="86" fill={ROSA} />
        <path d="M54 180h26l62-40v118l-62-38H54a10 10 0 0 1-10-10v-20a10 10 0 0 1 10-10ZM66 226h26l10 42a8 8 0 0 1-8 10H84a8 8 0 0 1-8-6Z" />
        <path d="M160 170a36 36 0 0 1 0 58M176 150a62 62 0 0 1 0 98" fill="none" stroke="#000" strokeWidth="9" strokeLinecap="round" />
        <path d="m98 318 12-11 12 11" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="42" y="330" width="136" height="38" rx="19" /><rect x="76" y="345" width="68" height="8" rx="4" fill={LIMA} />
      </Pieza>
      <Pieza clase={s.anuncio} w={360} h={340}>
        <rect width="360" height="340" rx="16" fill={ROSA} />
        <circle cx="42" cy="38" r="18" /><rect x="72" y="26" width="104" height="8" rx="4" /><rect x="72" y="42" width="64" height="8" rx="4" opacity=".35" />
        <rect x="20" y="72" width="320" height="186" fill="#fff" />
        <circle cx="180" cy="168" r="70" fill={LIMA} />
        <path d="M20 226h320v32H20Z" />
        <path d="M156 126h48v14c16 8 22 20 22 36v50h-92v-50c0-16 6-28 22-36Z" fill={LILA} /><rect x="152" y="98" width="56" height="28" rx="4" />
        <rect x="134" y="180" width="92" height="28" fill="#fff" /><circle cx="180" cy="194" r="8" />
        <rect x="20" y="280" width="130" height="10" rx="5" /><rect x="20" y="302" width="88" height="10" rx="5" opacity=".35" />
        <rect x="224" y="276" width="116" height="42" rx="21" /><rect x="252" y="293" width="60" height="8" rx="4" fill="#fff" />
      </Pieza>
      <Pieza clase={s.paleta} w={352} h={236}>
        <rect x="8" y="8" width="336" height="220" fill={LIMA} />
        <path d="M36 118a42 42 0 0 1 84 0ZM78 118h42a42 42 0 0 1-42 42ZM36 118h42v42a42 42 0 0 1-42-42Z" /><circle cx="99" cy="97" r="9" fill={LIMA} />
        {[LILA, ROSA, AQUA, '#fff', '#000'].map((c, i) => <rect key={c} x={154 + i * 33} y="36" width="33" height="124" fill={c} />)}
        <rect x="36" y="188" width="84" height="9" rx="4.5" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={170.5 + i * 33} cy="192" r="5" />)}
        <path d="M8 8h336v220H8z" fill="none" stroke="#000" strokeWidth="2" />
        {[[8, 8], [344, 8], [8, 228], [344, 228]].map(([x, y]) => <rect key={`${x}-${y}`} x={x - 7} y={y - 7} width="14" height="14" fill="#fff" stroke="#000" strokeWidth="2" />)}
      </Pieza>
      <Pieza clase={s.diana} w={280} h={370}>
        <rect width="280" height="370" fill={ROSA} />
        {[112, 82, 52, 22].map((r, i) => <circle key={r} cx="140" cy="146" r={r} fill={i % 2 ? ROSA : '#000'} />)}
        <path d="m136 142 118 52-50 18-20 50Z" fill={AQUA} stroke="#000" strokeWidth="7" strokeLinejoin="round" />
        <rect x="24" y="296" width="150" height="18" /><rect x="24" y="326" width="96" height="18" />
      </Pieza>
      <Pieza clase={s.sello} w={200} h={200}>
        <g fill={AQUA}>{Array.from({ length: 8 }, (_, i) => <circle key={i} cx="100" cy="38" r="34" transform={`rotate(${i * 45} 100 100)`} />)}<circle cx="100" cy="100" r="64" /></g>
        <circle cx="78" cy="84" r="9" /><circle cx="122" cy="84" r="9" />
        <path d="M66 108a36 36 0 0 0 68 0Z" />
      </Pieza>
    </div>
  );
}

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
