'use client';
import { CorreoTexto } from '@/components/site/CorreoTexto';
/**
 * Datos MX · piezas de la búsqueda de empresas: panel de filtros (acordeón con casillas y conteos), ficha lateral y
 * CSV. Estructura de un buscador de empresas B2B; colores y letra del sistema «Trama» (blanco, negro, eléctrico).
 * Las etiquetas de situación son las palabras de la fuente: aquí no se añade ningún adjetivo.
 */
import { ligaPublica } from '@/lib/datosMxIdentidad';
import { useState } from 'react';
import { GRUPOS, corto, type Empresa, type Filtros, type FuenteMeta } from '@/lib/datosMxModelo';

export type Lang = 'es' | 'en';
export const TX = {
  es: {
    filtros: 'Filtros', limpiar: 'Limpiar todo', buscarEn: 'Buscar en', buscarCorto: 'Buscar…', activos: (n: number) => `${n} activo${n === 1 ? '' : 's'}`,
    ocultar: 'Ocultar filtros', mostrar: 'Mostrar filtros', cerrar: 'Cerrar', verResultados: 'Ver resultados',
    grupos: { tema: 'Tema', fuente: 'Institución o fuente', situacion: 'Situación según la fuente', estado: 'Estado de la República', anio: 'Año del registro' },
    ficha: 'Ficha de la empresa', rfc: 'RFC', situacion: 'Situación', estado: 'Estado', fuentes: 'Aparece en', corte: 'corte', oficial: 'liga oficial',
    fuenteLiga: 'ficha de la fuente', nota: 'No estar en una lista no prueba nada, y estar puede haber cambiado después del corte. Confirma en la liga oficial antes de decidir.',
    error: '¿Es tu empresa y hay un error?', avisos: 'avisos y correcciones', sinDato: 'Sin dato en las fuentes leídas',
    coincidencia: 'Fila sin RFC. El nombre no acredita identidad. No se une a otras filas.', completa: 'Ver hechos y fuentes',
  },
  en: {
    filtros: 'Filters', limpiar: 'Clear all', buscarEn: 'Search in', buscarCorto: 'Search…', activos: (n: number) => `${n} active`,
    ocultar: 'Hide filters', mostrar: 'Show filters', cerrar: 'Close', verResultados: 'See results',
    grupos: { tema: 'Topic', fuente: 'Institution or source', situacion: 'Status as the source says it', estado: 'State', anio: 'Record year' },
    ficha: 'Company record', rfc: 'RFC', situacion: 'Status', estado: 'State', fuentes: 'Appears in', corte: 'cut-off', oficial: 'official link',
    fuenteLiga: 'source page', nota: 'Not being on a list proves nothing, and being on one may have changed after the cut-off. Confirm at the official link before deciding.',
    error: 'Is it your company and something is wrong?', avisos: 'notices and corrections', sinDato: 'No data in the sources read',
    coincidencia: 'Row without an RFC. The name does not prove identity. No other rows are linked.', completa: 'Open the full company record',
  },
} as const;

export const Raya = () => <span aria-label="sin dato" className="text-obsidian">—</span>;
export const Inicial = ({ n }: { n: string }) => (
  <span aria-hidden className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-electrico text-[12px] font-semibold text-electrico">
    {(n.replace(/[^A-Za-zÁÉÍÓÚÑ0-9]/g, '')[0] || '·').toUpperCase()}
  </span>
);
export const Etiqueta = ({ t }: { t: string }) => (
  <span className="inline-block max-w-full break-words border border-obsidian px-1.5 py-[1px] align-middle text-[12px] leading-[18px]" title={t}>{t}</span>
);
export const FichaFuente = ({ s, metas }: { s: string; metas: Record<string, FuenteMeta> }) => (
  <span className="inline-block whitespace-nowrap border border-electrico px-1.5 py-[1px] align-middle font-mono text-[11px] leading-[18px] text-electrico" title={metas[s]?.nombre || s}>
    {corto(s, metas[s])}
  </span>
);

