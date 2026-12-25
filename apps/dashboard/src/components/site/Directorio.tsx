'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ligaPublica, rfcValido, excluido } from '@/lib/datosMxIdentidad';
import type { Empresa, Estado, Filtros, Orden, FuenteMeta } from '@/lib/datosMxModelo';

import { GRUPOS, VACIO, limpiarQ, corto } from '@/lib/datosMxModelo';
import { validaConsulta } from '@/lib/datosMxIdentidad';
import {
  buscarRfc,
  rfcEn,
  validar as validarCon,
  type EmpresaRfc,
  type PorRfc,
  type Registro,
} from '@/lib/datosMxPorRfc';
import { Etiqueta, FichaFuente, Inicial, PanelFiltros, Raya, TX } from './DatosBuscadorPartes';

type Cobertura = {
  parcial?: boolean;
  empresas: number;
  registros: number;
  fuentes: number;
  actualizado_al: string;
};
type Pagina = {
  nota?: string;
  empresas: Registro[];
  total: number;
  parcial: boolean;
  cobertura: Cobertura;
  facetas: Record<string, string[]>;
};
const numero = (n: number) => n.toLocaleString('es-MX');
const unicos = (a: (string | undefined)[]) => Array.from(new Set(a.filter((v): v is string => !!v)));
async function leer<T>(ruta: string): Promise<T> {
  const r = await fetch('/datos/v1/' + ruta, {
    cache: 'no-store',
    credentials: 'omit',
    redirect: 'error',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) throw Error();
  return r.json();
}
const validar = (e: Registro) => validarCon(e, excluido);
function fila(e: Registro): Empresa {
  const h = validar(e).hechos;
  const estados = unicos(h.map((x) => x.estado));
  return {
    id: e.rfc,
    rfc: e.rfc,
    nombre: e.nombre,
    ficha: false,
    detalle: [],
    situaciones: unicos(h.map((x) => x.situacion)),
    estado: estados.join(', ') || null,
    fuentes: unicos(h.map((x) => x.fuente)),
    temas: unicos(h.map((x) => x.tema)),
    anios: unicos(h.map((x) => (x.anio ? String(x.anio) : undefined))).map(Number),
    corte: h
      .map((x) => x.actualizado_al)
      .sort()
      .reverse()[0],
    registros: h.reduce((n, x) => n + x.registros, 0),
  };
}
function Ventana({ rfc, cerrar, children }: { rfc: string; cerrar: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dlg = ref.current!;
    dlg.showModal();
    return () => dlg.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label="Ficha de empresa"
      onCancel={cerrar}
      data-private=""
      className="m-auto max-h-[90dvh] w-[min(94vw,680px)] overflow-y-auto border border-electrico bg-white text-black backdrop:bg-black/50 [overflow-wrap:anywhere]"
    >
      <div className="sticky top-0 flex items-center justify-between gap-2 border-b border-electrico bg-white p-4">
        <button className="liga" onClick={cerrar}>
          ← Volver
        </button>
        <span className="font-mono">{rfc}</span>
      </div>
      <div className="p-5" aria-live="polite">
        {children}
      </div>
    </dialog>
  );
}
export function Detalle({ rfc, cerrar }: { rfc: string; cerrar: () => void }) {
  const [dato, setDato] = useState<Registro | null>(null);
  const [error, setError] = useState(false);
  const [intento, repetir] = useState(0);
  useEffect(() => {
    let vivo = true;
    setError(false);
    leer<Registro>('empresa?rfc=' + encodeURIComponent(rfc))
      .then((e) => {
        if (e.rfc !== rfc) throw Error();
        if (vivo) setDato(validar(e));
      })
      .catch(() => {
        if (vivo) setError(true);
      });
    return () => {
      vivo = false;
    };
  }, [rfc, intento]);
  return (
    <Ventana rfc={rfc} cerrar={cerrar}>
      {error ? (
        <p>
          No se pudo consultar la ficha.{' '}
          <button className="liga" onClick={() => repetir(intento + 1)}>
            Reintentar
          </button>
        </p>
      ) : !dato ? (
        'Consultando…'
      ) : (
        <>
          <h2 className="text-2xl font-bold">{dato.nombre}</h2>
          <p>{dato.nota}</p>
          {dato.parcial && <p>Ficha parcial</p>}
          {dato.hechos.map((h, i) => (
            <article className="mt-5 border-t border-electrico pt-4" key={i}>
              <h3 className="font-bold">
                {h.tema} · {h.institucion}
              </h3>
              <p>{[h.situacion, h.estado, h.anio].filter(Boolean).join(' · ')}</p>
              {h.lei && <p>LEI: {h.lei}</p>}
              {h.fecha_inicial && <p>Fecha inicial del registro: {h.fecha_inicial}. No acredita vigencia.</p>}
              <p>
                Registros: {numero(h.registros)} · Corte: {h.actualizado_al}
              </p>
              <p>
                Fuente:{' '}
                {ligaPublica(h.url) ? (
                  <a className="liga" href={h.url} target="_blank" rel="noreferrer">
                    {h.fuente} ↗
                  </a>
                ) : (
                  h.fuente
                )}
              </p>
              <p>
                Licencia:{' '}
                {ligaPublica(h.licencia_url) ? (
                  <a className="liga" target="_blank" rel="noreferrer" href={h.licencia_url}>
                    {h.licencia}
                  </a>
                ) : (
                  h.licencia
                )}
              </p>
            </article>
          ))}
        </>
      )}
    </Ventana>
  );
}
const Cita = ({ url, children }: { url?: string; children: string }) =>
  ligaPublica(url) ? (
    <a className="liga" href={url} target="_blank" rel="noreferrer">
      {children}
    </a>
  ) : (
    <>{children}</>
  );
const PARTE = { padrones: 'el buscador de padrones', directorio: 'el directorio de empresas' };
function Falta({ falta, repetir }: { falta: PorRfc['falta']; repetir: () => void }) {
  return (
    <p className="mt-2" role="alert">
      Falta una parte: no se pudo consultar {falta.map((x) => PARTE[x]).join(' ni ')}.{' '}
      <button type="button" className="liga" onClick={repetir}>
        Reintentar
      </button>
    </p>
  );
}
/** Lo que juntó la búsqueda por RFC. La publicación y lo que consta a favor se ven igual: mismas palabras de la API, mismo estilo. */
function FichaRfc({
  e,
  falta,
  repetir,
  cerrar,
}: {
  e: EmpresaRfc;
  falta: PorRfc['falta'];
  repetir: () => void;
  cerrar: () => void;
}) {
  return (
    <Ventana rfc={e.rfc} cerrar={cerrar}>
      <h2 className="text-2xl font-bold">{e.nombre}</h2>
      {e.avisoNombre && <p>{e.avisoNombre}</p>}
      {e.otros.length > 0 && <p>También publicada como: {e.otros.join(' · ')}</p>}
      {falta.length > 0 && <Falta falta={falta} repetir={repetir} />}
      {e.aFavor.length > 0 && (
        <section className="mt-5 border-t border-electrico pt-4" data-a-favor="">
          <h3 className="font-bold">Consta a favor</h3>
          <ul>
            {e.aFavor.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      )}
      {e.avisos.map((x) => (
        <p className="mt-4" key={x}>
          {x}
        </p>
      ))}
      {e.datos.map((d, i) => (
        <article className="mt-5 border-t border-electrico pt-4" key={i} data-dato="">
          <h3 className="font-bold">
            {d.titulo} · {d.institucion}
          </h3>
          {d.situacion && (
            <p className="mt-1">
              <Etiqueta t={d.situacion} />
            </p>
          )}
          {d.aclaracion && <p className="mt-1">{d.aclaracion}</p>}
          {d.significado && <p className="mt-1">{d.significado}</p>}
          <dl className="mt-2 grid gap-x-3 gap-y-0.5 sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)]">
            {d.campos.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="font-mono text-[14px]">{k}</dt>
                <dd className="m-0 mb-1 sm:mb-0">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2">
            Corte: {d.corte} · Fuente:{' '}
            <Cita url={d.url}>{(d.fuente === d.titulo ? 'liga oficial' : d.fuente) + ' ↗'}</Cita>
          </p>
          <p>
            Licencia: <Cita url={d.licencia_url}>{d.licencia}</Cita>
          </p>
        </article>
      ))}
      <p className="mt-5 border-t border-electrico pt-4">{e.nota}</p>
      <p className="mt-2">
        {tx.error}{' '}
        <a className="liga" href="/datos/avisos">
          {tx.avisos}
        </a>
      </p>
    </Ventana>
  );
}
const u = {
  campo: 'Empresa, negocio o RFC',
  buscar: 'Buscar',
  de: 'de',
  empresas: 'empresas',
  cols: {
    nombre: 'Empresa',
    rfc: 'RFC',
    situacion: 'Situación',
    estado: 'Estado',
    fuentes: 'Fuentes',
    registros: 'Registros',
    corte: 'Último corte',
  },
  marcar: 'Marcar todas las de esta página',
  marcadas: (n: number) => `Selección: ${n}`,
  quitar: 'Quitar marcas',
  por: 'Por página',
  ant: '← Anterior',
  sig: 'Siguiente →',
  pagina: (p: number, n: number) => `Página ${p} de ${n}`,
  filtrosN: (n: number) => `Filtros (${n})`,
  quitarFiltro: 'Quitar filtro',
};
const tx = TX.es,
  lang = 'es',
  metas: Record<string, FuenteMeta> = Object.create(null);
const clave = (k: keyof Filtros) => (k === 'fuente' ? 'institucion' : k);
const COLS: Orden['col'][] = ['nombre', 'rfc', 'situacion', 'estado', 'fuentes', 'registros', 'corte'];

function Esqueleto() {
  return (
    <tbody aria-hidden>
      {Array.from({ length: 8 }, (_, i) => (
        <tr key={i} className="h-11 border-b border-dotted border-electrico">
          {Array.from({ length: 8 }, (_, j) => (
            <td key={j} className="px-3">
              <span className="block h-3 w-full max-w-[160px] motion-safe:animate-pulse border border-dashed border-electrico" />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
}

/** La búsqueda nueva no se escribe en el historial: se quita la de la liga con que se abrió. */
function quitarQ() {
  if (new URLSearchParams(window.location.search).has('q'))
    window.history.replaceState(window.history.state, '', window.location.pathname + window.location.hash);
}

export function Directorio({ alBuscar, otros }: { alBuscar: (q: string) => void; otros: number | null }) {
  const [est, setEst] = useState<Estado>({ q: '', pagina: 1, por: 25, f: VACIO, orden: null });
  const [texto, setTexto] = useState('');
  const [datos, setDatos] = useState<Pagina | null>(null);
  const [cargando, setCargando] = useState(true);
  const [fallo, setFallo] = useState(false);
  const [aviso, setAviso] = useState('');
  const [marcadas, setMarcadas] = useState<Set<string>>(new Set());
  const [abierta, setAbierta] = useState<string | null>(null);
  const [verFiltros, setVerFiltros] = useState(true);
  const [cajon, setCajon] = useState(false);
  const inicio = useRef<HTMLDivElement>(null);
  const [porRfc, setPorRfc] = useState<PorRfc | null>(null);
  const conteo = useRef<HTMLParagraphElement>(null);
  const buscar = (q: string) => {
    const r = rfcEn(q),
      rfc = r && typeof r === 'object' ? r.rfc : '';
    const rechazo = typeof r === 'string' ? r : !rfc && q.trim() && validaConsulta(q);
    setAviso(
      rechazo === 'persona'
        ? 'Ese RFC es de una persona. No buscamos personas.'
        : rechazo === 'mal'
          ? 'Ese RFC no pasa la revisión: comprueba la fecha y el último carácter.'
          : rechazo
            ? 'Para empresas, usa una sola palabra, la razón social con su tipo de sociedad o un RFC de 12 caracteres. Los establecimientos y negocios se buscan más abajo.'
            : '',
    );
    // Un RFC solo identifica empresas; los negocios del INEGI se buscan por nombre.
    alBuscar(r ? '' : q.trim());
    if (rechazo) return;
    setMarcadas(new Set());
    setEst({ ...est, q: rfc || limpiarQ(q), f: VACIO, pagina: 1 });
  };
  useEffect(() => {
    let vivo = true;
    const { pagina, por, orden, f, q } = est;
    const p = new URLSearchParams({ q, offset: String((pagina - 1) * por), limite: String(por) });
    for (const { k } of GRUPOS) if (f[k].length) p.set(clave(k), f[k][0]);
    if (orden) {
      p.set('orden', orden.col === 'corte' ? 'actualizado_al' : orden.col);
      p.set('dir', orden.dir);
    }
    setCargando(true);
    setFallo(false);
    if (rfcValido(q)) {
      // Por RFC se consultan las dos rutas y se abre la ficha: a lo más hay una empresa.
      buscarRfc(q, leer).then((x) => {
        if (!vivo) return;
        setPorRfc(x);
        setFallo(x.falta.length > 1 && !x.empresa);
        setCargando(false);
        setAbierta(x.empresa ? q : null);
      });
      return () => {
        vivo = false;
      };
    }
    leer<Pagina>('buscar?' + p)
      .then((x) => {
        if (!vivo) return;
        x.empresas.forEach(validar);
        if (
          !x.facetas ||
          !x.cobertura ||
          !Number.isSafeInteger(x.total) ||
          (!x.parcial && x.total > 0 && !x.empresas.length)
        )
          throw Error();
        setDatos(x);
      })
      .catch(() => {
        if (vivo) setFallo(true);
      })
      .finally(() => {
        if (vivo) setCargando(false);
      });
    return () => {
      vivo = false;
    };
  }, [est]);
  useEffect(() => {
    // Una liga compartida (/datos?q=…) abre con la búsqueda hecha. Un RFC de persona ni se escribe ni se queda en la dirección.
    const q = limpiarQ(new URLSearchParams(window.location.search).get('q') || '').slice(0, 80);
    if (!q) return;
    if (rfcEn(q) === 'persona') quitarQ();
    else setTexto(q);
    buscar(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) =>
      document.documentElement.toggleAttribute('data-datos-tabla', e.isIntersecting),
    );
    if (inicio.current) observer.observe(inicio.current);
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCajon(false);
    };
    window.addEventListener('keydown', escape);
    return () => {
      observer.disconnect();
      document.documentElement.removeAttribute('data-datos-tabla');
      window.removeEventListener('keydown', escape);
    };
  }, []);
  const fac = {} as Record<keyof Filtros, [string, number][]>;
  for (const { k } of GRUPOS)
    fac[k] = unicos([...(datos?.facetas[clave(k)] || []).map(String), ...est.f[k]]).map((v) => [v, -1]);
  const filtrosUI = (
    <PanelFiltros facetas={fac} f={est.f} alternar={alternar} limpiar={limpiar} metas={metas} lang={lang} />
  );
  const enRfc = rfcValido(est.q),
    hallado = enRfc && porRfc?.rfc === est.q ? porRfc : null,
    falta = (!cargando && !fallo && hallado?.falta) || [];
  const vista =
    fallo || cargando
      ? []
      : enRfc
        ? hallado?.empresa
          ? [hallado.empresa.fila]
          : []
        : datos?.empresas.map(fila) || [];
  const total = enRfc ? vista.length : datos?.total || 0,
    pag = est.pagina,
    paginas = Math.max(1, Math.ceil(total / est.por));
  const nFiltros = GRUPOS.filter(({ k }) => est.f[k].length).length;
  const cob = hallado ? hallado.buscar?.cobertura : datos?.cobertura,
    dir = hallado?.directorio;
  const vacio = fallo ? null : enRfc ? (
    falta.length ? (
      'En la parte que sí contestó, ese RFC no aparece. La consulta quedó incompleta.'
    ) : (
      `El RFC ${est.q} no aparece en las fuentes incluidas. No prueba que la empresa no exista.`
    )
  ) : datos?.parcial ? (
    'Sin filas recuperadas. Consulta incompleta.'
  ) : nFiltros ? (
    <button className="liga" onClick={limpiar}>
      Sin coincidencias. Quitar filtros
    </button>
  ) : (
    'Sin coincidencias en el directorio. Prueba otro nombre o RFC.'
  );
  function cerrarRfc() {
    setAbierta(null);
    // La ficha se abrió sola: al cerrarla, el foco pasa al resultado y no se pierde.
    setTimeout(() => conteo.current?.focus({ preventScroll: true }));
  }
  function alternar(k: keyof Filtros, v: string) {
    setMarcadas(new Set());
    setEst((e) => ({ ...e, pagina: 1, f: { ...e.f, [k]: e.f[k].includes(v) ? [] : [v] } }));
  }
  function limpiar() {
    setMarcadas(new Set());
    setEst((e) => ({ ...e, pagina: 1, f: VACIO }));
  }
  function ordenarPor(col: Orden['col']) {
    setEst((e) => ({
      ...e,
      pagina: 1,
      orden: {
        col,
        dir:
          e.orden?.col === col
            ? e.orden.dir === 'asc'
              ? 'desc'
              : 'asc'
            : ['corte', 'fuentes', 'registros'].includes(col)
              ? 'desc'
              : 'asc',
      },
    }));
  }
  function avanzar(pagina: number) {
    setEst({ ...est, pagina });
    inicio.current?.scrollIntoView();
  }
  const marcar = (id: string) =>
    setMarcadas((m) => {
      const n = new Set(m);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  const todasPag = vista.length > 0 && vista.every((e) => marcadas.has(e.id));
  const marcarPag = () =>
    setMarcadas((m) => {
      const n = new Set(m);
      vista.forEach((e) => (todasPag ? n.delete(e.id) : n.add(e.id)));
      return n;
    });
  return (
    <div className="text-obsidian ph-no-capture" ref={inicio} data-buscador data-ph-no-capture="" data-private="">
      <style>{'html[data-datos-tabla] a.fixed[data-evento=whatsapp]{display:none!important}'}</style>
      <form
        role="search"
        onSubmit={(ev) => {
          ev.preventDefault();
          quitarQ();
          buscar(texto);
        }}
        className="flex max-w-[860px] gap-2"
      >
        <label htmlFor="q" className="sr-only">
          {u.campo}
        </label>
        <input
          id="q"
          aria-describedby="consulta-limite"
          type="search"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder={u.campo}
          maxLength={80}
          autoComplete="off"
          spellCheck={false}
          className="campo h-12 min-w-0 flex-1 px-4 text-[17px]"
        />
        <button type="submit" disabled={cargando} className="btn-fill h-12 shrink-0 px-3 sm:px-6">
          {u.buscar}
        </button>
      </form>
      <p id="consulta-limite" className="mt-2 max-w-[90ch] text-[14px]">
        No escribas datos personales.{' '}
        <a href="#mapa-mx" className="liga">
          Consultar el mapa por estado y giro ↓
        </a>
      </p>
      {aviso && <p role="alert">{aviso}</p>}
      {otros !== null && otros > 0 && (
        <p className="mt-2" role="status">
          <a href="#negocios" className="liga">
            {numero(otros)}{' '}
            {otros === 1 ? 'establecimiento o negocio coincide' : 'establecimientos y negocios coinciden'} ↓
          </a>
        </p>
      )}
      {fallo && (
        <p role="alert">
          No se pudo consultar el directorio.{' '}
          <button className="liga" onClick={() => setEst({ ...est })}>
            Reintentar
          </button>
        </p>
      )}
      {falta.length > 0 && <Falta falta={falta} repetir={() => setEst({ ...est })} />}
      {dir && (
        <p className="mt-2 text-sm" data-cobertura-rfc="">
          Cobertura{dir.cobertura.parcial ? ' parcial' : ''}: {numero(dir.cobertura.empresas)} empresas por RFC
          {dir.cobertura.listas_sat && <> · Listas del SAT con corte {dir.cobertura.listas_sat.corte}</>}
        </p>
      )}
      {!fallo && !dir && cob && (
        <p className="mt-2 text-sm">
          Cobertura{cob.parcial ? ' parcial' : ''}: {numero(cob.empresas)} empresas · {numero(cob.registros)}{' '}
          registros · {numero(cob.fuentes)} {cob.fuentes === 1 ? 'fuente' : 'fuentes'} · Último corte:{' '}
          {cob.actualizado_al}
        </p>
      )}
      {dir?.nota && (
        <details className="text-sm">
          <summary className="cursor-pointer text-electrico">Qué prueba y qué no prueba esta búsqueda</summary>
          {dir.nota}
        </details>
      )}
      {!dir && datos?.nota && (
        <details className="text-sm">
          <summary className="cursor-pointer text-electrico">Qué significan la situación y el año</summary>
          {datos.nota}
        </details>
      )}
      {!aviso && (!fallo || nFiltros > 0) && (
        <div className="mt-5" data-resultados={vista.length}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-electrico pb-2 text-[14px]">
            {!enRfc && (
              <button
                type="button"
                onClick={() =>
                  window.matchMedia('(max-width: 1023px)').matches ? setCajon(true) : setVerFiltros(!verFiltros)
                }
                className="border border-electrico px-3 py-1 font-mono text-[14px] uppercase tracking-[0.06em] text-electrico"
              >
                <span className="lg:hidden">{u.filtrosN(nFiltros)}</span>
                <span className="hidden lg:inline">
                  {verFiltros ? tx.ocultar : `${tx.mostrar}${nFiltros ? ` (${nFiltros})` : ''}`}
                </span>
              </button>
            )}
            <p className="font-mono" aria-live="polite" data-conteo ref={conteo} tabIndex={-1}>
              {fallo ? (
                'Consulta fallida'
              ) : cargando ? (
                'Consultando…'
              ) : (
                <>
                  <strong>
                    {total ? `${(pag - 1) * est.por + 1} – ${(pag - 1) * est.por + vista.length}` : '0'}
                  </strong>{' '}
                  {u.de} <strong>{total.toLocaleString('es-MX')}</strong>{' '}
                  {enRfc && total === 1 ? 'empresa' : u.empresas}
                </>
              )}
              {!fallo && !cargando && !enRfc && datos?.parcial && (
                <span>
                  {' '}
                  · Resultados parciales.{' '}
                  <button className="liga" onClick={() => setEst({ ...est })}>
                    Reintentar
                  </button>
                </span>
              )}
            </p>
          </div>

          {nFiltros > 0 && (
            <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={tx.filtros}>
              {GRUPOS.flatMap(({ k }) =>
                est.f[k].map((v) => (
                  <li
                    key={k + v}
                    className="inline-flex items-center gap-1 rounded-[4px] border border-control py-[2px] pl-2 pr-1 text-[14px]"
                  >
                    <span className="max-w-[190px] break-words">{k === 'fuente' ? metas[v]?.nombre || v : v}</span>
                    <button
                      type="button"
                      onClick={() => alternar(k, v)}
                      aria-label={`${u.quitarFiltro} ${v}`}
                      className="px-1 leading-none"
                    >
                      ✕
                    </button>
                  </li>
                )),
              )}
              <li className="lg:hidden">
                <button type="button" onClick={limpiar} className="liga text-[14px]">
                  {tx.limpiar}
                </button>
              </li>
            </ul>
          )}

          {marcadas.size > 0 && (
            <div
              className="sticky top-0 z-30 mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 border border-current bg-black px-3 py-2 text-[14px]"
              role="region"
              aria-label={u.marcadas(marcadas.size)}
            >
              <strong>{u.marcadas(marcadas.size)}</strong>
              <button
                type="button"
                onClick={() => setMarcadas(new Set())}
                className="underline underline-offset-2"
              >
                {u.quitar}
              </button>
            </div>
          )}
          {!enRfc && (
            <label className="mt-2 flex items-center gap-2 md:hidden">
              Ordenar
              <select
                className="campo min-w-0"
                value={est.orden?.col || ''}
                onChange={(e) => ordenarPor(e.target.value as Orden['col'])}
              >
                <option disabled value="">
                  Elige columna
                </option>
                {COLS.map((k) => (
                  <option key={k} value={k}>
                    {u.cols[k]}
                  </option>
                ))}
              </select>
              {est.orden && (
                <button aria-label="Invertir orden" onClick={() => ordenarPor(est.orden!.col)}>
                  {est.orden.dir === 'asc' ? '↑' : '↓'}
                </button>
              )}
            </label>
          )}
          <div className="mt-3 flex items-start gap-3">
            {verFiltros && !enRfc && (
              <div className="sticky top-2 hidden max-h-[calc(100vh-16px)] w-[232px] shrink-0 overflow-y-auto pr-1 lg:block">
                {filtrosUI}
              </div>
            )}
            <div className="min-w-0 flex-1">
              {/* escritorio y tableta: tabla densa */}
              <div className="hidden max-h-[72vh] overflow-auto border border-electrico md:block">
                <table className="w-full min-w-[860px] border-collapse text-[14px] leading-[18px]">
                  <thead className="sticky top-0 z-20 bg-paper">
                    <tr className="h-10 border-b border-electrico text-left">
                      <th className="sticky left-0 z-30 w-10 bg-paper px-2">
                        <input
                          type="checkbox"
                          aria-label={u.marcar}
                          checked={todasPag}
                          onChange={marcarPag}
                          className="h-[14px] w-[14px]"
                        />
                      </th>
                      {COLS.map((c, i) => (
                        <th
                          key={c}
                          scope="col"
                          aria-sort={
                            enRfc
                              ? undefined
                              : est.orden?.col === c
                                ? est.orden.dir === 'asc'
                                  ? 'ascending'
                                  : 'descending'
                                : 'none'
                          }
                          className={`whitespace-nowrap px-2 font-mono text-[14px] font-medium uppercase tracking-[0.06em] ${i === 0 ? 'sticky left-10 z-30 min-w-[195px] bg-paper' : ''} ${c === 'registros' ? 'text-right' : ''}`}
                        >
                          {enRfc ? (
                            u.cols[c]
                          ) : (
                            <button
                              type="button"
                              onClick={() => ordenarPor(c)}
                              title={
                                c === 'fuentes'
                                  ? lang === 'es'
                                    ? 'En qué fuentes aparece'
                                    : 'Sources it appears in'
                                  : undefined
                              }
                              className="inline-flex items-center gap-1 uppercase"
                            >
                              {u.cols[c]}
                              <span aria-hidden className="text-electrico">
                                {est.orden?.col === c ? (est.orden.dir === 'asc' ? '↑' : '↓') : '↕'}
                              </span>
                            </button>
                          )}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  {cargando ? (
                    <Esqueleto />
                  ) : (
                    <tbody>
                      {vista.map((e) => (
                        <Renglon
                          key={e.id}
                          e={e}
                          metas={hallado?.empresa?.metas || metas}
                          marcada={marcadas.has(e.id)}
                          marcar={marcar}
                          abrir={setAbierta}
                          activa={abierta === e.id}
                        />
                      ))}
                    </tbody>
                  )}
                </table>
                {!cargando && !vista.length && <p className="p-4">{vacio}</p>}
              </div>
              {/* celular: lista compacta */}
              <ul className="divide-y divide-dotted divide-electrico border-b border-electrico md:hidden">
                {cargando
                  ? Array.from({ length: 6 }, (_, i) => (
                      <li
                        key={i}
                        className="h-16 motion-safe:animate-pulse border-b border-dashed border-electrico"
                        aria-hidden
                      />
                    ))
                  : vista.map((e) => (
                      <li key={e.id} className="flex items-start gap-2 py-2.5 text-[14px]">
                        <input
                          type="checkbox"
                          aria-label={e.nombre}
                          checked={marcadas.has(e.id)}
                          onChange={() => marcar(e.id)}
                          className="mt-1.5 h-[16px] w-[16px] shrink-0"
                        />
                        <button
                          type="button"
                          onClick={() => setAbierta(e.id)}
                          className="flex min-w-0 flex-1 items-start gap-2 text-left"
                        >
                          <Inicial n={e.nombre} />
                          <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                            <span className="block break-words font-semibold">{e.nombre}</span>
                            <span className="block font-mono text-[14px]">
                              {[
                                e.rfc,
                                e.estado,
                                `${corto(e.fuentes[0], (hallado?.empresa?.metas || metas)[e.fuentes[0]])}${e.fuentes.length > 1 ? ` +${e.fuentes.length - 1}` : ''}`,
                              ]
                                .filter(Boolean)
                                .join(' · ')}
                            </span>
                            <span className="block text-sm">
                              {e.registros} registros · Corte: {e.corte}
                            </span>
                            {e.situaciones[0] && (
                              <span className="mt-1 block">
                                <Etiqueta t={e.situaciones[0]} />
                                {e.situaciones.length > 1 && (
                                  <span className="ml-1 font-mono text-[14px]">+{e.situaciones.length - 1}</span>
                                )}
                              </span>
                            )}
                          </span>
                        </button>
                      </li>
                    ))}
              </ul>
              {!cargando && !vista.length && (
                <div className="md:hidden">
                  <p className="p-4">{vacio}</p>
                </div>
              )}

              {!fallo && !cargando && !enRfc && total > 0 && (
                <nav
                  aria-label={u.pagina(pag, paginas)}
                  className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[14px]"
                >
                  <label className="flex items-center gap-2">
                    {u.por}
                    <select
                      value={est.por}
                      onChange={(ev) =>
                        setEst((e) => ({ ...e, pagina: 1, por: +ev.target.value as 25 | 50 | 100 }))
                      }
                      className="campo h-8 px-2 text-[14px]"
                    >
                      {[25, 50].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </label>
                  <span className="font-mono">{u.pagina(pag, paginas)}</span>
                  <span className="flex gap-2">
                    <button
                      type="button"
                      disabled={pag <= 1}
                      onClick={() => avanzar(pag - 1)}
                      className="border border-electrico px-3 py-1 text-electrico disabled:border-obsidian disabled:text-obsidian disabled:opacity-40"
                    >
                      {u.ant}
                    </button>
                    <button
                      type="button"
                      disabled={pag >= paginas}
                      onClick={() => avanzar(pag + 1)}
                      className="border border-electrico px-3 py-1 text-electrico disabled:border-obsidian disabled:text-obsidian disabled:opacity-40"
                    >
                      {u.sig}
                    </button>
                  </span>
                </nav>
              )}
            </div>
          </div>
        </div>
      )}
      {cajon && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-paper p-4 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={tx.filtros}
        >
          <div className="flex-1 overflow-y-auto">{filtrosUI}</div>
          <button type="button" onClick={() => setCajon(false)} className="btn-fill mt-3 h-12 w-full">
            {tx.verResultados} ({cargando ? '…' : fallo ? '—' : total})
          </button>
        </div>
      )}
      {abierta &&
        (hallado?.empresa ? (
          <FichaRfc
            key={abierta}
            e={hallado.empresa}
            falta={cargando ? [] : hallado.falta}
            repetir={() => setEst({ ...est })}
            cerrar={cerrarRfc}
          />
        ) : (
          <Detalle key={abierta} rfc={abierta} cerrar={() => setAbierta(null)} />
        ))}
    </div>
  );
}
function Renglon({
  e,
  metas,
  marcada,
  marcar,
  abrir,
  activa,
}: {
  e: Empresa;
  metas: Record<string, FuenteMeta>;
  marcada: boolean;
  marcar: (id: string) => void;
  abrir: (id: string) => void;
  activa: boolean;
}) {
  // sin tintes de fondo (el sistema no tiene grises ni lavandas): la marca es una barra eléctrica a la izquierda
  const barra = activa || marcada ? 'shadow-[inset_3px_0_0_#f0f0fa]' : '';
  return (
    <tr
      onClick={() => abrir(e.id)}
      className="group h-11 cursor-pointer border-b border-dotted border-electrico bg-paper"
      data-empresa={e.rfc || e.nombre}
    >
      <td className={`sticky left-0 z-10 w-10 bg-paper px-2 ${barra}`} onClick={(ev) => ev.stopPropagation()}>
        <input
          type="checkbox"
          aria-label={e.nombre}
          checked={marcada}
          onChange={() => marcar(e.id)}
          className="h-[14px] w-[14px]"
        />
      </td>
      <th
        scope="row"
        className="sticky left-10 z-10 min-w-[195px] max-w-[300px] bg-paper px-2 text-left font-normal"
      >
        <span className="flex items-center gap-2">
          <Inicial n={e.nombre} />
          <button
            type="button"
            className={`break-words text-left font-semibold group-hover:text-electrico group-hover:underline ${activa ? 'text-electrico' : ''}`}
            title={e.nombre}
          >
            {e.nombre}
          </button>
        </span>
      </th>
      <td className="whitespace-nowrap px-2 font-mono text-[14px]">{e.rfc || <Raya />}</td>
      <td className="max-w-[190px] px-2">
        {e.situaciones[0] ? (
          <span className="flex items-center gap-1">
            <Etiqueta t={e.situaciones[0]} />
            {e.situaciones.length > 1 && (
              <span className="font-mono text-[14px]">+{e.situaciones.length - 1}</span>
            )}
          </span>
        ) : (
          <Raya />
        )}
      </td>
      <td className="px-2">{e.estado || <Raya />}</td>
      <td className="px-2">
        <span className="flex items-center gap-1">
          {e.fuentes.slice(0, 1).map((s) => (
            <FichaFuente key={s} s={s} metas={metas} />
          ))}
          {e.fuentes.length > 1 && (
            <span className="border border-electrico px-1 font-mono text-[14px] leading-[18px] text-electrico">
              +{e.fuentes.length - 1}
            </span>
          )}
        </span>
      </td>
      <td className="px-2 text-right font-mono">{e.registros.toLocaleString('es-MX')}</td>
      <td className="whitespace-nowrap px-2 font-mono text-[14px]">{e.corte || <Raya />}</td>
    </tr>
  );
}
