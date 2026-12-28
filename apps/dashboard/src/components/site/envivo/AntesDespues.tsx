'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { API } from '@/lib/envivo/mapa';
import { EJEMPLOS, type Ejemplo } from '@/lib/envivo/ejemplos';
import { Buscador, Compartir, deLiga, enLiga, type Lugar } from './Buscador';
import s from './EnVivo.module.css';

type Toma = { anio: number; fecha?: string; nubes?: number; foto: string | null; src?: string };
const HOY = new Date().getUTCFullYear(), ANIOS = Array.from({ length: HOY - 2016 }, (_, i) => 2017 + i);
const fecha = (f?: string) => (f ? new Date(`${f}T12:00:00Z`).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '');
const KM = [[6, 'Cerca'], [12, 'Medio'], [24, 'Lejos']] as const;
const LADO = { '-1,0': '←', '1,0': '→', '0,1': '↑', '0,-1': '↓' } as const;
const DICE: Record<string, string> = { '-1,0': 'Mover al oeste', '1,0': 'Mover al este', '0,1': 'Mover al norte', '0,-1': 'Mover al sur' };

export function AntesDespues() {
  const [ej, setEj] = useState<Ejemplo | null>(EJEMPLOS[0]), [l, setL] = useState<Lugar | null>(null), [a, setA] = useState(EJEMPLOS[0].de), [b, setB] = useState(EJEMPLOS[0].a), [km, setKm] = useState<number>(EJEMPLOS[0].km);
  const [T, setT] = useState<[Toma | null, Toma | null]>([null, null]), [corte, setCorte] = useState(50), [falla, setFalla] = useState(false), [ya, setYa] = useState<string[]>([]), turno = useRef(0), caja = useRef<HTMLDivElement>(null);

  const carga = useCallback(async (x: Lugar, de: number, al: number) => {
    const yo = ++turno.current; setFalla(false); setT([null, null]);
    const una = async (y: number): Promise<Toma> => { const r = await fetch(`${API}/satelite?lat=${x.la.toFixed(3)}&lon=${x.lo.toFixed(3)}&anio=${y}`, { signal: AbortSignal.timeout(60000) }); if (!r.ok) throw Error(); return r.json(); };
    try { const r = await Promise.all([una(de), una(al)]); if (yo === turno.current) setT([r[0], r[1]]); } catch { if (yo === turno.current) setFalla(true); }
  }, []);
  const ejemplo = useCallback((e: Ejemplo) => { turno.current++; setEj(e); setL(null); setA(e.de); setB(e.a); setKm(e.km); setFalla(false); setCorte(50); setT([{ anio: e.de, fecha: e.fechas[0], nubes: 0, foto: 'ej', src: `${API}/ejemplos/${e.id}-${e.de}.webp` }, { anio: e.a, fecha: e.fechas[1], nubes: 0, foto: 'ej', src: `${API}/ejemplos/${e.id}-${e.a}.webp` }]); }, []);
  const lugar = useCallback((x: Lugar, de: number, al: number) => { setEj(null); setL(x); carga(x, de, al); }, [carga]);

  useEffect(() => {
    const la = deLiga('lat', -60, 75), lo = deLiga('lon', -180, 180), de = deLiga('de', 2017, HOY), al = deLiga('a', 2017, HOY), k = deLiga('km', 6, 24), e = EJEMPLOS.find((x) => x.id === new URLSearchParams(location.search).get('ver'));
    if (la !== null && lo !== null) { const d = Math.round(de ?? 2018), h = Math.round(al ?? HOY - (new Date().getUTCMonth() < 3 ? 1 : 0)); setA(d); setB(h); setKm(k === 6 || k === 24 ? k : 12); lugar({ n: `${la.toFixed(3)}, ${lo.toFixed(3)}`, la, lo }, d, h); } else ejemplo(e ?? EJEMPLOS[0]);
  }, [ejemplo, lugar]);
  useEffect(() => {
    if (ej && T[0]) enLiga({ ver: ej.id, lat: null, lon: null, de: null, a: null, km: null });
    else if (l) enLiga({ ver: null, lat: l.la.toFixed(3), lon: l.lo.toFixed(3), de: a, a: b, km });
  }, [ej, l, a, b, km, T]);

  const anio = (cual: 0 | 1, y: number) => { const d = cual ? a : y, h = cual ? y : b; setA(d); setB(h); lugar(l ?? { n: ej!.n, la: ej!.la, lo: ej!.lo }, d, h); };
  const acerca = (k: number) => { setKm(k); if (ej && k !== ej.km) lugar({ n: ej.n, la: ej.la, lo: ej.lo }, a, b); };
  const mueve = (x: number, y: number) => { const o = l ?? { n: '', la: ej!.la, lo: ej!.lo }, paso = km / 3 / 111.32, la = Math.max(-59, Math.min(74, o.la + y * paso)), lo = o.lo + (x * paso) / Math.cos((o.la * Math.PI) / 180); lugar({ n: `${la.toFixed(3)}, ${lo.toFixed(3)}`, la, lo }, a, b); };
  const src = (t: Toma | null) => (t?.foto ? t.src ?? `${API}/foto/${t.foto}-${km}.jpg` : null), S = [src(T[0]), src(T[1])];
  const desliza = (e: React.PointerEvent) => { if (!(e.buttons & 1) || !caja.current) return; const r = caja.current.getBoundingClientRect(); setCorte(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100))); };
  const falta = T.find((t) => t && !t.foto), lista = S.every((u) => u && ya.includes(u)), espera = !falla && !falta && !lista;

  return (
    <div className={s.dos}>
      <div>
        <div ref={caja} data-tema="negro" className={s.compara} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); desliza(e); }} onPointerMove={desliza} aria-busy={espera}>
          {S.map((u, i) => u && (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={u} src={u} alt={`${ej?.n ?? l?.n ?? ''} visto desde satélite el ${fecha(T[i]?.fecha)}`} width={1200} height={1200} draggable={false} data-lista={lista || undefined} style={i ? { clipPath: `inset(0 0 0 ${corte}%)` } : undefined} onLoad={() => setYa((x) => [...x.slice(-20), u])} onError={() => setFalla(true)} />
          ))}
          {lista && <><i className={s.raya} style={{ left: `${corte}%` }} aria-hidden="true"><b>↔</b></i><span className={s.izq}>{T[0]?.anio}</span><span className={s.der}>{T[1]?.anio}</span></>}
          {espera && <p className={s.cargando}>Buscando la foto más limpia de cada año…</p>}
          {falla && <p className={s.cargando}>El archivo de fotos no contestó.<button type="button" onClick={() => (l ? carga(l, a, b) : ejemplo(ej!))}>Intentar otra vez</button></p>}
          {falta && !falla && <p className={s.cargando}>No hay foto de {falta.anio} sin nubes en ese lugar. Prueba otro año.</p>}
        </div>
        <label className={s.barra}>Desliza para comparar<input type="range" min={0} max={100} value={Math.round(corte)} onChange={(e) => setCorte(+e.target.value)} aria-valuetext={`${Math.round(corte)} % de la foto de ${a}`} /></label>
        <p className={s.credito}>{T[0]?.fecha && T[1]?.fecha ? `Fotos del ${fecha(T[0].fecha)} y del ${fecha(T[1].fecha)}. ` : ''}{T.some((t) => (t?.nubes ?? 0) > 5) ? 'Puede tener algunas nubes. ' : ''}Contiene datos modificados de Copernicus Sentinel {a === b ? a : `${Math.min(a, b)} y ${Math.max(a, b)}`} · Lugares: <a href="https://www.geonames.org/" target="_blank" rel="noopener noreferrer nofollow">GeoNames</a>, CC BY 4.0</p>
      </div>
      <div className={s.panel}>
        <Buscador alElegir={(x) => { setKm(12); lugar(x, a, b); }} valor={ej ? '' : l?.n} />
        <div className={s.par}>
          <label>Antes<select value={a} onChange={(e) => anio(0, +e.target.value)}>{ANIOS.map((y) => <option key={y}>{y}</option>)}</select></label>
          <label>Después<select value={b} onChange={(e) => anio(1, +e.target.value)}>{ANIOS.map((y) => <option key={y}>{y}</option>)}</select></label>
        </div>
        <div className={s.tres} role="group" aria-label="Qué tan cerca">{KM.map(([k, n]) => <button key={k} type="button" aria-pressed={km === k} onClick={() => acerca(k)}>{n}<small>{k} km</small></button>)}</div>
        <div className={s.flechas} role="group" aria-label="Mover la foto">{(Object.keys(LADO) as (keyof typeof LADO)[]).map((k) => { const [x, y] = k.split(',').map(Number); return <button key={k} type="button" aria-label={DICE[k]} onClick={() => mueve(x, y)}>{LADO[k]}</button>; })}</div>
        {ej && <div className={s.resultado}><p className={s.grande}>{ej.n}</p><p>{ej.que}</p></div>}
        <h3>Míralo en México</h3>
        <ul className={s.ejemplos}>{EJEMPLOS.map((e) => <li key={e.id}><button type="button" aria-pressed={ej?.id === e.id} onClick={() => ejemplo(e)}>{e.n}<small>{e.de} y {e.a}</small></button></li>)}</ul>
        <Compartir />
      </div>
    </div>
  );
}
