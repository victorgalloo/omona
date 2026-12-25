import CUADROS from './anilloCuadros.json';
import { LUZ } from './esmalteBlanco';

/**
 * Lo que hay detrás de los apoyos: el negro se abre a azul marino y el anillo de Omona, un tubo de vidrio, gira y sube desde el
 * desenfoque. El vidrio, los reflejos y la lente vienen del render (`public/portada/anillo/`, ver `IMAGENES-CREDITOS.md`); aquí
 * solo se funden dos cuadros vecinos sobre el fondo. Todo sale de `Momento`, que a su vez sale del scroll. WebGL 1, sin dependencias.
 */
export type Momento = {
  /** Cuánto se abrió el azul, de 0 a 1. */ azul: number;
  /** Lugar en la secuencia: 0, perdido en el fondo; 1, en su sitio; de ahí sigue girando apenas. */ giro: number;
  /** Opacidad del anillo sobre el azul. */ aro: number;
  /** Cuánto le falta por subir, en altos del anillo. */ baja: number;
  /** Cuánto volvió el negro, si lo que sigue es negro. */ noche: number;
  /** Cuánto creció la luz del anillo, si lo que sigue es blanco: 1 es la pantalla entera en blanco puro. */ alba: number;
  /** Alto en pixeles de la franja de abajo donde amanece. 0: la luz sale del anillo y llena la escena. */ franja: number;
};
/** Dónde va el anillo, en pixeles de CSS dentro del lienzo: la caja de `.aro`, que es también su imagen de respaldo. */
export type Caja = { x: number; y: number; w: number; h: number };
export type Escena = { medir: (aro: Caja) => void; pintar: (m: Momento) => void; soltar: () => void };

const FONDO = `precision highp float;
uniform vec2 uRes; uniform vec4 uCaja; uniform float uE, uAzul, uAro, uNoche, uAlba, uFranja, uMezcla; uniform sampler2D uUno, uDos;
${LUZ}
float suave(float a, float b, float x) { x = clamp((x - a) / (b - a), 0., 1.); return x * x * (3. - 2. * x); }
float azar(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y * uE - gl_FragCoord.y) / uE, q = p / uRes; // 0, 0 arriba a la izquierda
  vec3 azul = vec3(0., 26., 122.) / 255.;
  vec2 v = (p - uCaja.xy) / uCaja.zw, o = min(v, 1. - v);
  vec3 c = azul;
  // El render trae el mismo azul de fondo: la orilla se funde para que un escalón de la compresión no dibuje su marco.
  if (min(o.x, o.y) > 0.) c = mix(azul, mix(texture2D(uUno, v).rgb, texture2D(uDos, v).rgb, uMezcla), uAro * suave(0., .05, min(o.x, o.y)));
  // El azul se abre desde el anillo hacia las orillas, y ahí queda apenas más hondo.
  float r = length((p - uCaja.xy - uCaja.zw * .5) / max(uRes.x, uRes.y));
  c *= suave(0., 1., uAzul * 1.7 - r * 1.1) * (1. - .20 * suave(.25, .85, r));
  // De salida el negro sube desde abajo: la orilla de abajo ya es negra cuando la escena se suelta y se une con Ventas.
  c *= 1. - suave(-.5, .5, max(0., uNoche - .2) * 2.5 - .5 - (1. - q.y));
  c *= 1. - suave(.80, .985, q.y) * suave(0., .16, uNoche);
  // De salida hacia el blanco crece la luz del propio anillo: primero se enciende el vidrio, luego se derrama y todo se sobreexpone.
  // Va del azul al blanco sin pasar por gris (ver LUZ).
  if (uAlba > 0. || uFranja > 0.) {
    vec2 e = p - uCaja.xy - uCaja.zw * vec2(.47, .48);
    float f;
    if (uFranja > 0.) {
      // En celular la escena sube con la página: amanece en su propia franja, abajo de los logos, con el arco del anillo.
      float falta = uRes.y - p.y, x = p.x / uRes.x - .5;
      f = min((uFranja * (.16 + mix(.10, .62, uAlba) * sqrt(max(0., 1. - x * x / .38))) - falta) / (uFranja * .115) + 1.2, 9.);
      f = max(f, 7. - falta / uFranja * 26.);
      c += max(c - azul, 0.) * .6 * uAlba;
    } else {
      // Dos luces que se juntan: el halo del anillo y, desde abajo, el mismo arco de los otros cambios de la página.
      float x = q.x - .5;
      float halo = max(0., abs(length(e) - uCaja.w * .30) - uCaja.w * .09) / length(uRes);
      float arco = (1. - q.y) - (-.42 + 2.55 * uAlba) * sqrt(max(0., 1. - x * x / .60));
      f = log(exp(min(9., (-.50 + 1.25 * uAlba - halo) / .11)) + exp(min(9., -arco / .10)));
      c += max(c - azul, 0.) * 1.3 * suave(0., .3, uAlba);
    }
    c = 1. - (1. - min(c, 1.)) * (1. - luz(f) * suave(0., .06, uAlba + uFranja));
  }
  // Tramado de un nivel: sin él, un azul tan parejo hace escalones.
  c += (azar(gl_FragCoord.xy) + azar(gl_FragCoord.xy + 47.) - 1.) * 1.4 / 255. * min(1., uAzul * 3.);
  gl_FragColor = vec4(max(c, 0.), 1.);
}`;

