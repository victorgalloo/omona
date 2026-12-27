// Cámaras que su operador oficial publica para el público. Lista cerrada: aquí no entra ninguna dirección que mande el visitante.
const UA = 'OmonaBot/0.1 (+https://omona.tech/datos/en-vivo; victor@omona.tech)';
const NOAA = 'NOAA, Centro Nacional de Boyas (EE. UU.)', CALTRANS = 'Caltrans, carreteras de California', USGS = 'USGS, Servicio Geológico de EE. UU.', CENAPRED = 'CENAPRED';
// id, nombre, latitud, longitud, imagen y página del operador
const FIJAS = [
  ['ysidro', 'Autopista 805, antes del cruce de San Ysidro (Tijuana)', 32.5728, -117.0396, 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c113i805justnorthofsr905/c113i805justnorthofsr905.jpg', CALTRANS],
  ['caliente', 'Autopista 905, junto a la frontera con Tijuana', 32.5659, -117.0147, 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c244i905caliente/c244i905caliente.jpg', CALTRANS],
  ['otay', 'Salida al cruce de Otay (Tijuana)', 32.5558, -116.9396, 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c100i905siemprevivat/c100i905siemprevivat.jpg', CALTRANS],
  ['calexico', 'Calexico, frente a Mexicali', 32.672, -115.4986, 'https://cwwp2.dot.ca.gov/data/d11/cctv/image/c431nb111jno7thst/c431nb111jno7thst.jpg', CALTRANS],
  ['kilauea', 'Volcán Kilauea, Hawái', 19.421, -155.287, 'https://volcview.wr.usgs.gov/ashcam-api/images/webcams/kilauea-kw-cam/current-medium.jpg', USGS],
  ['helens', 'Volcán Santa Helena, Washington', 46.2753, -122.2183, 'https://volcview.wr.usgs.gov/ashcam-api/images/webcams/msh-edifice/current-medium.jpg', USGS],
];
const PAGINA = { [CALTRANS]: 'https://cwwp2.dot.ca.gov/vm/iframemap.htm', [USGS]: 'https://www.usgs.gov/programs/VHP/volcano-webcams' };
// Sin permiso escrito para mostrar la imagen: solo el punto y la liga a su operador.
const LIGAS = [
  ['Volcán Popocatépetl, desde Altzomoni', -98.655, 19.12], ['Volcán Popocatépetl, desde Tlamacas', -98.628, 19.067], ['Volcán Popocatépetl, desde Tianguismanalco', -98.45, 18.98],
].map(([n, lo, la]) => [n, lo, la, null, CENAPRED, 'https://www.cenapred.unam.mx/reportesVolcanesMX/', null]);
const BOYAS = { 42055: 'Boya en la Bahía de Campeche', 42056: 'Boya al sureste de Cozumel', 42001: 'Boya al centro del Golfo de México', 42035: 'Boya frente a Galveston, Texas', 46047: 'Boya al oeste de Tijuana y San Diego' };

const pide = async (u) => { const r = await fetch(u, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(12000) }); if (!r.ok) throw Error(String(r.status)); return r; };
const horaBoya = (img) => { const m = /_(\d{4})_(\d\d)_(\d\d)_(\d\d)(\d\d)\.jpg$/.exec(img); return m ? Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5]) / 1000 : null; };
const boyas = async () => (await (await pide('https://www.ndbc.noaa.gov/buoycams.php')).json()).filter((b) => /^[A-Za-z0-9]{5}$/.test(b.id) && /^[\w-]+\.jpg$/.test(b.img ?? '') && Date.now() / 1000 - (horaBoya(b.img) ?? 0) < 86400);

export async function listaCamaras() {
  const datos = [...FIJAS.map(([id, n, la, lo, , op]) => [n, lo, la, id, op, PAGINA[op], null]), ...LIGAS];
  try { for (const b of await boyas()) datos.push([BOYAS[b.id] ?? `Boya en el mar, estación ${b.id}`, b.lng, b.lat, 'boya-' + b.id, NOAA, `https://www.ndbc.noaa.gov/station_page.php?station=${b.id}`, horaBoya(b.img)]); } catch { /* sin boyas en esta vuelta; las demás siguen */ }
  return { datos, hora: Date.now() };
}

/** /camara/<id>: la última imagen, con la hora en que se tomó o se publicó. Una imagen de hace más de un día no se muestra. */
export async function camara(id) {
  let u = FIJAS.find((c) => c[0] === id)?.[4], t = null;
  const b = /^boya-([A-Za-z0-9]{5})$/.exec(id);
  if (b) { const x = (await boyas()).find((y) => y.id === b[1]); if (x) { u = 'https://www.ndbc.noaa.gov/images/buoycam/' + x.img; t = horaBoya(x.img); } }
  if (!u) return Response.json({ error: 'no existe' }, { status: 404 });
  const r = await pide(u), tipo = r.headers.get('content-type') ?? '', m = r.headers.get('last-modified');
  if (!tipo.startsWith('image/')) throw Error('no es imagen');
  t ??= m ? Date.parse(m) / 1000 : null;
  if (t && Date.now() / 1000 - t > 86400) return Response.json({ error: 'vieja' }, { status: 404 });
  const cuerpo = await r.arrayBuffer();
  // Caltrans manda un letrero de «Temporarily Unavailable» cuando la cámara no contesta: siempre pesa casi lo mismo.
  if (u.includes('cwwp2.dot.ca.gov') && cuerpo.byteLength > 16700 && cuerpo.byteLength < 16900) return Response.json({ error: 'sin imagen' }, { status: 404 });
  return new Response(cuerpo, { headers: { 'content-type': tipo, 'cache-control': 'public, max-age=300', ...(t && { 'x-hora': String(Math.round(t)) }) } });
}
