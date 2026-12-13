'use client';

import { useEffect, useRef } from 'react';

/**
 * El David vivo (corrida 9; Victor, 12-dic-2026: «Que tenga movimiento el David y profundidad» y, a las 19:10, «con
 * profundidad y movimiento cuando pasas mouse o desplazas hacia abajo»). WebGL crudo, dos pares de shaders, sin
 * librerías, ENCIMA de la imagen fija (que sigue siendo el primer cuadro y el LCP):
 * - Relieve: la MISMA imagen fija ya cargada como textura de una malla desplazada por su profundidad (Depth Anything
 *   V2 Small, `/marca/david-vivo/profundidad.webp`): en reposo se ve idéntica a la fija y al girar deja ver el relieve.
 * - Puntos (`gl.POINTS`): 65 536, muestreados de la captura de GATHER (`densidad.webp`) según su brillo, cada uno con
 *   su profundidad. Hacen la entrada «gather» (≈1.6 s), el polvo al viento, el hueco que abre el cursor y la suelta al
 *   bajar la página. Receta de los datos: repo de diseño `herramientas/datos_david_vivo.py`.
 * Movimiento: se mueve SOLO desde que abre (corrida 11; Victor, 20:37: «Deja el David en vivo con movimiento por
 * default»): entrada de puntos que se juntan, vaivén lento y continuo (`VAIVEN`, por debajo del ángulo donde la
 * textura de la nuca y el hombro empieza a estirarse) y polvo al viento. Encima, el cursor sobre
 * el encabezado gira la cabeza hasta ±15° con inercia y aparta los puntos cercanos; al bajar la página la cabeza gira,
 * se aleja y se suelta en puntos (se junta otra vez al volver); en celular, además, arrastrar el dedo sobre el arte la
 * gira (`touch-action: pan-y` en la caja: el desplazamiento vertical sigue libre).
 * Candados: no arranca con `prefers-reduced-motion`, sin WebGL o si algo falla (queda la imagen fija, sin errores);
 * pausa fuera de pantalla y con la pestaña oculta; DPR máximo 2; el lienzo es absoluto (CLS 0).
 */
