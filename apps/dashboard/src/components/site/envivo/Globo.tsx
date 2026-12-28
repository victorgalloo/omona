'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { API, cargaMapa, estilo, quieto, type Mapa, type Mundo } from '@/lib/envivo/mapa';
import { rumbo } from '@/lib/envivo/sol';
import { Compartir, deLiga, enLiga } from './Buscador';
import s from './EnVivo.module.css';

type Capa = 'aviones' | 'barcos' | 'camaras' | 'sismos' | 'incendios';
type Punto = (string | number | null)[];
type Estado = { datos: Punto[]; hora: number | null; consultado?: number | null; error?: string | null; abre?: number; vivas?: number; zonas?: number };
const CAPAS: { id: Capa; n: string; cada: number }[] = [
  { id: 'aviones', n: 'Aviones', cada: 60 }, { id: 'barcos', n: 'Barcos', cada: 60 }, { id: 'camaras', n: 'Cámaras', cada: 600 }, { id: 'sismos', n: 'Sismos', cada: 120 }, { id: 'incendios', n: 'Puntos de calor', cada: 900 },
];
const LISTAS = CAPAS.filter((c) => c.id !== 'camaras');
const MEXICO = { center: [-101.5, 23.2] as [number, number], zoom: 2.6 };
const BALTICO = { center: [22.5, 59.6] as [number, number], zoom: 4.6 };
/** Al abrir, el globo se ve entero; en la portada abre un poco al este y gira una vez hasta México. El 1.24 es lo que la perspectiva lo encoge. */
/** `llena`: cuánto de su caja; en su página el aire ya lo pone la caja y el planeta casi la toca. */
const entero = (w: number, h: number, llena = 1.03) => Math.log2((Math.min(w, h) * llena * 1.24 * Math.PI * Math.cos((MEXICO.center[1] * Math.PI) / 180)) / 512);
const TOPE_MIN = 20; // tras veinte minutos sin tocar nada se deja de preguntar

const hace = (t: number, ahora: number) => { const m = Math.max(0, Math.round((ahora - t) / 60000)); return m < 1 ? 'hace menos de un minuto' : m < 60 ? `hace ${m} min` : m < 1440 ? `hace ${Math.round(m / 60)} h` : `hace ${Math.round(m / 1440)} días`; };
const hora = (t: number) => new Date(t).toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit' });
const num = (n: number) => n.toLocaleString('es-MX');
type Ficha = { capa: Capa; titulo: string; filas: string[]; t: number | null; fuente: string; url: string; foto?: string; liga?: string };

function ficha(c: Capa, p: Punto): Ficha {
  if (c === 'aviones') {
    const [v, , , alt, vel, dir, linea, t] = p as [string, number, number, number, number | null, number, string, number];
    return { capa: c, titulo: `${linea} · vuelo ${v}`, filas: [alt ? `A ${num(alt)} metros de altura${vel ? `, a ${num(vel)} km/h` : ''}` : 'En tierra', ...(alt ? [`Va hacia el ${rumbo(dir)}`] : [])], t: t * 1000, fuente: 'adsb.lol (ODbL 1.0)', url: 'https://www.adsb.lol/' };
  }
  if (c === 'barcos') {
    const [n, , , tipo, vel, dir, t] = p as [string, number, number, string, number | null, number | null, number];
    return { capa: c, titulo: n, filas: [`Barco ${tipo === 'pasajeros' ? 'de pasajeros' : tipo === 'tanque' ? 'tanque' : 'de carga'}`, vel ? `Va a ${vel} km/h${dir === null ? '' : ` hacia el ${rumbo(dir)}`}` : 'Detenido'], t: t * 1000, fuente: 'Fintraffic / digitraffic.fi (CC BY 4.0)', url: 'https://www.digitraffic.fi/en/marine-traffic/' };
  }
  if (c === 'sismos') {
    const [l, , , m, prof, t, id] = p as [string, number, number, number, number, number, string];
    return { capa: c, titulo: `Sismo de magnitud ${m}`, filas: [l, `A ${num(Math.max(0, prof))} km de profundidad`], t: t * 1000, fuente: 'USGS', url: `https://earthquake.usgs.gov/earthquakes/eventpage/${encodeURIComponent(id)}` };
  }
  if (c === 'camaras') {
    const [n, , , id, operador, url, t] = p as [string, number, number, string, string, string, number | null];
    return { capa: c, titulo: n, filas: id ? [] : ['Su operador no permite mostrarla aquí. Ábrela en su página.'], t: t ? t * 1000 : null, fuente: operador, url, foto: id ? `${API}/camara/${id}` : undefined, liga: 'Abrir la cámara en la página del operador' };
  }
  const [, , f, t] = p as number[];
  return { capa: c, titulo: 'Punto de calor visto desde satélite', filas: [`Fuerza: ${num(f)} megawatts`, 'Puede ser un incendio, una quema agrícola, un volcán o una fábrica. No es un aviso de emergencia.'], t: t * 1000, fuente: 'NASA FIRMS', url: 'https://firms.modaps.eosdis.nasa.gov/' };
}

