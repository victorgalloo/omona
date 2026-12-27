/* El mapa: MapLibre (BSD-3) servido por el motor de Omona, luces de noche de la NASA y calles de OpenFreeMap (OpenStreetMap, ODbL).
   Se carga solo al abrir un modo que lo usa. */
export const API = '/datos/en-vivo/api';
const LIB = `${API}/lib/6.23.1`;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Lib = any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Mapa = any;

export function hayWebGL() {
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
}
export const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

let lib: Promise<Lib> | null = null;
export function cargaMapa(): Promise<Lib> {
  if (lib) return lib;
  lib = (async () => {
    if (!hayWebGL()) throw new Error('webgl');
    const css = new Promise<void>((bien) => {
      const l = document.createElement('link');
      l.rel = 'stylesheet'; l.href = `${LIB}/maplibre-gl.css`; l.onload = l.onerror = () => bien(); document.head.append(l);
    });
    const url = `${LIB}/maplibre-gl.mjs`;
    const m = await import(/* webpackIgnore: true */ url);
    m.setWorkerUrl(`${LIB}/maplibre-gl-worker.mjs`);
    await css;
    return m;
  })();
  lib.catch(() => { lib = null; });
  return lib;
}

const nombre = ['coalesce', ['get', 'name:es'], ['get', 'name:latin'], ['get', 'name']];
const letra = (id: string, clases: string[], min: number, max: number, tam: unknown, color = '#f0f0fa') => ({
  id, type: 'symbol', source: 'calles', 'source-layer': 'place', minzoom: min, maxzoom: max, filter: ['in', ['get', 'class'], ['literal', clases]],
  layout: { 'text-field': nombre, 'text-font': ['Noto Sans Regular'], 'text-size': tam, 'text-max-width': 8, 'symbol-sort-key': ['coalesce', ['get', 'rank'], 99] },
  paint: { 'text-color': color, 'text-halo-color': '#000', 'text-halo-width': 1.6 },
});
const via = (id: string, clases: string[], min: number, color: string, ancho: unknown) => ({
  id, type: 'line', source: 'calles', 'source-layer': 'transportation', minzoom: min, filter: ['in', ['get', 'class'], ['literal', clases]],
  layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': color, 'line-width': ancho },
});
const crece = (...p: number[]) => ['interpolate', ['exponential', 1.5], ['zoom'], ...p];

/** Mares y lagos, fronteras y nombres [nombre, lon, lat, rango] de todo el mundo en 50 KB: Natural Earth, dominio público (`scripts/mundo-ligero.py`). */
export type Mundo = { agua: number[][][][]; fronteras: number[][][]; nombres: [string, number, number, number][] };
/** Desde aquí se piden las calles cuando el mundo ya viene dibujado. */
const CERCA = 4;
const suelto = (type: string, coordinates: unknown, properties = {}) => ({ type: 'Feature', geometry: { type, coordinates }, properties });
const pon = (features: unknown[]) => ({ type: 'geojson', data: { type: 'FeatureCollection', features } });
type Capa = { id: string; source?: string; minzoom?: number; layout?: object; [k: string]: unknown };

/**
 * Fondo negro con luces de noche; al acercarse aparecen agua, calles y casas. Con `mundo`, los mares y los países salen de ese archivo y
 * los mosaicos de calles no bajan hasta acercarse: de lejos pesan casi 6 MB en compu, demasiado para la entrada del sitio.
 */
