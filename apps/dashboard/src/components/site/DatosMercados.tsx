'use client';

import { useState } from 'react';
import { PreguntaExportaciones } from './PreguntaExportaciones';
import series from '../../../data/datos-mx/etef-anual.json';

const sectores: Record<string, [string, string]> = {
  '311': ['Alimentos', 'Food'], '315': ['Prendas de vestir', 'Apparel'],
  '326': ['Plástico y hule', 'Plastics and rubber'], '337': ['Muebles y afines', 'Furniture and related goods'],
};
const estados = Array.from(new Set(series.map((s) => s.estado))).sort((a, b) => a.localeCompare(b, 'es'));
const periodos = [2022, 2023, 2024, 2025];
const ruta = '/datos/v1/inegi-balanza-comercial/';

export function DatosMercados({ lang, children }: { lang: 'es' | 'en'; children: React.ReactNode }) {
  const en = lang === 'en';
  const [mercados, mostrar] = useState(0);
  return (
    <div className="mt-4" data-mercados>
      <style>{'@media(max-width:1023px){a.fixed[data-evento="whatsapp"]{display:none!important}}'}</style>
      <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1 border-b border-electrico text-[15px]">
        {[en ? 'Companies' : 'Empresas', en ? 'Export trends' : 'Exportaciones', en ? 'Ask about exports' : 'Preguntar sobre exportaciones'].map((x, i) => (
          <button type="button" aria-pressed={mercados === i} key={x} onClick={() => mostrar(i)}
            className="min-h-11 border-b-[3px] border-transparent text-left font-semibold aria-pressed:border-electrico aria-pressed:text-electrico">{x}</button>
        ))}
        <a className="liga self-center text-sm" href="/datos/fuentes">{en ? 'Sources (ES)' : 'Fuentes'}</a>
        <a className="liga self-center text-sm" href="#agentes">MCP</a>
      </div>
      <div hidden={mercados !== 0}>{children}</div>
      <div hidden={mercados !== 1}>{mercados === 1 && <Comparar en={en} />}</div>
      {mercados === 2 && <PreguntaExportaciones en={en} />}
    </div>
  );
}

