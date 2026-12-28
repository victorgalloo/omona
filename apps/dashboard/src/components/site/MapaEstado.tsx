'use client';
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TEMAS, type Datos, type EstadoPais, type Marco, type Municipio, type TemaId } from '@/lib/mapaMunicipal';
import { COLOR, RAIZ, alDia, cargaEstado, clase, leyenda, ruta, rutaEstado, tituloDe, tituloEstado, valor, valorDe, voz } from '@/lib/mapaCifras';
import { MapaBuscar, type Hallado } from './MapaBuscar';
import { Habitantes, Temas } from './MapaFicha';
import { Alzado, Placa, Satin, cajaDe, type Caja } from './MapaPlaca';
import s from './MapaMunicipal.module.css';

export const SinDatoTrama = () => (
  <defs>
    <pattern id="sin-dato" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="var(--negro)" /><path d="M0 0V12" stroke="var(--control)" strokeWidth="4" /></pattern>
  </defs>
);
export const Elige = ({ tema, ver }: { tema: TemaId; ver: (t: TemaId) => void }) => (
  <div className={s.elige}>
    <label htmlFor="tema-mapa">Qué ver en el mapa</label>
    <select id="tema-mapa" className="campo" value={tema} onChange={(e) => ver(e.target.value as TemaId)}>
      {TEMAS.map((x) => <option key={x.id} value={x.id}>{x.nombre}</option>)}
    </select>
  </div>
);
/** Arriba del mapa: qué mide el color. */
export const Mide = ({ medida }: { medida: string }) => <p className={s.mide} data-mide="">El color muestra <b>{medida[0].toLowerCase() + medida.slice(1)}</b></p>;
export const Leyenda = ({ renglones, sin, periodo, nota }: { renglones: { clase: number; texto: string }[]; sin: boolean; periodo: string; nota?: string }) => (
  <div className={s.leyenda}>
    <p>{alDia(periodo)}.{nota && ` ${nota}`}</p>
    <ul>
      {renglones.map((x) => <li key={x.texto}><i data-c={x.clase} />{x.texto}</li>)}
      {sin && <li><i data-sin="" />Sin dato</li>}
    </ul>
  </div>
);
export const claveDe = (t: TemaId) => TEMAS.find((x) => x.id === t)!.clave;
export const conTema = (url: string, t: TemaId) => (t === 'neg' ? url : `${url}?tema=${claveDe(t)}`);
export const temaDeLiga = (): TemaId => TEMAS.find((x) => x.clave === new URLSearchParams(window.location.search).get('tema'))?.id ?? 'neg';

/** Cuántas unidades del dibujo hay en un pixel: con eso la letra y las rayas miden lo mismo en cualquier estado y pantalla. */
export function useEscala(svg: React.RefObject<SVGSVGElement>, alto: number) {
  const [u, setU] = useState(1.4);
  useEffect(() => {
    if (!svg.current) return;
    const ojo = new ResizeObserver(([x]) => { const { width: w, height: h } = x.contentRect; if (w && h) setU(Math.round(100 * Math.max(1012 / w, (alto + 12) / h)) / 100); });
    ojo.observe(svg.current);
    return () => ojo.disconnect();
  }, [svg, alto]);
  return u;
}