const N = 65536;
const PT = 2.6, BR = 0.8, PROF = 860; // tamaño de punto (px CSS a escala 0.5), brillo, relieve en px de la cruda
const CX = 1450, CY = 700; // eje de giro en px de la cruda
// Reposo (corrida 11): vaivén ±7° alrededor de −1.5° (de −8.5° a +5.5°), periodo en s, cabeceo, duración de la entrada
// y fracción de polvo; además flota (±14 px de la cruda) y el polvo va más brillante. Tope medido: la textura del
// contorno izquierdo (sien, hombro) se empieza a correr a +7° y la nuca a −10°; el reposo se queda por debajo de los dos.
const VAIVEN = 0.122, CENTRO = -0.026, PERIODO = 9, CABECEO = 0.026, ENTRADA = 1.8, POLVO = 0.24;
// Giro, respiro, perspectiva y alejamiento: lo comparten la malla y los puntos. `capa` = cuánto se ve la malla en una
// profundidad dada: aparece al final de la entrada, se apaga por capas al bajar (el fondo primero, la cara al último) y
// donde el giro estiraría la textura (pendiente fuerte del relieve), para que ahí la cabeza se deshaga en puntos.
const COMUN = `uniform vec4 M,F;uniform vec3 A;uniform vec2 D;uniform float T,G,Y;
float capa(float z,float gr){return smoothstep(.7,1.,G)*(1.-smoothstep(.2+.45*z,.55+.45*z,D.x))*(1.-smoothstep(.12,.45,abs(gr*sin(A.x))*A.z/8.));}
vec3 ver(vec3 q,float z){q*=1.+.014*sin(T*.7);float c=cos(A.x),s=sin(A.x);q=vec3(c*q.x+s*q.z,q.y,c*q.z-s*q.x);c=cos(A.y);s=sin(A.y);
q=vec3(q.x,c*q.y-s*q.z,c*q.z+s*q.y);q.z-=D.y;float k=(2800.-z)/(2800.-q.z);return vec3(vec2(${CX}.,${CY}.+14.*sin(T*.6))+q.xy*k,k);}
void pos(vec2 xy){gl_Position=vec4(xy*M.xy+M.zw,0.,1.);gl_Position.y-=Y;}`;
// Puntos: p = (x, y, profundidad, brillo) en px de la cruda; r = (3 al azar, pendiente del relieve).
const VS = `attribute vec4 p;attribute vec4 r;uniform vec4 E,C;uniform float S,H;varying float v;${COMUN}
float g(float x,float l){return l>0.?pow(clamp(x/l,0.,1.),1.6):1.;}
void main(){float rw=fract(r.x*53.7+r.y*11.3),z=(p.z-.45)*A.z;vec3 q=vec3(p.x-${CX}.,p.y-${CY}.,z);
q.xy+=vec2(sin(T*1.7+r.x*40.),cos(T*1.3+r.y*40.))*.9;
float w=step(${(1 - POLVO).toFixed(2)},rw)*smoothstep(${CX - 250}.,${CX + 350}.,p.x),f=fract(T/7.+r.z*9.);
q.x+=w*f*f*980.;q.y-=w*f*(r.y-.4)*300.;float a=1.-w*smoothstep(.35,1.,f);
float l=smoothstep(.2+.45*p.z+.15*r.z,.55+.45*p.z+.15*r.z,D.x);
q+=vec3(.35+r.y,-.25-.5*rw,r.x-.5)*vec3(1300.,700.,900.)*l*l;a*=1.-.7*l;
float d=clamp(G*1.3-r.x*.3,0.,1.),e=1.-pow(1.-d,3.);
vec3 h=ver(mix(q+vec3(r.y-.5,r.z-.5,rw-.5)*vec3(3000.,2000.,1800.),q,e),z);vec2 xy=h.xy;
vec2 u=xy-C.xy;float n=length(u),m=C.z*exp(-n*n/(C.w*C.w));xy+=u/max(n,1.)*m*C.w*(.6+.6*r.y);
vec2 t=xy*F.xy+F.zw;pos(xy);float b=p.w;gl_PointSize=S*h.z*(.55+.6*b)*(1.+.4*w);
float vis=max(max(1.-.96*capa(p.z,r.w)*(1.-m),l),w);
v=(1.+.9*w)*vis*a*(.25+.75*e)*g(E.x-t.x,E.y)*g(t.y,E.z)*g(H-t.y,E.w)*(.3+.7*b)*(.7+.45*p.z)*(.85+.3*r.y);}`;
const FS = `precision mediump float;varying float v;uniform float B;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(v*B*(1.-smoothstep(.15,.5,d))),1.);}`;
// Malla: a = (x, y) en px del arte + profundidad sin salto en la silueta + su pendiente; la textura es la fija tal cual.
const VS2 = `attribute vec4 a;uniform vec2 Q;uniform vec4 C;varying vec2 uv;varying float o;${COMUN}
void main(){vec2 cr=(a.xy-F.zw)/F.xy;float z=(a.z-.45)*A.z;vec2 xy=ver(vec3(cr.x-${CX}.,cr.y-${CY}.,z),z).xy;pos(xy);vec2 u=xy-C.xy;
o=capa(a.z,a.w)*(1.-C.z*exp(-dot(u,u)/(C.w*C.w)));uv=a.xy/Q;}`;
const FS2 = `precision mediump float;uniform sampler2D I;varying vec2 uv;varying float o;void main(){gl_FragColor=vec4(texture2D(I,uv).rgb*o,1.);}`;

type Ventana = Window & { __david?: object; requestIdleCallback?: (f: () => void, o?: object) => number };
const lim = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