function Grupo({ k, titulo, opciones, activos, alternar, metas, lang }: {
  k: keyof Filtros; titulo: string; opciones: [string, number][]; activos: string[]; alternar: (k: keyof Filtros, v: string) => void;
  metas: Record<string, FuenteMeta>; lang: Lang;
}) {
  const [abierto, setAbierto] = useState(k === 'tema' || k === 'situacion' || activos.length > 0);
  const [filtro, setFiltro] = useState('');
  const etiqueta = (v: string) => (k === 'fuente' && metas[v] ? `${corto(v, metas[v])}` : v);
  const vis = filtro ? opciones.filter(([v]) => `${etiqueta(v)} ${metas[v]?.nombre || ''}`.toLowerCase().includes(filtro.toLowerCase())) : opciones;
  const id = `g-${k}`;
  return (
    <div className="border-b border-dotted border-electrico">
      <button type="button" aria-expanded={abierto} aria-controls={id} onClick={() => setAbierto(!abierto)}
        className="flex w-full items-center justify-between gap-2 py-3 text-left text-[14px] font-semibold">
        <span>{titulo}{activos.length > 0 && <span className="ml-2 bg-electrico px-1.5 font-mono text-[11px] text-white">{activos.length}</span>}</span>
        <span aria-hidden className="font-mono text-[14px]">{abierto ? '−' : '+'}</span>
      </button>
      {abierto && (
        <div id={id} className="pb-3">
          {opciones.length > 8 && (
            <input type="search" value={filtro} onChange={(e) => setFiltro(e.target.value)} placeholder={TX[lang].buscarCorto}
              aria-label={`${TX[lang].buscarEn} ${titulo}`} className="campo mb-2 h-8 w-full px-2 text-[13px]" />
          )}
          <ul className="max-h-[248px] overflow-y-auto pr-1">
            {vis.map(([v, n]) => (
              <li key={v}>
                <label className="flex cursor-pointer items-start gap-2 py-[5px] text-[13px] leading-[18px]" title={k === 'fuente' ? metas[v]?.nombre : v}>
                  <input type="checkbox" checked={activos.includes(v)} onChange={() => alternar(k, v)} className="mt-[2px] h-[14px] w-[14px] shrink-0 accent-[#1414E6]" />
                  <span className="min-w-0 flex-1 break-words">{etiqueta(v)}</span>
                  <span className="shrink-0 font-mono text-[12px]">{n >= 0 ? n.toLocaleString('es-MX') : null}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function PanelFiltros({ facetas, f, alternar, limpiar, metas, lang }: {
  facetas: Record<keyof Filtros, [string, number][]>; f: Filtros; alternar: (k: keyof Filtros, v: string) => void; limpiar: () => void;
  metas: Record<string, FuenteMeta>; lang: Lang;
}) {
  const t = TX[lang];
  const n = GRUPOS.reduce((s, { k }) => s + f[k].length, 0);
  return (
    <div>
      <div className="flex items-center justify-between border-b border-electrico pb-2">
        <p className="text-[14px] font-semibold">{t.filtros}{n > 0 && <span className="ml-2 font-mono text-[12px] font-normal">{t.activos(n)}</span>}</p>
        {n > 0 && <button type="button" onClick={limpiar} className="liga text-[13px]">{t.limpiar}</button>}
      </div>
      {GRUPOS.filter(({ k }) => facetas[k].length > 0).map(({ k }) => (
        <Grupo key={k} k={k} titulo={t.grupos[k]} opciones={facetas[k]} activos={f[k]} alternar={alternar} metas={metas} lang={lang} />
      ))}
    </div>
  );
}

export function Ficha({ e, metas, lang, cerrar }: { e: Empresa; metas: Record<string, FuenteMeta>; lang: Lang; cerrar: () => void }) {
  const t = TX[lang];
  return (
    <aside role="dialog" aria-modal="false" aria-labelledby="ficha-titulo"
      className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[460px] flex-col border-l-2 border-electrico bg-paper text-obsidian">
      <div className="flex items-start gap-3 border-b border-electrico p-4">
        <Inicial n={e.nombre} />
        <div className="min-w-0 flex-1">
          <p className="sello">{t.ficha}</p>
          <h2 id="ficha-titulo" className="break-words !font-sans text-[18px] !font-semibold !leading-tight !tracking-normal">{e.nombre}</h2>
          <p className="mt-1 font-mono text-[13px]">{t.rfc} {e.rfc || '—'}{e.estado ? ` · ${e.estado}` : ''}</p>
        </div>
        <button type="button" onClick={cerrar} aria-label={t.cerrar} className="h-8 w-8 shrink-0 border border-obsidian text-[16px] leading-none">✕</button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 text-[13px]">
        {e.situaciones.length > 0 && (
          <div className="mb-4">
            <p className="sello">{t.situacion}</p>
            <ul className="mt-1 flex flex-wrap gap-1">{e.situaciones.map((s) => <li key={s}><Etiqueta t={s} /></li>)}</ul>
          </div>
        )}
        {!e.rfc && <p className="mb-4">{t.coincidencia}</p>}
        <ul className="divide-y divide-dotted divide-electrico">
          {e.detalle.map((d, i) => {
            const m = metas[d.fuente];
            return (
              <li key={`${d.fuente}-${i}`} className="py-3" data-fuente={d.fuente}>
                <p className="font-semibold">{m?.institucion || d.fuente}</p>
                <p className="mt-0.5">
                  <a href={`/datos/fuentes/${d.fuente}`} className="liga">{m?.nombre || d.fuente}</a>
                </p>
                <p className="mt-0.5 font-mono text-[12px]">
                  {t.corte} {d.corte || m?.corte || '—'}
                  {ligaPublica(d.liga || m?.liga) && <> · <a href={d.liga || m?.liga} className="liga" target="_blank" rel="nofollow noopener noreferrer">{t.oficial}</a></>}
                </p>
                {d.campos.length > 0 && (
                  <dl className="mt-2 grid gap-x-3 gap-y-0.5 sm:grid-cols-[minmax(0,140px)_minmax(0,1fr)]">
                    {d.campos.map(([k, v]) => (
                      <div key={k} className="contents"><dt className="font-mono text-[11px]">{k}</dt><dd className="m-0 mb-1 break-words sm:mb-0">{v}</dd></div>
                    ))}
                  </dl>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="border-t border-electrico p-4 text-[12px] leading-[1.45]">
        {e.rfc && e.ficha === undefined && <p className="mb-2 text-[14px]"><a href={`/datos/empresa/${encodeURIComponent(e.rfc)}`} className="liga font-semibold">{t.completa} →</a></p>}
        <p>{t.nota}</p>
        <p className="mt-1">{t.error} <CorreoTexto correo="victor@omona.tech" /> · <a href="/datos/avisos" className="liga">{t.avisos}</a></p>
      </div>
    </aside>
  );
}

const celda = (raw: string) => {
  const v = /^[=+@\-\t\r]/.test(raw.trimStart()) ? `'${raw}` : raw;
  return (/[",\n;]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
};
/** CSV de lo marcado: un renglón por registro visible, con la institución, el corte y la liga oficial de cada dato. */
export function csvDe(lista: Empresa[], metas: Record<string, FuenteMeta>): string {
  const cab = ['razon_social', 'rfc', 'situacion_segun_fuente', 'estado', 'fuente', 'institucion', 'tabla', 'corte', 'liga_oficial'];
  const out = [cab.join(',')];
  for (const e of lista) {
    for (const d of e.detalle) {
      const m = metas[d.fuente];
      out.push([e.nombre, e.rfc || '', d.situacion ?? d.campos.find(([k]) => k === 'Situación')?.[1] ?? '', d.estado || '', d.fuente, m?.institucion || '', d.tabla, d.corte || m?.corte || '', d.liga || m?.liga || ''].map(celda).join(','));
    }
  }
  return '\uFEFF' + out.join('\r\n');
}
