'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { API } from '@/lib/envivo/mapa';
import s from './EnVivo.module.css';

export type Lugar = { n: string; la: number; lo: number; zona?: string };
type Archivo = { grupos: string[]; zonas: string[]; lugares: [string, number, number, number, number][] };
let archivo: Promise<Archivo> | null = null;
const trae = () => (archivo ??= fetch(`${API}/lugares.json`).then((r) => { if (!r.ok) throw Error(); return r.json(); }).catch((e) => { archivo = null; throw e; }));
const plano = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
export const coordenadas = (t: string): Lugar | null => {
  const m = /^\s*(-?\d{1,2}(?:\.\d+)?)\s*[, ]\s*(-?\d{1,3}(?:\.\d+)?)\s*$/.exec(t);
  if (!m) return null;
  const la = +m[1], lo = +m[2];
  return Math.abs(la) <= 80 && Math.abs(lo) <= 180 ? { n: `${la.toFixed(4)}, ${lo.toFixed(4)}`, la, lo } : null;
};

/** Ciudad, pueblo o coordenadas. La lista vive en Omona: lo que se escribe no sale del teléfono. */
export function Buscador({ alElegir, valor }: { alElegir: (l: Lugar) => void; valor?: string }) {
  const id = useId(), [t, setT] = useState(''), [L, setL] = useState<Lugar[]>([]), [i, setI] = useState(0), [ve, setVe] = useState(false), [aviso, setAviso] = useState(''), turno = useRef(0);
  useEffect(() => { if (valor !== undefined) setT(valor); }, [valor]);
  async function busca(v: string) {
    setT(v); setAviso(''); setI(0);
    const yo = ++turno.current, c = coordenadas(v);
    if (c) { setL([c]); setVe(true); return; }
    const q = plano(v);
    if (q.length < 2) { setL([]); setVe(false); return; }
    try {
      const a = await trae(); if (yo !== turno.current) return;
      const a1: Lugar[] = [], a2: Lugar[] = [], [nombre, ...resto] = q.split(',').map((x) => x.trim());
      for (const [n, g, la, lo, z] of a.lugares) {
        const p = plano(n), gr = a.grupos[g];
        if (resto.length && !plano(gr).includes(resto.join(', '))) continue;
        const l = { n: `${n}, ${gr}`, la, lo, zona: a.zonas[z] };
        if (p.startsWith(nombre)) (p === nombre ? a1 : a2).push(l); else if (a2.length < 40 && p.includes(` ${nombre}`)) a2.push(l);
        if (a1.length > 7) break;
      }
      setL([...a1, ...a2].slice(0, 8)); setVe(true);
    } catch { setAviso('No se pudo cargar la lista de lugares. Escribe las coordenadas, por ejemplo 21.12, -101.68.'); }
  }
  const elige = (l?: Lugar) => { if (!l) return; setT(l.n); setVe(false); alElegir(l); };
  function aqui() {
    if (!navigator.geolocation) { setAviso('Este navegador no da la ubicación.'); return; }
    setAviso('Buscando tu ubicación…');
    navigator.geolocation.getCurrentPosition(
      (p) => { setAviso(''); elige({ n: 'Mi ubicación', la: p.coords.latitude, lo: p.coords.longitude }); },
      () => setAviso('No se pudo leer tu ubicación. Escribe el lugar.'), { timeout: 10000, maximumAge: 60000 },
    );
  }
  return (
    <div className={s.buscar}>
      <label htmlFor={id}>Lugar</label>
      <div className={s.campo}>
        <input id={id} value={t} type="text" autoComplete="off" spellCheck={false} placeholder="Ciudad, pueblo o coordenadas" role="combobox" aria-expanded={ve} aria-controls={`${id}-l`} aria-autocomplete="list" aria-activedescendant={ve && L[i] ? `${id}-${i}` : undefined}
          onFocus={(e) => { e.target.select(); trae().catch(() => {}); }} onChange={(e) => busca(e.target.value)} onBlur={() => setTimeout(() => setVe(false), 150)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setI((x) => Math.min(L.length - 1, x + 1)); }
            if (e.key === 'ArrowUp') { e.preventDefault(); setI((x) => Math.max(0, x - 1)); }
            if (e.key === 'Enter') { e.preventDefault(); elige(L[i]); }
            if (e.key === 'Escape') setVe(false);
          }} />
        <button type="button" onClick={aqui}>Donde estoy</button>
      </div>
      {ve && (
        <ul id={`${id}-l`} role="listbox" aria-label="Lugares">
          {L.map((l, j) => <li key={l.n + j} id={`${id}-${j}`} role="option" aria-selected={j === i} onPointerDown={(e) => { e.preventDefault(); elige(l); }}>{l.n}</li>)}
          {!L.length && <li role="option" aria-selected={false} aria-disabled>No está en la lista. Prueba con el municipio más cercano.</li>}
        </ul>
      )}
      <p role="status" className={s.aviso}>{aviso}</p>
    </div>
  );
}

export function Compartir() {
  const [t, setT] = useState('Compartir esta vista');
  return (
    <button type="button" className={s.liga} onClick={async () => {
      try { if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ url: location.href, title: document.title }); else { await navigator.clipboard.writeText(location.href); setT('Liga copiada'); setTimeout(() => setT('Compartir esta vista'), 2500); } } catch { /* la persona cerró el menú */ }
    }}>{t}</button>
  );
}
/** Deja lo elegido en la liga, sin crear pasos en «atrás». */
export function enLiga(d: Record<string, string | number | null>) {
  const u = new URL(location.href);
  for (const [k, v] of Object.entries(d)) if (v === null) u.searchParams.delete(k); else u.searchParams.set(k, String(v));
  history.replaceState(null, '', u);
}
export const deLiga = (k: string, min: number, max: number) => {
  const v = new URLSearchParams(location.search).get(k), n = Number(v);
  return v !== null && v !== '' && Number.isFinite(n) && n >= min && n <= max ? n : null;
};
