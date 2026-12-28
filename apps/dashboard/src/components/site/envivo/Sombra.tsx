'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { cargaMapa, estilo, type Mapa } from '@/lib/envivo/mapa';
import { dia, hhmm, horasPosibles, instante, reloj, rumbo, sombra } from '@/lib/envivo/sol';
import { Buscador, Compartir, deLiga, enLiga, type Lugar } from './Buscador';
import s from './EnVivo.module.css';

const LEON: Lugar = { n: 'León, Guanajuato', la: 21.1219, lo: -101.6827, zona: 'America/Mexico_City' };
const R = 118, POSTE = 34; // unidades del dibujo de 300 × 300: radio del reloj y largo de sombra cuando mide lo mismo que el objeto
const punto = (g: number, r: number) => [150 + r * Math.sin((g * Math.PI) / 180), 150 - r * Math.cos((g * Math.PI) / 180)];
const veces = (l: number) => (l < 0.1 ? 'casi no hay sombra' : l > 12 ? 'más de 12 veces la altura del objeto' : `${l.toFixed(1)} veces la altura del objeto`);
const NOMBRE_ZONA: Record<string, string> = { 'America/Mexico_City': 'hora del centro de México', 'America/Monterrey': 'hora del centro de México', 'America/Merida': 'hora del centro de México', 'America/Chihuahua': 'hora del centro de México', 'America/Bahia_Banderas': 'hora del centro de México', 'America/Mazatlan': 'hora del Pacífico de México', 'America/Hermosillo': 'hora de Sonora', 'America/Cancun': 'hora de Quintana Roo', 'America/Tijuana': 'hora de Baja California, igual que Los Ángeles', 'America/Ciudad_Juarez': 'hora de Ciudad Juárez, igual que Denver', 'America/Ojinaga': 'hora de Ojinaga, igual que Chicago', 'America/Matamoros': 'hora de la frontera de Coahuila, Nuevo León y Tamaulipas' };

