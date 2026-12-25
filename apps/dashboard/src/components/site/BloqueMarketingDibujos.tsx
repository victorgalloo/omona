/** Dibujos de «Ñilo», la marca de ejemplo de #marketing. Todo es vector propio y toma su color de la personalidad que lo contiene. */

export const PERSONALIDADES = ['calida', 'precisa', 'atrevida'] as const;
export type Personalidad = (typeof PERSONALIDADES)[number];

const r1 = (n: number) => +n.toFixed(1);

/** Hojas redondas de papel recortado: x, y, tamaño y tono. */
const HOJAS = [
  [-128, -96, 40, 1], [-86, -176, 52, 0], [122, -104, 42, 0], [92, -184, 48, 1], [-4, -236, 58, 1],
  [-34, -112, 40, 0], [44, -122, 46, 2], [-150, -22, 30, 2], [148, -34, 30, 1],
];
const TONOS = [['var(--hoja)', '#176240'], ['var(--hoja2)', '#82a92b'], ['#2f9a63', '#237e4f']];

function PlantaCalida() {
  return (
    <symbol id="mk-planta-calida" viewBox="-190 -310 380 428" overflow="visible">
      <path fill="none" stroke="#176240" strokeWidth="6" strokeLinecap="round" d={HOJAS.map(([x, y]) => `M${r1(x * 0.12)} 0C${r1(x * 0.2)} ${r1(y * 0.5)} ${r1(x * 0.7)} ${r1(y * 0.62)} ${x} ${y}`).join('')} />
      {HOJAS.map(([x, y, r, t]) => {
        const n = (k: number) => r1(r * k);
        return (
          <g key={x} transform={`translate(${x} ${y}) rotate(${r1(Math.atan2(x, -y - 20) * 57.3)})`}>
            <path fill={TONOS[t][0]} d={`M0 ${n(0.62)}C${n(-0.5)} ${n(0.95)} ${-r} ${n(0.35)} ${-r} ${n(-0.22)}C${-r} ${n(-0.85)} ${n(-0.55)} ${n(-1.2)} 0 ${n(-1.2)}C${n(0.55)} ${n(-1.2)} ${r} ${n(-0.85)} ${r} ${n(-0.22)}C${r} ${n(0.35)} ${n(0.5)} ${n(0.95)} 0 ${n(0.62)}Z`} />
            <path fill="none" stroke={TONOS[t][1]} strokeWidth="3.5" strokeLinecap="round" d={`M0 ${n(0.4)}V${n(-0.8)}M${n(-0.5)} ${n(-0.35)}L0 ${n(0.1)}L${n(0.5)} ${n(-0.35)}M${n(-0.36)} ${n(-0.66)}L0 ${n(-0.3)}L${n(0.36)} ${n(-0.66)}`} />
          </g>
        );
      })}
      <path fill="var(--acento)" d="M-84-10C-92 40-78 104-40 112Q0 119 40 112C78 104 92 40 84-10Z" />
      <path fill="#dc4726" d="M52-10C58 40 46 92 14 115Q28 114 40 112C78 104 92 40 84-10Z" />
      <rect x="-94" y="-24" width="188" height="32" rx="16" fill="var(--acento)" />
      <path fill="#dc4726" d="M50-24H78a16 16 0 0 1 0 32H54Z" />
      <path fill="none" stroke="#ffe9d2" strokeWidth="7" strokeLinecap="round" d="M-52 52Q-39 40-26 52T0 52T26 52" />
    </symbol>
  );
}

/** Fronda simétrica sobre su eje: una mitad es el plano y la otra la hoja. */
function PlantaPrecisa() {
  const pares = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10;
    const l = (22 + 92 * Math.sin(Math.PI * (0.16 + 0.78 * t))) * (1 - 0.12 * t);
    const p = (d: number) => `M0 0C${r1(d * l * 0.3)} ${r1(-l * 0.2)} ${r1(d * l * 0.8)} ${r1(-l * 0.13)} ${r1(d * l)} 0C${r1(d * l * 0.75)} ${r1(l * 0.13)} ${r1(d * l * 0.3)} ${r1(l * 0.13)} 0 0Z`;
    return { y: r1(-(26 + t * 240)), giro: r1(28 + 30 * t), lleno: p(1), plano: `${p(-1)}M0 0H${r1(-l)}` };
  });
  return (
    <symbol id="mk-planta-precisa" viewBox="-120 -336 240 442" overflow="visible">
      {pares.map(({ y, giro, lleno, plano }) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path transform={`rotate(${-giro})`} fill="var(--hoja)" d={lleno} />
          <path transform={`rotate(${giro})`} fill="none" stroke="var(--hoja)" strokeWidth="1.6" d={plano} />
        </g>
      ))}
      <path stroke="var(--hoja)" strokeWidth="2.5" d="M0 0V-292" />
      <path fill="var(--hoja)" d="M0-334C13-314 11-300 0-286C-11-300-13-314 0-334Z" />
      <path fill="var(--luz)" stroke="var(--hoja)" strokeWidth="1.6" d="M-62 0H62V104H-62Z" />
      <path fill="var(--hoja2)" d="M-61.200 62H61.200V103.200H-61.200Z" />
      <path stroke="var(--hoja)" strokeWidth="1.6" d="M-62 62H62M62 20h-8M62 34h-8M62 48h-8M62 76h-8M62 90h-8" />
    </symbol>
  );
}

