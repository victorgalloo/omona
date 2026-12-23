/**
 * Lo que hay detrás de los apoyos: el negro se abre a azul eléctrico con grano y un campo de puntos en interferencia lo
 * recorre y se parte en dos para dejar libre la fila de logos. Todo sale de `Momento`, que a su vez sale del scroll: ida y
 * vuelta son la misma película. Los puntos nunca tocan ni dibujan un logo. WebGL 1, sin dependencias.
 */
export type Momento = { azul: number; filo: number; barre: number; abre: number; noche: number };
/** El hueco que piden los logos, en pixeles de CSS: centro y media altura. */
export type Hueco = { centro: number; medio: number };
export type Cielo = { medir: (hueco: Hueco) => void; pintar: (m: Momento, segundos: number) => void };

const COMUN = `precision highp float;
uniform vec2 uRes; uniform float uE, uT, uAzul, uFilo, uBarre, uAbre, uNoche;
float suave(float a, float b, float x) { x = clamp((x - a) / (b - a), 0., 1.); return x * x * (3. - 2. * x); }`;

const FONDO = `${COMUN}
uniform float uTecho; // dónde empieza el texto, de 0 a 1
float azar(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec2 q = vec2(gl_FragCoord.x, uRes.y * uE - gl_FragCoord.y) / (uRes * uE); // 0, 0 arriba a la izquierda
  // La luz cae más hondo en unas columnas que en otras y respira despacio.
  float x = .5 + (q.x - .5) * mix(.55, 1., min(1., uRes.x / uRes.y));
  float hondo = .68 + .25 * exp(-pow((x - .62) / .21, 2.)) - .07 * exp(-pow((x - .93) / .13, 2.)) + .03 * sin(x * 8. + uT * .16) + .02 * sin(x * 15. - uT * .11);
  float d = q.y / (hondo * mix(.35, 1., uAzul));
  // Si los apoyos van apilados empiezan más arriba: la parte clara se recoge para que siempre caigan en azul profundo.
  float tope = min(.52, uTecho / .68);
  d = d < tope ? d * .52 / tope : .52 + (d - tope) * 1.03 / (1.55 - tope);
  vec3 c = mix(vec3(.050, .052, .755), vec3(.028, .032, .44), suave(.52, .84, d));
  c = mix(c, vec3(.010, .012, .13), suave(.80, 1.16, d));
  c = mix(c, vec3(0.), suave(1.05, 1.55, d));
  c = mix(mix(vec3(.07, .08, .86), vec3(.16, .25, .98), uFilo), c, suave(.20, .58, d));
  c = mix(mix(c, vec3(.44, .53, 1.), uFilo), c, suave(.02, .34, d));
  c = mix(mix(c, vec3(.80, .83, 1.), uFilo), c, suave(-.10, .17, d));
  c *= uAzul;
  // De salida el negro sube desde abajo; la orilla de abajo siempre es negra: ahí se une con Ventas.
  c *= 1. - suave(-.5, .5, max(0., uNoche - .2) * 2.5 - .5 - (1. - q.y));
  c *= 1. - suave(.80, .985, q.y);
  // Grano de película: más visible donde hay luz.
  vec2 g = floor(gl_FragCoord.xy / max(1., uE * .75));
  float grano = azar(g) * .65 + azar(floor(g / 2.) + 71.) * .35 - .5;
  c += grano * (.012 + .135 * c.b * vec3(.62, .66, 1.));
  gl_FragColor = vec4(max(c, 0.), 1.);
}`;

const PUNTOS = `${COMUN}
attribute vec2 a; // columna y renglón, de 0 a 1
uniform float uPaso, uCentro, uMedio;
varying vec4 vPunto;
void main() {
  // El campo se recorre a la izquierda con el scroll; lo que sale por una orilla entra por la otra.
  float x = fract(a.x - uBarre * .22 - uT * .0016) * (uRes.x + uPaso * 4.) - uPaso * 2., y = a.y * uRes.y;
  float u = x / max(uRes.x, 700.), v = (y - uCentro) / 900.;
  float fase = uBarre * 3.4 + uT * .13;
  // Dos ondas que se cruzan: donde coinciden, el punto crece.
  float onda = v * 5.2 + .42 * sin(u * 4.1 + fase) + .16 * sin(u * 9.3 - fase * 1.4);
  float luz = pow(.5 + .5 * cos(6.2832 * onda), 1.7) * (.34 + .66 * (.5 + .5 * cos(u * 10.5 + v * 7. - fase * 2.1)));
  // Entra barriendo desde la derecha.
  luz *= suave(0., .55, uBarre * 1.6 - (1. - x / uRes.x));
  // Se parte por la fila: cada renglón se aparta hacia su lado y ninguno queda dentro del hueco.
  float d = y - uCentro, lado = d < 0. ? -1. : 1.;
  float hueco = uAbre * (uMedio + (34. * sin(u * 3.6 + fase * .7) + 34.) * min(1., uRes.x / 900.));
  float lejos = sqrt(d * d + hueco * hueco);
  luz *= mix(1., suave(.05, .8, abs(d) / max(lejos, 1.)), min(1., uAbre * 2.5));
  y = uCentro + lado * lejos;
  // Al abrirse, el campo se acerca: crece hacia abajo y arriba se queda en un rumor sobre el filo claro.
  float cerca = clamp((lejos - uMedio) / (uRes.y * .4), 0., 1.);
  luz *= mix(1., lado < 0. ? .42 : .50 + .35 * cerca, uAbre);
  // De salida se apagan primero en la orilla de abajo, para que Ventas entre sin corte.
  luz *= (1. - suave(.72, 1., y / uRes.y) * suave(0., .2, uNoche)) * (1. - suave(.3, 1., uNoche));
  // Blanco mientras cruza; ya abierto se tiñe de la luz de atrás para que lo único blanco sean los logos.
  vPunto = vec4(mix(vec3(.88, .90, 1.), vec3(.60, .66, 1.), uAbre), luz < .015 ? 0. : (.20 + .72 * luz) * mix(1., .80, uAbre));
  float talla = uPaso * (.74 + (lado > 0. ? .20 * uAbre * cerca : 0.)) * sqrt(clamp(luz, 0., 1.));
  gl_Position = vec4(x / uRes.x * 2. - 1., 1. - y / uRes.y * 2., 0., 1.);
  gl_PointSize = max(talla * uE, 1.);
}`;

