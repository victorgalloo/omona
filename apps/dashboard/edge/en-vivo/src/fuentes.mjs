// Lectores de cada fuente. Devuelven {datos, hora, consultado}; nada inventado: si la fuente no contesta, lanzan.
import { AEROLINEAS } from './aerolineas.mjs';
const UA = 'OmonaBot/0.1 (+https://omona.tech/datos/en-vivo; victor@omona.tech)';
const pide = async (u, h = {}) => { const r = await fetch(u, { headers: { 'user-agent': UA, ...h }, signal: AbortSignal.timeout(12000) }); if (!r.ok) { console.log('fuente', new URL(u).host, r.status, (await r.text()).slice(0, 200)); throw Error(String(r.status)); } return r; };
const r3 = (x) => Math.round(x * 1000) / 1000;

/** Círculos de 250 millas náuticas (lo más que da adsb.lol por consulta), en el orden en que se cuidan si la cuota aprieta. */
export const REGIONES = new Map([['centro', [19.9, -99.2]], ['noreste', [25.9, -100.6]], ['caribe', [20.8, -88.2]], ['occidente', [21.6, -104.6]], ['sureste', [17.2, -94]], ['noroeste', [28.4, -109.4]], ['frontera', [31.6, -115.4]]]);

/**
 * Solo vuelos de aerolíneas de la lista: por la clave de tres letras del vuelo. Quedan fuera los aviones particulares, los
 * militares y los que pidieron no aparecer (marcas PIA y LADD). No salen matrícula ni clave del avión, así que no se puede seguir uno.
 */
export function limpiaAviones(j) {
  const ahora = Number(j.now), datos = [];
  for (const a of j.ac ?? []) {
    const v = (a.flight ?? '').trim(), m = /^([A-Z]{3})(\d[0-9A-Z]{0,4})$/.exec(v);
    if (!m || !Object.hasOwn(AEROLINEAS, m[1]) || a.dbFlags || String(a.hex).startsWith('~') || !(a.seen_pos < 60)) continue;
    if (!Number.isFinite(a.lat) || !Number.isFinite(a.lon)) continue;
    const tierra = a.alt_baro === 'ground';
    datos.push([v, r3(a.lon), r3(a.lat), tierra ? 0 : Math.round((a.alt_baro ?? a.alt_geom ?? 0) * 0.3048), Number.isFinite(a.gs) ? Math.round(a.gs * 1.852) : null, Math.round(a.track ?? a.true_heading ?? 0), AEROLINEAS[m[1]], Math.round((ahora - a.seen_pos * 1000) / 1000)]);
  }
  return { datos, hora: ahora };
}
export async function aviones([la, lo], env) {
  const r = await pide(`https://api.adsb.lol/v2/lat/${la}/lon/${lo}/dist/250`, env.ADSBLOL_LLAVE ? { 'x-api-key': env.ADSBLOL_LLAVE } : {});
  return limpiaAviones(await r.json());
}

const clase = (t) => (t >= 60 && t < 70 ? 'pasajeros' : t >= 70 && t < 80 ? 'carga' : t >= 80 && t < 90 ? 'tanque' : null);
/** Barcos comerciales en aguas de Finlandia y el Báltico (Fintraffic). Sin veleros, yates ni barcos de servicio. */
export async function barcos() {
  const h = { 'digitraffic-user': 'omona.tech/en-vivo', 'accept-encoding': 'gzip' }, desde = Date.now() - 9e5;
  const [l, v] = await Promise.all([
    pide(`https://meri.digitraffic.fi/api/ais/v1/locations?from=${desde}`, h).then((r) => r.json()),
    pide('https://meri.digitraffic.fi/api/ais/v1/vessels', h).then((r) => r.json()),
  ]);
  const nombres = new Map(v.map((x) => [x.mmsi, x])), datos = [];
  for (const f of l.features) {
    const n = nombres.get(f.mmsi), c = n && clase(n.shipType), t = f.properties.timestampExternal;
    if (!c || !n.name || t < desde) continue;
    const s = f.properties.sog, g = f.geometry.coordinates;
    datos.push([n.name.trim(), r3(g[0]), r3(g[1]), c, s < 102 ? Math.round(s * 1.852) : null, f.properties.cog < 360 ? Math.round(f.properties.cog) : null, Math.round(t / 1000)]);
  }
  return { datos, hora: datos.length ? Math.max(...datos.map((x) => x[6])) * 1000 : null };
}

export async function sismos() {
  const j = await (await pide('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson')).json();
  const datos = j.features.filter((f) => f.properties.type === 'earthquake' && Number.isFinite(f.properties.mag)).map((f) => {
    const g = f.geometry.coordinates, p = f.properties;
    return [p.place ?? '', r3(g[0]), r3(g[1]), Math.round(p.mag * 10) / 10, Math.round(g[2]), Math.round(p.time / 1000), f.id];
  });
  return { datos, hora: datos.length ? Math.max(...datos.map((x) => x[5])) * 1000 : null, consultado: j.metadata.generated };
}

/** Focos de calor de México, Centroamérica y el Caribe en 24 horas; se quitan los de confianza baja. */
export async function incendios() {
  const textos = await Promise.all([['noaa-20-viirs-c2', 'J1'], ['noaa-21-viirs-c2', 'J2']].map(async ([a, b]) => (await pide(`https://firms.modaps.eosdis.nasa.gov/data/active_fire/${a}/csv/${b}_VIIRS_C2_Central_America_24h.csv`)).text()));
  const datos = [];
  for (const t of textos) {
    const [cab, ...filas] = t.trim().split('\n'), C = cab.trim().split(',');
    const [la, lo, d, h, c, p] = ['latitude', 'longitude', 'acq_date', 'acq_time', 'confidence', 'frp'].map((n) => C.indexOf(n));
    if (la < 0 || p < 0) throw Error('formato');
    for (const f of filas) {
      const x = f.split(','); if (/^l/i.test(x[c])) continue;
      const hh = x[h].padStart(4, '0'), s = Date.parse(`${x[d]}T${hh.slice(0, 2)}:${hh.slice(2)}:00Z`) / 1000;
      if (s) datos.push([r3(+x[lo]), r3(+x[la]), Math.round(+x[p]), s]);
    }
  }
  datos.sort((a, b) => b[2] - a[2]);
  return { datos: datos.slice(0, 4000), hora: datos.length ? Math.max(...datos.map((x) => x[3])) * 1000 : null, consultado: Date.now() };
}
