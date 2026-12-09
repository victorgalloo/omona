'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import { ResultadoAnuncios, type LecturaArchivo } from '@/components/site/ResultadoAnuncios';
import { EN_PATH, ES_PATH, PRODUCTO, T, type Lang } from '@/components/site/informeAnunciosTextos';
import { R, decodificar, dinero, juntar, leer, type Junto } from '@/lib/informeAnuncios';
import muestra from '../../../data/informe-anuncios/muestra.json';

/**
 * p-021 «Informe de tus anuncios» · lector en el navegador (0 tokens, el archivo no sale de la computadora).
 * Lee de 1 a R.max_archivos CSV con lib/informeAnuncios.ts y pinta ResultadoAnuncios (el mismo bloque de la muestra).
 * Al dar el primer resultado manda UN «uso» por carga de página a /api/interes; ?prueba=1 no lo manda.
 * El resumen de la última lectura vive en un almacén del módulo: FormularioAnuncios (sección #pedir, más abajo en la
 * página) lo lee y lo manda en `extra`. Molde: DiagnosticoResenaYelp.tsx + lib/usoYelp.ts (p-014).
 */

// ── «uso»: una sola vez por carga ──
let usoEnviado = false;
function contarUso(ruta: string): void {
  if (usoEnviado || typeof window === 'undefined') return;
  usoEnviado = true;
  if (new URLSearchParams(window.location.search).has('prueba')) return;
  fetch('/api/interes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tipo: 'uso', producto: PRODUCTO, ruta }),
  }).catch(() => {});
}

// ── resumen compartido con el formulario ──
type Resumen = { plataformas_leidas: string; gasto_total: string; sin_resultado: string; de_cada_100: string };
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

function resumir(lecturas: LecturaArchivo[], junto: Junto): Resumen | null {
  const oks = lecturas.flatMap((x) => (x.lectura.ok ? [x.lectura] : []));
  const m = junto.por_moneda[0];
  if (!oks.length || !m) return null;
  return {
    plataformas_leidas: [...new Set(oks.map((l) => l.plataforma))].join(','),
    gasto_total: dinero(m.gasto, m.moneda),
    sin_resultado: m.gasto_sin_resultado === null ? 'sin_medir' : dinero(m.gasto_sin_resultado, m.moneda),
    de_cada_100: m.sin_resultado_de_cada_100 === null ? '' : String(m.sin_resultado_de_cada_100),
  };
}

type Hecho = { lecturas: LecturaArchivo[]; junto: Junto };

export function LectorAnuncios({ lang }: { lang: Lang }) {
  const t = T[lang];
  const ruta = lang === 'en' ? EN_PATH : ES_PATH;
  const [hecho, setHecho] = useState<Hecho | null>(null);
  const [leyendo, setLeyendo] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const caja = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hecho && caja.current) caja.current.focus();
  }, [hecho]);

  function mostrar(lecturas: LecturaArchivo[]) {
    const junto = juntar(lecturas.map((x) => x.lectura));
    setHecho({ lecturas, junto });
    ponerResumen(resumir(lecturas, junto));
    contarUso(ruta);
  }

  async function elegir(files: FileList | null) {
    if (!files || !files.length) return;
    setLeyendo(true);
    const lecturas: LecturaArchivo[] = [];
    for (const f of Array.from(files).slice(0, R.max_archivos)) {
      if (f.size > R.max_bytes) {
        lecturas.push({ archivo: f.name, lectura: { ok: false, error: 'grande', columnas: [] } });
        continue;
      }
      try {
        const buf = await f.arrayBuffer();
        lecturas.push({ archivo: f.name, lectura: leer(decodificar(new Uint8Array(buf))) });
      } catch {
        lecturas.push({ archivo: f.name, lectura: { ok: false, error: 'formato', columnas: [] } });
      }
    }
    setLeyendo(false);
    mostrar(lecturas);
  }

  function probar() {
    mostrar(muestra.archivos.map((a) => ({ archivo: a.archivo, lectura: leer(a.texto) })));
  }

  function limpiar() {
    setHecho(null);
    ponerResumen(null);
    if (input.current) input.current.value = '';
    input.current?.focus();
  }

  const m = hecho?.junto.por_moneda[0];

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
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="btn-ghost" onClick={probar} disabled={leyendo}>
            {t.probar}
          </button>
          {hecho && (
            <button type="button" className="liga text-base" onClick={limpiar}>
              {t.res.otraVez}
            </button>
          )}
          {leyendo && (
            <p role="status" className="text-base text-obsidian">
              {t.leyendo}
            </p>
          )}
        </div>
      </form>

      {hecho && (
        <div
          ref={caja}
          tabIndex={-1}
          aria-live="polite"
          className="mt-8 outline-none"
          data-resultado=""
          data-gasto={m ? String(m.gasto) : '0'}
          data-sin={m ? (m.gasto_sin_resultado === null ? 'sin_medir' : String(m.gasto_sin_resultado)) : 'sin_medir'}
          data-errores={String(hecho.lecturas.filter((x) => !x.lectura.ok).length)}
        >
          <ResultadoAnuncios lecturas={hecho.lecturas} junto={hecho.junto} lang={lang} />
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

/** Solicitud del informe (#pedir). Si la herramienta ya leyó archivos, su resumen viaja en `extra`. */
export function FormularioAnuncios({ lang }: { lang: Lang }) {
  const t = T[lang];
  const c = t.campos;
  const r = useSyncExternalStore(suscribir, () => resumen, () => null);
  // Tope del Worker: 20 campos. 6 del formulario + 4 del resumen + correo + idioma_pagina = 12.
  const campos = useMemo<Campo[]>(
    () => [
      { name: 'negocio', label: c.negocio, tipo: 'texto', requerido: true },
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
      extra={r || undefined}
    />
  );
}