/** Los dibujos de cada capa: distinta forma además de distinto color. */
function icono(tipo: string) {
  const c = document.createElement('canvas'), k = 2, L = 26 * k; c.width = c.height = L;
  const g = c.getContext('2d')!; g.scale(k, k); g.translate(13, 13); g.lineJoin = 'round'; g.lineWidth = 1.6; g.strokeStyle = '#000';
  g.beginPath();
  if (tipo === 'avion') { for (const [x, y] of [[0, -11], [1.8, -4], [11, 3], [11, 5], [1.8, 2.6], [1.3, 7.4], [4, 9.6], [4, 11], [0, 10], [-4, 11], [-4, 9.6], [-1.3, 7.4], [-1.8, 2.6], [-11, 5], [-11, 3], [-1.8, -4]]) g.lineTo(x, y); g.fillStyle = '#fff'; }
  if (tipo === 'barco') { for (const [x, y] of [[0, -10], [4.6, -3], [4.6, 9], [-4.6, 9], [-4.6, -3]]) g.lineTo(x, y); g.fillStyle = '#8f9bff'; }
  if (tipo === 'camara') { g.rect(-10, -6.5, 14, 13); g.moveTo(5.5, -1.5); g.lineTo(11, -6); g.lineTo(11, 6); g.lineTo(5.5, 1.5); g.fillStyle = '#1414e6'; g.strokeStyle = '#fff'; }
  g.closePath(); g.fill(); g.stroke();
  return g.getImageData(0, 0, L, L);
}
const geo = (c: Capa, P: Punto[]) => ({ type: 'FeatureCollection', features: P.map((p, i) => ({ type: 'Feature', geometry: { type: 'Point', coordinates: [p[1], p[2]] }, properties: { i, g: c === 'aviones' ? p[5] : c === 'barcos' ? (p[5] ?? 0) : 0, m: c === 'sismos' ? p[3] : c === 'incendios' ? p[2] : 0 } })).map((f, i) => (c === 'incendios' ? { ...f, geometry: { type: 'Point', coordinates: [P[i][0], P[i][1]] } } : f)) });

/**
 * `enPortada`: dentro de otra página. No toca la dirección, un dedo y la rueda SIEMPRE bajan la página, y fuera de la pantalla no se
 * mueve ni pregunta. Mientras se mueve avisa (`data-globo`) y el vidrio del fondo le deja el equipo (`latir.ts`). Qué capas hay lo dice el motor en cada respuesta: una capa apagada no se anuncia y aparece sola al prenderla.
 */