/** Con 3.2 millones de pixeles el anillo se ve nítido en una pantalla densa sin dibujar de más. */
const MAX_PIXELES = 3_200_000;

function compilar(gl: WebGLRenderingContext): WebGLProgram | null {
  const p = gl.createProgram();
  if (!p) return null;
  for (const [tipo, fuente] of [[gl.VERTEX_SHADER, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }'], [gl.FRAGMENT_SHADER, FONDO]] as const) {
    const s = gl.createShader(tipo);
    if (!s) return null;
    gl.shaderSource(s, fuente); gl.compileShader(s); gl.attachShader(p, s);
  }
  gl.bindAttribLocation(p, 0, 'a');
  gl.linkProgram(p);
  return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
}

/** Orden de descarga: primero el anillo en su sitio, luego salteados, para que el recorrido exista completo desde el inicio. */
const ENTERO = CUADROS.indexOf(1);
const orden = (desde: number) => {
  const o = [ENTERO];
  for (const salto of [8, 4, 2, 1]) for (let i = 0; i < CUADROS.length; i += salto) if (!o.includes(i) && CUADROS[i] >= desde) o.push(i);
  return o;
};

/** `listo` avisa cada vez que llega un cuadro; `desde` es el primer lugar de la secuencia que se va a usar. */
export function montarAnillo(lienzo: HTMLCanvasElement, listo: () => void, desde: number): Escena | null {
  const gl = lienzo.getContext('webgl', { alpha: false, antialias: false, depth: false });
  const p = gl && compilar(gl);
  if (!gl || !p) return null;
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(['uRes', 'uCaja', 'uE', 'uAzul', 'uAro', 'uNoche', 'uAlba', 'uFranja', 'uMezcla', 'uUno', 'uDos'].map((n) => [n, gl.getUniformLocation(p, n)]));
  gl.uniform1i(u.uUno, 0); gl.uniform1i(u.uDos, 1);

  // Dos texturas que se turnan: solo se sube un cuadro cuando el recorrido cambia de par.
  const puesta = [-1, -1];
  for (const k of [0, 1]) {
    gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    for (const [n, x] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, n, x);
  }
  const cuadros: (ImageBitmap | undefined)[] = [];
  const corte = new AbortController();
  const bajar = async () => {
    const cola = orden(desde), carpeta = innerWidth < 700 ? 'cel' : 'compu';
    await Promise.all([1, 2, 3, 4].map(async () => {
      for (let i = cola.shift(); i !== undefined; i = cola.shift()) {
        try {
          const r = await fetch(`/portada/anillo/${carpeta}/${String(i).padStart(2, '0')}.webp`, { signal: corte.signal });
          if (!r.ok) continue;
          const b = await createImageBitmap(await r.blob());
          if (corte.signal.aborted) return b.close();
          cuadros[i] = b; listo();
        } catch { if (corte.signal.aborted) return; } // un cuadro que falta lo cubren sus vecinos
      }
    }));
  };
  void bajar();

  /** El cuadro bajado más cercano hacia un lado. */
  const cerca = (i: number, paso: 1 | -1) => { for (let k = i; k >= 0 && k < CUADROS.length; k += paso) if (cuadros[k]) return k; return -1; };
  let caja: Caja = { x: 0, y: 0, w: 1, h: 1 };

  return {
    medir: (aro) => {
      const { clientWidth: w, clientHeight: h } = lienzo;
      if (!w || !h) return;
      const e = Math.min(devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELES / (w * h)));
      const [an, al] = [Math.round(w * e), Math.round(h * e)];
      if (lienzo.width !== an || lienzo.height !== al) { lienzo.width = an; lienzo.height = al; }
      gl.viewport(0, 0, an, al);
      gl.uniform2f(u.uRes, w, h); gl.uniform1f(u.uE, e);
      caja = aro;
    },
    pintar: (m) => {
      let i = CUADROS.findIndex((x) => x > m.giro) - 1;
      if (i < 0) i = m.giro < CUADROS[0] ? 0 : CUADROS.length - 1;
      let [a, b] = [cerca(i, -1), cerca(Math.min(i + 1, CUADROS.length - 1), 1)];
      if (a < 0) a = b; else if (b < 0) b = a;
      if (a >= 0) {
        // Cada cuadro conserva su textura mientras siga en el par, así que un paso sube uno y no dos.
        const vuelta = puesta[1] === a || puesta[0] === b;
        (vuelta ? [b, a] : [a, b]).forEach((n, k) => {
          if (puesta[k] === n) return;
          gl.activeTexture(gl.TEXTURE0 + k); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, cuadros[n]!); puesta[k] = n;
        });
        const f = a === b ? 0 : Math.min(1, Math.max(0, (m.giro - CUADROS[a]) / (CUADROS[b] - CUADROS[a])));
        gl.uniform1f(u.uMezcla, vuelta ? 1 - f : f);
      }
      gl.uniform4f(u.uCaja, caja.x, caja.y + caja.h * m.baja, caja.w, caja.h);
      gl.uniform1f(u.uAzul, m.azul); gl.uniform1f(u.uAro, a < 0 ? 0 : m.aro); gl.uniform1f(u.uNoche, m.noche); gl.uniform1f(u.uAlba, m.alba); gl.uniform1f(u.uFranja, m.franja);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    soltar: () => { corte.abort(); cuadros.forEach((x) => x?.close()); },
  };
}