export function Sombra() {
  const [l, setL] = useState<Lugar>(LEON), [zona, setZona] = useState('America/Mexico_City'), [fecha, setFecha] = useState(''), [min, setMin] = useState(600), [modo, setModo] = useState<'hora' | 'sombra'>('hora');
  const [hacia, setHacia] = useState(315), [largo, setLargo] = useState(1), [usa, setUsa] = useState(false), [foto, setFoto] = useState<string | null>(null), [plano, setPlano] = useState<'carga' | 'listo' | 'sin'>('carga');
  const caja = useRef<HTMLDivElement>(null), dibujo = useRef<SVGSVGElement>(null), mapa = useRef<Mapa>(null), propio = useRef(false);

  const zonaDe = useCallback(async (la: number, lo: number) => { try { const m = await import('@/lib/envivo/tz'); setZona(m.default(la, lo)); } catch { /* se queda la anterior y se dice cuál es */ } }, []);
  const elige = useCallback((x: Lugar, mueve = true) => {
    setL(x); zonaDe(x.la, x.lo);
    if (mueve) { propio.current = true; mapa.current?.jumpTo({ center: [x.lo, x.la], zoom: Math.max(mapa.current.getZoom(), 15.5) }); }
  }, [zonaDe]);

  useEffect(() => {
    const la = deLiga('lat', -80, 80), lo = deLiga('lon', -180, 180), q = new URLSearchParams(location.search), f = q.get('dia'), m = deLiga('min', 0, 1439), h = deLiga('hacia', 0, 360), k = deLiga('largo', 0.05, 12);
    const inicio = la !== null && lo !== null ? { n: `${la.toFixed(4)}, ${lo.toFixed(4)}`, la, lo } : LEON, r = reloj(Date.now(), LEON.zona!);
    setFecha(f && /^\d{4}-\d\d-\d\d$/.test(f) ? f : r.fecha); setMin(m ?? Math.min(1080, Math.max(480, Math.round(r.minuto / 5) * 5)));
    if (h !== null) { setHacia(h); setModo('sombra'); } if (k !== null) { setLargo(k); setUsa(true); }
    if (inicio !== LEON) elige(inicio, false);
    let fuera = false;
    (async () => {
      try {
        const M = await cargaMapa(); if (fuera || !caja.current) return;
        const x: Mapa = new M.Map({ container: caja.current, style: estilo(false), center: [inicio.lo, inicio.la], zoom: 15.5, minZoom: 3, maxZoom: 18, pixelRatio: Math.min(devicePixelRatio, 2), attributionControl: false, dragRotate: false, pitchWithRotate: false, scrollZoom: false, locale: { 'NavigationControl.ZoomIn': 'Acercar', 'NavigationControl.ZoomOut': 'Alejar', 'Map.Title': 'Mapa para elegir el lugar' } });
        mapa.current = x; x.touchZoomRotate.disableRotation(); x.keyboard.disableRotation(); x.addControl(new M.NavigationControl({ showCompass: false }), 'top-right');
        x.on('load', () => setPlano('listo'));
        x.on('moveend', () => {
          if (propio.current) { propio.current = false; return; }
          const c = x.getCenter(); elige({ n: `${c.lat.toFixed(4)}, ${c.lng.toFixed(4)}`, la: c.lat, lo: c.lng }, false);
        });
      } catch { if (!fuera) setPlano('sin'); }
    })();
    return () => { fuera = true; mapa.current?.remove(); mapa.current = null; };
  }, [elige]);
  useEffect(() => () => { if (foto) URL.revokeObjectURL(foto); }, [foto]);

  const listo = /^\d{4}-\d\d-\d\d$/.test(fecha);
  const sol = useMemo(() => (listo ? sombra(instante(fecha, min, zona), l.la, l.lo) : null), [listo, fecha, min, zona, l]);
  const jornada = useMemo(() => (listo ? dia(fecha, zona, l.la, l.lo) : null), [listo, fecha, zona, l]);
  const horas = useMemo(() => (listo && modo === 'sombra' ? horasPosibles(fecha, zona, l.la, l.lo, hacia, usa ? largo : null) : []), [listo, modo, fecha, zona, l, hacia, largo, usa]);
  useEffect(() => {
    if (!listo) return;
    const t = setTimeout(() => enLiga({ lat: l.la.toFixed(4), lon: l.lo.toFixed(4), dia: fecha, min: modo === 'hora' ? min : null, hacia: modo === 'sombra' ? Math.round(hacia) : null, largo: modo === 'sombra' && usa ? largo.toFixed(2) : null }), 300);
    return () => clearTimeout(t);
  }, [listo, l, fecha, min, modo, hacia, largo, usa]);

  const dir = modo === 'hora' ? sol?.hacia ?? 0 : hacia, mide = modo === 'hora' ? sol?.largo ?? null : usa ? largo : 1.6, haySol = modo === 'sombra' || (sol?.largo ?? null) !== null;
  const [sx, sy] = punto(dir, Math.min(R - 8, Math.max(5, (mide ?? 0) * POSTE))), [ax, ay] = punto((dir + 180) % 360, R), [hx, hy] = punto(hacia, R - 8);
  const arrastra = (e: React.PointerEvent) => {
    if (modo !== 'sombra' || !dibujo.current || !(e.buttons & 1)) return;
    const b = dibujo.current.getBoundingClientRect(), x = e.clientX - b.left - b.width / 2, y = e.clientY - b.top - b.height / 2;
    setHacia(((Math.atan2(x, -y) * 180) / Math.PI + 360) % 360);
  };
  const arco = useMemo(() => {
    if (!listo || !jornada) return '';
    const p: string[] = [];
    for (let m = 0; m < 1440; m += 10) { const q = sombra(instante(fecha, m, zona), l.la, l.lo); if (q.alt > 0) { const [x, y] = punto(q.az, R * (1 - q.alt / 90)); p.push(`${p.length ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`); } }
    return p.join('');
  }, [listo, jornada, fecha, zona, l]);

  const fechaCampo = <label>Fecha<input type="date" value={fecha} min="1970-01-01" max="2100-12-31" onChange={(e) => setFecha(e.target.value)} /></label>;

  return (
    <div className={s.dos}>
      <div>
        <div className={s.dosbotones} role="group" aria-label="Qué quieres saber">
          <button type="button" aria-pressed={modo === 'hora'} onClick={() => setModo('hora')}>Ver la sombra</button>
          <button type="button" aria-pressed={modo === 'sombra'} onClick={() => setModo('sombra')}>Saber la hora</button>
        </div>
        <Buscador alElegir={elige} valor={l.n} />
        <div data-tema="negro" className={s.lienzo} data-modo={plano === 'sin' ? 'listo' : plano} data-cuadro="">
          <div ref={caja} className={s.mapa} />
          {foto && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={s.foto} src={foto} alt="Tu foto, abierta solo en este aparato" />
          )}
          <svg ref={dibujo} viewBox="0 0 300 300" className={s.dial} data-marca={modo === 'sombra' || undefined} aria-hidden="true">
            <circle cx="150" cy="150" r={R} fill="rgb(0 0 0 / .28)" stroke="#f0f0fa" strokeWidth="1" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((g) => { const [x, y] = punto(g, R), [u, v] = punto(g, R - (g % 90 ? 5 : 9)); return <line key={g} x1={x} y1={y} x2={u} y2={v} stroke="#f0f0fa" />; })}
            {([['N', 0], ['E', 90], ['S', 180], ['O', 270]] as [string, number][]).map(([t, g]) => { const [x, y] = punto(g, R + 14); return <text key={t} x={x} y={y + 5} textAnchor="middle">{t}</text>; })}
            {modo === 'hora' && <path d={arco} fill="none" stroke="#ffe08a" strokeWidth="1.4" strokeDasharray="3 4" />}
            {haySol && <><line x1="150" y1="150" x2={sx} y2={sy} stroke="#000" strokeWidth="13" strokeLinecap="round" /><line x1="150" y1="150" x2={sx} y2={sy} stroke="#8f9bff" strokeWidth="8" strokeLinecap="round" /></>}
            {modo === 'hora' && sol && sol.alt > 0 && (() => { const [x, y] = punto(sol.az, R * (1 - sol.alt / 90)); return <circle cx={x} cy={y} r="9" fill="#ffe08a" stroke="#000" />; })()}
            {modo === 'sombra' && <><line x1="150" y1="150" x2={ax} y2={ay} stroke="#ffe08a" strokeDasharray="3 4" /><circle cx={ax} cy={ay} r="8" fill="#ffe08a" stroke="#000" /></>}
            <circle cx="150" cy="150" r="6.5" fill="#fff" stroke="#000" strokeWidth="1.5" />
            {modo === 'sombra' && <g className={s.asa} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={arrastra}><circle cx={hx} cy={hy} r="24" fill="transparent" /><circle cx={hx} cy={hy} r="12" fill="#1414e6" stroke="#fff" strokeWidth="2.5" /></g>}
          </svg>
          {plano === 'carga' && <p className={s.cargando}>Cargando el mapa…</p>}
        </div>
        <p className={s.credito} data-sombra="">Mapa: <a href="https://openfreemap.org" target="_blank" rel="noopener noreferrer nofollow">OpenFreeMap</a> © OpenMapTiles, datos de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer nofollow">OpenStreetMap</a> · Luces: NASA · Lugares: <a href="https://www.geonames.org/" target="_blank" rel="noopener noreferrer nofollow">GeoNames</a>, CC BY 4.0</p>
        <p className={s.chico}>{plano === 'sin' ? 'Tu navegador no puede dibujar el mapa, pero el cálculo sirve igual: busca el lugar por nombre.' : 'El punto blanco es el objeto. Mueve el mapa para ponerlo en el lugar exacto.'}</p>
      </div>
      <div className={s.panel}>
        {modo === 'hora' ? (
          <>
            <label>Hora: <b>{hhmm(min)}</b><input type="range" min={0} max={1439} step={1} value={min} aria-valuetext={hhmm(min)} onChange={(e) => setMin(+e.target.value)} /></label>
            <div className={s.resultado} aria-live="polite">
              {sol && (sol.largo === null ? <p className={s.grande}>A esa hora no hay sol.</p> : <><p className={s.grande}>La sombra cae hacia el {rumbo(sol.hacia)}</p><p>{Math.round(sol.hacia) % 360}° desde el norte. Mide {veces(sol.largo)}.</p></>)}
              {jornada && <p className={s.tenue}>{jornada.sale === null || jornada.pone === null ? 'Ese día el sol no sale o no se mete en ese lugar.' : `El sol sale a las ${hhmm(jornada.sale)} y se mete a las ${hhmm(jornada.pone)}.`} Es {NOMBRE_ZONA[zona] ?? `hora de ${zona.split('/').pop()!.replace(/_/g, ' ')}`}.</p>}
            </div>
            {fechaCampo}
          </>
        ) : (
          <>
            <label>Hacia dónde cae la sombra: <b>{Math.round(hacia) % 360}°, {rumbo(hacia)}</b><input type="range" min={0} max={359} step={1} value={Math.round(hacia) % 360} onChange={(e) => setHacia(+e.target.value)} /></label>
            {fechaCampo}
            <label className={s.casilla}><input type="checkbox" checked={usa} onChange={(e) => setUsa(e.target.checked)} />También sé qué tan larga es</label>
            {usa && <label>La sombra mide <b>{largo.toFixed(1)}</b> veces el objeto<input type="range" min={0.1} max={8} step={0.1} value={largo} onChange={(e) => setLargo(+e.target.value)} /></label>}
            <div className={s.resultado} aria-live="polite">
              {horas.length ? horas.map((h) => <div key={h.de}><p className={s.grande}>Como a las {hhmm(h.minuto)}</p><p>Entre las {hhmm(h.de)} y las {hhmm(h.a)}.</p></div>) : <p className={s.grande}>Ese día la sombra no cae así en ese lugar.</p>}
              {!usa && horas.length > 1 && <p>Hay {horas.length} momentos posibles. Marca qué tan larga era la sombra para descartar.</p>}
              {!usa && horas.length === 1 && horas[0].a - horas[0].de > 60 && <p>Ese día la sombra gira poco. Marca qué tan larga era y el margen baja mucho.</p>}
              <p className={s.tenue}>Es {NOMBRE_ZONA[zona] ?? `hora de ${zona.split('/').pop()!.replace(/_/g, ' ')}`}. El margen supone que marcaste la dirección con hasta 5° de error{usa ? ' y el largo con hasta 15 %' : ''}.</p>
            </div>
            <label className={s.archivo}>{foto ? 'Cambiar la foto' : 'Poner una foto encima para comparar'}<input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) setFoto(URL.createObjectURL(f)); }} /></label>
            {foto && <button type="button" className={s.liga} onClick={() => setFoto(null)}>Quitar la foto</button>}
            <p className={s.chico}>La foto se abre solo en tu aparato. No se sube a ningún lado.</p>
          </>
        )}
        <Compartir />
      </div>
    </div>
  );
}