/** Alto y ancho de un trazo, del texto mismo: `M x y l dx dy …`. */
function orillas(d: string): [x0: number, y0: number, x1: number, y1: number] {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const t of d.split('z')) {
    const v = t.match(/-?(?:\d+\.?\d*|\.\d+)/g)?.map(Number) ?? [];
    for (let i = 0, x = 0, y = 0; i + 1 < v.length; i += 2) { x += v[i]; y += v[i + 1]; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  }
  return [x0, y0, x1, y1];
}
/** A qué altura va el nombre: al centro si cabe dentro del municipio; si lo taparía, arriba de él (o abajo, si arriba ya no hay mapa). */
function alturaDe(x: Municipio, c: Caja, letra: number) {
  if (!x.d) return x.y;
  const [x0, y0, x1, y1] = orillas(x.d);
  if (x1 - x0 > x.n.length * letra * 0.62 && y1 - y0 > letra * 2.6) return x.y;
  return y0 - letra * 1.15 > c[1] ? y0 - letra * 0.95 : y1 + letra * 1.1;
}
/** Nombres que caben: primero el elegido, luego los de más gente, y ninguno encima de otro. */
function letreros(d: Datos, m: Municipio, c: Caja, letra: number): Municipio[] {
  const ancho = (x: Municipio, f: number) => x.n.length * f * 0.56, ancla = (x: Municipio) => anclaDe(x, c);
  const rect = (x: Municipio, f: number) => { const w = ancho(x, f), a = ancla(x), y = x === m ? alturaDe(x, c, f) : x.y, x0 = a === 'start' ? x.x : a === 'end' ? x.x - w : x.x - w / 2; return [x0, y - f * 0.8, x0 + w, y + f * 0.8]; };
  const puestos = [rect(m, letra * 1.2)], sale: Municipio[] = [];
  for (const x of [...d.municipios].sort((a, b) => (b.pob ?? 0) - (a.pob ?? 0)).slice(0, 60)) {
    if (sale.length >= 10) break;
    if (x === m || x.x < c[0] || x.x > c[0] + c[2] || x.y < c[1] || x.y > c[1] + c[3]) continue;
    const r = rect(x, letra);
    if (puestos.some((p) => r[0] < p[2] && r[2] > p[0] && r[1] < p[3] && r[3] > p[1])) continue;
    puestos.push(r); sale.push(x);
  }
  return sale;
}
const anclaDe = (x: Municipio, c: Caja) => (x.x < c[0] + c[2] * 0.17 ? 'start' : x.x > c[0] + c[2] * 0.83 ? 'end' : 'middle');

/** Las piezas del mapa. Aparte y memorizadas: pasar el ratón no vuelve a dibujar 570 municipios. */
const Piezas = memo(function Piezas({ d, tema, sel, elegir, encima }: { d: Datos; tema: TemaId; sel: string; elegir: (x: Municipio) => void; encima: (s: string) => void }) {
  return (
    <>
      {d.municipios.map((x) => {
        const c = clase(d, x, tema);
        return (
          <a
            key={x.c} href={ruta(d, x)} data-m={x.s} tabIndex={x.s === sel ? 0 : -1} aria-current={x.s === sel ? 'true' : undefined} aria-label={`${x.n}: ${valor(x, tema) ?? 'sin dato'}`}
            onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); elegir(x); }}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') encima(x.s); }}
          >
            <path d={x.d} data-c={c} fill={c < 0 ? 'url(#sin-dato)' : COLOR[c]} />
          </a>
        );
      })}
    </>
  );
});

/**
 * El mapa de un estado y la ficha del municipio elegido. La ficha ya viene en la página; el mapa se baja aparte (`cargaEstado`).
 * `enPortada`: no toca la dirección ni el título de la página, y la ficha trae solo el tema elegido con la liga a la completa.
 */
