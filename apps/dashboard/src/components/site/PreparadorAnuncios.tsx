'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import { BorradorAnuncios } from '@/components/site/BorradorAnuncios';
import type { LecturaArchivo } from '@/components/site/ResultadoAnuncios';
import { EN_PATH, ES_PATH, PRODUCTO, T, type Lang } from '@/components/site/agenteAnunciosTextos';
import { G, preparar, sello, type Borrador } from '@/lib/agenteAnuncios';
import { R, decodificar, dinero, juntar, leer, nombrePlataforma, textoError, type Junto } from '@/lib/informeAnuncios';
import muestra from '../../../data/agente-anuncios/muestra.json';

/**
 * p-022 «Agente de anuncios» · lo que tu agente te prepararía esta semana, en el navegador (0 tokens, el archivo no
 * sale de la computadora). Lee de 1 a R.max_archivos CSV con lib/informeAnuncios.ts (p-021) y arma el borrador con
 * lib/agenteAnuncios.ts según el giro. Las dos descargas (.csv de cambios y .txt de búsquedas) se generan aquí con Blob.
 * Al dar el primer resultado manda UN «uso» por carga de página a /api/interes; ?prueba=1 no lo manda.
 * El resumen de la última lectura vive en un almacén del módulo y FormularioAgenteAnuncios lo manda en `extra`.
 * Molde: LectorAnuncios.tsx (p-021).
 */

// ── «uso»: una sola vez por carga ──
let usoContado = false;
function contarUso(ruta: string): void {
  if (usoContado || typeof window === 'undefined') return;
  usoContado = true;
  if (new URLSearchParams(window.location.search).has('prueba')) return;
  fetch('/api/interes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tipo: 'uso', producto: PRODUCTO, ruta }),
  }).catch(() => {});
}

// ── resumen compartido con el formulario ──
type Resumen = { plataformas_leidas: string; gasto_total: string; sin_resultado: string; cambios_preparados: string };
let resumen: Resumen | null = null;
const oyentes = new Set<() => void>();
function ponerResumen(r: Resumen | null) {
  resumen = r;
  oyentes.forEach((f) => f());
}
function suscribir(f: () => void) {
  oyentes.add(f);
  return () => {
    oyentes.delete(f);
  };
}

function resumir(lecturas: LecturaArchivo[], junto: Junto, b: Borrador): Resumen | null {
  const oks = lecturas.flatMap((x) => (x.lectura.ok ? [x.lectura] : []));
  const m = junto.por_moneda[0];
  if (!oks.length || !m) return null;
  return {
    plataformas_leidas: [...new Set(oks.map((l) => l.plataforma))].join(','),
    gasto_total: dinero(m.gasto, m.moneda),
    sin_resultado: m.gasto_sin_resultado === null ? 'sin_medir' : dinero(m.gasto_sin_resultado, m.moneda),
    cambios_preparados: String(b.cambios.length),
  };
}

