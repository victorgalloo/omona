'use client';
/**
 * Datos MX · búsqueda de empresas con tabla densa (filtros a la izquierda, fichas de filtros activos, tabla con
 * encabezado y primera columna fijos, paginación, ficha lateral, casillas con barra de bloque). El servidor pinta la
 * primera página dentro de la tabla (Google la lee sin JavaScript); aquí se le pone encima filtrar, ordenar, paginar
 * y buscar sin recargar. La consulta nueva no se escribe en el historial.
 */
import { consultar } from '@/lib/datosMxConsultar';
import { DatosRegistro } from './DatosRegistro';
import { validaConsulta } from '@/lib/datosMxIdentidad';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  GRUPOS, VACIO, corto, facetas as calcFacetas, filtrar, leerEstado, ligaDe, limpiarQ, ordenar,
  type Empresa, type Estado, type Filtros, type FuenteMeta, type Orden, type Resultado,
} from '@/lib/datosMxModelo';
import { Etiqueta, Ficha, FichaFuente, Inicial, PanelFiltros, Raya, TX, csvDe, type Lang } from './DatosBuscadorPartes';

const UI = {
  es: {
    campo: 'Empresa o RFC', buscar: 'Buscar', de: 'de', empresas: 'resultados',
    leidos: (l: number, t: number, p?: boolean) => `· ${l.toLocaleString('es-MX')} registros leídos${p || t > l ? '; cobertura parcial, afina la búsqueda' : ''}`,
    cols: { nombre: 'Empresa', rfc: 'RFC', situacion: 'Situación', estado: 'Estado', fuentes: 'Fuentes', registros: 'Registros', corte: 'Último corte' },
    marcar: 'Marcar todas las de esta página', marcadas: (n: number) => `${n} marcada${n === 1 ? '' : 's'}`, csv: 'Descargar CSV', copiar: 'Copiar liga de esta búsqueda',
    copiada: 'Liga copiada', quitar: 'Quitar marcas', por: 'Por página', ant: '← Anterior', sig: 'Siguiente →', pagina: (p: number, n: number) => `Página ${p} de ${n}`,
    ninguna: 'Ninguna empresa con estos filtros.', limpiar: 'Limpiar', filtrosN: (n: number) => `Filtros (${n})`, quitarFiltro: 'Quitar filtro',
    nada: 'Sin registros verificables en esta consulta. Prueba el RFC exacto. La cobertura es parcial: esto no confirma ni descarta actividad.',
    fisica: 'Solo empresas: un RFC de 13 caracteres es de persona física y aquí no se guarda ni se busca.',
    caida: 'La fuente no está disponible. Vuelve a intentarlo más tarde.', corto: 'Escribe al menos 3 letras.',
  },
  en: {
    campo: 'Company or RFC', buscar: 'Search', de: 'of', empresas: 'results',
    leidos: (l: number, t: number, p?: boolean) => `· ${l.toLocaleString('en-US')} records read${p || t > l ? '; partial coverage, refine your search' : ''}`,
    cols: { nombre: 'Company', rfc: 'RFC', situacion: 'Status', estado: 'State', fuentes: 'Sources', registros: 'Records', corte: 'Latest cut-off' },
    marcar: 'Select all on this page', marcadas: (n: number) => `${n} selected`, csv: 'Download CSV', copiar: 'Copy link to this search',
    copiada: 'Link copied', quitar: 'Clear selection', por: 'Per page', ant: '← Previous', sig: 'Next →', pagina: (p: number, n: number) => `Page ${p} of ${n}`,
    ninguna: 'No company matches these filters.', limpiar: 'Clear', filtrosN: (n: number) => `Filters (${n})`, quitarFiltro: 'Remove filter',
    nada: 'No verifiable records in this search. Try the exact RFC. Coverage is partial: this does not confirm or rule out activity.',
    fisica: 'Companies only: a 13-character RFC belongs to an individual and is neither stored nor searched here.',
    caida: 'Source unavailable. Please try again later.', corto: 'Type at least 3 letters.',
  },
} as const;
const COLS: Orden['col'][] = ['nombre', 'rfc', 'situacion', 'estado', 'fuentes', 'registros', 'corte'];