export function MapaEstado({ marco, inicial, estados, titular, tema: tema0 = 'neg', enPortada, alEstado }: {
  marco: Marco; inicial: Municipio; estados: Pick<EstadoPais, 'c' | 's' | 'n'>[]; /** En la página de un municipio, su nombre es el h1. */ titular: 'h1' | 'h2' | 'h4';
  tema?: TemaId; enPortada?: boolean; /** Solo en la portada: cambia de estado ahí mismo. */ alEstado?: (x: Hallado, tema: TemaId) => void;
}) {
  const [d, setD] = useState<Datos | null>(null), [falla, setFalla] = useState(false), [sel, setSel] = useState(inicial.s), [tema, setTema] = useState<TemaId>(tema0), [cerca, setCerca] = useState(false);
  const [encima, setEncima] = useState<string | null>(null), [copiado, setCopiado] = useState('');
  const svg = useRef<SVGSVGElement>(null), espera = useRef<ReturnType<typeof setTimeout>>(), quiere = useRef<string | null>(null);
  const m = d?.municipios.find((x) => x.s === sel) ?? inicial, t = TEMAS.find((x) => x.id === tema)!, T = titular, V = voz(marco.ent);
  const visto = d?.municipios.find((x) => x.s === encima), ahora = visto ?? m;

  const baja = useCallback(() => {
    setFalla(false);
    cargaEstado(marco.ent).then((x) => { setD(x); if (quiere.current && x.municipios.some((y) => y.s === quiere.current)) setSel(quiere.current); }, () => setFalla(true));
  }, [marco.ent]);
  useEffect(baja, [baja]);

  /** Lo que se ve queda en la dirección: se puede compartir y Atrás funciona. */
  const apunta = useCallback((x: Municipio | null, tm: TemaId, modo: 'push' | 'replace') => {
    if (enPortada) return;
    document.title = `${x ? tituloDe(marco, x) : tituloEstado(marco)} | Omona`;
    // Safari rechaza más de 100 cambios seguidos y, por la vía de Next, eso tumba la página: se escribe directo,
    // con el estado de Next intacto, y al dejar una flecha oprimida solo se guarda el último.
    const escribe = () => {
      try { History.prototype[modo === 'push' ? 'pushState' : 'replaceState'].call(window.history, window.history.state, '', conTema(x ? ruta(marco, x) : rutaEstado(marco.slug), tm)); } catch { /* el mapa sigue; solo no cambia la dirección */ }
    };
    clearTimeout(espera.current);
    if (modo === 'push') escribe(); else espera.current = setTimeout(escribe, 200);
  }, [marco, enPortada]);
  const enRaiz = () => !enPortada && window.location.pathname.split('/').length < 5;
  const actual = useRef(sel); actual.current = m.s;
  const elegir = useCallback((x: Municipio, modo: 'push' | 'replace' = 'push') => { setCopiado(''); if (x.s === actual.current) return; setSel(x.s); apunta(x, tema, modo); }, [apunta, tema]);
  const ver = (id: TemaId) => { setCopiado(''); setTema(id); apunta(enRaiz() ? null : m, id, 'replace'); };
  /** Desde la ficha, en celular el mapa quedó arriba: se regresa a él. */
  const enMapa = (id: TemaId) => { ver(id); const r = svg.current?.getBoundingClientRect(); if (r && r.bottom < 200) svg.current!.parentElement!.scrollIntoView({ block: 'center' }); /* el svg directo no: Safari calcula mal su lugar */ };
  const hallado = (x: Hallado) => {
    if (x.ent !== marco.ent) { if (alEstado) alEstado(x, tema); else window.location.href = conTema(`${RAIZ}/${x.slug}/${x.s}`, tema); return; }
    const y = d?.municipios.find((z) => z.s === x.s);
    if (y) elegir(y); else quiere.current = x.s;
  };
  useEffect(() => {
    if (enPortada) return;
    const lee = () => {
      clearTimeout(espera.current);
      const p = window.location.pathname.split('/')[4];
      setSel(p ?? inicial.s); setTema(temaDeLiga());
    };
    lee(); window.addEventListener('popstate', lee);
    return () => { clearTimeout(espera.current); window.removeEventListener('popstate', lee); };
  }, [inicial.s, enPortada]);

  /** Con las flechas se pasa al vecino más cercano en esa dirección. */
  const flecha = (e: React.KeyboardEvent) => {
    const [dx, dy] = ({ ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] } as Record<string, number[]>)[e.key] ?? [0, 0];
    if (!d || (!dx && !dy)) return;
    e.preventDefault();
    const costo = (x: Municipio) => { const a = (x.x - m.x) * dx + (x.y - m.y) * dy, b = Math.abs((x.x - m.x) * dy) + Math.abs((x.y - m.y) * dx); return a <= 0 ? Infinity : a + 2 * b; };
    const x = d.municipios.reduce<Municipio | null>((a, z) => (z !== m && costo(z) < (a ? costo(a) : Infinity) ? z : a), null);
    if (x) { elegir(x, 'replace'); svg.current?.querySelector<SVGAElement>(`[data-m="${x.s}"]`)?.focus({ preventScroll: true }); }
  };
  const compartir = async () => {
    const url = `https://omona.tech${conTema(ruta(marco, m), tema)}`;
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title: tituloDe(marco, m), url }); return; }
      await navigator.clipboard.writeText(url); setCopiado('Liga copiada');
    } catch (e) { if ((e as Error).name !== 'AbortError') setCopiado(url); }
  };

  const puedeCerca = marco.total >= 50, zoom = cerca && puedeCerca && d ? Math.min(0.6, 5 / Math.sqrt(marco.total)) : 1;
  const caja = useMemo<Caja>(() => {
    const W = 1012, H = marco.alto + 12;
    if (zoom === 1) return cajaDe(marco.alto);
    // sin redondear el tamaño: la imagen de la luz lleva el mismo encuadre y debe caer exacta
    const w = W * zoom, h = H * zoom, entre = (v: number, a: number, b: number) => Math.round(Math.max(a, Math.min(v, b)));
    return [entre(m.x - w / 2, -6, W - 6 - w), entre(m.y - h / 2, -6, H - 6 - h), w, h];
  }, [zoom, m, marco.alto]);
  const u = useEscala(svg, marco.alto) * zoom, nombres = useMemo(() => (d ? letreros(d, m, caja, 15 * u) : []), [d, m, caja, u]);
  const texto = (x: Municipio, extra?: object) => <text key={x.c} x={x.x} y={extra ? alturaDe(x, caja, 17 * u) : x.y} textAnchor={anclaDe(x, caja)} {...extra}>{x.n}</text>;

  return (
    <div className={s.todo}>
      <div className={s.mapa}>
        <div className={s.controles}>
          <MapaBuscar estados={estados} ent={marco.ent} elegir={hallado} />
          <Elige tema={tema} ver={ver} />
        </div>
        <Mide medida={t.medida} />
        <div className={s.lienzo}>
          <Placa clave={marco.ent} alto={marco.alto} caja={caja} arriba={d && (
            <svg className={s.arriba} viewBox={caja.join(' ')} aria-hidden="true" style={{ '--u': u } as React.CSSProperties}>
              <Satin />
              <Alzado key={`e${m.s}`} d={m.d} clase={clase(d, m, tema)} elegido />
              {visto && visto !== m && <Alzado key={visto.s} d={visto.d} clase={clase(d, visto, tema)} />}
              <g className={s.nombres}>
                {nombres.filter((x) => x !== visto).map((x) => texto(x))}
                {visto && visto !== m && texto(visto, { 'data-visto': '' })}
                {texto(m, { 'data-elegido': '' })}
              </g>
            </svg>
          )}>
            <svg
              ref={svg} viewBox={caja.join(' ')} role="group" data-mapa={d ? marco.slug : undefined} aria-busy={!d} aria-label={`Mapa de ${marco.estado.n} por ${V.uno}. ${t.medida}. Usa las flechas para cambiar de ${V.uno}.`} onKeyDown={flecha} onPointerLeave={() => setEncima(null)}
              style={{ '--u': u, '--raya': Math.max(0.25, Math.min(1, Math.sqrt(46 / marco.total))) } as React.CSSProperties}
            >
              <SinDatoTrama />
              {d && <Piezas d={d} tema={tema} sel={m.s} elegir={elegir} encima={setEncima} />}
            </svg>
          </Placa>
          {!d && <p className={s.cargando} role="status">{falla ? <>No se pudo cargar el mapa. <button type="button" onClick={baja}>Intentar otra vez</button></> : 'Cargando el mapa…'}</p>}
        </div>
        <div className={s.ahora}>
          <p aria-live="polite"><b>{ahora.n}</b> <span>{valor(ahora, tema) ?? 'Sin dato'}</span></p>
          {puedeCerca && <button type="button" aria-pressed={cerca} onClick={() => setCerca(!cerca)}>{cerca ? 'Ver todo' : 'Acercar'}</button>}
        </div>
        {d ? <Leyenda renglones={leyenda(d, tema)} sin={d.municipios.some((x) => valorDe(x, tema) === null)} periodo={t.periodo} nota={marco.notas?.[tema]} /> : <div className={s.leyenda} />}
      </div>
      <article className={s.ficha} aria-labelledby="ficha-municipio">
        <header>
          <T id="ficha-municipio">{m.n}</T>
          {titular === 'h1' && <p className={s.deEstado}>{marco.estado.n}</p>}
          <Habitantes m={m} />
          {enPortada
            ? <p className={s.compartir}><a href={ruta(marco, m)} className="btn-ghost btn-chico">Ver todo de {m.n}</a></p>
            : <p className={s.compartir}><button type="button" className="btn-ghost btn-chico" onClick={compartir}>Compartir {m.n}</button> <span role="status">{copiado}</span></p>}
        </header>
        <Temas m={m} d={marco} tema={tema} ver={enPortada ? undefined : enMapa} />
      </article>
    </div>
  );
}