/** Abanico de cuchillas en dos tintas: la hoja vista desde muy cerca. */
function PlantaAtrevida() {
  return (
    <symbol id="mk-planta-atrevida" viewBox="-300 -300 600 600" overflow="visible">
      {Array.from({ length: 17 }, (_, i) => (
        <g key={i} transform={`rotate(${r1(-150 + 18.75 * i)})`}>
          <path fill="var(--hoja)" d="M0 0L-29.400-204L0-300Z" />
          <path fill="var(--hoja2)" d="M0 0L29.400-204L0-300Z" />
        </g>
      ))}
    </symbol>
  );
}

/** Tres logotipos dibujados letra por letra: ninguno usa una fuente. La tilde siempre es una hoja. */
const TILDE: Record<Personalidad, string> = {
  calida: 'M8 32C18 2 56-8 96 8C88 40 46 52 8 32Z',
  precisa: 'M8 24Q44-14 80 24Q44 62 8 24Z',
  atrevida: 'M0 40C4 6 34-6 58 10C74 20 88 16 104 0C102 34 74 48 48 32C32 22 16 24 0 40Z',
};
const CAJA: Record<Personalidad, string> = { calida: '0 0 392 172', precisa: '0 0 344 172', atrevida: '0 0 372 188' };

export function Defs() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
      <symbol id="mk-logo-calida" viewBox={CAJA.calida} overflow="visible">
        <g fill="none" stroke="currentColor" strokeWidth="36" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 152V102a36 36 0 0 1 72 0v50M149 68v84M207 14v108a30 30 0 0 0 30 30" />
          <circle cx="329" cy="110" r="42" />
        </g>
        <circle cx="149" cy="20" r="20" fill="currentColor" />
        <path fill="var(--acento)" d={TILDE.calida} />
        <path fill="none" stroke="var(--fondo)" strokeWidth="4" strokeLinecap="round" d="M26 29Q50 24 72 16" />
      </symbol>
      <symbol id="mk-logo-precisa" viewBox={CAJA.precisa} overflow="visible">
        <path fill="none" stroke="currentColor" strokeWidth="9" d="M8 168V100a36 36 0 0 1 72 0v68M132 168V64M184 168V4M339 116a47.500 47.500 0 1 1-95 0a47.500 47.500 0 1 1 95 0Z" />
        <circle cx="132" cy="28" r="7" fill="currentColor" />
        <path fill="none" stroke="var(--acento)" strokeWidth="5" d={`${TILDE.precisa}M8 24H80`} />
      </symbol>
      <symbol id="mk-logo-atrevida" viewBox={CAJA.atrevida} overflow="visible">
        <path fill="currentColor" fillRule="evenodd" d="M0 48H40L64 104V48H104V188H64L40 132V188H0ZM112 48H156V188H112ZM164 48H208V150H252V188H164ZM260 96a48 48 0 0 1 48-48H324a48 48 0 0 1 48 48V140a48 48 0 0 1-48 48H308a48 48 0 0 1-48-48ZM310 98V138a6 6 0 0 0 12 0V98a6 6 0 0 0-12 0Z" />
        <path fill="var(--tilde, var(--acento))" d={TILDE.atrevida} />
      </symbol>
      <PlantaCalida /><PlantaPrecisa /><PlantaAtrevida />
    </svg>
  );
}

export function Logotipo({ p, className }: { p: Personalidad; className?: string }) {
  return <svg className={className} viewBox={CAJA[p]} overflow="visible"><use href={`#mk-logo-${p}`} /></svg>;
}

export function Planta({ p, className }: { p: Personalidad; className?: string }) {
  const caja = { calida: '-190 -310 380 428', precisa: '-120 -336 240 442', atrevida: '-300 -300 600 600' }[p];
  const [x, y, width, height] = caja.split(' ');
  return <svg className={className} viewBox={caja} overflow="visible"><use href={`#mk-planta-${p}`} {...{ x, y, width, height }} /></svg>;
}

