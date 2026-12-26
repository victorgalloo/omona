'use client';
import { useEffect, useRef, useState } from 'react';
import { TEMAS, type Pais, type TemaId } from '@/lib/mapaMunicipal';
import { COLOR, RAIZ, clasePais, leyendaPais, medidaPais, rutaEstado, valorPais, voz } from '@/lib/mapaCifras';
import { MapaBuscar, type Hallado } from './MapaBuscar';
import { Elige, Leyenda, Mide, SinDatoTrama, conTema, temaDeLiga, useEscala } from './MapaEstado';
import { Alzado, Placa, Satin, cajaDe } from './MapaPlaca';
import s from './MapaMunicipal.module.css';

/** El país: se elige un estado (en el mapa, en la lista o en la caja) o se busca un municipio. En la portada el estado abre ahí mismo (`alEstado`). */
export function MapaPais({ pais, abiertos, tema: tema0 = 'neg', enPortada, alEstado }: {
  pais: Pais; /** Claves de los estados que ya se pueden abrir. */ abiertos: string[]; tema?: TemaId; enPortada?: boolean; alEstado?: (x: Pick<Hallado, 'ent' | 'slug'> & { s?: string }, tema: TemaId) => void;
}) {
  const [tema, setTema] = useState<TemaId>(tema0), [encima, setEncima] = useState<string | null>(null), svg = useRef<SVGSVGElement>(null), u = useEscala(svg, pais.alto);
  const t = TEMAS.find((x) => x.id === tema)!, visto = pais.estados.find((x) => x.c === encima), orden = [...pais.estados].sort((a, b) => a.n.localeCompare(b.n, 'es')), abre = (c: string) => abiertos.includes(c);
  useEffect(() => { if (!enPortada) setTema(temaDeLiga()); }, [enPortada]);
  const ver = (id: TemaId) => {
    setTema(id);
    if (!enPortada) try { History.prototype.replaceState.call(window.history, window.history.state, '', conTema(RAIZ, id)); } catch { /* solo no cambia la dirección */ }
  };
  const ir = (x: Pick<Hallado, 'ent' | 'slug'> & { s?: string }) => { if (alEstado) alEstado(x, tema); else window.location.href = conTema(rutaEstado(x.slug) + (x.s ? `/${x.s}` : ''), tema); };
  /** La misma liga en el mapa y en la lista; en la portada no sale de la página. */
  const liga = (e: Pais['estados'][number]) => ({
    href: conTema(rutaEstado(e.s), tema),
    onClick: (ev: React.MouseEvent) => { if (!alEstado || ev.metaKey || ev.ctrlKey || ev.shiftKey) return; ev.preventDefault(); ir({ ent: e.c, slug: e.s }); },
    onPointerEnter: (ev: React.PointerEvent) => { if (ev.pointerType === 'mouse') setEncima(e.c); }, onFocus: () => setEncima(e.c), onBlur: () => setEncima(null),
  });
  const cuantos = (e: Pais['estados'][number]) => `${e.m} ${voz(e.c).varios}`;
  return (
    <div className={s.todo} data-solo={enPortada ? '' : undefined}>
      <div className={s.mapa}>
        <div className={s.controles}>
          <MapaBuscar estados={pais.estados} elegir={ir} />
          <Elige tema={tema} ver={ver} />
        </div>
        <div className={s.estado}>
          <label htmlFor="estado-mapa">O elige tu estado</label>
          <select id="estado-mapa" className="campo" value="" onChange={(e) => { const x = pais.estados.find((y) => y.c === e.target.value); if (x) ir({ ent: x.c, slug: x.s }); }}>
            <option value="">Elige un estado</option>
            {orden.map((e) => <option key={e.c} value={e.c} disabled={!abre(e.c)}>{e.n}{!abre(e.c) && ' (pronto)'}</option>)}
          </select>
        </div>
        <Mide medida={medidaPais(t)} />
        <div className={s.lienzo}>
          <Placa clave="00" alto={pais.alto} arriba={visto && (
            <svg className={s.arriba} viewBox={cajaDe(pais.alto).join(' ')} aria-hidden="true" style={{ '--u': u } as React.CSSProperties}><Satin /><Alzado key={visto.c} d={visto.d} clase={clasePais(pais, visto, tema)} /></svg>
          )}>
          <svg ref={svg} viewBox={cajaDe(pais.alto).join(' ')} role="group" data-mapa="pais" aria-label={`Mapa de México por estado. ${medidaPais(t)}.`} onPointerLeave={() => setEncima(null)} style={{ '--u': u, '--raya': 0.8 } as React.CSSProperties}>
            <SinDatoTrama />
            {pais.estados.map((e) => {
              const c = clasePais(pais, e, tema), pieza = <path d={e.d} data-c={c} fill={c < 0 ? 'url(#sin-dato)' : COLOR[c]} />;
              return abre(e.c)
                ? <a key={e.c} data-e={e.c} aria-label={`${e.n}: ${valorPais(e, tema)}. Abrir`} {...liga(e)}>{pieza}</a>
                : <g key={e.c} data-e={e.c} data-pronto="" role="img" aria-label={`${e.n}: ${valorPais(e, tema)}. Pronto`} onPointerEnter={() => setEncima(e.c)}>{pieza}</g>;
            })}
          </svg>
          </Placa>
        </div>
        <div className={s.ahora}>
          <p><b>{visto ? visto.n : 'Toca un estado para abrirlo'}</b> {visto && <span>{valorPais(visto, tema)}</span>}</p>
        </div>
        <Leyenda renglones={leyendaPais(pais, tema)} sin={pais.estados.some((e) => !e[tema])} periodo={t.periodo} />
      </div>
      {!enPortada && <nav className={s.estados} aria-label="Estados">
        <p>{t.nombre} por estado, en orden alfabético</p>
        <ul>
          {orden.map((e) => (
            <li key={e.c} data-estado={e.c}>
              {abre(e.c) ? <a {...liga(e)}><b>{e.n}</b> <small>{cuantos(e)}</small></a> : <span><b>{e.n}</b> <small>pronto</small></span>}
              <span>{valorPais(e, tema)}</span>
            </li>
          ))}
        </ul>
      </nav>}
    </div>
  );
}
