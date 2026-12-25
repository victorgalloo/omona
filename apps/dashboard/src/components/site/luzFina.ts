/** Las piezas de las luces de la portada: el trazo por donde corren, el cometa que lo recorre y el turno que las deja salir de una en una. */
const PUNTOS = 160;

export const suave = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Un recorrido repartido en pasos iguales, en pixeles del lienzo, con lo que se ve en cada punto (0 a 1). */
export type Trazo = { x: Float32Array; y: Float32Array; a: Float32Array; largo: number };

/** De una línea `x, y, x, y…` a un trazo. `lugar` la lleva a su sitio en el lienzo y dice cuánto se ve ahí; `aparta` la corre
 *  esos pixeles a la derecha de su avance. */
export function trazo(p: number[], lugar: (x: number, y: number, i: number) => [x: number, y: number, seVe: number], aparta = 0): Trazo {
  const q: [number, number, number][] = [];
  for (let i = 0; i < p.length; i += 2) q.push(lugar(p[i], p[i + 1], i / 2));
  const tramos = [0];
  for (let i = 1; i < q.length; i++) tramos.push(tramos[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
  const largo = tramos[tramos.length - 1];
  const t: Trazo = { x: new Float32Array(PUNTOS + 1), y: new Float32Array(PUNTOS + 1), a: new Float32Array(PUNTOS + 1), largo };
  for (let i = 0, k = 1; i <= PUNTOS; i++) {
    const va = (i / PUNTOS) * largo;
    while (k < tramos.length - 1 && tramos[k] < va) k++;
    const u = (va - tramos[k - 1]) / (tramos[k] - tramos[k - 1] || 1);
    [t.x[i], t.y[i], t.a[i]] = [0, 1, 2].map((c) => q[k - 1][c] + (q[k][c] - q[k - 1][c]) * u);
  }
  if (!aparta) return t;
  const [x, y] = [t.x.slice(), t.y.slice()];
  for (let i = 0; i <= PUNTOS; i++) {
    const [a, b] = [Math.max(0, i - 3), Math.min(PUNTOS, i + 3)];
    const [dx, dy] = [x[b] - x[a], y[b] - y[a]];
    const n = aparta / (Math.hypot(dx, dy) || 1);
    t.x[i] = x[i] - dy * n;
    t.y[i] = y[i] + dx * n;
  }
  return t;
}

/** Cada pasada: grueso en pixeles de pantalla, color y fuerza. */
export type Tono = [grueso: number, color: string, fuerza: number][];

/** Dibuja la luz con la punta en `cabeza` y la cola `estela` atrás. Se desvanece por los dos lados: no es una línea que avanza. */
export function cometa(g: CanvasRenderingContext2D, t: Trazo, cabeza: number, estela: number, d: number, tono: Tono) {
  const [fin, inicio] = [Math.min(t.largo, cabeza), Math.max(0, cabeza - estela)];
  if (inicio >= t.largo) return;
  const en = (x: number) => { const k = (x / t.largo) * PUNTOS; const i = Math.min(PUNTOS - 1, Math.floor(k)); const u = k - i; return [t.x[i] + (t.x[i + 1] - t.x[i]) * u, t.y[i] + (t.y[i + 1] - t.y[i]) * u, t.a[i]]; };
  const PASOS = 32;
  g.lineCap = 'butt'; // con punta redonda los tramos translúcidos se enciman y parecen cuentas
  for (const [grueso, color, fuerza] of tono) {
    let p = en(inicio);
    for (let j = 1; j <= PASOS; j++) {
      const x = inicio + ((fin - inicio) * j) / PASOS;
      const q = en(x);
      const w = 1 - (cabeza - x) / estela; // 0 en la cola, 1 en la punta
      const f = w ** 1.6 * (1 - suave(0.8, 1, w)) * fuerza * q[2];
      if (f > 0.008) {
        g.strokeStyle = `rgb(${color} / ${f.toFixed(3)})`;
        g.lineWidth = grueso * d;
        g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke();
      }
      p = q;
    }
  }
}

export type Turnos = { toca: (yo: Element) => boolean; sigue: (yo: Element) => void; seVe: (x: Element) => boolean; soltar: () => void };

/** Una sola luz a la vez: cada quien avisa cuando termina y pasa al siguiente que esté en pantalla. `tambien`: otros de los que se pregunta si se ven. */
export function turnos(orden: Element[], tambien: Element[] = []): Turnos {
  const visibles = new Set<Element>();
  const vigia = new IntersectionObserver((xs) => xs.forEach((x) => visibles[x.isIntersecting ? 'add' : 'delete'](x.target)));
  [...orden, ...tambien].forEach((x) => vigia.observe(x));
  let turno = orden[0];
  const sigue = (yo: Element) => {
    const i = orden.indexOf(yo);
    turno = [...orden.slice(i + 1), ...orden.slice(0, i)].find((x) => visibles.has(x)) ?? yo;
  };
  return {
    toca: (yo) => { if (turno !== yo && !visibles.has(turno)) turno = yo; return turno === yo; },
    sigue,
    seVe: (x) => visibles.has(x),
    soltar: () => vigia.disconnect(),
  };
}
