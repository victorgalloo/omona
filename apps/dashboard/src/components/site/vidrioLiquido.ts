/**
 * Vidrio líquido de la entrada: un solo shader WebGL 1, sin dependencias.
 *
 * Son cintas de vidrio con canto redondo (perfil de cuarto de círculo). Por cada pixel se recorren de la más cercana
 * a la más lejana: cada una desvía la mirada según su normal (refracción real, índice 1.46), suma su reflejo y deja
 * pasar lo de atrás. Al fondo hay dos focos azules en esquinas opuestas y el centro en negro, donde va el titular.
 *
 * El material es uno solo; el dibujo es una `Composicion` (`lib/composiciones.ts`): por dónde pasa cada cinta, cuánto se curva y dónde
 * están los focos. Sin ella sale la de la portada.
 *
 * Con `claro` el mismo dibujo va sobre blanco, el fondo principal del sitio: el vidrio ya no suma luz, la tiñe. Cada cinta deja pasar el blanco
 * con un degradado azul, lo junta en su filo y echa una sombra azul. Es otra compilación (`#define CLARO`): el negro no cambia.
 */
import { PORTADA, type Composicion } from '@/lib/composiciones';

const VERTICES = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

export const FRAGMENTO = `precision highp float;
uniform vec2 uRes; // pixeles del lienzo
uniform vec2 uVista; // la primera pantalla, en pixeles del lienzo: ahí se compone la luz y de ahí las cintas siguen hacia abajo
uniform float uT;  // segundos
uniform vec4 uZonas[18]; // cajas de texto y logos en pixeles del lienzo: x0, y0, x1, y1 desde arriba
uniform float uBorde; // difuminado de esas cajas
uniform float uTope; // brillo máximo detrás de un texto
uniform vec4 uCintas[5]; // de la más cercana a la más lejana: lugar (1 = la esquina), vaivén, fase, medio ancho; 0 = no hay
uniform vec4 uFormas[5]; // giro contra la diagonal, ritmo de la curva, peso de la onda corta, arco
uniform vec4 uFocos; // los dos focos, en medias pantallas
uniform vec2 uLuz; // hacia dónde está la caja de luz
uniform float uLado; // -1: las cintas bajan por la otra diagonal
uniform float uSigue; // 1: la entrada sigue más abajo de la primera pantalla, con sus cintas
uniform vec2 uEje; // a lo ancho de las cintas, si su inclinación no depende de la proporción de la pantalla; 0 = la diagonal
uniform float uLargo; // 1: las cintas bajan por una página entera, serpenteando
uniform float uDesde; // pixeles que hay arriba de este lienzo: una página larga se pinta por tramos

const vec3 AZUL = vec3(.0070, .0070, .791); // #1414E6 en luz lineal

vec2 cruza, corre, esquina, haz; // ejes: a lo ancho y a lo largo de las cintas; media pantalla; hacia dónde está la luz
float T; // el segundo de este pixel

float raya(float x, float c, float w) { float d = (x - c) / w; return exp(-d * d); }
float foco(vec2 p, vec2 q, float r) { vec2 d = (p - q) / r; return exp(-dot(d, d)); }

// La luz que hay detrás del vidrio: dos focos en esquinas opuestas, centro negro.
vec3 fondo(vec2 p) {
  if (uLargo > 0.) { // focos a los dos lados, a pasos desiguales: ninguno se repite
    float l = 0.;
    for (int i = 0; i < 12; i++) {
      float k = float(i);
      l += (.050 + .030 * sin(k * 1.7)) * foco(p, vec2(sin(k * 2.4 + 2.2) * .95 * esquina.x, k * .86 - .35 + .22 * sin(k * 3.1)), .50);
    }
    return AZUL * l;
  }
  return AZUL * (.065 * foco(p, uFocos.xy * esquina, .46) + .08 * foco(p, uFocos.zw * esquina, .52));
}

// Lo que el vidrio refleja según hacia dónde mira la superficie: una caja de luz larga y un relleno azul.
vec3 estudio(vec3 n, float u, float fase) {
  float w = dot(n.xy, haz);
  float vida = .5 + .5 * sin(u * 2.7 + fase * 3.1 + T * .17);
  float otra = .5 + .5 * sin(u * 2.2 - fase * 1.9 - T * .14);
  // El brillo engorda y adelgaza a lo largo; el azul se abre un poco más que el blanco, como en un canto pulido.
  float g = .024 + .024 * vida;
  vec3 c = (vec3(.78, .85, 1.) * raya(w, -.83, g) + vec3(.05, .10, .62) * raya(w, -.82, g * 2.3)) * (.10 + .84 * vida);
  c += vec3(.62, .72, 1.) * raya(w, -.56, .016) * .06 * vida;
  c += AZUL * (raya(w, .72, .19) * (.04 + .36 * otra) + raya(w, -.62, .20) * .10 * vida);
  c += vec3(.34, .45, 1.) * raya(w, .93, .035) * (.10 + .50 * otra);
  return c;
}

// Una cinta de vidrio: f como en uCintas, con el lugar ya en medidas de p; g como en uFormas.
void capa(inout vec2 p, inout vec3 luz, inout float paso, vec4 f, vec4 g, float px) {
  float u = dot(p, corre);
  float a = u * 2.3 * g.y + f.z + T * .14, b = u * 4.7 * g.y - f.z * 1.7 - T * .11;
  float c = f.x + f.y * (sin(a) + g.z * sin(b)) + g.w * u * u;
  float pend = f.y * g.y * (2.3 * cos(a) + g.z * 4.7 * cos(b)) + 2. * g.w * u;
  float largo = sqrt(1. + pend * pend);
  float medio = f.w * (1. + .42 * sin(u * 2. + f.z * 2.3 - T * .12));
  float s = (dot(p, cruza) - c) / largo / medio; // -1 y 1 son las orillas
  float m = smoothstep(px, -px, (abs(s) - 1.) * medio);
  if (m <= 0.) { // luz que el vidrio junta y derrama junto a su orilla de abajo
    float fuera = (abs(s) - 1.) * medio;
    if (s > 0.) luz += paso * AZUL * .075 * exp(-fuera / .035) * (.4 + .6 * sin(u * 2.2 - f.z * 1.9 - T * .14));
    return;
  }
  vec2 lado = (cruza - corre * pend) / largo;
  s = clamp(s, -.999, .999);
  float h = sqrt(1. - s * s);
  vec3 n = vec3(lado * s, h);
  haz = uLargo > 0. ? lado : uLuz; // al serpentear, el canto dobla: la luz lo acompaña o se apagaría en cada vuelta
  float fres = pow(1. - h, 3.);
  luz += paso * m * (estudio(n, u, f.z) + vec3(.34, .44, 1.) * fres * .10);
  float k = clamp(s, -.965, .965); // en el filo la mirada se quiebra tanto que saldría ruido; el pixel de la orilla no desvía
  vec3 r = refract(vec3(0., 0., -1.), vec3(lado * k, sqrt(1. - k * k)), 1. / 1.46);
  p += step(.999, m) * r.xy / max(-r.z, .2) * (h * medio * 1.3 + .03);
  paso *= 1. - m * (.42 + .45 * fres);
}

#ifdef CLARO
const vec3 HONDO = vec3(.02, .25, 1.); // el azul de Omona diluido en blanco
const vec3 FILO = vec3(.02, .06, .84); // y pleno, solo en el filo
// Sobre blanco las líneas acompañan: primero se lee la letra (Victor, 28-dic-2026). Cuánto pesa cada cosa, de 0 a 1.
const float LINEA = .17; // el filo
const float CUERPO = .24; // el cuerpo de la cinta y su sombra
const float CHARCO = .30; // los charcos de azul del fondo
const float DETRAS = .30; // lo que queda de todo eso detrás de la letra
const float PISO = .81; // lo más oscuro en cualquier punto (luminancia): 1.22:1 contra el blanco
vec3 pasa = vec3(1.); // lo que llega del blanco de atrás, por color

// La misma cinta, sobre blanco. f y g, como en capa.
void capaClara(inout vec2 p, inout vec3 luz, vec4 f, vec4 g, float px) {
  float u = dot(p, corre);
  float a = u * 2.3 * g.y + f.z + T * .14, b = u * 4.7 * g.y - f.z * 1.7 - T * .11;
  float c = f.x + f.y * (sin(a) + g.z * sin(b)) + g.w * u * u;
  float pend = f.y * g.y * (2.3 * cos(a) + g.z * 4.7 * cos(b)) + 2. * g.w * u;
  float largo = sqrt(1. + pend * pend), medio = f.w * (1. + .42 * sin(u * 2. + f.z * 2.3 - T * .12));
  float s = (dot(p, cruza) - c) / largo / medio, d = (abs(s) - 1.) * medio, m = smoothstep(px, -px, d);
  float vida = .5 + .5 * sin(u * 2.7 + f.z * 3.1 + T * .17), otra = .5 + .5 * sin(u * 2.2 - f.z * 1.9 - T * .14);
  if (m < 1. && s > 0.) pasa *= mix(vec3(1.), mix(vec3(1.), HONDO, CUERPO * (.15 + .24 * otra)), (1. - m) * exp(-max(d, 0.) / (.030 + .035 * otra))); // su sombra
  if (m <= 0.) return;
  float w = clamp(s * .5 + .5, 0., 1.); // 0 en la orilla de la luz, 1 en la de la sombra
  // El cuerpo casi no tiñe donde le pega la luz y se carga hacia la otra orilla.
  vec3 tono = mix(vec3(1.), HONDO, CUERPO * ((.01 + .08 * otra) * smoothstep(0., .7, w) + (.12 + .36 * vida) * pow(w, 5.)));
  tono *= mix(vec3(1.), HONDO, LINEA * .22 * exp(-w * medio / .010)); // la otra orilla, apenas dibujada
  tono *= mix(vec3(1.), FILO, LINEA * (.40 + .45 * vida) * smoothstep(4.5 * px + .006, 0., (1. - w) * 2. * medio)); // el filo
  float brillo = smoothstep(px * 1.5, -px * 1.5, abs(w - .74) * medio - medio * (.055 + .06 * vida)) * (.55 + .45 * vida); // la luz corrida, blanco pleno
  luz += pasa * m * brillo;
  pasa *= mix(vec3(1.), tono * (1. - brillo), m);
  vec2 lado = (cruza - corre * pend) / largo;
  float k = clamp(s, -.965, .965), h = sqrt(1. - k * k);
  vec3 r = refract(vec3(0., 0., -1.), vec3(lado * k, h), 1. / 1.46);
  p += step(.999, m) * r.xy / max(-r.z, .2) * (h * medio * 1.3 + .03);
}
#endif

float azar(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }

// Detrás del texto blanco los brillos se atenúan: con .13 el blanco queda en 5:1 o más en todo momento.
float calma(vec2 q) {
  float m = 0.;
  for (int i = 0; i < 18; i++) {
    vec4 z = uZonas[i];
    vec2 d = max(z.xy - q, q - z.zw);
    if (z.z > 0.) m = max(m, 1. - smoothstep(uBorde * .08, uBorde, length(max(d, 0.))));
  }
  return m;
}

void main() {
  float lado = min(uVista.x, uVista.y);
  vec2 q = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y + uDesde), p = (q - .5 * uVista) / lado;
  esquina = .5 * uVista / lado;
  p.x *= uLado;
  vec2 eje = uEje.x > 0. ? uEje : normalize(esquina.yx + .3);
  T = uT;
  float px = 1. / lado, paso = 1.;
  vec3 luz = vec3(0.);
  for (int i = 0; i < 5; i++) {
    vec4 f = uCintas[i], g = uFormas[i];
    if (f.w <= 0.) continue;
    float co = cos(g.x), si = sin(g.x);
    cruza = vec2(eje.x * co - eje.y * si, eje.x * si + eje.y * co);
    corre = vec2(-cruza.y, cruza.x);
#ifdef CLARO
    capaClara(p, luz, vec4(f.x * dot(esquina, abs(cruza)), f.yzw), g, px);
#else
    capa(p, luz, paso, vec4(f.x * dot(esquina, abs(cruza)), f.yzw), g, px);
#endif
  }
#ifdef CLARO
  float baja = q.y / uVista.y, fin = uRes.y / uVista.y;
  if (uSigue > 0. && baja > .7) { // las que acompañan al anillo, como abajo
    float reparto = max(1., (fin - 1.) / 1.2), k = dot(esquina, eje);
    vec4 g = vec4(0., 1., .38, 0.);
    cruza = eje;
    corre = vec2(-eje.y, eje.x);
    capaClara(p, luz, vec4(1.30 * k, .12, 4.4, .130), g, px);
    capaClara(p, luz, vec4((1. + .72 * reparto) * k, .13, 1.3, .170), g, px);
    capaClara(p, luz, vec4((1. + 1.16 * reparto) * k, .10, 3.0, .110), g, px);
  }
  // El blanco de la casa con los mismos focos, ahora como charcos de azul muy claro.
  vec3 cl = luz + pasa * mix(vec3(.99, .995, 1.), vec3(.66, .79, 1.), CHARCO * min(1., fondo(p).b * 5.));
  float letra = calma(q), tope = mix(PISO, uTope, letra);
  cl = mix(vec3(1.), cl, mix(1., DETRAS, letra));
  float tinta = dot(cl, vec3(.2126, .7152, .0722));
  cl = mix(cl, vec3(1.), clamp((tope - tinta) / max(1. - tinta, 1e-4), 0., 1.));
  gl_FragColor = vec4(pow(clamp(cl, 0., 1.), vec3(1. / 2.2)) + (azar(gl_FragCoord.xy) - .5) * .008, 1.);
#else
  float baja = q.y / uVista.y, fin = uRes.y / uVista.y;
  if (uSigue > 0. && baja > .7) { // las que acompañan al anillo; se reparten en lo que mida la entrada, que en celular es mucho más larga
    float reparto = max(1., (fin - 1.) / 1.2), k = dot(esquina, eje);
    vec4 g = vec4(0., 1., .38, 0.);
    cruza = eje;
    corre = vec2(-eje.y, eje.x);
    capa(p, luz, paso, vec4(1.30 * k, .12, 4.4, .130), g, px);
    capa(p, luz, paso, vec4((1. + .72 * reparto) * k, .13, 1.3, .170), g, px);
    capa(p, luz, paso, vec4((1. + 1.16 * reparto) * k, .10, 3.0, .110), g, px);
  }
  vec3 c = luz + paso * fondo(p) * (uLargo > 0. ? 1. : smoothstep(1.5, .9, baja));
  float brillo = dot(c, vec3(.2126, .7152, .0722));
  c *= mix(1., min(1., uTope / max(brillo, 1e-4)), calma(q));
  // Detrás del anillo acompañan, no compiten; al atenuarse, el filo casi blanco se vería gris: se queda en lavanda. Al pie se vuelven a encender.
  float lejos = uLargo > 0. ? 0. : smoothstep(.78, 1.12, baja), pie = smoothstep(fin - .34, fin - .06, baja);
  c *= mix(vec3(1.), vec3(.55, .60, 1.), lejos);
  c = pow(clamp(c, 0., 1.), vec3(1. / 2.2)) * mix(1., mix(.27, .92, pie), lejos);
  c += (azar(gl_FragCoord.xy) - .5) * .024;
  gl_FragColor = vec4(c, 1.);
#endif
}`;