export function DavidVivo() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const caja = cv?.parentElement;
    const img = caja?.querySelector('img');
    const enc = caja?.closest('header') || caja;
    const W0 = window as Ventana;
    // ENCENDIDO para todos por orden de Victor (corrida 11, 12-dic-2026 20:37). `?david=fijo` lo apaga (comparar y
    // soporte): queda la imagen fija y esto no descarga nada.
    if (/[?&]david=fijo\b/.test(location.search)) return;
    if (!cv || !caja || !img || !enc || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cuadros = 0, vivo = true, raf = 0, visto = false, t0 = 0, tAcum = 0, tPrev = 0, gIni = -1;
    // Postura: lo que se ve persigue a su objetivo con inercia.
    let yaw = 0, pitch = 0, suelta = 0, cx = 0, cy = 0, fuerza = 0, arrastre = 0, arrVel = 0;
    let curX = -1e4, curY = -1e4, dentroEnc = false, dedo: number | null = null, dedoX = 0, tDedo = 0;
    let mapa = [1, 1, 0, 0];
    const tactil = matchMedia('(pointer: coarse)').matches;
    const limpiar: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(o: Window | HTMLElement, ev: K, f: (e: WindowEventMap[K]) => void) => {
      o.addEventListener(ev, f as EventListener, { passive: true }); limpiar.push(() => o.removeEventListener(ev, f as EventListener));
    };
    const fallar = () => { vivo = false; cancelAnimationFrame(raf); cv.style.display = 'none'; img.style.opacity = ''; };
    const arrancar = async () => {
      const gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' });
      if (!gl) return;
      const carga = (src: string) => new Promise<ImageData>((ok, no) => {
        const im = new Image(); im.decoding = 'async'; im.src = src;
        im.onload = () => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d', { willReadFrequently: true }); if (!x) return no(); x.drawImage(im, 0, 0); ok(x.getImageData(0, 0, im.width, im.height)); };
        im.onerror = no;
      });
      const [den, pro] = await Promise.all([carga('/marca/david-vivo/densidad.webp'), carga('/marca/david-vivo/profundidad.webp')]);
      if (!vivo) return;
      // Muestreo: N puntos según el brillo^1.5 (CDF + búsqueda binaria), cada uno con su profundidad y su brillo.
      const W = den.width, H = den.height, cdf = new Float32Array(W * H);
      let acc = 0;
      for (let i = 0; i < W * H; i++) { const b = den.data[i * 4] / 255; acc += b * Math.sqrt(b); cdf[i] = acc; }
      const datos = new Float32Array(N * 8);
      const PW = pro.width, PH = pro.height, ex = 2400 / W;
      const prof = (x: number, y: number, z: ArrayLike<number>, s: number) => z[(lim(Math.floor(y / 1700 * PH), 0, PH - 1) * PW + lim(Math.floor(x / 2400 * PW), 0, PW - 1)) * s];
      let sem = 1234567;
      // `Math.imul`: con `*` el producto pasa de 2^53, pierde los bits bajos y el generador cae en un ciclo corto (puntos apilados).
      const rnd = () => ((sem = (Math.imul(sem, 1103515245) + 12345) >>> 0) / 4294967296);
      for (let n = 0; n < N; n++) {
        const u = rnd() * acc;
        let lo = 0, hi = W * H - 1;
        while (lo < hi) { const m = (lo + hi) >> 1; if (cdf[m] < u) lo = m + 1; else hi = m; }
        const x = (lo % W + rnd()) * ex, y = (Math.floor(lo / W) + rnd()) * ex;
        datos.set([x, y, prof(x, y, pro.data, 4) / 255, den.data[lo * 4] / 255, rnd(), rnd(), rnd(), rnd()], n * 8);
      }
      // Profundidad de la malla: el fondo (negro) toma la del borde más cercano de la cabeza, así la silueta no tiene
      // salto y no se rasga al girar; luego dos pasadas de caja de 7 × 7.
      let zs = Float32Array.from({ length: PW * PH }, (_, i) => pro.data[i * 4] / 255);
      const lleno = Uint8Array.from(zs, (z) => (z > 0.2 ? 1 : 0));
      for (let it = 0, falta = 1; it < 120 && falta; it++) {
        falta = 0; const o = zs.slice(), ll = lleno.slice();
        for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) {
          const i = y * PW + x; if (lleno[i]) continue;
          let s = 0, c = 0;
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, yy = y + dy; if (xx >= 0 && xx < PW && yy >= 0 && yy < PH && lleno[yy * PW + xx]) { s += zs[yy * PW + xx]; c++; } }
          if (c) { o[i] = s / c; ll[i] = 1; } else falta = 1;
        }
        zs = o; lleno.set(ll);
      }
      for (let pasada = 0; pasada < 4; pasada++) {
        const o = new Float32Array(PW * PH), hz = pasada % 2 === 0;
        for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) {
          let s = 0, c = 0;
          for (let d = -3; d <= 3; d++) { const xx = hz ? x + d : x, yy = hz ? y : y + d; if (xx >= 0 && xx < PW && yy >= 0 && yy < PH) { s += zs[yy * PW + xx]; c++; } }
          o[y * PW + x] = s / c;
        }
        zs = o;
      }
      const gz = zs.map((_, i) => { const x = i % PW; return (zs[Math.min(PW - 1, x + 1) + i - x] - zs[Math.max(0, x - 1) + i - x]) / 2; });
      for (let n = 0; n < N; n++) datos[n * 8 + 7] = prof(datos[n * 8], datos[n * 8 + 1], gz, 1);
      const sh = (tipo: number, src: string) => { const s = gl.createShader(tipo)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
      const prog = (v: string, f: string) => {
        const pr = gl.createProgram()!; gl.attachShader(pr, sh(gl.VERTEX_SHADER, v)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, f)); gl.linkProgram(pr);
        return gl.getProgramParameter(pr, gl.LINK_STATUS) ? pr : null;
      };
      const pP = prog(VS, FS), pM = prog(VS2, FS2);
      if (!pP || !pM) return fallar();
      const bP = gl.createBuffer(), bM = gl.createBuffer(), bI = gl.createBuffer(), tex = gl.createTexture();
      gl.bindBuffer(gl.ARRAY_BUFFER, bP); gl.bufferData(gl.ARRAY_BUFFER, datos, gl.STATIC_DRAW);
      const L = (pr: WebGLProgram, n: string) => gl.getUniformLocation(pr, n);
      const aP = gl.getAttribLocation(pP, 'p'), aR = gl.getAttribLocation(pP, 'r'), aM = gl.getAttribLocation(pM, 'a');
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 0);
      // La textura es la imagen fija ya descargada (sin bajar nada más); si el navegador cambia de fuente, se vuelve a subir.
      const subir = () => {
        if (!img.complete || !img.naturalWidth) return;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
        for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      };
      subir(); on(img as unknown as HTMLElement, 'load', subir);
      let tamPunto = 1, radio = 120, nInd = 0, escPrev: boolean | null = null, aw = 2400, ah = 1500;
      // Cruda → arte (el mismo recorte que la imagen fija) → caja CSS (cover, anclada arriba a la derecha) → clip.
      const medir = () => {
        const ri = img.getBoundingClientRect(), rc = caja.getBoundingClientRect();
        const esc = matchMedia('(min-width: 1280px)').matches;
        const dpr = Math.min(2, devicePixelRatio || 1);
        Object.assign(cv.style, { left: `${ri.left - rc.left}px`, top: `${ri.top - rc.top}px`, width: `${ri.width}px`, height: `${ri.height}px` });
        cv.width = Math.round(ri.width * dpr); cv.height = Math.round(ri.height * dpr);
        gl.viewport(0, 0, cv.width, cv.height);
        aw = esc ? 2400 : 1000; ah = esc ? 1500 : 1200;
        const fa = esc ? [1500 / 1700, 1500 / 1700, 294, 0] : [1000 / 1417, 1200 / 1700, -860 * 1000 / 1417, 0];
        const k = esc ? Math.max(ri.width / aw, ri.height / ah) : ri.width / aw, ox = esc ? ri.width - aw * k : 0;
        const sx = fa[0] * k, sy = fa[1] * k, tx = fa[2] * k + ox, ty = fa[3] * k;
        mapa = [sx, sy, tx, ty];
        const m4 = [(sx / ri.width) * 2, (-sy / ri.height) * 2, (tx / ri.width) * 2 - 1, 1 - (ty / ri.height) * 2];
        for (const pr of [pP, pM]) { gl.useProgram(pr); gl.uniform4fv(L(pr, 'M'), m4); gl.uniform4fv(L(pr, 'F'), fa); }
        gl.useProgram(pP);
        gl.uniform4f(L(pP, 'E'), aw, esc ? 420 : 127, esc ? 160 : 78, esc ? 260 : 120); gl.uniform1f(L(pP, 'H'), ah);
        gl.uniform1f(L(pP, 'B'), BR);
        gl.useProgram(pM); gl.uniform2f(L(pM, 'Q'), aw, ah);
        tamPunto = Math.max(1.5, Math.min(6, PT * (sx / 0.5) * dpr));
        radio = 70 / sx; // ~80 px de pantalla, en px de la cruda
        if (esc !== escPrev) {
          // Malla del encuadre actual (≤ 65 536 vértices: índices de 16 bits).
          escPrev = esc;
          const GX = esc ? 161 : 121, GY = Math.round(GX * ah / aw), v = new Float32Array(GX * GY * 4), ind = new Uint16Array((GX - 1) * (GY - 1) * 6);
          for (let j = 0, n = 0; j < GY; j++) for (let i = 0; i < GX; i++, n++) {
            const x = (i / (GX - 1)) * aw, y = (j / (GY - 1)) * ah;
            const xc = (x - fa[2]) / fa[0], yc = (y - fa[3]) / fa[1];
            v.set([x, y, prof(xc, yc, zs, 1), prof(xc, yc, gz, 1)], n * 4);
          }
          for (let j = 0, n = 0; j < GY - 1; j++) for (let i = 0; i < GX - 1; i++) { const a = j * GX + i; ind.set([a, a + 1, a + GX, a + 1, a + GX + 1, a + GX], n); n += 6; }
          gl.bindBuffer(gl.ARRAY_BUFFER, bM); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bI); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ind, gl.STATIC_DRAW);
          nInd = ind.length;
        }
      };
      medir();
      const ro = new ResizeObserver(() => vivo && medir()); ro.observe(img); limpiar.push(() => ro.disconnect());
      const cuadro = (ahora: number) => {
        if (!vivo) return;
        if (!t0) { t0 = ahora; tPrev = ahora; }
        const dt = Math.min(0.1, (ahora - tPrev) / 1000); tAcum += dt; tPrev = ahora; cuadros++;
        if (gIni < 0) gIni = tAcum;
        const g = Math.min(1, (tAcum - gIni) / ENTRADA);
        const re = enc.getBoundingClientRect(), rc = cv.getBoundingClientRect();
        // Desplazamiento. Escritorio: 0 arriba → 1 a los 700 px. Celular (el arte va bajo
        // el campo): según dónde va el arte en la pantalla; antes del centro gira hacia un lado, después gira al otro,
        // se aleja y se suelta en puntos.
        let bajo: number, giroBaja: number;
        if (tactil) { const m = (innerHeight / 2 - (rc.top + rc.height * 0.4)) / innerHeight; bajo = lim(m * 1.6, 0, 1); giroBaja = lim(m * 1.0, -0.6, 0.6); }
        else { bajo = lim(scrollY / 520, 0, 1); giroBaja = bajo * 0.55; }
        // Escritorio: el arte baja con la página a 45 % (se queda atrás del texto) para que la suelta se vea en pantalla.
        const atras = tactil ? 0 : (Math.min(scrollY, 900) * 0.45 * 2) / Math.max(1, rc.height);
        // Cursor (escritorio): hasta ±15° de giro y ±5° de cabeceo, mientras esté sobre el encabezado.
        const px = dentroEnc ? lim(((curX - re.left) / re.width - 0.55) * 2.2, -1, 1) : 0;
        const py = dentroEnc ? lim(((curY - re.top) / Math.min(re.height, innerHeight) - 0.5) * 2, -1, 1) : 0;
        // Dedo (celular): el arrastre horizontal gira; al soltar sigue con su inercia y vuelve despacio al centro.
        if (dedo === null) { arrastre += arrVel * dt; arrVel *= Math.exp(-dt * 3); arrastre *= Math.exp(-dt * 0.6); }
        arrastre = lim(arrastre, -0.5, 0.5);
        const ojo = CENTRO + VAIVEN * Math.sin((tAcum / PERIODO) * Math.PI * 2);
        const yawObj = ojo + 0.26 * px + arrastre + giroBaja;
        const pitchObj = CABECEO * Math.sin((tAcum / (PERIODO * 1.3)) * Math.PI * 2) + 0.09 * py + bajo * 0.12;
        const kI = 1 - Math.exp(-dt * 3.2), kC = 1 - Math.exp(-dt * 9);
        yaw += (yawObj - yaw) * kI; pitch += (pitchObj - pitch) * kI; suelta += (bajo - suelta) * (1 - Math.exp(-dt * 6));
        // Los puntos junto al cursor se apartan (en px de la cruda) y regresan solos cuando se va.
        const [sx, sy, tx, ty] = mapa;
        cx += ((curX - rc.left - tx) / sx - cx) * kC; cy += ((curY - rc.top - ty) / sy - cy) * kC;
        const cerca = dentroEnc && curX >= rc.left && curX <= rc.right && curY >= rc.top && curY <= rc.bottom ? 1 : 0;
        fuerza += (cerca * g - fuerza) * (1 - Math.exp(-dt * 5));
        gl.clear(gl.COLOR_BUFFER_BIT);
        for (const pr of [pM, pP]) {
          gl.useProgram(pr);
          gl.uniform3f(L(pr, 'A'), yaw, pitch, PROF); gl.uniform2f(L(pr, 'D'), suelta, suelta * 1800);
          gl.uniform1f(L(pr, 'T'), tAcum); gl.uniform1f(L(pr, 'G'), g); gl.uniform1f(L(pr, 'Y'), atras); gl.uniform4f(L(pr, 'C'), cx, cy, fuerza, radio);
        }
        {
          gl.useProgram(pM); gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.bindBuffer(gl.ARRAY_BUFFER, bM); gl.enableVertexAttribArray(aM); gl.vertexAttribPointer(aM, 4, gl.FLOAT, false, 16, 0);
          gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, bI); gl.drawElements(gl.TRIANGLES, nInd, gl.UNSIGNED_SHORT, 0);
          gl.disableVertexAttribArray(aM);
        }
        gl.useProgram(pP); gl.uniform1f(L(pP, 'S'), tamPunto);
        gl.bindBuffer(gl.ARRAY_BUFFER, bP);
        gl.enableVertexAttribArray(aP); gl.vertexAttribPointer(aP, 4, gl.FLOAT, false, 32, 0);
        gl.enableVertexAttribArray(aR); gl.vertexAttribPointer(aR, 4, gl.FLOAT, false, 32, 16);
        gl.drawArrays(gl.POINTS, 0, N);
        gl.disableVertexAttribArray(aP); gl.disableVertexAttribArray(aR);
        W0.__david = { t: tAcum, g, cuadros, yaw, pitch, suelta };
        if (!visto) {
          visto = true; cv.style.display = 'block';
          requestAnimationFrame(() => { cv.style.opacity = '1'; img.style.opacity = '0'; });
        }
        raf = requestAnimationFrame(cuadro);
      };
      let enPantalla = true;
      const seguir = () => { cancelAnimationFrame(raf); tPrev = performance.now(); if (vivo && enPantalla && !document.hidden) raf = requestAnimationFrame(cuadro); };
      const io = new IntersectionObserver((e) => { enPantalla = e[0].isIntersecting; seguir(); });
      io.observe(caja); limpiar.push(() => io.disconnect());
      document.addEventListener('visibilitychange', seguir); limpiar.push(() => document.removeEventListener('visibilitychange', seguir));
      if (!tactil) {
        on(window, 'pointermove', (e) => {
          if (e.pointerType !== 'mouse') return;
          curX = e.clientX; curY = e.clientY;
          const r = enc.getBoundingClientRect();
          dentroEnc = curY >= r.top && curY <= r.bottom;
        });
        on(document.documentElement, 'pointerleave', () => { dentroEnc = false; });
      } else {
        on(caja, 'pointerdown', (e) => { dedo = e.pointerId; dedoX = e.clientX; tDedo = performance.now(); arrVel = 0; });
        on(caja, 'pointermove', (e) => {
          if (e.pointerId !== dedo) return;
          const ahora = performance.now(), k = lim((ahora - tDedo) / 1000, 0.008, 0.1);
          const d = ((e.clientX - dedoX) / Math.max(200, caja.clientWidth)) * 1.2;
          dedoX = e.clientX; tDedo = ahora; arrastre += d; arrVel = d / k;
        });
        const soltar = (e: PointerEvent) => { if (e.pointerId === dedo) dedo = null; };
        on(caja, 'pointerup', soltar); on(caja, 'pointercancel', soltar);
      }
      cv.addEventListener('webglcontextlost', fallar); limpiar.push(() => cv.removeEventListener('webglcontextlost', fallar));
      seguir();
    };
    // Después de la carga y en un rato libre: la imagen fija ya pintó (LCP) cuando esto arranca.
    const ir = () => { const go = () => arrancar().catch(fallar); if (W0.requestIdleCallback) W0.requestIdleCallback(go, { timeout: 1500 }); else setTimeout(go, 200); };
    if (document.readyState === 'complete') ir(); else on(window, 'load', ir);
    return () => { vivo = false; cancelAnimationFrame(raf); limpiar.forEach((f) => f()); img.style.opacity = ''; };
  }, []);
  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute opacity-0 transition-opacity duration-500 xl:[mask-image:linear-gradient(to_bottom,#000_86%,transparent)]"
      style={{ display: 'none' }}
    />
  );
}