function Esqueleto() {
  return (
    <tbody aria-hidden>
      {Array.from({ length: 8 }, (_, i) => (
        <tr key={i} className="h-11 border-b border-dotted border-electrico">
          {Array.from({ length: 8 }, (_, j) => <td key={j} className="px-3"><span className="block h-3 w-full max-w-[160px] animate-pulse border border-dashed border-electrico" /></td>)}
        </tr>
      ))}
    </tbody>
  );
}

export function DatosBuscador({ lang, inicial, metas, base, porInicial = 25, nota }: { lang: Lang; inicial: Resultado | null; metas: Record<string, FuenteMeta>; base: string; porInicial?: 25 | 50 | 100; nota?: string }) {
  const u = UI[lang], tx = TX[lang];
  const [est, setEst] = useState<Estado>({ q: inicial?.q || '', f: VACIO, orden: null, pagina: 1, por: porInicial });
  const [texto, setTexto] = useState(inicial?.q || '');
  const [res, setRes] = useState<Resultado | null>(inicial);
  const [cargando, setCargando] = useState(false);
  const [marcadas, setMarcadas] = useState<Set<string>>(new Set());
  const [abierta, setAbierta] = useState<string | null>(null);
  const [verFiltros, setVerFiltros] = useState(true);
  const [cajon, setCajon] = useState(false);
  const [aviso, setAviso] = useState('');
  const turno = useRef(0);
  const buscar = useCallback(async (q: string) => {
    const id = ++turno.current;
    const l = limpiarQ(q);
    const rechazo = validaConsulta(q);
    setEst((e) => ({ ...e, q: rechazo ? '' : l, pagina: 1, f: VACIO }));
    setMarcadas(new Set()); setAbierta(null); setCajon(false);
    setRes(null);
    if (location.search) window.history.replaceState(window.history.state, '', base);
    const vacio = { q: '', empresas: [], leidos: 0, total_aprox: 0 };
    if (rechazo) { setRes({ ...vacio, tipo: rechazo }); setCargando(false); return; }
    setCargando(true);
    try {
      const datos = await consultar(l);
      if (id === turno.current) setRes(datos);
    } catch {
      if (id === turno.current) setRes({ ...vacio, tipo: 'error' });
    } finally {
      if (id === turno.current) setCargando(false);
    }
  }, [base]);

  // Las ligas públicas anteriores siguen abriendo filtros y resultados del servidor.
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search), o: Record<string, string[]> = Object.create(null);
    sp.forEach((v, k) => { (o[k] ||= []).push(v); });
    const e = leerEstado(o);
    e.q = inicial?.q || '';
    if (!sp.has('por')) e.por = porInicial;
    setEst(e);
    if (window.matchMedia('(max-width: 1023px)').matches) setVerFiltros(false);
  }, [inicial, porInicial]);
  useEffect(() => {
    const k = (ev: KeyboardEvent) => { if (ev.key === 'Escape') { setAbierta(null); setCajon(false); } };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, []);

  const todas = res?.empresas || [];
  const fac = useMemo(() => calcFacetas(todas, est.f), [todas, est.f]);
  const lista = useMemo(() => ordenar(filtrar(todas, est.f), est.orden), [todas, est.f, est.orden]);
  const paginas = Math.max(1, Math.ceil(lista.length / est.por));
  const pag = Math.min(est.pagina, paginas);
  const vista = lista.slice((pag - 1) * est.por, pag * est.por);
  const nFiltros = GRUPOS.reduce((s, { k }) => s + est.f[k].length, 0);
  const ficha = abierta ? todas.find((e) => e.id === abierta) : null;

  const alternar = (k: keyof Filtros, v: string) => setEst((e) => ({ ...e, pagina: 1, f: { ...e.f, [k]: e.f[k].includes(v) ? e.f[k].filter((x) => x !== v) : [...e.f[k], v] } }));
  const limpiar = () => setEst((e) => ({ ...e, pagina: 1, f: VACIO }));
  const ordenarPor = (col: Orden['col']) => setEst((e) => ({ ...e, pagina: 1, orden: e.orden?.col === col ? (e.orden.dir === 'desc' ? { col, dir: 'asc' } : null) : { col, dir: col === 'nombre' || col === 'rfc' || col === 'estado' || col === 'situacion' ? 'asc' : 'desc' } }));
  const marcar = (id: string) => setMarcadas((m) => { const n = new Set(m); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const todasPag = vista.length > 0 && vista.every((e) => marcadas.has(e.id));
  const marcarPag = () => setMarcadas((m) => { const n = new Set(m); vista.forEach((e) => (todasPag ? n.delete(e.id) : n.add(e.id))); return n; });
  const descargar = () => {
    const b = new Blob([csvDe(todas.filter((e) => marcadas.has(e.id)), metas)], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'datos-mx.csv'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  const copiar = async () => {
    try { await navigator.clipboard.writeText(`${window.location.origin}${ligaDe(est, base)}`); setAviso(u.copiada); } catch { setAviso(window.location.href); }
    setTimeout(() => setAviso(''), 2500);
  };

  // Con la tabla a la vista, el botón flotante de WhatsApp del sitio tapaba la orilla derecha de los renglones y la
  // ficha: se oculta solo aquí (sin tocar el componente compartido) y vuelve al salir de los resultados.
  const conTabla = (!!res && (res.empresas || []).length > 0) || cargando;
  useEffect(() => {
    document.documentElement.toggleAttribute('data-datos-tabla', conTabla);
    return () => document.documentElement.removeAttribute('data-datos-tabla');
  }, [conTabla]);

  const filtrosUI = <PanelFiltros facetas={fac} f={est.f} alternar={alternar} limpiar={limpiar} metas={metas} lang={lang} />;
  const hay = !!res && (res.tipo === 'texto' || res.tipo === 'rfc') && todas.length > 0;
  const mensaje = !res ? null : res.tipo === 'invalida' ? (lang === 'es' ? 'Usa una palabra de la empresa, la razón social con tipo de sociedad o un RFC válido de 12 caracteres.' : 'Use a company keyword, a legal name with its corporate suffix or a valid 12-character RFC.') : res.tipo === 'persona' ? u.fisica : res.tipo === 'error' ? u.caida : !todas.length ? u.nada : null;

  return (
    <div className="text-obsidian" data-buscador data-private="">
      <style>{'html[data-datos-tabla] a.fixed[data-evento=whatsapp]{display:none!important}'}</style>
      <form role="search" onSubmit={(ev) => { ev.preventDefault(); buscar(texto); }}
        className="flex max-w-[860px] gap-2">
        <label htmlFor="q" className="sr-only">{u.campo}</label>
        <input id="q" aria-describedby="consulta-limite" type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder={u.campo} maxLength={80}
          autoComplete="off" spellCheck={false} className="campo h-12 min-w-0 flex-1 px-4 text-[17px]" />
        <button type="submit" disabled={cargando} className="btn-fill h-12 shrink-0 px-3 sm:px-6">{u.buscar}</button>
      </form>
      <p id="consulta-limite" className="mt-2 max-w-[90ch] text-[14px]">
        {lang === 'es' ? 'Solo datos públicos de empresas. No escribas datos personales. Hasta 100 resultados; sin RFC, cada fila queda separada.' : 'Public company data only. Do not enter personal data. Up to 100 results; rows without an RFC stay separate.'}
      </p>

      {(hay || cargando) && (
        <div className="mt-5" data-resultados={todas.length}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-electrico pb-2 text-[14px]">
            <button type="button" onClick={() => (window.matchMedia('(max-width: 1023px)').matches ? setCajon(true) : setVerFiltros(!verFiltros))}
              className="border border-electrico px-3 py-1 font-mono text-[14px] uppercase tracking-[0.06em] text-electrico">
              <span className="lg:hidden">{u.filtrosN(nFiltros)}</span><span className="hidden lg:inline">{verFiltros ? tx.ocultar : `${tx.mostrar}${nFiltros ? ` (${nFiltros})` : ''}`}</span>
            </button>
            <p className="font-mono" data-conteo>
              {cargando ? '…' : <><strong>{lista.length ? `${(pag - 1) * est.por + 1} – ${(pag - 1) * est.por + vista.length}` : '0'}</strong> {u.de} <strong>{lista.length.toLocaleString('es-MX')}</strong> {u.empresas}</>}
              {!cargando && res && res.leidos > 0 && <span className="ml-2">{u.leidos(res.leidos, res.total_aprox, res.parcial)}</span>}
              {!cargando && nota && res === inicial && <span className="ml-2" data-nota>{nota}</span>}
            </p>
          </div>

          {nFiltros > 0 && (
            <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={tx.filtros}>
              {GRUPOS.flatMap(({ k }) => est.f[k].map((v) => (
                <li key={k + v} className="inline-flex items-center gap-1 rounded-[4px] border border-control py-[2px] pl-2 pr-1 text-[14px]">
                  <span className="max-w-[190px] break-words">{k === 'fuente' ? metas[v]?.nombre || v : v}</span>
                  <button type="button" onClick={() => alternar(k, v)} aria-label={`${u.quitarFiltro} ${v}`} className="px-1 leading-none">✕</button>
                </li>
              )))}
              <li className="lg:hidden"><button type="button" onClick={limpiar} className="liga text-[14px]">{tx.limpiar}</button></li>
            </ul>
          )}

          {marcadas.size > 0 && (
            <div className="sticky top-[76px] z-30 mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 border border-current bg-black px-3 py-2 text-[14px]" role="region" aria-label={u.marcadas(marcadas.size)}>
              <strong>{u.marcadas(marcadas.size)}</strong>
              <button type="button" onClick={descargar} className="rounded-[4px] border border-current px-3 py-1 text-[14px] font-bold uppercase tracking-[0.1em]">{u.csv}</button>
              <button type="button" onClick={copiar} className="border border-white px-3 py-1 font-mono text-[14px] uppercase tracking-[0.06em]">{u.copiar}</button>
              <button type="button" onClick={() => setMarcadas(new Set())} className="underline underline-offset-2">{u.quitar}</button>
              {aviso && <span role="status">{aviso}</span>}
            </div>
          )}
          {marcadas.size === 0 && aviso && <p role="status" className="mt-2 text-[14px]">{aviso}</p>}

          <div className="mt-3 flex items-start gap-3">
            {verFiltros && <div className="sticky top-[76px] hidden max-h-[calc(100vh-92px)] w-[232px] shrink-0 overflow-y-auto pr-1 lg:block">{filtrosUI}</div>}
            <div className="min-w-0 flex-1">
              {/* escritorio y tableta: tabla densa */}
              <div className="hidden max-h-[72vh] overflow-auto border border-electrico md:block">
                <table className="w-full min-w-[860px] border-collapse text-[14px] leading-[18px]">
                  <thead className="sticky top-0 z-20 bg-paper">
                    <tr className="h-10 border-b border-electrico text-left">
                      <th className="sticky left-0 z-30 w-10 bg-paper px-2"><input type="checkbox" aria-label={u.marcar} checked={todasPag} onChange={marcarPag} className="h-[14px] w-[14px]" /></th>
                      {COLS.map((c, i) => (
                        <th key={c} scope="col" aria-sort={est.orden?.col === c ? (est.orden.dir === 'asc' ? 'ascending' : 'descending') : 'none'}
                          className={`whitespace-nowrap px-2 font-mono text-[14px] font-medium uppercase tracking-[0.06em] ${i === 0 ? 'sticky left-10 z-30 min-w-[195px] bg-paper' : ''} ${c === 'registros' ? 'text-right' : ''}`}>
                          <button type="button" onClick={() => ordenarPor(c)} title={c === 'fuentes' ? (lang === 'es' ? 'En qué fuentes aparece' : 'Sources it appears in') : undefined} className="inline-flex items-center gap-1 uppercase">
                            {u.cols[c]}<span aria-hidden className="text-electrico">{est.orden?.col === c ? (est.orden.dir === 'asc' ? '↑' : '↓') : '↕'}</span>
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  {cargando ? <Esqueleto /> : (
                    <tbody>
                      {vista.map((e) => <Renglon key={e.id} e={e} metas={metas} marcada={marcadas.has(e.id)} marcar={marcar} abrir={setAbierta} activa={abierta === e.id} />)}
                    </tbody>
                  )}
                </table>
                {!cargando && !vista.length && <Ninguna u={u} limpiar={limpiar} />}
              </div>
              {/* celular: lista compacta */}
              <ul className="divide-y divide-dotted divide-electrico border-b border-electrico md:hidden">
                {cargando ? Array.from({ length: 6 }, (_, i) => <li key={i} className="h-16 animate-pulse border-b border-dashed border-electrico" aria-hidden />) :
                  vista.map((e) => (
                    <li key={e.id} className="flex items-start gap-2 py-2.5 text-[14px]">
                      <input type="checkbox" aria-label={e.nombre} checked={marcadas.has(e.id)} onChange={() => marcar(e.id)} className="mt-1.5 h-[16px] w-[16px] shrink-0" />
                      <button type="button" onClick={() => setAbierta(e.id)} className="flex min-w-0 flex-1 items-start gap-2 text-left">
                        <Inicial n={e.nombre} />
                        <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                          <span className="block break-words font-semibold">{e.nombre}</span>
                          <span className="block font-mono text-[14px]">{[e.rfc, e.estado, `${corto(e.fuentes[0], metas[e.fuentes[0]])}${e.fuentes.length > 1 ? ` +${e.fuentes.length - 1}` : ''}`].filter(Boolean).join(' · ')}</span>
                          {e.situaciones[0] && <span className="mt-1 block"><Etiqueta t={e.situaciones[0]} />{e.situaciones.length > 1 && <span className="ml-1 font-mono text-[14px]">+{e.situaciones.length - 1}</span>}</span>}
                        </span>
                      </button>
                    </li>
                  ))}
              </ul>
              {!cargando && !vista.length && <div className="md:hidden"><Ninguna u={u} limpiar={limpiar} /></div>}

              {lista.length > 0 && (
                <nav aria-label={u.pagina(pag, paginas)} className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[14px]">
                  <label className="flex items-center gap-2">{u.por}
                    <select value={est.por} onChange={(ev) => setEst((e) => ({ ...e, pagina: 1, por: +ev.target.value as 25 | 50 | 100 }))} className="campo h-8 px-2 text-[14px]">
                      {[25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </label>
                  <span className="font-mono">{u.pagina(pag, paginas)}</span>
                  <span className="flex gap-2">
                    <button type="button" disabled={pag <= 1} onClick={() => setEst((e) => ({ ...e, pagina: pag - 1 }))} className="border border-electrico px-3 py-1 text-electrico disabled:border-obsidian disabled:text-obsidian disabled:opacity-40">{u.ant}</button>
                    <button type="button" disabled={pag >= paginas} onClick={() => setEst((e) => ({ ...e, pagina: pag + 1 }))} className="border border-electrico px-3 py-1 text-electrico disabled:border-obsidian disabled:text-obsidian disabled:opacity-40">{u.sig}</button>
                  </span>
                </nav>
              )}
            </div>
          </div>
        </div>
      )}
      {!cargando && mensaje && <p className="mt-5 max-w-[70ch] text-base" role="status" data-mensaje>{mensaje}</p>}
      {!cargando && !res && !cargando && texto && limpiarQ(texto).length < 3 && <p className="mt-3 text-[14px]">{u.corto}</p>}

      {cajon && (
        <div className="fixed inset-0 z-50 flex flex-col bg-paper p-4 lg:hidden" role="dialog" aria-modal="true" aria-label={tx.filtros}>
          <div className="flex-1 overflow-y-auto">{filtrosUI}</div>
          <button type="button" onClick={() => setCajon(false)} className="btn-fill mt-3 h-12 w-full">{tx.verResultados} ({lista.length})</button>
        </div>
      )}
      {ficha?.ficha && ficha.rfc ? <DatosRegistro key={ficha.rfc} rfc={ficha.rfc} en={lang === 'en'} cerrar={() => setAbierta(null)} /> : ficha && <Ficha e={ficha} metas={metas} lang={lang} cerrar={() => setAbierta(null)} />}
    </div>
  );
}

function Ninguna({ u, limpiar }: { u: (typeof UI)[Lang]; limpiar: () => void }) {
  return <p className="px-3 py-8 text-center text-[14px]">{u.ninguna} <button type="button" onClick={limpiar} className="liga">{u.limpiar}</button></p>;
}

function Renglon({ e, metas, marcada, marcar, abrir, activa }: { e: Empresa; metas: Record<string, FuenteMeta>; marcada: boolean; marcar: (id: string) => void; abrir: (id: string) => void; activa: boolean }) {
  // sin tintes de fondo (el sistema no tiene grises ni lavandas): la marca es una barra eléctrica a la izquierda
  const barra = activa || marcada ? 'shadow-[inset_3px_0_0_var(--estrella)]' : '';
  return (
    <tr onClick={() => abrir(e.id)} className="group h-11 cursor-pointer border-b border-dotted border-electrico bg-paper" data-empresa={e.rfc || e.nombre}>
      <td className={`sticky left-0 z-10 w-10 bg-paper px-2 ${barra}`} onClick={(ev) => ev.stopPropagation()}>
        <input type="checkbox" aria-label={e.nombre} checked={marcada} onChange={() => marcar(e.id)} className="h-[14px] w-[14px]" />
      </td>
      <th scope="row" className="sticky left-10 z-10 min-w-[195px] max-w-[300px] bg-paper px-2 text-left font-normal">
        <span className="flex items-center gap-2"><Inicial n={e.nombre} />{e.rfc && e.ficha !== false ? (
          <a href={`/datos/empresa/${encodeURIComponent(e.rfc)}`} onClick={(ev) => { if (!ev.ctrlKey && !ev.metaKey && !ev.shiftKey) ev.preventDefault(); }}
            className={`break-words font-semibold group-hover:text-electrico group-hover:underline ${activa ? 'text-electrico' : ''}`} title={e.nombre}>{e.nombre}</a>
        ) : <button type="button" className={`break-words text-left font-semibold group-hover:text-electrico group-hover:underline ${activa ? 'text-electrico' : ''}`} title={e.nombre}>{e.nombre}</button>}</span>
      </th>
      <td className="whitespace-nowrap px-2 font-mono text-[14px]">{e.rfc || <Raya />}</td>
      <td className="max-w-[190px] px-2">{e.situaciones[0] ? <span className="flex items-center gap-1"><Etiqueta t={e.situaciones[0]} />{e.situaciones.length > 1 && <span className="font-mono text-[14px]">+{e.situaciones.length - 1}</span>}</span> : <Raya />}</td>
      <td className="px-2">{e.estado || <Raya />}</td>
      <td className="px-2"><span className="flex items-center gap-1">{e.fuentes.slice(0, 1).map((s) => <FichaFuente key={s} s={s} metas={metas} />)}{e.fuentes.length > 1 && <span className="border border-electrico px-1 font-mono text-[14px] leading-[18px] text-electrico">+{e.fuentes.length - 1}</span>}</span></td>
      <td className="px-2 text-right font-mono">{e.registros.toLocaleString('es-MX')}</td>
      <td className="whitespace-nowrap px-2 font-mono text-[14px]">{e.corte || <Raya />}</td>
    </tr>
  );
}
