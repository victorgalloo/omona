'use client';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { EstadoPais, Indice } from '@/lib/mapaMunicipal';
import { cargaIndice, norm } from '@/lib/mapaCifras';
import s from './MapaMunicipal.module.css';

export type Hallado = { ent: string; estado: string; slug: string; n: string; s: string };
type Fila = Hallado & { b: string };
type Nombres = Pick<EstadoPais, 'c' | 's' | 'n'>;
const TOPE = 60;

/**
 * Busca cualquier municipio del país. Los nombres se bajan al tocar la caja. Dentro de un estado (`ent`) salen primero los suyos; los demás
 * llevan siempre su estado escrito, porque hay nombres que se repiten.
 */
export function MapaBuscar({ estados, ent, elegir }: { estados: Nombres[]; ent?: string; elegir: (x: Hallado) => void }) {
  const id = useId(), caja = useRef<HTMLInputElement>(null);
  const [indice, setIndice] = useState<Indice | null>(null), [falla, setFalla] = useState(false), [q, setQ] = useState(''), [abierto, setAbierto] = useState(false), [i, setI] = useState(0);
  const baja = () => { if (!indice) { setFalla(false); cargaIndice().then(setIndice, () => setFalla(true)); } };
  const filas = useMemo<Fila[]>(() => {
    if (!indice) return [];
    return estados.filter((e) => indice[e.c]).flatMap((e) => indice[e.c].map(([n, sl, of]) => ({ ent: e.c, estado: e.n, slug: e.s, n, s: sl, b: norm(`${n} ${of ?? ''}`) })))
      .sort((a, z) => Number(z.ent === ent) - Number(a.ent === ent) || a.n.localeCompare(z.n, 'es') || a.estado.localeCompare(z.estado, 'es'));
  }, [indice, estados, ent]);
  const todas = useMemo(() => {
    const b = norm(q);
    if (!b) return ent ? filas.filter((x) => x.ent === ent) : [];
    // «juárez chihuahua» también vale: lo que no está en el nombre puede ser el estado.
    const p = b.split(' '), vale = (x: Fila) => x.b.includes(b) || (p.length > 1 && p.every((w) => `${x.b} ${norm(x.estado)}`.includes(w)));
    const rango = (x: Fila) => (x.ent === ent ? 0 : 4) + (norm(x.n) === b ? 0 : x.b.startsWith(b) ? 1 : ` ${x.b}`.includes(` ${b}`) ? 2 : 3);
    return filas.filter(vale).map((x, k) => ({ x, r: rango(x), k })).sort((a, z) => a.r - z.r || a.k - z.k).map((f) => f.x);
  }, [q, filas, ent]);
  const lista = q ? todas.slice(0, TOPE) : todas;
  const toma = (x?: Hallado) => { if (!x) return; elegir(x); setQ(''); setAbierto(false); setI(0); caja.current?.blur(); };
  useEffect(() => { if (abierto) document.getElementById(`${id}-${i}`)?.scrollIntoView({ block: 'nearest' }); }, [i, abierto, id]);
  const ver = abierto && (!!ent || !!q);
  return (
    <div className={s.buscar}>
      <label htmlFor={`${id}-q`}>Busca tu municipio</label>
      <input
        ref={caja} id={`${id}-q`} className="campo" type="text" role="combobox" autoComplete="off" spellCheck={false} placeholder="Escribe su nombre" value={q}
        aria-expanded={ver} aria-controls={`${id}-l`} aria-autocomplete="list" aria-activedescendant={ver && lista[i] ? `${id}-${i}` : undefined}
        onFocus={() => { baja(); setAbierto(true); }} onClick={() => setAbierto(true)} onBlur={() => setAbierto(false)}
        onChange={(e) => { baja(); setQ(e.target.value); setI(0); setAbierto(true); }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') { e.preventDefault(); setAbierto(true); setI((x) => Math.max(0, Math.min(x + 1, lista.length - 1))); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); setI((x) => Math.max(x - 1, 0)); }
          else if (e.key === 'Enter') { e.preventDefault(); if (ver) toma(lista[i]); }
          else if (e.key === 'Escape') { setAbierto(false); setQ(''); }
        }}
      />
      <ul id={`${id}-l`} role="listbox" aria-label="Municipios" hidden={!ver}>
        {lista.map((x, k) => (
          <li key={x.ent + x.s} id={`${id}-${k}`} data-hallado={`${x.slug}/${x.s}`} role="option" aria-selected={k === i} onPointerDown={(e) => e.preventDefault()} onClick={() => toma(x)}>
            <span>{x.n}{x.ent !== ent && <small>{x.estado}</small>}</span>
          </li>
        ))}
        {lista.length === 0 && <li role="option" aria-selected="false" aria-disabled="true">{falla ? 'No se pudo cargar la lista. Elige tu estado en el mapa.' : indice ? 'No hay un municipio con ese nombre.' : 'Cargando…'}</li>}
        {todas.length > lista.length && <li role="option" aria-selected="false" aria-disabled="true">Hay {todas.length - lista.length} más: escribe más letras.</li>}
      </ul>
    </div>
  );
}