/** Caja de texto en pixeles de CSS, medida desde la esquina superior izquierda del lienzo. */
export type Caja = [x0: number, y0: number, x1: number, y1: number];
export type Vidrio = { pintar: (segundos: number) => void; /** `vista`: alto de la primera pantalla, en pixeles de CSS. */ medir: (calidad: number, vista: number, zonas: Caja[], tramo?: Tramo) => void };
/** Un pedazo de una página larga, en pixeles de CSS: lo que mide, cuánto hay arriba y pixeles por pixel. */
export type Tramo = { w: number; h: number; desde: number; escala: number };

/** Presupuesto de pixeles: el canto se ve nítido y un celular no dibuja más de lo que muestra. */
const MAX_PIXELES = 1_050_000;
/** Sobre blanco, lo más oscuro que puede quedar detrás de la letra (luminancia): 1.07:1 contra el blanco, casi nada. */
const TOPE_CLARO = 0.93;
/** El tamaño de `uZonas` en el shader. */
const MAX_ZONAS = 18;

export function montarVidrio(lienzo: HTMLCanvasElement, dibujo: Composicion = PORTADA, claro = false): Vidrio | null {
  const gl = lienzo.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const programa = gl.createProgram();
  if (!programa) return null;
  for (const [tipo, fuente] of [[gl.VERTEX_SHADER, VERTICES], [gl.FRAGMENT_SHADER, claro ? '#define CLARO\n' + FRAGMENTO : FRAGMENTO]] as const) {
    const s = gl.createShader(tipo);
    if (!s) return null;
    gl.shaderSource(s, fuente);
    gl.compileShader(s);
    gl.attachShader(programa, s);
  }
  gl.linkProgram(programa);
  if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) return null;
  gl.useProgram(programa);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(programa, 'a');
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(programa, 'uRes');
  const uT = gl.getUniformLocation(programa, 'uT');
  const uZonas = gl.getUniformLocation(programa, 'uZonas');
  const uVista = gl.getUniformLocation(programa, 'uVista');
  const uBorde = gl.getUniformLocation(programa, 'uBorde');
  const en = (n: string) => gl.getUniformLocation(programa, n);
  const giro = dibujo.luz ?? 0, [lx, ly] = [0.5 / Math.hypot(0.5, 0.86), 0.86 / Math.hypot(0.5, 0.86)];
  const cinco = (l: number[][]) => new Float32Array(20).map((_, i) => l[i >> 2]?.[i % 4] ?? 0);
  gl.uniform4fv(en('uCintas'), cinco(dibujo.cintas.map((x) => x.pasa)));
  gl.uniform4fv(en('uFormas'), cinco(dibujo.cintas.map((x) => x.forma ?? [0, 1, 0.38, 0])));
  gl.uniform4f(en('uFocos'), ...dibujo.focos);
  gl.uniform2f(en('uLuz'), lx * Math.cos(giro) - ly * Math.sin(giro), lx * Math.sin(giro) + ly * Math.cos(giro));
  gl.uniform1f(en('uLado'), dibujo.espejo ? -1 : 1);
  gl.uniform1f(en('uSigue'), dibujo.sigue ? 1 : 0);
  gl.uniform1f(en('uTope'), claro ? TOPE_CLARO : dibujo.tope);
  gl.uniform1f(en('uLargo'), dibujo.largo ? 1 : 0);
  const recta = ((dibujo.inclina ?? 0) * Math.PI) / 180;
  gl.uniform2f(en('uEje'), Math.sin(recta), dibujo.inclina ? Math.cos(recta) : 0);
  const uDesde = en('uDesde');

  return {
    medir: (calidad, vista, zonas, tramo) => {
      const { w, h } = tramo ?? { w: lienzo.clientWidth, h: lienzo.clientHeight };
      if (!w || !h) return;
      const escala = tramo?.escala ?? Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(MAX_PIXELES / (w * h))) * calidad;
      const [an, al] = [Math.round(w * escala), Math.round(h * escala)];
      if (lienzo.width !== an || lienzo.height !== al) { lienzo.width = an; lienzo.height = al; }
      gl.viewport(0, 0, an, al);
      gl.uniform2f(uRes, an, al); gl.uniform2f(uVista, an, vista * escala);
      gl.uniform1f(uDesde, (tramo?.desde ?? 0) * escala);
      const datos = new Float32Array(MAX_ZONAS * 4);
      zonas.slice(0, MAX_ZONAS).forEach((z, i) => datos.set(z.map((n) => n * escala), i * 4));
      gl.uniform4fv(uZonas, datos);
      gl.uniform1f(uBorde, Math.min(110, Math.max(40, w * 0.075)) * escala);
    },
    pintar: (segundos) => { gl.uniform1f(uT, segundos); gl.drawArrays(gl.TRIANGLES, 0, 3); },
  };
}
