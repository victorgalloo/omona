/**
 * El anillo de Omona detrás de los apoyos: un tubo de vidrio negro con los filos de las líneas de la entrada, que se mece despacio.
 * El vidrio, los reflejos y la lente vienen del render (`public/portada/anillo-negro/`, ver `IMAGENES-CREDITOS.md`); aquí solo se
 * funden dos posturas vecinas según el tiempo, nunca según el scroll. El lienzo es transparente y mide lo que el anillo: alrededor
 * se ven las líneas (`vidrioLiquido.ts`) y el negro. WebGL 1, sin dependencias.
 */
export type Anillo = { medir: () => void; pintar: (segundos: number) => void; soltar: () => void };

/** El nombre del archivo de cada postura y su lugar en el giro: 1 es el anillo en su sitio, la misma de `quieto.webp`. */
const POSTURAS: [archivo: number, giro: number][] = [[34, 0.9087], [35, 0.955], [36, 1], [37, 1.07], [38, 1.14], [39, 1.21], [40, 1.28]];

/** Un reflejo recorre los filos del tubo, de una punta a la otra del anillo, en 12 segundos, y descansa 4. De 0 a 1.25: la cola sale después. */
const reflejo = (t: number) => Math.min(1.25, ((t % 16) / 12) * 1.25);
/** Va y viene entre las posturas en 24 segundos y arranca en su sitio, así que no salta al tomar el lugar de la imagen quieta. */
const giro = (t: number) => 1.095 + 0.18 * Math.sin((t * Math.PI) / 12 - Math.asin(0.095 / 0.18));

// Cada cuadro trae dos pisos: arriba el anillo sobre negro y abajo, a la mitad, su silueta. Juntos son color con alfa premultiplicado,
// y así se funden y así los compone la página.
const ANILLO = `precision highp float;
uniform float uClaro; // 1: el mismo tubo sobre blanco
uniform vec2 uRes; uniform float uMezcla, uReflejo; uniform sampler2D uUno, uDos;
float azar(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec4 cuadro(sampler2D s, vec2 v) {
  vec3 c = texture2D(s, vec2(v.x, v.y / 1.52)).rgb;
  float a = texture2D(s, vec2(v.x * .5, (1.02 + v.y * .5) / 1.52)).g;
  return vec4(c, max(a, max(c.r, max(c.g, c.b))));
}
void main() {
  vec2 v = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uRes, o = min(v, 1. - v); // 0, 0 arriba a la izquierda
  vec4 c = mix(cuadro(uUno, v), cuadro(uDos, v), uMezcla) * smoothstep(0., .03, min(o.x, o.y));
  // El reflejo: aclara un poco lo que ya brilla, por fuera y por dentro del tubo, en el tramo por donde va pasando. No pinta nada nuevo.
  vec2 q = (v - vec2(.47, .48)) * uRes;
  float w = (uReflejo - fract(atan(q.y, q.x) / 6.2832 - .43)) / .25; // 0 en la punta, 1 en la cola
  c.rgb *= 1. + .6 * smoothstep(0., .3, w) * smoothstep(1., .3, w) * smoothstep(.1, .45, max(c.r, max(c.g, c.b)));
  // Sobre blanco el vidrio no suma luz, la tiñe: el cuerpo deja pasar el papel con un velo azul y cada filo claro se vuelve azul de Omona.
  if (uClaro > 0.) {
    float b = clamp(max(c.r, max(c.g, c.b)), 0., 1.), filo = smoothstep(.10, .85, b);
    float tinta = clamp(.10 * c.a + .34 * smoothstep(.0, .30, b) + .52 * filo, 0., .96);
    c = vec4(mix(vec3(.36, .50, 1.), vec3(.078, .078, .902), filo) * tinta, tinta);
  }
  // Tramado de un nivel: sin él, lo desenfocado hace escalones sobre el negro.
  c.rgb += (azar(gl_FragCoord.xy) + azar(gl_FragCoord.xy + 47.) - 1.) * 1.4 / 255. * c.a;
  gl_FragColor = vec4(clamp(c.rgb, 0., c.a), c.a);
}`;

function compilar(gl: WebGLRenderingContext): WebGLProgram | null {
  const p = gl.createProgram();
  if (!p) return null;
  for (const [tipo, fuente] of [[gl.VERTEX_SHADER, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }'], [gl.FRAGMENT_SHADER, ANILLO]] as const) {
    const s = gl.createShader(tipo);
    if (!s) return null;
    gl.shaderSource(s, fuente); gl.compileShader(s); gl.attachShader(p, s);
  }
  gl.bindAttribLocation(p, 0, 'a');
  gl.linkProgram(p);
  return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
}

/** `listo` avisa una vez, cuando ya están todas las posturas. Si falta alguna, queda la imagen quieta. */
export function montarAnillo(lienzo: HTMLCanvasElement, listo: () => void, claro = false): Anillo | null {
  const gl = lienzo.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
  const p = gl && compilar(gl);
  if (!gl || !p) return null;
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const [uRes, uMezcla, uReflejo, uUno, uDos] = ['uRes', 'uMezcla', 'uReflejo', 'uUno', 'uDos'].map((n) => gl.getUniformLocation(p, n));
  gl.uniform1i(uUno, 0); gl.uniform1i(uDos, 1);
  gl.uniform1f(gl.getUniformLocation(p, 'uClaro'), claro ? 1 : 0);

  // Una textura por postura, subida una sola vez: al animar solo se elige cuáles dos se funden.
  const texturas: WebGLTexture[] = [];
  const corte = new AbortController();
  const carpeta = innerWidth < 700 ? 'cel' : 'compu';
  Promise.all(POSTURAS.map(async ([archivo], i) => {
    const r = await fetch(`/portada/anillo-negro/${carpeta}/${archivo}.webp`, { signal: corte.signal });
    if (!r.ok) throw new Error(String(r.status));
    const b = await createImageBitmap(await r.blob());
    const x = gl.createTexture()!;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, x);
    for (const [n, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, n, v);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, b);
    b.close();
    texturas[i] = x;
  })).then(() => { if (!corte.signal.aborted) listo(); }, () => {});

  return {
    medir: () => {
      const e = Math.min(devicePixelRatio || 1, 2), [an, al] = [Math.round(lienzo.clientWidth * e), Math.round(lienzo.clientHeight * e)];
      if (!an || !al) return;
      if (lienzo.width !== an || lienzo.height !== al) { lienzo.width = an; lienzo.height = al; }
      gl.viewport(0, 0, an, al);
      gl.uniform2f(uRes, an, al);
    },
    pintar: (t) => {
      const g = giro(t), i = Math.max(0, POSTURAS.findIndex(([, x], k) => k === POSTURAS.length - 2 || g < POSTURAS[k + 1][1]));
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texturas[i]);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, texturas[i + 1]);
      gl.uniform1f(uMezcla, Math.min(1, Math.max(0, (g - POSTURAS[i][1]) / (POSTURAS[i + 1][1] - POSTURAS[i][1]))));
      gl.uniform1f(uReflejo, reflejo(t));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    soltar: () => corte.abort(),
  };
}
