'use client';
import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { useSearchParams } from 'next/navigation';
import { ligaPublica, rfcValido } from '@/lib/datosMxIdentidad';
import type { Empresa, Filtros, FuenteMeta, Orden } from '@/lib/datosMxModelo';
import { GRUPOS, VACIO, limpiarQ, corto } from '@/lib/datosMxModelo';
import {
  buscarNombre,
  datoPersonal,
  filaDe,
  metasDe,
  NOTA,
  POR_PAGINA,
  type EstadoNombre,
  type PaginaNombre,
} from '@/lib/datosMxPorNombre';
import { buscarRfc, rfcEn, type EmpresaRfc, type PorRfc } from '@/lib/datosMxPorRfc';
import s from './Explorar.module.css';
import { Etiqueta, FichaFuente, Inicial, PanelFiltros, Raya, TX } from './DatosBuscadorPartes';

const numero = (n: number) => n.toLocaleString('es-MX');
/** La API explica en español qué parte de la consulta no se entendió: no es una falla. */
class NoAdmitida extends Error {}
async function leer<T>(ruta: string): Promise<T> {
  const r = await fetch('/datos/v1/' + ruta, {
    cache: 'no-store',
    credentials: 'omit',
    redirect: 'error',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(15000),
  });
  if (r.status === 400) throw new NoAdmitida((await r.json()).error || 'Revisa la búsqueda.');
  if (!r.ok) throw Error();
  return r.json();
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
function FichaRfc({ e, falta, repetir }: { e: EmpresaRfc; falta: PorRfc['falta']; repetir: () => void }) {
  return (
    <>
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
            {d.campos.map(([k, v, aviso]) => (
              <div key={k} className="contents">
                <dt className="font-mono text-[14px]">{k}</dt>
                <dd className="m-0 mb-1 sm:mb-0">
                  {v}
                  {aviso && (
                    <span className="block" data-aviso-fecha="">
                      {aviso}
                    </span>
                  )}
                </dd>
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
    </>
  );
}
/** La ficha abierta desde la lista: la misma consulta y el mismo contenido que al buscar el RFC. */
function FichaDeLista({ rfc, cerrar }: { rfc: string; cerrar: () => void }) {
  const [x, setX] = useState<PorRfc | null>(null);
  const [intento, repetir] = useState(0);
  useEffect(() => {
    let vivo = true;
    void buscarRfc(rfc, leer).then((y) => {
      if (vivo) setX(y);
    });
    return () => {
      vivo = false;
    };
  }, [rfc, intento]);
  const otra = () => {
    if (!x?.empresa) setX(null);
    repetir(intento + 1);
  };
  return (
    <Ventana rfc={rfc} cerrar={cerrar}>
      {!x ? (
        'Consultando…'
      ) : x.empresa ? (
        <FichaRfc e={x.empresa} falta={x.falta} repetir={otra} />
      ) : (
        <p>
          No se pudo consultar la ficha.{' '}
          <button className="liga" onClick={otra}>
            Reintentar
          </button>
        </p>
      )}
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
  pri: '« Primera',
  ant: '← Anterior',
  sig: 'Siguiente →',
  ult: 'Última »',
  pagina: (p: number, n: number) => `Página ${numero(p)} de ${numero(n)}`,
  filtrosN: (n: number) => `Filtros (${n})`,
  quitarFiltro: 'Quitar filtro',
};
const tx = TX.es,
  lang = 'es',
  SIN_METAS: Record<string, FuenteMeta> = Object.create(null);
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

const SIN_BUSCAR: EstadoNombre = { q: '', pagina: 1, por: 25, f: VACIO, orden: null };
/** Avisa cuando cambia el ?q= de la dirección: al abrir una liga, con atrás y adelante, o con otra liga a /datos. */
function Direccion({ alCambiar }: { alCambiar: (q: string) => void }) {
  const q = limpiarQ(useSearchParams().get('q') || '').slice(0, 80);
  useEffect(() => {
    alCambiar(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);
  return null;
}

export function Directorio({ alBuscar, otros, cabeza }: { alBuscar: (q: string) => void; otros: number | null; cabeza: ReactNode }) {
  const [est, setEst] = useState<EstadoNombre>(SIN_BUSCAR);
  const [texto, setTexto] = useState('');
  const [datos, setDatos] = useState<PaginaNombre | null>(null);
  const [cargando, setCargando] = useState(false);
  const [listo, setListo] = useState(false);
  const [fallo, setFallo] = useState(false);
  const [aviso, setAviso] = useState('');
  const [marcadas, setMarcadas] = useState<Set<string>>(new Set());
  const [abierta, setAbierta] = useState<string | null>(null);
  const [verFiltros, setVerFiltros] = useState(true);
  const [cajon, setCajon] = useState(false);
  const inicio = useRef<HTMLDivElement>(null);
  const [porRfc, setPorRfc] = useState<PorRfc | null>(null);
  const conteo = useRef<HTMLParagraphElement>(null);
  const enDireccion = useRef('');
  const alConteo = useRef(false);
  /** Quita el ?q= de la dirección. Lo que se escribe nunca va al historial; con atrás se regresa a la liga que se abrió. */
  function quitarQ(sinRastro = false) {
    enDireccion.current = '';
    if (!new URLSearchParams(window.location.search).has('q')) return;
    const limpia = window.location.pathname + window.location.hash;
    if (sinRastro) window.history.replaceState(null, '', limpia);
    else window.history.pushState(null, '', limpia);
  }
  /** Sin búsqueda no se lista a nadie ni se consulta nada: la página queda como al abrirla. */
  function borrar() {
    if (!est.q && !aviso) return;
    setEst(SIN_BUSCAR);
    setAviso('');
    setMarcadas(new Set());
    setAbierta(null);
    setCajon(false);
    alBuscar('');
  }
  function deLaDireccion(q: string) {
    if (q === enDireccion.current) return;
    enDireccion.current = q;
    // Un RFC de persona ni se escribe ni se queda en la dirección.
    const persona = rfcEn(q) === 'persona';
    if (persona) quitarQ(true);
    setTexto(persona ? '' : q);
    setAbierta(null);
    buscar(q);
  }
  const buscar = (q: string) => {
    if (!limpiarQ(q)) return borrar();
    const r = rfcEn(q),
      rfc = r && typeof r === 'object' ? r.rfc : '';
    const rechazo = typeof r === 'string' ? r : !rfc && datoPersonal(q) && 'datos';
    setAviso(
      rechazo === 'persona'
        ? 'Ese RFC es de una persona. No buscamos personas.'
        : rechazo === 'mal'
          ? 'Ese RFC no pasa la revisión: comprueba la fecha y el último carácter.'
          : rechazo
            ? 'No escribas correos, teléfonos ni datos de personas. Busca por el nombre de la empresa o por su RFC de 12 caracteres.'
            : '',
    );
    // Un RFC solo identifica empresas; los negocios del INEGI se buscan por nombre.
    alBuscar(r || rechazo ? '' : q.trim());
    if (rechazo) return;
    setMarcadas(new Set());
    // El campo admite 80 letras: si el nombre pegado se cortó a media palabra, ese pedazo no se busca.
    const nombre = q.length < 80 ? limpiarQ(q) : limpiarQ(q).replace(/\s+\S*$/, '');
    setCargando(true);
    setEst({ ...est, q: rfc || nombre, f: VACIO, pagina: 1, dentro: undefined });
  };
  useEffect(() => setListo(true), []);
  useEffect(() => {
    let vivo = true;
    const { q } = est;
    setCargando(!!q);
    setFallo(false);
    if (!q) {
      setDatos(null);
      setPorRfc(null);
      return;
    }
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
    buscarNombre(est, leer)
      .then((x) => {
        if (!vivo) return;
        // Nada empieza así: se busca también a mitad de palabra antes de decir que no hay.
        if (!x.total && !est.dentro && !est.f.estado.length && !est.f.fuente.length)
          return setEst({ ...est, dentro: 'auto' });
        setDatos(x);
        setCargando(false);
      })
      .catch((e) => {
        if (!vivo) return;
        if (e instanceof NoAdmitida) setAviso(e.message);
        else setFallo(true);
        setCargando(false);
      });
    return () => {
      vivo = false;
    };
  }, [est]);
  useEffect(() => {
    // Al pasar de página los botones se redibujan: el foco va al conteo y no se pierde.
    if (cargando || !alConteo.current) return;
    alConteo.current = false;
    conteo.current?.focus({ preventScroll: true });
  }, [cargando]);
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
  const metas = datos ? metasDe(datos) : SIN_METAS;
  // Solo lo que la API filtra sobre todo el resultado. Las listas del SAT no se ofrecen como filtro.
  const fac: Record<keyof Filtros, [string, number][]> = {
    tema: [],
    situacion: [],
    anio: [],
    estado: (datos?.facetas.estado || []).map((x) => [x.estado, x.empresas]),
    fuente: (datos?.facetas.fuente || []).map((x) => [x.fuente, x.empresas]),
  };
  for (const k of ['estado', 'fuente'] as const)
    for (const v of est.f[k]) if (!fac[k].some(([x]) => x === v)) fac[k].push([v, 0]);
  const filtrosUI = (
    <>
      <PanelFiltros facetas={fac} f={est.f} alternar={alternar} limpiar={limpiar} metas={metas} lang={lang} />
      <p className="mt-3 text-[14px]">Las listas del SAT no se usan como filtro.</p>
    </>
  );
  const sinBuscar = !est.q,
    enRfc = rfcValido(est.q),
    hallado = enRfc && porRfc?.rfc === est.q ? porRfc : null,
    falta = (!cargando && !fallo && hallado?.falta) || [];
  const vista =
    fallo || cargando
      ? []
      : enRfc
        ? hallado?.empresa
          ? [hallado.empresa.fila]
          : []
        : datos?.resultados.map(filaDe) || [];
  const total = enRfc ? vista.length : datos?.total || 0,
    pag = est.pagina,
    paginas = Math.max(1, Math.ceil(total / POR_PAGINA));
  const nFiltros = GRUPOS.filter(({ k }) => est.f[k].length).length;
  const cob = hallado?.buscar?.cobertura,
    dir = enRfc ? hallado?.directorio : datos;
  const vacio = fallo ? null : enRfc ? (
    falta.length ? (
      'En la parte que sí contestó, ese RFC no aparece. La consulta quedó incompleta.'
    ) : (
      `El RFC ${est.q} no aparece en las fuentes incluidas. No prueba que la empresa no exista.`
    )
  ) : nFiltros ? (
    <button className="liga" onClick={limpiar}>
      Sin coincidencias. Quitar filtros
    </button>
  ) : (
    'Sin coincidencias en el directorio. Prueba otro nombre o RFC. Que no aparezca no prueba que no exista.'
  );
  function cerrarRfc() {
    setAbierta(null);
    // La ficha se abrió sola: al cerrarla, el foco pasa al resultado y no se pierde.
    setTimeout(() => conteo.current?.focus({ preventScroll: true }));
  }
  function cerrarLista() {
    const rfc = abierta;
    setAbierta(null);
    setTimeout(() =>
      Array.from(inicio.current?.querySelectorAll<HTMLElement>('[data-abre]') || [])
        .find((x) => x.dataset.abre === rfc && x.offsetParent)
        ?.focus({ preventScroll: true }),
    );
  }
  function alternar(k: keyof Filtros, v: string) {
    setMarcadas(new Set());
    setEst((e) => ({ ...e, pagina: 1, f: { ...e.f, [k]: e.f[k].includes(v) ? [] : [v] } }));
  }
  function limpiar() {
    setMarcadas(new Set());
    setEst((e) => ({ ...e, pagina: 1, f: VACIO }));
  }
  const ordenar = (dir: Orden['dir'] | '') =>
    setEst((e) => ({ ...e, pagina: 1, orden: dir ? { col: 'rfc', dir } : null }));
  function avanzar(pagina: number) {
    alConteo.current = true;
    setEst({ ...est, pagina });
    inicio.current?.querySelector('form')?.scrollIntoView();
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
      <Suspense fallback={null}>
        <Direccion alCambiar={deLaDireccion} />
      </Suspense>
      <div data-tema="negro" className={s.noche}><div className={s.caja}>
      {cabeza}
      <form
        role="search"
        onSubmit={(ev) => {
          ev.preventDefault();
          quitarQ();
          buscar(texto);
        }}
        className="flex max-w-[860px] scroll-mt-[84px] gap-2"
      >
        <label htmlFor="q" className="sr-only">
          {u.campo}
        </label>
        <input
          id="q"
          aria-describedby="consulta-limite"
          type="search"
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value);
            if (e.target.value) return;
            quitarQ();
            borrar();
          }}
          placeholder={u.campo}
          maxLength={80}
          autoComplete="off"
          spellCheck={false}
          className="campo h-12 min-w-0 flex-1 px-4 text-[17px]"
        />
        <button type="submit" disabled={!listo || cargando} className="btn-fill h-12 shrink-0 px-3 sm:px-6">
          {u.buscar}
        </button>
      </form>
      <p id="consulta-limite" className="mt-2 max-w-[90ch] text-[14px]">
        No escribas datos personales, como tu CURP o tu teléfono.{' '}
        <a href="#negocios" className="liga">
          Buscar por giro y municipio ↓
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
      {!fallo && dir && (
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
      {!fallo && !dir && !cob && (sinBuscar || cargando) && (
        <p className="mt-2 text-sm" data-cobertura-rfc="">
          De cada empresa ves qué institución la menciona, en qué situación y hasta qué día llega el dato. Es una lista parcial: cerca de 200 mil empresas, no todas las de México.
        </p>
      )}
      {!fallo && (dir?.nota || sinBuscar || cargando) && (
        <details className="text-sm">
          <summary className="cursor-pointer text-electrico">Qué te dice esta búsqueda y qué no</summary>
          Busca en los RFC de 12 que publican el SAT, GLEIF y padrones y contrataciones de algunos gobiernos. No son todas
          las empresas de México. {dir?.nota || NOTA}
        </details>
      )}
      </div><div aria-hidden="true" data-arco="amanece" className={s.amanece} /></div>
      <div className={s.caja}>
      {!sinBuscar && !aviso && (!fallo || nFiltros > 0) && (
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
                    {total ? `${numero((pag - 1) * POR_PAGINA + 1)} – ${numero((pag - 1) * POR_PAGINA + vista.length)}` : '0'}
                  </strong>{' '}
                  {u.de} <strong>{total.toLocaleString('es-MX')}</strong>{' '}
                  {total === 1 ? 'empresa' : u.empresas}
                </>
              )}
            </p>
            {!fallo && !cargando && !enRfc && (
              <p data-dentro={est.dentro || ''}>
                {est.dentro && total > 0 && (
                  <>
                    {est.dentro === 'auto'
                      ? 'Ninguna empresa tiene palabras que empiecen así. Estas las llevan dentro de otra palabra.'
                      : 'Incluye las que lo llevan dentro de otra palabra.'}{' '}
                  </>
                )}
                {est.dentro !== 'auto' && (
                  <button
                    type="button"
                    className="liga"
                    onClick={() => {
                      alConteo.current = true;
                      setMarcadas(new Set());
                      setEst({ ...est, pagina: 1, dentro: est.dentro ? undefined : 'pedido' });
                    }}
                  >
                    {est.dentro ? 'Buscar solo al inicio de las palabras' : 'Buscar también dentro de las palabras'}
                  </button>
                )}
              </p>
            )}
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
              className="sticky top-[76px] z-30 mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 border border-current bg-black px-3 py-2 text-[14px]"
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
                value={est.orden?.dir || ''}
                onChange={(e) => ordenar(e.target.value as Orden['dir'] | '')}
              >
                <option value="">Más parecidas</option>
                <option value="asc">RFC, de la A a la Z</option>
                <option value="desc">RFC, de la Z a la A</option>
              </select>
            </label>
          )}
          <div className="mt-3 flex items-start gap-3">
            {verFiltros && !enRfc && (
              <div className="sticky top-[76px] hidden max-h-[calc(100vh-92px)] w-[232px] shrink-0 overflow-y-auto pr-1 lg:block">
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
                            enRfc || c !== 'rfc'
                              ? undefined
                              : est.orden
                                ? est.orden.dir === 'asc'
                                  ? 'ascending'
                                  : 'descending'
                                : 'none'
                          }
                          className={`whitespace-nowrap px-2 font-mono text-[14px] font-medium uppercase tracking-[0.06em] ${i === 0 ? 'sticky left-10 z-30 min-w-[195px] bg-paper' : ''} ${c === 'registros' ? 'text-right' : ''}`}
                        >
                          {enRfc || c !== 'rfc' ? (
                            u.cols[c]
                          ) : (
                            <button
                              type="button"
                              onClick={() => ordenar(!est.orden ? 'asc' : est.orden.dir === 'asc' ? 'desc' : '')}
                              className="inline-flex items-center gap-1 uppercase"
                            >
                              {u.cols[c]}
                              <span aria-hidden className="text-electrico">
                                {est.orden ? (est.orden.dir === 'asc' ? '↑' : '↓') : '↕'}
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
                          data-abre={e.id}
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
                              {numero(e.registros)} {e.registros === 1 ? 'registro' : 'registros'} · Corte: {e.corte}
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
                  <span className="font-mono">{u.pagina(pag, paginas)}</span>
                  <span className="flex flex-wrap gap-1.5 sm:gap-2">
                    {(
                      [
                        [u.pri, 1, pag <= 1],
                        [u.ant, pag - 1, pag <= 1],
                        [u.sig, pag + 1, pag >= paginas],
                        [u.ult, paginas, pag >= paginas],
                      ] as const
                    ).map(([t, a, fin]) => (
                      <button
                        key={t}
                        type="button"
                        disabled={fin}
                        onClick={() => avanzar(a)}
                        className="border border-electrico px-2 py-1 text-electrico disabled:border-obsidian disabled:text-obsidian disabled:opacity-40 sm:px-3"
                      >
                        {t}
                      </button>
                    ))}
                  </span>
                </nav>
              )}
              {!fallo && !cargando && !enRfc && total > 0 && datos && datos.avisos.length > 0 && (
                <div className="mt-3 max-w-[90ch] text-[14px]" data-avisos="">
                  {datos.avisos.map((x) => (
                    <p className="mt-1" key={x}>
                      {x}
                    </p>
                  ))}
                </div>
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
            {tx.verResultados} ({cargando ? '…' : fallo ? '—' : numero(total)})
          </button>
        </div>
      )}
      {abierta &&
        (hallado?.empresa ? (
          <Ventana key={abierta} rfc={abierta} cerrar={cerrarRfc}>
            <FichaRfc
              e={hallado.empresa}
              falta={cargando ? [] : hallado.falta}
              repetir={() => setEst({ ...est })}
            />
          </Ventana>
        ) : (
          <FichaDeLista key={abierta} rfc={abierta} cerrar={cerrarLista} />
        ))}
      </div>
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
  const barra = activa || marcada ? 'shadow-[inset_3px_0_0_var(--estrella)]' : '';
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
            data-abre={e.id}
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
