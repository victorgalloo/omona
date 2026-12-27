// Fotos de Sentinel-2: busca la toma más limpia de un año y recorta un cuadro del archivo abierto, a su resolución real (10 m).
import jpeg from 'jpeg-js';
const UA = 'OmonaBot/0.1 (+https://omona.tech/datos/en-vivo; victor@omona.tech)';
const STAC = 'https://earth-search.aws.element84.com/v1/search';
const CUBETAS = {
  c1: 'https://e84-earth-search-sentinel-data.s3.us-west-2.amazonaws.com/sentinel-2-c1-l2a/',
  l2: 'https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/',
};
const LADO = 10980; // pixeles de 10 m por lado de cada recuadro de Sentinel-2

/** Grados → UTM (WGS84), para saber en qué pixel cae el lugar. */
export function utm(la, lo, epsg) {
  const z = epsg % 100, sur = Math.floor(epsg / 100) === 327, R = Math.PI / 180, a = 6378137, f = 1 / 298.257223563, e2 = f * (2 - f), ep = e2 / (1 - e2), k = 0.9996;
  const p = la * R, l = (lo - (z * 6 - 183)) * R, s = Math.sin(p), c = Math.cos(p), tg = Math.tan(p), t = tg * tg, C = ep * c * c, A = l * c, N = a / Math.sqrt(1 - e2 * s * s);
  const M = a * ((1 - e2 / 4 - (3 * e2 ** 2) / 64 - (5 * e2 ** 3) / 256) * p - ((3 * e2) / 8 + (3 * e2 ** 2) / 32 + (45 * e2 ** 3) / 1024) * Math.sin(2 * p) + ((15 * e2 ** 2) / 256 + (45 * e2 ** 3) / 1024) * Math.sin(4 * p) - ((35 * e2 ** 3) / 3072) * Math.sin(6 * p));
  const x = 5e5 + k * N * (A + ((1 - t + C) * A ** 3) / 6 + ((5 - 18 * t + t * t + 72 * C - 58 * ep) * A ** 5) / 120);
  const y = k * (M + N * tg * ((A * A) / 2 + ((5 - t + 9 * C + 4 * C * C) * A ** 4) / 24 + ((61 - 58 * t + t * t + 600 * C - 330 * ep) * A ** 6) / 720));
  return [x, sur ? y + 1e7 : y];
}

async function trozo(u, a, n) {
  const r = await fetch(u, { headers: { 'user-agent': UA, range: `bytes=${a}-${a + n - 1}` }, signal: AbortSignal.timeout(20000) });
  if (r.status !== 206) throw Error('satelite ' + r.status);
  return new Uint8Array(await r.arrayBuffer());
}
const infla = async (b) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());

/** Índice del GeoTIFF: por cada nivel, tamaño y dónde está cada mosaico. */
export async function cabecera(u) {
  const b = await trozo(u, 0, 49152), v = new DataView(b.buffer), niveles = [];
  if (v.getUint16(0, true) !== 0x4949 || v.getUint16(2, true) !== 42) throw Error('formato');
  for (let o = v.getUint32(4, true); o && o < b.length - 6; ) {
    const n = v.getUint16(o, true), t = {};
    for (let i = 0; i < n; i++) {
      const q = o + 2 + i * 12, tipo = v.getUint16(q + 2, true), c = v.getUint32(q + 4, true), w = tipo === 3 ? 2 : tipo === 4 ? 4 : 0;
      if (!w) continue;
      const d = c * w <= 4 ? q + 8 : v.getUint32(q + 8, true);
      if (d + c * w > b.length) continue;
      t[v.getUint16(q, true)] = Array.from({ length: c }, (_, j) => (w === 2 ? v.getUint16(d + j * 2, true) : v.getUint32(d + j * 4, true)));
    }
    if (t[322] && t[324] && t[325]) niveles.push({ w: t[256][0], h: t[257][0], lado: t[322][0], bandas: t[277]?.[0] ?? 1, pred: t[317]?.[0] ?? 1, comp: t[259][0], of: t[324], ln: t[325] });
    o = v.getUint32(o + 2 + n * 12, true);
  }
  if (!niveles.length || niveles[0].comp !== 8) throw Error('formato');
  return niveles;
}

/** Lee un cuadro de px×px desde (x0,y0) de un nivel del archivo. Lo que cae fuera queda en cero. */
export async function ventana(u, n, x0, y0, px) {
  const B = n.bandas, L = n.lado, out = new Uint8Array(px * px * B), col = Math.ceil(n.w / L), T = [];
  for (let ty = Math.max(0, Math.floor(y0 / L)); ty * L < Math.min(n.h, y0 + px); ty++) for (let tx = Math.max(0, Math.floor(x0 / L)); tx * L < Math.min(n.w, x0 + px); tx++) T.push([tx, ty]);
  const uno = async ([tx, ty]) => {
    const i = ty * col + tx;
    if (!n.ln[i]) return;
    const d = await infla(await trozo(u, n.of[i], n.ln[i])), W = L * B;
    for (let r = Math.max(0, y0 - ty * L); r < Math.min(L, y0 + px - ty * L); r++) {
      const s = r * W;
      if (n.pred === 2) for (let k = s + B; k < s + W; k++) d[k] = (d[k] + d[k - B]) & 255;
      const a = Math.max(0, x0 - tx * L), z = Math.min(L, x0 + px - tx * L);
      if (z > a) out.set(d.subarray(s + a * B, s + z * B), ((ty * L + r - y0) * px + (tx * L + a - x0)) * B);
    }
  };
  for (let i = 0; i < T.length; i += 4) await Promise.all(T.slice(i, i + 4).map(uno));
  return out;
}