const PUNTO = `precision mediump float; varying vec4 vPunto;
void main() { float d = length(gl_PointCoord - .5) * 2.; float a = vPunto.a * (1. - smoothstep(.70, 1., d)); if (a < .01) discard; gl_FragColor = vec4(vPunto.rgb * a, a); }`;

type Programa = { p: WebGLProgram; u: (n: string) => WebGLUniformLocation | null; datos: WebGLBuffer | null; sitio: number; cuantos: number };

function compilar(gl: WebGLRenderingContext, vertices: string, pixeles: string): Programa | null {
  const p = gl.createProgram();
  if (!p) return null;
  for (const [tipo, fuente] of [[gl.VERTEX_SHADER, vertices], [gl.FRAGMENT_SHADER, pixeles]] as const) {
    const s = gl.createShader(tipo);
    if (!s) return null;
    gl.shaderSource(s, fuente); gl.compileShader(s); gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
  const sitios: Record<string, WebGLUniformLocation | null> = {};
  return { p, datos: gl.createBuffer(), sitio: gl.getAttribLocation(p, 'a'), cuantos: 0, u: (n) => (sitios[n] ??= gl.getUniformLocation(p, n)) };
}

/** Presupuesto de pixeles: puntos nítidos en una pantalla densa sin dibujar de más. */
const MAX_PIXELES = 3_200_000;

export function montarCielo(lienzo: HTMLCanvasElement): Cielo | null {
  const gl = lienzo.getContext('webgl', { alpha: false, antialias: false, depth: false });
  const fondo = gl && compilar(gl, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }', FONDO);
  const puntos = gl && compilar(gl, PUNTOS, PUNTO);
  if (!gl || !fondo || !puntos) return null;
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const cargar = (g: Programa, datos: number[]) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, g.datos); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(datos), gl.STATIC_DRAW);
    g.cuantos = datos.length / 2;
  };
  cargar(fondo, [-1, -1, 3, -1, -1, 3]);
  let talla = '';

  return {
    medir: ({ centro, medio }) => {
      const { clientWidth: w, clientHeight: h } = lienzo;
      if (!w || !h) return;
      const e = Math.min(devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELES / (w * h)));
      const [an, al] = [Math.round(w * e), Math.round(h * e)];
      if (lienzo.width !== an || lienzo.height !== al) { lienzo.width = an; lienzo.height = al; }
      gl.viewport(0, 0, an, al);
      const paso = Math.min(13, Math.max(9.5, w / 104));
      if (talla !== (talla = `${w} ${h}`)) {
        const [cols, filas] = [Math.round((w + paso * 4) / paso), Math.ceil(h / paso) + 1], datos: number[] = [];
        for (let i = 0; i < cols; i++) for (let j = 0; j < filas; j++) datos.push(i / cols, (j * paso) / h);
        cargar(puntos, datos);
      }
      for (const g of [fondo, puntos]) {
        gl.useProgram(g.p);
        gl.uniform2f(g.u('uRes'), w, h); gl.uniform1f(g.u('uE'), e);
        if (g === fondo) gl.uniform1f(g.u('uTecho'), (centro - medio) / h);
      }
      gl.uniform1f(puntos.u('uPaso'), paso); gl.uniform1f(puntos.u('uCentro'), centro); gl.uniform1f(puntos.u('uMedio'), medio);
    },
    pintar: (m, segundos) => {
      for (const g of [fondo, puntos]) {
        if (g === puntos && (m.barre <= 0 || m.noche >= 1)) continue;
        gl.useProgram(g.p); gl.bindBuffer(gl.ARRAY_BUFFER, g.datos);
        gl.enableVertexAttribArray(g.sitio); gl.vertexAttribPointer(g.sitio, 2, gl.FLOAT, false, 0, 0);
        gl.uniform1f(g.u('uT'), segundos); gl.uniform1f(g.u('uAzul'), m.azul); gl.uniform1f(g.u('uFilo'), m.filo);
        gl.uniform1f(g.u('uBarre'), m.barre); gl.uniform1f(g.u('uAbre'), m.abre); gl.uniform1f(g.u('uNoche'), m.noche);
        if (g === puntos) gl.enable(gl.BLEND); else gl.disable(gl.BLEND);
        gl.drawArrays(g === puntos ? gl.POINTS : gl.TRIANGLES, 0, g.cuantos);
      }
    },
  };
}