function Comparar({ en }: { en: boolean }) {
  const [sector, elegir] = useState('311');
  const [estado, ubicar] = useState('');
  const [fin, periodo] = useState(3);
  const [sentido, tendencia] = useState('');
  const [pagina, ir] = useState(0);
  const limpiar = () => { elegir(''); ubicar(''); periodo(3); tendencia(''); ir(0); };
  const fmt = (n: number) => n.toLocaleString(en ? 'en-US' : 'es-MX', { maximumFractionDigits: 3 });
  const nombre = (s: string) => sectores[s][en ? 1 : 0];
  const filas = series.flatMap((r) => {
    if ((sector && sector !== r.sector) || (estado && estado !== r.estado)) return [];
    const antes = r.valores[fin - 1], ahora = r.valores[fin];
    if (antes === null || ahora === null) return [];
    const delta = ahora - antes;
    if ((sentido === '+' && delta <= 0) || (sentido === '-' && delta >= 0)) return [];
    return [{ ...r, antes, ahora, delta }];
  }).sort((a, b) => b.delta - a.delta || a.id.localeCompare(b.id));
  const campo = 'campo mt-1 block h-11 w-full min-w-0 px-2 text-[16px]';
  const desde = pagina * 6;
  const par = `${periodos[fin - 1]} → ${periodos[fin]}`;
  return (
    <section className="[overflow-wrap:anywhere]" aria-labelledby="exportaciones" data-exportaciones>
      <h2 id="exportaciones" className="text-[length:clamp(24px,3.4vw,42px)] !leading-tight">{en ? 'Where did exports grow or fall?' : '¿Dónde creció la exportación?'}</h2>
      <p className="mt-2 max-w-[86ch] text-sm">{en ? 'Compare four industries to research potential distributors. Sector figures are not open orders or individual company sales.' : 'Compara cuatro industrias para buscar distribuidores. Son datos del sector, no pedidos abiertos ni ventas de una empresa.'}</p>
      <div className="mt-4 grid min-w-0 items-start gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
        <div className="grid min-w-0 grid-cols-1 gap-2 text-sm sm:grid-cols-2 lg:grid-cols-1">
          <label className="col-span-full min-w-0">{en ? 'Industry' : 'Industria'}
            <select className={campo} value={sector} onChange={(e) => { elegir(e.target.value); ir(0); }}>
              <option value="">{en ? 'All' : 'Todas'}</option>
              {Object.keys(sectores).map((s) => <option key={s} value={s}>{nombre(s)}</option>)}
            </select>
          </label>
          <label className="col-span-full min-w-0">{en ? 'State' : 'Estado'}
            <select className={campo} value={estado} onChange={(e) => { ubicar(e.target.value); ir(0); }}>
              <option value="">{en ? 'All' : 'Todos'}</option>
              {estados.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label className="min-w-0">{en ? 'Period' : 'Periodo'}
            <select className={campo} value={fin} onChange={(e) => { periodo(+e.target.value); ir(0); }}>
              {periodos.slice(1).map((v, i) => <option key={v} value={i + 1}>{v - 1} → {v}</option>)}
            </select>
          </label>
          <label className="min-w-0">{en ? 'Change' : 'Cambio'}
            <select className={campo} value={sentido} onChange={(e) => { tendencia(e.target.value); ir(0); }}>
              <option value="">{en ? 'All' : 'Todos'}</option><option value="+">{en ? 'Increase' : 'Subió'}</option><option value="-">{en ? 'Decrease' : 'Bajó'}</option>
            </select>
          </label>
          <button type="button" className="liga col-span-full min-h-10 justify-self-start" onClick={limpiar}>{en ? 'Clear filters' : 'Quitar filtros'}</button>
        </div>
        <div className="min-w-0 text-sm">
          <p role="status" className="pb-2 font-semibold" data-pares={filas.length}>{par} · {en ? 'USD thousands' : 'Miles de USD'} · {filas.length} {en ? 'comparisons' : 'comparaciones'}</p>
          {!filas.length && <p className="border-t border-electrico py-4">{en ? 'No comparable figures match. Clear a filter or change years.' : 'No hay pares de datos con esos filtros. Quita un filtro o cambia el periodo.'}</p>}
          <ol className="divide-y divide-dotted divide-electrico border-y border-electrico">
            {filas.slice(desde, desde + 6).map((r) => (
              <li key={r.id} className="py-3" data-serie={r.id}>
                <div className="grid gap-1 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:gap-5">
                  <strong>{r.estado} · {r.sector} {nombre(r.sector)}</strong>
                  <span className="font-mono">{fmt(r.antes)} → {fmt(r.ahora)}</span>
                  <span className="font-mono font-semibold sm:min-w-24 sm:text-right">{r.delta > 0 ? '+' : ''}{fmt(r.delta)}</span>
                </div>
                <details className="mt-1">
                  <summary className="w-fit cursor-pointer text-electrico underline">{en ? 'Trend and evidence' : 'Tendencia y evidencia'}</summary>
                  <ul className="my-2 flex flex-wrap gap-x-5 gap-y-2 font-mono">
                    {r.valores.map((v, i) => <li key={i}>{periodos[i]}: {v === null ? '—' : fmt(v)}</li>)}
                  </ul>
                  <a className="liga" href={`${ruta}series?serie_id=${r.id}`}>{en ? 'Series' : 'Serie'} {r.id}</a> · <a className="liga" href={`${ruta}observaciones?serie_id=${r.id}&limite=100`}>{en ? 'Values (JSON)' : 'Valores (JSON)'}</a>
                </details>
              </li>
            ))}
          </ol>
          {filas.length > 6 && <div className="mt-2 flex flex-wrap items-center gap-3">
            <button type="button" className="liga min-h-10 disabled:opacity-50" disabled={!pagina} onClick={() => ir(pagina - 1)}>{en ? 'Previous' : 'Anterior'}</button>
            {pagina + 1} / {Math.ceil(filas.length / 6)}
            <button type="button" className="liga min-h-10 disabled:opacity-50" disabled={desde + 6 >= filas.length} onClick={() => ir(pagina + 1)}>{en ? 'Next' : 'Siguiente'}</button>
          </div>}
          <p className="mt-3">{en ? 'Sorted by change in export value (end minus start). Only pairs with both years. A dash means no usable figure, not zero.' : 'Orden por cambio en valor exportado (final menos inicial). Solo pares con ambos años. Un guion indica que falta una cifra utilizable, no cero.'}</p>
          <p className="mt-2">{en ? '337 includes furniture, mattresses and blinds. ' : '337 incluye muebles, colchones y persianas. '}<a href="https://www.inegi.org.mx/programas/exporta_ef/" rel="noreferrer" className="liga">INEGI · Exportaciones por Entidad Federativa (ETEF)</a> · SAT, Secretaría de Economía, Banxico · {en ? 'data cut-off' : 'corte'} 2026-12-12. {en ? 'Omona calculations, not an official product.' : 'Cálculos de Omona, no es un producto oficial.'} <a className="liga" href="/datos/fuentes/inegi-balanza-comercial">{en ? 'Source and terms (ES)' : 'Fuente y términos'}</a></p>
        </div>
      </div>
    </section>
  );
}