async function busca(col, la, lo, a) {
  const cuerpo = {
    collections: [col], intersects: { type: 'Point', coordinates: [lo, la] }, datetime: `${a}-01-01T00:00:00Z/${a}-12-31T23:59:59Z`,
    query: { 'eo:cloud_cover': { lt: 30 } }, sortby: [{ field: 'properties.eo:cloud_cover', direction: 'asc' }], limit: 60,
  };
  const r = await fetch(STAC, { method: 'POST', headers: { 'content-type': 'application/json', 'user-agent': UA }, signal: AbortSignal.timeout(20000), body: JSON.stringify(cuerpo) });
  if (!r.ok) throw Error('buscador ' + r.status);
  return (await r.json()).features;
}

/** Parte del cuadro de 12 km tapada, según el mapa de clases de la propia toma: nube (8, 9, 10), sombra de nube (3) o sin dato (0). */
async function tapado(x) {
  const N = await cabecera(x.scl), n = N.reduce((m, q) => (Math.abs(q.w - 1373) < Math.abs(m.w - 1373) ? q : m)), s = LADO / n.w, w = Math.round(1200 / s);
  const v = await ventana(x.scl, n, Math.round(x.px / s - w / 2), Math.round(x.py / s - w / 2), w);
  let malo = 0;
  for (const c of v) if (c === 0 || c === 3 || (c > 7 && c < 11)) malo++;
  return malo / v.length;
}

function candidata(f, k, la, lo) {
  const p = f.properties, e = Number(p['proj:epsg'] ?? String(p['proj:code']).replace('EPSG:', '')), t = f.assets.visual?.['proj:transform'], h = f.assets.visual?.href;
  if (!e || !t || !h?.startsWith(CUBETAS[k])) return null;
  const [x, y] = utm(la, lo, e), px = Math.round((x - t[2]) / 10), py = Math.round((t[5] - y) / 10), mes = new Date(p.datetime).getUTCMonth(), d = Math.min(Math.abs(mes - 1), 12 - Math.abs(mes - 1));
  return {
    px, py, borde: Math.min(px, py, LADO - px, LADO - py), cuadro: `${e}/${t[2]}/${t[5]}`, fecha: p.datetime, scl: f.assets.scl?.href,
    base: h.slice(CUBETAS[k].length).replace(/\/TCI\.tif$/, ''),
    nota: p['eo:cloud_cover'] + d * 1.5 + (p['s2:nodata_pixel_percentage'] ?? 0) * 0.3,
  };
}

/** La mejor toma del año: mismo recuadro para todos los años, de preferencia en meses secos, y sin nubes justo en el lugar. */
export async function escenas(la, lo, a) {
  let mejor = null;
  for (const [k, col] of [['c1', 'sentinel-2-c1-l2a'], ['l2', 'sentinel-2-l2a']]) {
    const F = (await busca(col, la, lo, a)).map((f) => candidata(f, k, la, lo)).filter((x) => x && x.borde > 0);
    if (!F.length) continue;
    const C = F.reduce((m, x) => (x.borde > m.borde ? x : m)).cuadro;
    for (const x of F.filter((y) => y.cuadro === C).sort((y, z) => y.nota - z.nota).slice(0, 5)) {
      const malo = await tapado(x).catch(() => 0.5);
      if (!mejor || malo < mejor.malo - 0.005) mejor = { malo, x, k };
      if (malo < 0.01) break;
    }
    if (mejor && mejor.malo < 0.12) break;
  }
  if (!mejor) return { anio: a, foto: null };
  const { x, k, malo } = mejor;
  return { anio: a, fecha: x.fecha.slice(0, 10), nubes: Math.round(malo * 100), foto: `${k}/${x.base}/${x.px}-${x.py}`, cuadro: x.cuadro };
}

/** /foto/<colección>/<ruta de la toma>/<x>-<y>-<km>.jpg */
export async function foto(p) {
  const m = /^(c1|l2)\/(\d{1,2}\/[A-Z]\/[A-Z]{2}\/20\d\d\/\d{1,2}\/S2[A-D]_[A-Z0-9_]{5,60})\/(\d{1,5})-(\d{1,5})-(6|12|24)\.jpg$/.exec(p);
  if (!m) return Response.json({ error: 'foto' }, { status: 400 });
  const u = `${CUBETAS[m[1]]}${m[2]}/TCI.tif`, km = +m[5], N = await cabecera(u), n = km === 24 ? N[1] : N[0], s = N[0].w / n.w, px = km === 6 ? 600 : 1200;
  const v = await ventana(u, n, Math.round(+m[3] / s - px / 2), Math.round(+m[4] / s - px / 2), px), d = new Uint8Array(px * px * 4);
  for (let i = 0, j = 0; i < d.length; i += 4, j += 3) { d[i] = v[j]; d[i + 1] = v[j + 1]; d[i + 2] = v[j + 2]; d[i + 3] = 255; }
  return new Response(jpeg.encode({ data: d, width: px, height: px }, 72).data, { headers: { 'content-type': 'image/jpeg', 'cache-control': 'public, max-age=31536000, immutable' } });
}
