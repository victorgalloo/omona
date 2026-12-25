'use client';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { TEMAS, SEQUIA, clase, leyenda, num, ruta, tituloDe, valor, valorDe, INICIAL, type Datos, type Municipio, type Tema, type TemaId } from '@/lib/mapaMunicipal';
import s from './MapaMunicipal.module.css';

const norm = (v: string) => v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, '').trim();
const signo = (n: number) => `${num(Math.abs(n))} ${n >= 0 ? 'más' : 'menos'}`;
/** De menos a más en un solo tono, de oscuro a claro: se distingue sin ver colores. */
const COLOR = ['#25307a', '#3f52c6', '#6a80ea', '#a3b5f8', '#e6ecff'];
const GRANDES = 9; // nombres escritos en el mapa en pantallas anchas

/** Lo que dice cada tema de un municipio. `null` nunca llega aquí. */
function Hechos({ t, m, d }: { t: TemaId; m: Municipio; d: Datos }) {
  const e = d.estado, estado = <>En todo el estado: </>;
  if (t === 'neg' && m.neg && e.neg) return (
    <>
      <p className={s.cifra}><b>{num(m.neg.n)}</b> negocios y otros locales</p>
      <p>{num(m.neg.v, 1)} por cada mil habitantes. {estado}{num(e.neg.v, 1)}.</p>
      <p>Lo que más hay:</p>
      <ol className={s.giros}>{m.neg.giros.map(([g, n]) => <li key={g}><span>{g}</span> <b>{num(n)}</b></li>)}</ol>
    </>
  );
  if (t === 'emp' && m.emp && e.emp) return (
    <>
      <p className={s.cifra}><b>{num(m.emp.n)}</b> empleos registrados en el IMSS</p>
      <p>{m.emp.n === m.emp.antes ? 'Los mismos' : signo(m.emp.n - m.emp.antes)} que en noviembre de 2025. Son {num(m.emp.v, 1)} por cada 100 habitantes. {estado}{num(e.emp.v, 1)}.</p>
      <p>Salario promedio registrado: ${num(m.emp.sal)} al día. {estado}${num(e.emp.sal)}.</p>
    </>
  );
  if (t === 'eco' && m.eco && e.eco) return (
    <>
      <p className={s.cifra}><b>{num(m.eco.n)}</b> personas trabajaban en negocios del municipio en 2023</p>
      <p>{num(m.eco.v, 1)} por cada 100 habitantes. {estado}{num(e.eco.v, 1)}.</p>
      {m.eco.sec && m.eco.secn ? <p>Donde más gente trabajaba: {m.eco.sec}, con {num(m.eco.secn)}.</p> : <p>El INEGI reserva parte del detalle y no se puede saber qué actividad ocupa a más gente.</p>}
    </>
  );
  if (t === 'rem' && m.rem && e.rem) return (
    <>
      <p className={s.cifra}><b>{num(m.rem.n, 1)}</b> millones de dólares en 12 meses</p>
      <p>{num(m.rem.v)} dólares por habitante. {estado}{num(e.rem.v)}.</p>
      <p>{num(Math.abs((m.rem.n / m.rem.antes - 1) * 100), 1)} % {m.rem.n >= m.rem.antes ? 'más' : 'menos'} que en los 12 meses anteriores.</p>
    </>
  );
  if (t === 'pbz' && m.pbz && e.pbz) return (
    <>
      <p className={s.cifra}><b>{num(m.pbz.v, 1)} %</b> de la población estaba en pobreza en 2020</p>
      <p>{num(m.pbz.n)} personas. {estado}{num(e.pbz.v, 1)} %. En pobreza extrema, {num(m.pbz.ext, 1)} %.</p>
      {m.pbz.a15 !== null && m.pbz.a10 !== null && <p>En 2015 era {num(m.pbz.a15, 1)} % y en 2010, {num(m.pbz.a10, 1)} %.</p>}
    </>
  );
  if (t === 'seq' && m.seq) return (
    <>
      <p className={s.cifra}><b>{SEQUIA[m.seq.v + 1]}</b></p>
      <p>{m.seq.d1 === 0 ? 'Ninguno' : num(m.seq.d1)} de los 24 reportes de los últimos 12 meses marcó sequía aquí.</p>
      <p>{estado}{num(e.seq.sin)} municipios sin sequía, {num(e.seq.d0)} anormalmente secos y {e.seq.d1 === 0 ? 'ninguno' : num(e.seq.d1)} con sequía.</p>
    </>
  );
  if (t === 'fed' && m.fed && e.fed) return (
    <>
      <p className={s.cifra}><b>${num(m.fed.n, 1)}</b> millones de pesos en 2025</p>
      <p>${num(m.fed.v)} por habitante. {estado}${num(e.fed.v)}.</p>
      <p>${num(m.fed.obra, 1)} millones para obra básica, como agua y drenaje (FAISMUN), y ${num(m.fed.fort, 1)} millones para gastos del municipio, como seguridad (FORTAMUN).</p>
    </>
  );
  if (t === 'viv' && m.viv && e.viv) return (
    <>
      <p className={s.cifra}><b>{num(m.viv.n)}</b> {m.viv.n === 1 ? 'crédito o apoyo' : 'créditos y apoyos'} de vivienda en 2025</p>
      <p>{num(m.viv.v, 1)} por cada 10 mil habitantes. {estado}{num(e.viv.v, 1)}.</p>
      <p>Vivienda nueva: {num(m.viv.nueva)}. Usada: {num(m.viv.usada)}. Mejoras: {num(m.viv.mejora)}. Otros: {num(m.viv.otros)}.</p>
    </>
  );
  return <><p className={s.cifra}><b>Sin dato</b></p><p>La fuente no trae registros de este municipio en ese periodo. No quiere decir que sea cero.</p></>;
}

