/**
 * El fondo de las secciones blancas: esmalte blanco pulido. Un solo shader WebGL 1, sin dependencias.
 *
 * Es una superficie casi plana, con ondas anchas y lentas, que refleja un estudio: cajas de luz blancas de orilla limpia y,
 * entre ellas, el aire frío del cuarto con un azul Omona muy tenue. Las ondas viven en la página, no en la pantalla: al bajar,
 * los reflejos resbalan sobre ellas.
 *
 * También dibuja los cambios de tema en las orillas del bloque: el blanco es luz sobreexpuesta y el negro, donde no llega. Entre
 * los dos siempre pasa por el azul (el canal azul se llena primero), así que no hay grises a medio camino.
 */
export const LUZ = `
// De la intensidad al color: 0 es negro, mucho es blanco puro.
vec3 luz(float f) { return 1. - exp(-max(0., exp(f) - .0015) * vec3(.075, .095, 1.)); }`;

export const FRAGMENTO = `precision highp float;
uniform vec2 uRes;    // tamaño del lienzo en pixeles de CSS
uniform float uE;     // pixeles del lienzo por pixel de CSS
uniform float uT;     // segundos
uniform vec2 uBloque; // cuánto del bloque quedó arriba del lienzo; alto del bloque
uniform vec4 uCambio; // alto del cambio de arriba y de abajo; cuánto creció cada uno, de 0 a 1
uniform float uUne;   // 1: arriba llega de una escena que ya terminó en blanco puro
${LUZ}
float azar(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }

float onda(vec2 p) {
  p += .42 * vec2(sin(p.y * 1.25 + uT * .050), sin(p.x * .95 - uT * .041));
  return .62 * sin(p.x * 1.05 + p.y * 1.55 + uT * .045)
       + .30 * sin(p.x * -1.9 + p.y * 1.15 + 1.7 - uT * .057)
       + .10 * sin(p.x * 2.9 + p.y * 2.3 + 4.1 + uT * .072);
}

vec3 esmalte(vec2 p) {
  float d = .012, h = onda(p);
  vec2 g = vec2(onda(p + vec2(d, 0.)) - h, onda(p + vec2(0., d)) - h) / d;
  vec3 n = normalize(vec3(-g * .42, 1.));
  float a = dot(n.xy, normalize(vec2(.46, .89))), b = dot(n.xy, normalize(vec2(.90, -.44)));
  // El cuarto: casi blanco, un poco más frío donde la superficie deja de mirar a la luz.
  vec3 c = mix(vec3(.966, .979, .996), vec3(.850, .894, .978), smoothstep(-.04, .40, a));
  // Azul Omona, solo reflejado: una franja ancha y tenue junto a la sombra.
  c = mix(c, vec3(.44, .58, 1.), .13 * smoothstep(.10, .30, a) * smoothstep(.54, .33, a));
  // Junto a la orilla limpia de cada luz el azul se hace más hondo: el salto de blanco puro a azul es lo que se lee como brillo.
  float t = a + .10 * b;
  c = mix(c, vec3(.52, .65, 1.), .46 * smoothstep(.0190, .0205, a) * exp(-max(0., a - .02) / .042));
  c = mix(c, vec3(.42, .56, 1.), .50 * smoothstep(.2415, .2405, t) * exp(-max(0., .24 - t) / .034));
  // Cajas de luz: de un lado la orilla es limpia, del otro se desvanece. Y un filo delgado, el tubo de luz del cuarto.
  float caja = smoothstep(.0204, .0190, a) * smoothstep(-.40, -.06, a);
  float tira = smoothstep(.2400, .2412, t) * smoothstep(.40, .28, t);
  float ancho = .0035 + .0045 * sin(b * 9. + 1.), filo = smoothstep(ancho + .0009, ancho - .0003, abs(a - .040)) * smoothstep(.0002, .003, ancho);
  c = mix(c, vec3(1.), caja);
  c = mix(c, vec3(1.), .96 * tira);
  c = mix(c, vec3(1.), .95 * filo);
  return c;
}

void main() {
  vec2 q = vec2(gl_FragCoord.x, uRes.y * uE - gl_FragCoord.y) / uE;
  float y = q.y + uBloque.x, x = q.x / uRes.x - .5, falta = uBloque.y - y;
  float escala = 1.9 / sqrt(uRes.x * uRes.y);
  vec3 c = esmalte(vec2(q.x, y - uBloque.x * .42) * escala * vec2(1., 1.) + vec2(.3, 1.1));
  // Junto a la escena de los apoyos el esmalte nace del blanco puro en que terminó la luz.
  c = mix(vec3(1.), c, mix(1., smoothstep(0., uRes.y * .34, y), uUne));
  // Amanecer (arriba) y ocaso (abajo): el borde de la luz es un arco, como el del anillo, que se abre al bajar.
  float arco = sqrt(max(0., 1. - x * x / .38)), f = 9.;
  if (uCambio.x > 0. && y < uCambio.x * 1.6) {
    float alto = uCambio.x, orilla = alto * (.86 - mix(.10, .52, uCambio.z) * arco);
    f = (y - orilla) / (alto * .105) + 1.2;
    f = min(f, (y / alto) * 26. - 7.);
    c = mix(vec3(1.), c, smoothstep(2.4, 6., f)) * luz(f);
  }
  if (uCambio.y > 0. && falta < uCambio.y * 1.6) {
    float alto = uCambio.y, orilla = alto * (.10 + mix(.10, .52, uCambio.w) * arco);
    f = (falta - orilla) / (alto * .105) - .6;
    f = min(f, (falta / alto) * 26. - 7.);
    c = mix(vec3(1.), c, smoothstep(2.4, 6., f)) * luz(f);
  }
  // Tramado de un nivel contra los escalones; en el negro puro no, para que la unión con la sección vecina no se note.
  c += (azar(gl_FragCoord.xy) + azar(gl_FragCoord.xy + 47.) - 1.) * 1.5 / 255. * smoothstep(.002, .03, c.b);
  gl_FragColor = vec4(c, 1.);
}`;