// ── descargas generadas en el navegador ──
const celda = (v: string) => (/[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);

function csvCambios(b: Borrador, lang: Lang): string {
  const cols = ['orden', 'tipo', 'plataforma', 'nombre', 'monto', 'moneda', 'que_hacer', 'estado'];
  const filas = b.cambios.map((c) =>
    [
      String(c.orden),
      c.tipo,
      c.plataforma ? nombrePlataforma(c.plataforma, lang) : '',
      c.nombre,
      c.monto === null ? '' : c.monto.toFixed(2),
      c.moneda || '',
      c[lang],
      sello(lang),
    ]
      .map(celda)
      .join(','),
  );
  // BOM para que Excel abra bien los acentos.
  return String.fromCharCode(0xfeff) + [cols.join(','), ...filas].join('\r\n') + '\r\n';
}

function txtNegativas(b: Borrador): string {
  return b.cambios
    .filter((c) => c.tipo === 'negativas' && c.lista)
    .flatMap((c) => [...c.lista!.es, ...c.lista!.en])
    .join('\n');
}

function bajar(nombre: string, contenido: string, tipo: string) {
  const url = URL.createObjectURL(new Blob([contenido], { type: tipo }));
  const a = document.createElement('a');
  a.href = url;
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const selCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian';

export function PreparadorAnuncios({ lang }: { lang: Lang }) {
  const t = T[lang];
  const ruta = lang === 'en' ? EN_PATH : ES_PATH;
  const [lecturas, setLecturas] = useState<LecturaArchivo[] | null>(null);
  const [giro, setGiro] = useState('otro');
  const [leyendo, setLeyendo] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const caja = useRef<HTMLDivElement>(null);

  const junto = useMemo(() => (lecturas ? juntar(lecturas.map((x) => x.lectura)) : null), [lecturas]);
  const borrador = useMemo(() => (lecturas ? preparar(lecturas.map((x) => x.lectura), giro) : null), [lecturas, giro]);

  useEffect(() => {
    if (lecturas && junto && borrador) ponerResumen(resumir(lecturas, junto, borrador));
  }, [lecturas, junto, borrador]);

  useEffect(() => {
    if (lecturas && caja.current) caja.current.focus();
  }, [lecturas]);

  function mostrar(ls: LecturaArchivo[]) {
    setLecturas(ls);
    contarUso(ruta);
  }

  async function elegir(files: FileList | null) {
    if (!files || !files.length) return;
    setLeyendo(true);
    const ls: LecturaArchivo[] = [];
    for (const f of Array.from(files).slice(0, R.max_archivos)) {
      if (f.size > R.max_bytes) {
        ls.push({ archivo: f.name, lectura: { ok: false, error: 'grande', columnas: [] } });
        continue;
      }
      try {
        const buf = await f.arrayBuffer();
        ls.push({ archivo: f.name, lectura: leer(decodificar(new Uint8Array(buf))) });
      } catch {
        ls.push({ archivo: f.name, lectura: { ok: false, error: 'formato', columnas: [] } });
      }
    }
    setLeyendo(false);
    mostrar(ls);
  }

  function probar() {
    setGiro(muestra.giro);
    mostrar(muestra.archivos.map((a) => ({ archivo: a.archivo, lectura: leer(a.texto) })));
  }

  function limpiar() {
    setLecturas(null);
    ponerResumen(null);
    if (input.current) input.current.value = '';
    input.current?.focus();
  }

  const m = junto?.por_moneda[0];
  const errores = lecturas?.filter((x) => !x.lectura.ok) || [];
  const negativas = borrador ? txtNegativas(borrador) : '';

  return (
    <div>
      <form onSubmit={(e) => e.preventDefault()} className="grid gap-4 border-y border-hair bg-white px-4 py-5 sm:px-5">
        <label className="block text-base font-semibold text-obsidian">
          {t.elegir}
          <input
            ref={input}
            type="file"
            multiple
            accept=".csv,.tsv,.txt,text/csv"
            onChange={(e) => elegir(e.currentTarget.files)}
            className="mt-1.5 block w-full text-base font-normal text-obsidian file:mr-4 file:min-h-[44px] file:cursor-pointer file:rounded-[6px] file:border-0 file:bg-obsidian file:px-[18px] file:font-semibold file:text-white"
          />
        </label>
        <label className="block text-base font-semibold text-obsidian">
          {t.giro}
          <select name="giro" value={giro} onChange={(e) => setGiro(e.target.value)} className={selCls}>
            {G.giros.map((g) => (
              <option key={g.id} value={g.id}>
                {g[lang]}
              </option>
            ))}
          </select>
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="btn-ghost" onClick={probar} disabled={leyendo}>
            {t.probar}
          </button>
          {lecturas && (
            <button type="button" className="liga text-base" onClick={limpiar}>
              {t.otraVez}
            </button>
          )}
          {leyendo && (
            <p role="status" className="text-base text-obsidian">
              {t.leyendo}
            </p>
          )}
        </div>
      </form>

      {lecturas && junto && borrador && (
        <div
          ref={caja}
          tabIndex={-1}
          aria-live="polite"
          className="mt-8 grid gap-6 outline-none"
          data-resultado=""
          data-gasto={m ? String(m.gasto) : '0'}
          data-cambios={String(borrador.cambios.length)}
        >
          <h3 className="text-sub font-semibold text-obsidian">{t.resTitulo}</h3>
          {errores.length > 0 && (
            <ul className="grid gap-1">
              {errores.map((x) => (
                <li key={x.archivo} className="text-base leading-[1.5] text-obsidian">
                  <span className="font-semibold">{x.archivo}</span>: × {x.lectura.ok ? '' : textoError(x.lectura.error, lang)}
                </li>
              ))}
            </ul>
          )}
          {junto.por_moneda.map((x) => (
            <p key={x.moneda || '-'} className="text-body leading-[1.5] text-obsidian tabular-nums">
              {t.gastaste(dinero(x.gasto, x.moneda))}{' '}
              {x.gasto_sin_resultado === null ? t.sinMedir : t.sinResultado(dinero(x.gasto_sin_resultado, x.moneda))}
            </p>
          ))}
          <BorradorAnuncios borrador={borrador} lang={lang} />
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="btn-fill"
              onClick={() => bajar(lang === 'en' ? 'ad-changes.csv' : 'cambios-anuncios.csv', csvCambios(borrador, lang), 'text/csv;charset=utf-8')}
            >
              {t.bajarCambios}
            </button>
            {negativas && (
              <button
                type="button"
                className="btn-ghost"
                onClick={() => bajar(lang === 'en' ? 'searches-to-block.txt' : 'busquedas-para-bloquear.txt', `${negativas}\n`, 'text/plain;charset=utf-8')}
              >
                {t.bajarNegativas}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const OPCIONES = {
  plataformas: ['google', 'meta', 'tiktok', 'google_meta', 'las_tres'],
  gasto: ['menos_500', '500_2000', '2000_10000', 'mas_10000', 'pesos'],
  quien: ['yo', 'agencia', 'equipo', 'nadie'],
  idioma: { es: ['es', 'en', 'ambos'], en: ['en', 'es', 'ambos'] },
};
const ops = (vs: string[], ls: readonly string[]) => vs.map((v, i) => ({ v, l: ls[i] }));

/** Solicitud del agente (#pedir). Si la herramienta ya leyó archivos, su resumen viaja en `extra`. */
export function FormularioAgenteAnuncios({ lang }: { lang: Lang }) {
  const t = T[lang];
  const c = t.campos;
  const r = useSyncExternalStore(suscribir, () => resumen, () => null);
  // Tope del Worker: 20 campos. 7 del formulario + casilla + 4 del resumen + correo + idioma_pagina = 14.
  const campos = useMemo<Campo[]>(
    () => [
      { name: 'negocio', label: c.negocio, tipo: 'texto', requerido: true },
      { name: 'giro', label: c.giro, tipo: 'opcion', opciones: G.giros.map((g) => ({ v: g.id, l: g[lang] })) },
      { name: 'plataformas', label: c.plataformas, tipo: 'opcion', opciones: ops(OPCIONES.plataformas, c.plataformasOp) },
      { name: 'gasto', label: c.gasto, tipo: 'opcion', opciones: ops(OPCIONES.gasto, c.gastoOp) },
      { name: 'quien', label: c.quien, tipo: 'opcion', opciones: ops(OPCIONES.quien, c.quienOp) },
      { name: 'idioma', label: c.idioma, tipo: 'opcion', opciones: ops(OPCIONES.idioma[lang], c.idiomaOp) },
      { name: 'web', label: c.web, tipo: 'texto' },
    ],
    [c, lang],
  );
  return (
    <FormularioInteres
      lang={lang}
      producto={PRODUCTO}
      ruta={lang === 'en' ? EN_PATH : ES_PATH}
      campos={campos}
      boton={t.boton}
      casilla={{ name: 'autorizacion', label: t.casilla, error: t.casillaError }}
      extra={r || undefined}
    />
  );
}