function Bloque({ t, m, d, activo, ver }: { t: Tema; m: Municipio; d: Datos; activo: boolean; /** Sin él, la ficha solo trae el tema del mapa y no hay a cuál cambiar. */ ver?: (t: TemaId) => void }) {
  const T = ver ? 'h3' : 'h5';
  return (
    <section className={s.tema} data-tema-ficha={t.id} data-activo={activo || undefined} aria-labelledby={`t-${t.id}`}>
      <div className={s.rotulo}>
        <T id={`t-${t.id}`}>{t.nombre}</T>
        {ver && <button type="button" onClick={() => ver(t.id)} disabled={activo}>{activo ? 'En el mapa' : 'Ver en el mapa'}</button>}
      </div>
      <Hechos t={t.id} m={m} d={d} />
      {t.aviso && <p>{t.aviso}</p>}
      <p className={s.fuente}>
        <b>{t.periodo[0].toUpperCase() + t.periodo.slice(1)}</b> · <a href={t.url} target="_blank" rel="noopener noreferrer nofollow">{t.institucion}: ver la fuente</a>
      </p>
      <details className={s.nota}><summary>Cómo leerlo</summary><p>{t.nota}{t.id === 'emp' && d.imssSuelto.length > 0 && ` El IMSS reporta aparte ${d.imssSuelto.map(([n, v]) => `${n} (${num(v)} empleos)`).join(', ')}; no lo sumamos a ningún municipio, solo al total del estado.`}</p></details>
    </section>
  );
}

function Buscar({ d, elegir }: { d: Datos; elegir: (m: Municipio) => void }) {
  const id = useId(), [q, setQ] = useState(''), [abierto, setAbierto] = useState(false), [i, setI] = useState(0);
  const caja = useRef<HTMLInputElement>(null);
  const lista = useMemo(() => {
    const b = norm(q), con = d.municipios.map((m) => ({ m, n: norm(`${m.n} ${m.of ?? ''}`) }));
    if (!b) return con.map((x) => x.m).sort((a, z) => a.n.localeCompare(z.n, 'es'));
    return con.filter((x) => x.n.includes(b)).sort((a, z) => Number(!a.n.startsWith(b)) - Number(!z.n.startsWith(b)) || a.n.localeCompare(z.n)).map((x) => x.m);
  }, [q, d]);
  const toma = (m?: Municipio) => { if (!m) return; elegir(m); setQ(''); setAbierto(false); setI(0); caja.current?.blur(); };
  useEffect(() => { if (abierto) document.getElementById(`${id}-${i}`)?.scrollIntoView({ block: 'nearest' }); }, [i, abierto, id]);
  return (
    <div className={s.buscar}>
      <label htmlFor={`${id}-q`}>Busca tu municipio</label>
      <input
        ref={caja} id={`${id}-q`} className="campo" type="text" role="combobox" autoComplete="off" spellCheck={false} placeholder="Por ejemplo, Celaya" value={q}
        aria-expanded={abierto} aria-controls={`${id}-l`} aria-autocomplete="list" aria-activedescendant={abierto && lista[i] ? `${id}-${i}` : undefined}
        onFocus={() => setAbierto(true)} onClick={() => setAbierto(true)} onBlur={() => setAbierto(false)}
        onChange={(e) => { setQ(e.target.value); setI(0); setAbierto(true); }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') { e.preventDefault(); setAbierto(true); setI((x) => Math.min(x + 1, lista.length - 1)); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); setI((x) => Math.max(x - 1, 0)); }
          else if (e.key === 'Enter') { e.preventDefault(); toma(lista[i]); }
          else if (e.key === 'Escape') { setAbierto(false); setQ(''); }
        }}
      />
      <ul id={`${id}-l`} role="listbox" aria-label="Municipios" hidden={!abierto}>
        {lista.map((m, k) => (
          <li key={m.c} id={`${id}-${k}`} role="option" aria-selected={k === i} onPointerDown={(e) => e.preventDefault()} onClick={() => toma(m)}>{m.n}</li>
        ))}
        {lista.length === 0 && <li role="option" aria-selected="false" aria-disabled="true">No hay un municipio de {d.estado.n} con ese nombre.</li>}
      </ul>
    </div>
  );
}