export function estilo(globo: boolean, mundo?: Mundo | null) {
  const e = base(globo);
  if (!mundo) return e;
  const capas = (e.layers as Capa[]).map((c): Capa => (c.source !== 'calles' ? c : {
    ...c, minzoom: Math.max(CERCA, c.minzoom ?? 0), ...(c.id === 'agua' && { paint: { 'fill-color': '#0a1140', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], CERCA, 0, 5, 0.7, 8, 1] } }),
  }));
  const { 'source-layer': _capa, filter: _filtro, ...letras } = capas.find((c) => c.id === 'paises-nombre')!, agua = capas.findIndex((c) => c.id === 'agua');
  return {
    ...e,
    sources: {
      ...e.sources, 'mundo-agua': { ...pon(mundo.agua.map((p) => suelto('Polygon', p))), tolerance: 0 }, 'mundo-fronteras': pon([suelto('MultiLineString', mundo.fronteras)]),
      'mundo-nombres': pon(mundo.nombres.map(([n, x, y, r]) => suelto('Point', [x, y], { n, r }))),
    },
    layers: [
      ...capas.slice(0, agua),
      { id: 'mundo-agua', type: 'fill', source: 'mundo-agua', maxzoom: 5, paint: { 'fill-color': '#0a1140', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], CERCA, 0.62, 5, 0], 'fill-antialias': false } },
      { id: 'mundo-fronteras', type: 'line', source: 'mundo-fronteras', maxzoom: CERCA + 0.4, paint: { 'line-color': '#8e98f0', 'line-width': crece(1, 0.6, 6, 1.6) } },
      ...capas.slice(agua),
      { ...letras, id: 'mundo-nombres', source: 'mundo-nombres', minzoom: 0, maxzoom: CERCA, layout: { ...letras.layout, 'text-field': ['get', 'n'], 'symbol-sort-key': ['get', 'r'] } },
    ],
  };
}

function base(globo: boolean) {
  return {
    version: 8, projection: { type: globo ? 'globe' : 'mercator' }, glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    ...(globo && { sky: { 'sky-color': '#000', 'horizon-color': '#1414e6', 'fog-color': '#000', 'atmosphere-blend': ['interpolate', ['linear'], ['zoom'], 0, 0.55, 5, 0.25, 7, 0] } }),
    sources: {
      noche: { type: 'raster', tiles: [`${location.origin}${API}/noche/{z}-{x}-{y}.webp`], tileSize: 256, maxzoom: 5, attribution: 'Luces: NASA' },
      calles: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' },
    },
    layers: [
      { id: 'fondo', type: 'background', paint: { 'background-color': '#000' } },
      { id: 'noche', type: 'raster', source: 'noche', maxzoom: 11, paint: { 'raster-opacity': ['interpolate', ['linear'], ['zoom'], 5, 1, 9, 0.18, 11, 0], 'raster-fade-duration': 0 } },
      { id: 'agua', type: 'fill', source: 'calles', 'source-layer': 'water', paint: { 'fill-color': '#0a1140', 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 0, 0.62, 5, 0.7, 8, 1] } },
      { id: 'casas', type: 'fill', source: 'calles', 'source-layer': 'building', minzoom: 14, paint: { 'fill-color': '#1b1b24', 'fill-outline-color': '#3a3a48' } },
      via('via-chica', ['minor', 'service', 'track'], 13, '#34343f', crece(13, 0.6, 18, 9)),
      via('via-media', ['secondary', 'tertiary'], 10, '#4a4a58', crece(10, 0.5, 18, 14)),
      via('via-grande', ['motorway', 'trunk', 'primary'], 6, '#6b6b7c', crece(6, 0.5, 18, 18)),
      { id: 'estados', type: 'line', source: 'calles', 'source-layer': 'boundary', minzoom: 3, filter: ['all', ['==', ['get', 'admin_level'], 4], ['!=', ['get', 'maritime'], 1]], paint: { 'line-color': '#5a64b8', 'line-width': 0.7, 'line-opacity': 0.75 } },
      { id: 'paises', type: 'line', source: 'calles', 'source-layer': 'boundary', filter: ['all', ['==', ['get', 'admin_level'], 2], ['!=', ['get', 'maritime'], 1]], paint: { 'line-color': '#8e98f0', 'line-width': crece(1, 0.6, 6, 1.6) } },
      { id: 'calle-nombre', type: 'symbol', source: 'calles', 'source-layer': 'transportation_name', minzoom: 14, layout: { 'symbol-placement': 'line', 'text-field': nombre, 'text-font': ['Noto Sans Regular'], 'text-size': 13 }, paint: { 'text-color': '#c9c9d6', 'text-halo-color': '#000', 'text-halo-width': 1.4 } },
      letra('pueblos', ['town', 'village', 'suburb', 'neighbourhood'], 9, 16, 14, '#c9c9d6'),
      letra('ciudades', ['city'], 4, 15, crece(4, 12, 10, 19)),
      letra('paises-nombre', ['country'], 1, 6, crece(1, 11, 5, 17), '#c9cefa'),
    ],
  };
}
export const CREDITO_MAPA = 'OpenFreeMap © OpenMapTiles · Datos de OpenStreetMap';