export type Vista = {
  t: number;
  /** Pixeles del bloque que quedaron arriba del lienzo. */ arriba: number;
  /** Alto del bloque. */ alto: number;
  /** Alto del cambio de arriba y del de abajo; 0 si no hay. */ amanece: number; anochece: number;
  /** Cuánto se abrió cada arco. */ sol: number; noche: number;
  une: boolean;
};

/** La superficie es suave: con menos de un millón de pixeles se ve igual y no cuesta. */
const MAX_PIXELES = 900_000;

export function montarEsmalte(lienzo: HTMLCanvasElement): { medir: () => void; pintar: (v: Vista) => void } | null {
  const gl = lienzo.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' });
  const p = gl?.createProgram();
  if (!gl || !p) return null;
  for (const [tipo, fuente] of [[gl.VERTEX_SHADER, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }'], [gl.FRAGMENT_SHADER, FRAGMENTO]] as const) {
    const s = gl.createShader(tipo);
    if (!s) return null;
    gl.shaderSource(s, fuente); gl.compileShader(s); gl.attachShader(p, s);
  }
  gl.bindAttribLocation(p, 0, 'a');
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const [uRes, uE, uT, uBloque, uCambio, uUne] = ['uRes', 'uE', 'uT', 'uBloque', 'uCambio', 'uUne'].map((n) => gl.getUniformLocation(p, n));
  return {
    medir: () => {
      const { clientWidth: w, clientHeight: h } = lienzo;
      if (!w || !h) return;
      const e = Math.min(devicePixelRatio || 1, Math.sqrt(MAX_PIXELES / (w * h)));
      const [an, al] = [Math.round(w * e), Math.round(h * e)];
      if (lienzo.width !== an || lienzo.height !== al) { lienzo.width = an; lienzo.height = al; }
      gl.viewport(0, 0, an, al);
      gl.uniform2f(uRes, w, h); gl.uniform1f(uE, e);
    },
    pintar: (v) => {
      gl.uniform1f(uT, v.t); gl.uniform2f(uBloque, v.arriba, v.alto); gl.uniform1f(uUne, v.une ? 1 : 0);
      gl.uniform4f(uCambio, v.amanece, v.anochece, v.sol, v.noche);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