/** `enPortada`: no toca la dirección ni el título de la página, y la ficha trae solo el tema elegido con la liga a la completa. */
export function MapaMunicipal({ datos: d, inicial, titular, enPortada = false }: { datos: Datos; inicial: string; /** En la página de un municipio, su nombre es el h1. */ titular: 'h1' | 'h2' | 'h4'; enPortada?: boolean }) {
  const [sel, setSel] = useState(inicial), [tema, setTema] = useState<TemaId>('neg'), [encima, setEncima] = useState<string | null>(null), [copiado, setCopiado] = useState('');
  const svg = useRef<SVGSVGElement>(null);
  const m = d.municipios.find((x) => x.s === sel) ?? d.municipios[0], t = TEMAS.find((x) => x.id === tema)!;
  const v = valorDe(m, tema), T = titular;
  const visto = d.municipios.find((x) => x.s === encima);
  const grandes = useMemo(() => new Set([...d.municipios].sort((a, b) => b.pob - a.pob).slice(0, GRANDES).map((x) => x.s)), [d]);

  /** Lo que se ve queda en la dirección: se puede compartir y Atrás funciona. */
  const espera = useRef<ReturnType<typeof setTimeout>>();
  const apunta = useCallback((slug: string, tm: TemaId, modo: 'push' | 'replace') => {
    if (enPortada) return;
    const x = d.municipios.find((y) => y.s === slug)!, c = TEMAS.find((y) => y.id === tm)!.clave;
    document.title = `${tituloDe(d, x)} | Omona`;
    // Safari rechaza más de 100 cambios seguidos y, por la vía de Next, eso tumba la página: se escribe directo,
    // con el estado de Next intacto, y al dejar una flecha oprimida solo se guarda el último.
    const escribe = () => {
      try { History.prototype[modo === 'push' ? 'pushState' : 'replaceState'].call(window.history, window.history.state, '', ruta(d, x) + (tm === 'neg' ? '' : `?tema=${c}`)); } catch { /* el mapa sigue; solo no cambia la dirección */ }
    };
    clearTimeout(espera.current);
    if (modo === 'push') escribe(); else espera.current = setTimeout(escribe, 200);
  }, [d, enPortada]);
  const elegir = (x: Municipio, modo: 'push' | 'replace' = 'push') => { setCopiado(''); if (x.s === sel) return; setSel(x.s); apunta(x.s, tema, modo); };
  const ver = (id: TemaId) => { setCopiado(''); setTema(id); apunta(sel, id, 'replace'); };
  /** Desde la ficha, en celular el mapa quedó arriba: se regresa a él. */
  const enMapa = (id: TemaId) => { ver(id); const r = svg.current?.getBoundingClientRect(); if (r && r.bottom < 200) svg.current!.scrollIntoView({ block: 'center' }); };
  useEffect(() => {
    if (enPortada) return;
    const lee = () => {
      clearTimeout(espera.current);
      const p = window.location.pathname.split('/')[4] ?? INICIAL[d.slug], q = new URLSearchParams(window.location.search).get('tema');
      if (d.municipios.some((x) => x.s === p)) setSel(p);
      setTema(TEMAS.find((x) => x.clave === q)?.id ?? 'neg');
    };
    lee(); window.addEventListener('popstate', lee);
    return () => { clearTimeout(espera.current); window.removeEventListener('popstate', lee); };
  }, [d, enPortada]);

  /** Con las flechas se pasa al vecino más cercano en esa dirección. */
  const flecha = (e: React.KeyboardEvent) => {
    const [dx, dy] = ({ ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] } as Record<string, number[]>)[e.key] ?? [0, 0];
    if (!dx && !dy) return;
    e.preventDefault();
    const costo = (x: Municipio) => { const a = (x.x - m.x) * dx + (x.y - m.y) * dy, b = Math.abs((x.x - m.x) * dy) + Math.abs((x.y - m.y) * dx); return a <= 0 ? Infinity : a + 2 * b; };
    const x = d.municipios.filter((y) => y !== m && costo(y) < Infinity).sort((a, b) => costo(a) - costo(b))[0];
    if (x) { elegir(x, 'replace'); svg.current?.querySelector<SVGAElement>(`[data-m="${x.s}"]`)?.focus({ preventScroll: true }); }
  };
  const compartir = async () => {
    const url = `https://omona.tech${ruta(d, m)}${tema === 'neg' ? '' : `?tema=${t.clave}`}`;
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title: tituloDe(d, m), url }); return; }
      await navigator.clipboard.writeText(url); setCopiado('Liga copiada');
    } catch (e) { if ((e as Error).name !== 'AbortError') setCopiado(url); }
  };
  const etiqueta = (x: Municipio) => { const w = valorDe(x, tema); return w === null ? 'sin dato' : valor(tema, w); };
  const relleno = (x: Municipio) => { const c = clase(d, x, tema); return c < 0 ? 'url(#sin-dato)' : COLOR[c]; };
  const ancla = (x: Municipio) => (x.x < 170 ? 'start' : x.x > 830 ? 'end' : 'middle');

  return (
    <div className={s.todo}>
      <div className={s.mapa}>
        <div className={s.controles}>
          <Buscar d={d} elegir={elegir} />
          <div className={s.elige}>
            <label htmlFor="tema-mapa">Qué ver en el mapa</label>
            <select id="tema-mapa" className="campo" value={tema} onChange={(e) => ver(e.target.value as TemaId)}>
              {TEMAS.map((x) => <option key={x.id} value={x.id}>{x.nombre}</option>)}
            </select>
          </div>
        </div>
        <div className={s.lienzo}>
          <svg ref={svg} viewBox={`-6 -6 1012 ${d.alto + 12}`} role="group" aria-label={`Mapa de los municipios de ${d.estado.n}. ${t.medida}. Usa las flechas para cambiar de municipio.`} onKeyDown={flecha} onPointerLeave={() => setEncima(null)}>
            <defs>
              <pattern id="sin-dato" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#000" /><path d="M0 0V12" stroke="#a8a8b3" strokeWidth="4" /></pattern>
            </defs>
            {d.municipios.map((x) => (
              <a
                key={x.c} href={ruta(d, x)} data-m={x.s} tabIndex={x === m ? 0 : -1} aria-current={x === m ? 'true' : undefined} aria-label={`${x.n}: ${etiqueta(x)}`}
                onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); elegir(x); }}
                onPointerEnter={(e) => { if (e.pointerType === 'mouse') setEncima(x.s); }}
              >
                <path d={x.d} fill={relleno(x)} />
              </a>
            ))}
            <g className={s.marca} aria-hidden="true">
              {visto && visto !== m && <path d={visto.d} data-encima="" />}
              <path d={m.d} data-sombra="" /><path d={m.d} />
            </g>
            <g className={s.nombres} aria-hidden="true">
              {d.municipios.filter((x) => grandes.has(x.s) && x !== m && x !== visto).map((x) => <text key={x.c} x={x.x} y={x.y} textAnchor={ancla(x)}>{x.n}</text>)}
              {visto && visto !== m && <text x={visto.x} y={visto.y} textAnchor={ancla(visto)} data-visto="">{visto.n}</text>}
              <text x={m.x} y={m.y} textAnchor={ancla(m)} data-elegido="">{m.n}</text>
            </g>
          </svg>
        </div>
        <p className={s.ahora} aria-live="polite"><b>{(visto ?? m).n}</b> <span>{visto ? etiqueta(visto) : v === null ? 'Sin dato' : valor(tema, v)}</span></p>
        <div className={s.leyenda}>
          <p>{t.medida}. {t.periodo[0].toUpperCase() + t.periodo.slice(1)}.</p>
          <ul>
            {leyenda(d, tema).map((x) => <li key={x.texto}><i style={{ background: COLOR[x.clase] }} />{x.texto}</li>)}
            {d.municipios.some((x) => valorDe(x, tema) === null) && <li><i data-sin="" />Sin dato</li>}
          </ul>
        </div>
      </div>
      <article className={s.ficha} aria-labelledby="ficha-municipio">
        <header>
          <T id="ficha-municipio">{m.n}</T>
          <p>{num(m.pob)} habitantes en el Censo de 2020. Con esa población calculamos las cifras por habitante.{m.of && ` Nombre oficial: ${m.of}.`}</p>
          {enPortada
            ? <p className={s.compartir}><a href={ruta(d, m)} className="btn-ghost btn-chico">Ver todo de {m.n}</a></p>
            : <p className={s.compartir}><button type="button" className="btn-ghost btn-chico" onClick={compartir}>Compartir {m.n}</button> <span role="status">{copiado}</span></p>}
        </header>
        {TEMAS.filter((x) => !enPortada || x.id === tema).map((x) => <Bloque key={x.id} t={x} m={m} d={d} activo={x.id === tema} ver={enPortada ? undefined : enMapa} />)}
      </article>
    </div>
  );
}