export function Globo({ enPortada = false, alFallar }: { enPortada?: boolean; alFallar?: () => void }) {
  const tope = enPortada ? 4 : 12, avisa = useRef(alFallar), huboAviones = useRef(false), raiz = useRef<HTMLDivElement>(null), caja = useRef<HTMLDivElement>(null), mapa = useRef<Mapa>(null), datos = useRef<Partial<Record<Capa, Estado>>>({});
  const [E, setE] = useState<Partial<Record<Capa, Estado>>>({}), [si, setSi] = useState<Record<Capa, boolean>>({ aviones: true, barcos: true, camaras: true, sismos: true, incendios: false });
  const [abierta, setAbierta] = useState<Ficha | null>(null), [modo, setModo] = useState<'carga' | 'listo' | 'sin'>('carga'), [falla, setFalla] = useState(false), [ahora, setAhora] = useState(() => 0), [pausa, setPausa] = useState(false), [cam, setCam] = useState<{ src?: string; t?: number; mal?: boolean }>({});
  const activas = useRef(si), toque = useRef(0), pausado = useRef(false), zona = useRef('z=mx'), pedidos = useRef<Partial<Record<Capa, number>>>({}), visto = useRef(!enPortada), deFabrica = useRef(true), inicio = useRef({ ...MEXICO, espera: false });
  activas.current = si;

  const pinta = useCallback((c: Capa) => { mapa.current?.getSource(c)?.setData(geo(c, datos.current[c]?.datos ?? [])); }, []);
  // `no-store`: Cloudflare le pone cuatro horas de caché a lo que el motor contesta desde su copia, y el navegador enseñaría barcos viejos.
  const pide = useCallback(async (c: Capa) => {
    pedidos.current[c] = Date.now();
    let r: Estado;
    try { const x = await fetch(`${API}/${c}${c === 'aviones' ? `?${zona.current}` : ''}`, { cache: 'no-store', signal: AbortSignal.timeout(25000) }); r = x.ok ? await x.json() : { datos: [], hora: null, error: 'fuente' }; } catch { r = { datos: [], hora: null, error: 'red' }; }
    // Una falla pasajera no borra lo que sigue siendo reciente; lo viejo sí se quita.
    const v = datos.current[c];
    if (r.error && !r.datos?.length && v?.datos.length && v.hora && Date.now() - v.hora < 3e5 && r.error !== 'cuota' && r.error !== 'apagado') r = { ...v, error: r.error };
    datos.current = { ...datos.current, [c]: r }; setE(datos.current); setAhora(Date.now()); pinta(c);
  }, [pinta]);

  const llega = useCallback(() => {
    const i = inicio.current; if (!i.espera || !visto.current || document.hidden) return;
    i.espera = false; mapa.current?.easeTo({ center: i.center, zoom: i.zoom, duration: 3200 });
  }, []);

  // Preguntar solo con la pestaña a la vista y mientras alguien la use.
  useEffect(() => {
    toque.current = Date.now(); setAhora(Date.now());
    const vuelta = (primera?: unknown) => {
      if (document.hidden || (!visto.current && primera !== true)) return;
      setAhora(Date.now());
      if (Date.now() - toque.current > TOPE_MIN * 60000) { if (!pausado.current) { pausado.current = true; setPausa(true); } return; }
      for (const c of CAPAS) if (activas.current[c.id] && Date.now() - (pedidos.current[c.id] ?? 0) > c.cada * 1000) pide(c.id);
      const a = datos.current.aviones;
      if (a?.hora && Date.now() - a.hora > 3e5 && a.datos.length) { datos.current = { ...datos.current, aviones: { ...a, datos: [], error: a.error ?? 'viejo' } }; setE(datos.current); pinta('aviones'); }
    };
    const usa = () => { toque.current = Date.now(); };
    vuelta(true); const t = setInterval(vuelta, 5000);
    // En la portada: al entrar a la pantalla gira hasta México y pregunta; al salir se detiene.
    const vigia = enPortada && raiz.current ? new IntersectionObserver((x) => {
      const { isIntersecting, intersectionRatio } = x[x.length - 1], v = visto.current ? isIntersecting : intersectionRatio >= 0.2; if (v === visto.current) return;
      visto.current = v; if (v) { llega(); vuelta(); } else mapa.current?.stop();
    }, { threshold: [0, 0.2] }) : null;
    if (vigia) vigia.observe(raiz.current!);
    document.addEventListener('visibilitychange', vuelta); addEventListener('pointerdown', usa); addEventListener('keydown', usa);
    return () => { vigia?.disconnect(); clearInterval(t); document.removeEventListener('visibilitychange', vuelta); removeEventListener('pointerdown', usa); removeEventListener('keydown', usa); };
  }, [pide, pinta, enPortada, llega]);

  useEffect(() => {
    let fuera = false;
    (async () => {
      try {
        const [m, mundo] = await Promise.all([cargaMapa(), enPortada ? import('@/lib/envivo/mundo.json').then((x) => x.default as unknown as Mundo, () => null) : null]); if (fuera || !caja.current) return;
        const [la, lo, z] = enPortada ? [null, null, null] : [deLiga('lat', -80, 84), deLiga('lon', -180, 180), deLiga('z', 1, 16)], ancho = caja.current.clientWidth, gira = enPortada && !quieto();
        if (enPortada) inicio.current = { center: MEXICO.center, zoom: entero(ancho, caja.current.clientHeight, 0.94), espera: gira };
        const x: Mapa = new m.Map({ container: caja.current, style: estilo(true, mundo), center: la !== null && lo !== null ? [lo, la] : gira ? [-28, 12] : MEXICO.center, zoom: enPortada ? inicio.current.zoom : z ?? entero(ancho, caja.current.clientHeight), minZoom: enPortada ? 0.5 : 1, cooperativeGestures: enPortada, canvasContextAttributes: { antialias: enPortada && devicePixelRatio < 2 }, maxZoom: 16, pixelRatio: Math.min(devicePixelRatio, 2), attributionControl: false, dragRotate: false, pitchWithRotate: false, fadeDuration: quieto() ? 0 : 200, locale: { 'NavigationControl.ZoomIn': 'Acercar', 'NavigationControl.ZoomOut': 'Alejar', 'Map.Title': enPortada ? 'Globo con datos en vivo' : 'Globo con aviones, barcos, cámaras y sismos' } });
        mapa.current = x; x.touchZoomRotate.disableRotation(); x.addControl(new m.NavigationControl({ showCompass: false }), 'top-right');
        if (process.env.NODE_ENV !== 'production' || location.search.includes('qa=1')) (window as unknown as { mapaQa: Mapa }).mapaQa = x;
        x.on('load', () => {
          for (const t of ['avion', 'barco', 'camara']) x.addImage(t, icono(t), { pixelRatio: 2 });
          for (const c of CAPAS) x.addSource(c.id, { type: 'geojson', data: geo(c.id, datos.current[c.id]?.datos ?? []) });
          const visible = (c: Capa) => ({ visibility: activas.current[c] ? 'visible' : 'none' });
          x.addLayer({ id: 'incendios', type: 'circle', source: 'incendios', layout: visible('incendios'), paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 2, 1.6, 6, 3.4, 12, 8], 'circle-color': '#ff9a4d', 'circle-opacity': 0.85 } });
          x.addLayer({ id: 'sismos', type: 'circle', source: 'sismos', layout: visible('sismos'), paint: { 'circle-radius': ['interpolate', ['linear'], ['get', 'm'], 2.5, 5, 5, 11, 7.5, 24], 'circle-color': '#ffe08a', 'circle-opacity': 0.18, 'circle-stroke-color': '#ffe08a', 'circle-stroke-width': 1.8 } });
          const simbolo = (id: Capa, img: string, tam: unknown) => x.addLayer({ id, type: 'symbol', source: id, layout: { ...visible(id), 'icon-image': img, 'icon-size': tam, 'icon-rotate': ['get', 'g'], 'icon-rotation-alignment': id === 'camaras' ? 'viewport' : 'map', 'icon-allow-overlap': true, 'icon-ignore-placement': true } });
          simbolo('camaras', 'camara', ['interpolate', ['linear'], ['zoom'], 2, 0.55, 6, 0.95]);
          simbolo('barcos', 'barco', ['interpolate', ['linear'], ['zoom'], 2, 0.3, 6, 0.7, 10, 1]);
          simbolo('aviones', 'avion', ['interpolate', ['linear'], ['zoom'], 2, 0.5, 6, 0.85, 10, 1.1]);
          setModo('listo'); llega(); document.addEventListener('visibilitychange', llega);
        });
        const orden: Capa[] = ['aviones', 'camaras', 'barcos', 'sismos', 'incendios'];
        x.on('click', (e: { point: { x: number; y: number } }) => {
          const r = 14, H = x.queryRenderedFeatures([[e.point.x - r, e.point.y - r], [e.point.x + r, e.point.y + r]], { layers: orden.filter((c) => x.getLayer(c)) });
          let mejor: { c: Capa; i: number; d: number } | null = null;
          for (const h of H) { const q = x.project(h.geometry.coordinates), d = Math.hypot(q.x - e.point.x, q.y - e.point.y) + orden.indexOf(h.layer.id) * 2; if (!mejor || d < mejor.d) mejor = { c: h.layer.id, i: h.properties.i, d }; }
          const p = mejor && datos.current[mejor.c]?.datos[mejor.i];
          setAbierta(p ? ficha(mejor!.c, p) : null);
        });
        // Mientras se mueve, el fondo de vidrio le deja el equipo (`latir.ts`). Mientras nadie lo toque, sigue entero al girar el teléfono.
        const mueve = document.documentElement.dataset; deFabrica.current = !enPortada && la === null && z === null;
        x.on('movestart', (e: { originalEvent?: Event }) => { mueve.globo = ''; if (e.originalEvent) deFabrica.current = false; }); x.on('moveend', () => { delete mueve.globo; });
        x.on('resize', () => { const c = caja.current; if (c && deFabrica.current) x.jumpTo({ center: MEXICO.center, zoom: entero(c.clientWidth, c.clientHeight) }); });
        x.on('moveend', () => {
          const c = x.getCenter(), zz = x.getZoom();
          if (!enPortada && !deFabrica.current) enLiga({ lat: c.lat.toFixed(2), lon: c.lng.toFixed(2), z: zz.toFixed(1) });
          const enMx = c.lat > 13 && c.lat < 34 && c.lng > -119 && c.lng < -85, n = enMx && zz < 5 ? 'z=mx' : zz < 3.4 ? null : `lat=${c.lat.toFixed(1)}&lon=${c.lng.toFixed(1)}`;
          if (n && n !== zona.current) { zona.current = n; pedidos.current.aviones = Date.now() - 58500; }
        });
      } catch (e) { if (!fuera) { const red = (e as Error)?.message !== 'webgl'; if (red && avisa.current) avisa.current(); else { setFalla(red); setModo('sin'); } } }
    })();
    return () => { fuera = true; document.removeEventListener('visibilitychange', llega); delete document.documentElement.dataset.globo; mapa.current?.remove(); mapa.current = null; };
  }, [enPortada, llega]);

  // La imagen se pide al abrir la ficha, con la hora en que se tomó.
  const foto = abierta?.foto;
  useEffect(() => {
    setCam({}); if (!foto) return;
    let u = '', fuera = false;
    fetch(foto, { cache: 'no-store', signal: AbortSignal.timeout(25000) }).then(async (r) => { if (!r.ok) throw Error(); const b = await r.blob(); if (fuera) return; u = URL.createObjectURL(b); setCam({ src: u, t: Number(r.headers.get('x-hora')) * 1000 || undefined }); }).catch(() => { if (!fuera) setCam({ mal: true }); });
    return () => { fuera = true; if (u) URL.revokeObjectURL(u); };
  }, [foto]);

  const cambia = (c: Capa) => {
    const v = !si[c]; setSi({ ...si, [c]: v }); mapa.current?.getLayer(c) && mapa.current.setLayoutProperty(c, 'visibility', v ? 'visible' : 'none');
    if (v) pedidos.current[c] = 0;
    if (!v && abierta?.capa === c) setAbierta(null);
  };
  const ve = (d: { center: [number, number]; zoom: number }) => { inicio.current.espera = deFabrica.current = false; return mapa.current?.[quieto() ? 'jumpTo' : 'flyTo']({ ...d, duration: 2200 }); };
  const texto = (c: Capa) => {
    const e = E[c]; if (!si[c]) return 'apagado'; if (!e) return 'cargando…';
    if (c === 'camaras') return e.error ? 'no contestan' : `${e.datos.length}`;
    if (c === 'aviones' && e.error === 'cuota') return `en pausa hasta las ${hora(e.abre ?? ahora)}`;
    if (e.error === 'apagado') return 'en pausa';
    if (e.error && !e.datos.length) return 'sin datos ahora';
    const t = c === 'sismos' || c === 'incendios' ? (e.consultado ?? e.hora) : e.hora;
    return `${num(e.datos.length)}${t ? ` · ${enPortada ? hace(t, ahora).replace('menos de un minuto', 'un momento') : hace(t, ahora)}` : ''}`;
  };
  // Solo el motor con la capa prendida dice de cuántas zonas; ya vista, si luego falla la capa se queda y lo dice.
  if (E.aviones?.zonas !== undefined) huboAviones.current = true; else if (E.aviones?.error === 'apagado') huboAviones.current = false;
  const notas: string[] = [], hayAviones = huboAviones.current;
  if (!enPortada && E.aviones?.error === 'apagado') notas.push('Los aviones están en pausa: falta que la red de antenas nos dé una llave a nombre de Omona.');
  if (si.aviones && E.aviones?.error === 'cuota') notas.push('La fuente gratuita de aviones llegó a su límite. No mostramos posiciones viejas.');
  else if (si.aviones && E.aviones?.vivas && E.aviones.zonas && E.aviones.vivas < E.aviones.zonas) notas.push(`Aviones: se ve ${E.aviones.vivas} de ${E.aviones.zonas} zonas de México en este momento.`);

  const capas = (
      <ul className={s.capas} aria-label="Qué se ve en el globo">
        {CAPAS.filter((c) => (c.id !== 'camaras' || E.camaras?.datos.length) && (!enPortada || (c.id === 'aviones' ? hayAviones : E[c.id]?.error !== 'apagado'))).sort((a, b) => Number(E[a.id]?.error === 'apagado') - Number(E[b.id]?.error === 'apagado')).map((c) => (
          <li key={c.id}><button type="button" aria-pressed={si[c.id]} data-capa={c.id} onClick={() => cambia(c.id)}><i aria-hidden="true" /><b>{c.n}</b><small>{texto(c.id)}</small></button></li>
        ))}
      </ul>
  );

  // El globo es un bloque negro de orilla a orilla, con sus capas; lo que se lee va sobre el blanco de la página.
  const ancho = enPortada ? undefined : 'mx-auto w-full max-w-[1280px] px-6 lg:px-12';
  return (
    <div ref={raiz} className={enPortada ? s.enPortada : undefined}>
      <div data-tema="negro" className={enPortada ? undefined : s.noche}><div className={ancho}>
      {!enPortada && capas}
      {modo !== 'sin' ? (
        <div className={enPortada ? s.lienzo : `${s.lienzo} ${s.entero}`} data-modo={modo}>
          <div ref={caja} className={s.mapa} />
          {modo === 'carga' && <p className={s.cargando}>Cargando el globo…</p>}
          <div className={s.saltos}><button type="button" onClick={() => ve(MEXICO)}>México</button>{si.barcos && <button type="button" onClick={() => ve(BALTICO)}>{enPortada ? 'Barcos' : 'Barcos: mar Báltico'}</button>}</div>
          {pausa && <div className={s.pausa}><p>Lo pausamos para no gastar tus datos.</p><button type="button" className={s.boton} onClick={() => { toque.current = Date.now(); pausado.current = false; setPausa(false); pedidos.current = {}; }}>Seguir en vivo</button></div>}
          {abierta && (
            <div className={s.ficha} role="dialog" aria-label={abierta.titulo}>
              <button type="button" aria-label="Cerrar" onClick={() => setAbierta(null)}>×</button>
              <h3>{abierta.titulo}</h3>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {cam.src && <img src={cam.src} alt={`Última imagen: ${abierta.titulo}`} width={640} height={360} />}
              {foto && !cam.src && <p>{cam.mal ? 'Esta cámara no está mandando imagen ahora.' : 'Cargando la imagen…'}</p>}
              {cam.src && <p>{cam.t ? `Imagen de las ${hora(cam.t)}, ${hace(cam.t, Math.max(ahora, cam.t))}.` : 'La cámara no dice a qué hora tomó la imagen.'} Si se ve negra, allá es de noche.</p>}
              {abierta.filas.map((f) => <p key={f}>{f}</p>)}
              <p className={s.tenue}>{abierta.t && !foto ? `Dato de las ${hora(abierta.t)} (${hace(abierta.t, ahora)}). ` : ''}Fuente: <a className="liga" href={abierta.url} target="_blank" rel="noopener noreferrer nofollow">{abierta.liga ? `${abierta.liga}: ${abierta.fuente}` : abierta.fuente}</a></p>
            </div>
          )}
        </div>
      ) : <p className={s.sin}>{falla ? 'El globo no cargó. Vuelve a intentarlo en un rato.' : 'Tu navegador no puede dibujar el globo. Aquí está lo mismo en lista.'}</p>}
      {enPortada && capas}
      </div></div>
      <div className={ancho}>
      {enPortada && modo !== 'sin' && <p className={s.modo}><span>Arrastra para girarlo y acércate con los botones + y −.</span><span>Muévelo con dos dedos.</span> <span>Los barcos son del mar Báltico.</span></p>}
      <p className={s.credito}>{(!enPortada || hayAviones) && <>Aviones: <a href="https://www.adsb.lol/" target="_blank" rel="noopener noreferrer nofollow">adsb.lol</a>, <a href="https://opendatacommons.org/licenses/odbl/1-0/" target="_blank" rel="noopener noreferrer nofollow">ODbL</a> · </>}Barcos: <a href="https://www.digitraffic.fi/" target="_blank" rel="noopener noreferrer nofollow">Fintraffic / digitraffic.fi</a>, <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener noreferrer nofollow">CC BY 4.0</a> · Sismos: USGS · Cámaras: NOAA, Caltrans y USGS · Calor y luces: NASA · Mapa: <a href="https://openfreemap.org" target="_blank" rel="noopener noreferrer nofollow">OpenFreeMap</a> © OpenMapTiles, datos de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer nofollow">OpenStreetMap</a></p>
      {(!enPortada || notas.length > 0) && <div className={s.pie}>{notas.map((n) => <p key={n} role="status">{n}</p>)}{!enPortada && <><p>Toca un punto para ver qué es. Barcos en vivo hay por ahora en Finlandia y el Báltico: para México no encontramos una fuente que permita publicarlos.</p><Compartir /></>}</div>}
      {(!enPortada || modo === 'sin') && <details className={s.lista} open={modo === 'sin' || undefined}>
        <summary>Verlo en lista</summary>
        {LISTAS.filter((c) => si[c.id] && E[c.id]?.datos.length).map((c) => {
          const P = E[c.id]!.datos, muestra = c.id === 'sismos' ? [...P].sort((a, b) => Number(b[3]) - Number(a[3])) : P;
          return <section key={c.id}><h3>{c.n}: {num(P.length)}</h3><ul>{muestra.slice(0, tope).map((p, i) => { const f = ficha(c.id, p); return <li key={i}><b>{f.titulo}</b>. {f.filas[0]}. <span className={s.tenue}>{f.t ? hora(f.t) : ''}</span></li>; })}</ul>{P.length > tope && <p className={s.tenue}>Y {num(P.length - tope)} más en el globo.</p>}</section>;
        })}
      </details>}
      </div>
    </div>
  );
}