/** Altura de la equis y línea base de cada logotipo: las guías cruzan todo el lienzo. */
const GUIAS: Record<Personalidad, [number, number]> = { calida: [48, 170], precisa: [64, 168], atrevida: [48, 188] };

/** Los nodos de la tilde a medio editar: anclas cuadradas y manijas redondas. */
const NODOS: Record<Personalidad, { anclas: number[][]; manijas: number[][] }> = {
  calida: { anclas: [[8, 32], [96, 8]], manijas: [[8, 32, 18, 2], [8, 32, 46, 52], [96, 8, 56, -8], [96, 8, 88, 40]] },
  precisa: { anclas: [[8, 24], [80, 24]], manijas: [[8, 24, 32, -1.3], [8, 24, 32, 49.300], [80, 24, 56, -1.300], [80, 24, 56, 49.300]] },
  atrevida: { anclas: [[0, 40], [58, 10], [104, 0], [48, 32]], manijas: [[0, 40, 4, 6], [58, 10, 34, -6], [58, 10, 74, 20], [104, 0, 102, 34]] },
};
export function Nodos({ p, className }: { p: Personalidad; className?: string }) {
  const { anclas, manijas } = NODOS[p];
  return (
    <svg className={className} viewBox={CAJA[p]} overflow="visible" fill="#fff" stroke="#05050a" strokeWidth="1.500">
      <path stroke="currentColor" strokeWidth="1" opacity=".22" d={GUIAS[p].map((y) => `M-700 ${y}H1200`).join('')} />
      <path fill="none" d={TILDE[p]} />
      <path fill="none" d={manijas.map(([a, b, c, d]) => `M${a} ${b}L${c} ${d}`).join('')} />
      {manijas.map(([, , x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r="3" />)}
      {anclas.map(([x, y]) => <rect key={x} x={x - 4} y={y - 4} width="8" height="8" />)}
    </svg>
  );
}

/** Regadera de la historia cálida. */
export function Regadera({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 240" overflow="visible">
      <path fill="none" stroke="var(--acento)" strokeWidth="15" strokeLinecap="round" d="M150 66C206 40 236 92 190 128" />
      <path fill="var(--acento)" d="M96 58H176Q184 58 186 66L198 140Q200 154 186 154H98Q86 154 86 142L88 66Q88 58 96 58ZM92 128L42 58L58 48L96 92Z" />
      <path fill="#dc4726" d="M150 58H176Q184 58 186 66L198 140Q200 154 186 154H150Q172 110 150 58Z" />
      <path fill="none" stroke="var(--luz)" strokeWidth="6" strokeLinecap="round" d="M106 116q10-10 20 0t20 0" />
      <rect x="22" y="38" width="56" height="17" rx="8.500" transform="rotate(-36 50 46)" fill="var(--tinta)" />
      <path fill="var(--luz)" d="M28 84c8 11 12 17 12 24a12 12 0 0 1-24 0c0-7 4-13 12-24ZM58 116c8 11 12 17 12 24a12 12 0 0 1-24 0c0-7 4-13 12-24ZM18 144c8 11 12 17 12 24a12 12 0 0 1-24 0c0-7 4-13 12-24Z" />
      <path fill="var(--hoja)" d="M42 240C40 210 18 196-8 198C-4 224 14 238 42 240ZM42 240C40 204 62 184 92 184C92 216 72 238 42 240Z" />
      <path fill="none" stroke="#176240" strokeWidth="4" strokeLinecap="round" d="M42 240Q30 218 12 210M42 240Q52 212 74 200" />
    </svg>
  );
}

export function Gota({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 132 190"><path fill="var(--acento)" d="M66 0C106 54 132 86 132 122A66 66 0 0 1 0 122C0 86 26 54 66 0Z" /></svg>;
}

/** Reloj, señal y batería de un celular cualquiera. */
export function Estado({ className }: { className?: string }) {
  return (
    <div className={className}>
      <b>9:41</b>
      <svg width="44" height="13" viewBox="0 0 44 13" fill="currentColor"><path d="M0 9a1 1 0 0 1 3 0v3a1 1 0 0 1-3 0ZM5 6a1 1 0 0 1 3 0v6a1 1 0 0 1-3 0ZM10 3a1 1 0 0 1 3 0v9a1 1 0 0 1-3 0Z" /><rect x="19.500" y="1.500" width="20" height="10" rx="3" fill="none" stroke="currentColor" /><rect x="21.500" y="3.500" width="14" height="6" rx="1.500" /><rect x="41" y="4.500" width="2" height="4" rx="1" /></svg>
    </div>
  );
}
export function Menu() {
  return <svg width="22" height="14" viewBox="0 0 22 14" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round"><path d="M1.500 2H20.500M1.500 12H20.500" /></svg>;
}
