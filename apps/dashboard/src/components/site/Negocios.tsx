'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ligaPublica } from '@/lib/datosMxIdentidad';
import { Etiqueta, Inicial, Raya } from './DatosBuscadorPartes';

type Tipo = 'establecimiento' | 'negocio';
type Ficha = {
  tipo: Tipo;
  id: string;
  ref?: string;
  nombre?: string;
  razon_social?: string;
  nombre_protegido?: boolean;
  etiqueta?: string;
  marca?: string;
  marca_mencionada?: string;
  giro: { scian: string; nombre: string } | null;
  tamano: string | null;
  estado: string | null;
  municipio: { clave: string; nombre: string } | null;
  corte: string;
  url: string;
};
type Pagina = { resultados: Ficha[]; total: number; desde: number; siguiente: number | null; por_clase?: Record<string, number> };
type Filtro = { q: string; giro: string; estado: string; municipio: string };
type Bloque = { cargando: boolean; datos?: Pagina; error?: string; repetible?: boolean };

const LIMITE = 20;
const CAMPO = 'campo mt-1 block h-12 w-full min-w-0 px-3 text-[16px]';
const BOTON = 'min-h-[44px] border border-electrico px-3 py-1 text-electrico disabled:border-obsidian disabled:text-obsidian disabled:opacity-40';
const ESTADOS = 'Aguascalientes,Baja California,Baja California Sur,Campeche,Coahuila,Colima,Chiapas,Chihuahua,Ciudad de México,Durango,Guanajuato,Guerrero,Hidalgo,Jalisco,Estado de México,Michoacán,Morelos,Nayarit,Nuevo León,Oaxaca,Puebla,Querétaro,Quintana Roo,San Luis Potosí,Sinaloa,Sonora,Tabasco,Tamaulipas,Tlaxcala,Veracruz,Yucatán,Zacatecas'.split(',');
const SECCION: Record<Tipo, { titulo: string; nota: string }> = {
  establecimiento: { titulo: 'Establecimientos con razón social', nota: 'Sucursales, plantas y oficinas de sociedades registradas en el directorio del INEGI.' },
  negocio: { titulo: 'Otros negocios y escuelas', nota: 'Tiendas, talleres, consultorios, escuelas y más. No son empresas con RFC.' },
};
const VACIO: Filtro = { q: '', giro: '', estado: '', municipio: '' };
const numero = (n: number) => n.toLocaleString('es-MX');
const lugar = (x: Ficha) => [x.municipio?.nombre, x.estado].filter(Boolean).join(', ');
const giroDe = (x: Ficha) => x.etiqueta || x.giro?.nombre || 'Negocio';

async function pedir(tipo: Tipo, f: Filtro, desde: number, signal: AbortSignal): Promise<Bloque> {
  const p = new URLSearchParams({ tipo, limite: String(LIMITE), desde: String(desde) });
  for (const [k, v] of Object.entries(f)) if (v) p.set(k, v);
  const r = await fetch('/datos/v1/directorio?' + p, { cache: 'no-store', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer', signal });
  // 400: el filtro no se entendió; la API lo explica en español.
  if (r.status === 400) {
    const e: string = (await r.json()).error || 'Revisa los filtros.';
    // Un giro que existe en una lista y no en la otra es un cero, no un error.
    if (e.startsWith('Ningún giro')) return { cargando: false, datos: { resultados: [], total: 0, desde: 0, siguiente: null } };
    return { cargando: false, error: e.startsWith('Hay varios municipios') ? 'Hay varios municipios con ese nombre. Elige también el estado.' : e };
  }
  if (!r.ok) throw Error();
  const datos: Pagina = await r.json();
  if (!Number.isSafeInteger(datos.total) || !Array.isArray(datos.resultados) || (datos.total > desde && !datos.resultados.length)) throw Error();
  return { cargando: false, datos };
}

/** Un nombre protegido se lee por su giro: no es un dato que falte ni un error. */
function Nombre({ x }: { x: Ficha }) {
  const nombre = x.nombre_protegido ? giroDe(x) : x.nombre || x.razon_social || giroDe(x);
  const sitio = x.tipo === 'establecimiento' ? ligaPublica(x.url) : '';
  return (
    <span className="flex items-start gap-2">
      <Inicial n={nombre} />
      <span className="min-w-0 [overflow-wrap:anywhere]">
        <span className="block font-semibold">
          {sitio ? <a className="hover:underline" href={sitio} target="_blank" rel="noreferrer">{nombre}</a> : nombre}
        </span>
        {x.nombre_protegido && <span className="mt-1 block"><Etiqueta t="Nombre protegido" /></span>}
        {x.razon_social && x.razon_social !== nombre && <span className="block">{x.razon_social}</span>}
        {x.marca && <span className="block">Marca en el nombre: {x.marca}</span>}
        {x.marca_mencionada && <span className="block">Menciona a {x.marca_mencionada}</span>}
      </span>
    </span>
  );
}

function Seccion({ tipo, b, ir, repetir }: { tipo: Tipo; b: Bloque; ir: (desde: number) => void; repetir: () => void }) {
  const { titulo, nota } = SECCION[tipo], d = b.datos, id = 'titulo-' + tipo;
  const ocultos = d?.por_clase?.protegido || 0, neg = tipo === 'negocio';
  const pagina = d ? Math.floor(d.desde / LIMITE) + 1 : 1, paginas = d ? Math.max(1, Math.ceil(d.total / LIMITE)) : 1;
  return (
    <section aria-labelledby={id} aria-busy={b.cargando} className="mt-8 scroll-mt-24" data-seccion={tipo} data-total={d?.total}>
      <h3 id={id} className="text-[20px] font-bold leading-tight">{titulo}</h3>
      <p className="mt-1 text-[14px]">{nota}</p>
      <p className="mt-2 border-b border-electrico pb-2 font-mono text-[14px]" role="status">
        {b.cargando ? 'Consultando…' : b.error ? 'Sin resultados que mostrar' : d && (
          <><strong>{d.total ? `${numero(d.desde + 1)} – ${numero(d.desde + d.resultados.length)}` : '0'}</strong> de <strong>{numero(d.total)}</strong> {neg ? 'negocios' : 'establecimientos'}</>
        )}
      </p>
      {ocultos > 0 && !b.cargando && (
        <p className="mt-2 max-w-[90ch] text-[14px]">
          {numero(ocultos)} {ocultos === 1 ? 'aparece' : 'aparecen'} solo con su giro y la leyenda «Nombre protegido», porque el nombre podría ser el de una persona. Van al final.
        </p>
      )}
      {b.cargando && <div aria-hidden>{Array.from({ length: 5 }, (_, i) => <div key={i} className="h-14 border-b border-dashed border-electrico motion-safe:animate-pulse" />)}</div>}
      {b.error && <p className="py-4" role="alert">{b.error} {b.repetible && <button type="button" className="liga" onClick={repetir}>Reintentar</button>}</p>}
      {d && !d.total && <p className="py-4">Sin coincidencias. Prueba con menos palabras o quita un filtro. Que no aparezca no prueba que no exista.</p>}
      {d && d.total > 0 && (
        <>
          <table className="hidden w-full table-fixed border-collapse text-[14px] leading-[20px] md:table">
            <thead>
              <tr className="h-10 border-b border-electrico text-left font-mono uppercase tracking-[0.06em]">
                <th scope="col" className="w-[38%] px-2 font-medium">Nombre</th>
                <th scope="col" className="w-[26%] px-2 font-medium">Giro</th>
                <th scope="col" className="w-[20%] px-2 font-medium">Lugar</th>
                <th scope="col" className="w-[16%] px-2 font-medium">Tamaño</th>
              </tr>
            </thead>
            <tbody>
              {d.resultados.map((x) => (
                <tr key={x.id} className="border-b border-dotted border-electrico align-top" data-id={x.id}>
                  <th scope="row" className="px-2 py-2 text-left font-normal"><Nombre x={x} />{x.ref && <span className="mt-1 block pl-9 font-mono">Ref. {x.ref}</span>}</th>
                  <td className="px-2 py-2 [overflow-wrap:anywhere]">{x.nombre_protegido ? x.giro?.nombre || <Raya /> : giroDe(x)}</td>
                  <td className="px-2 py-2 [overflow-wrap:anywhere]">{lugar(x) || <Raya />}</td>
                  <td className="px-2 py-2">{x.tamano || <Raya />}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="divide-y divide-dotted divide-electrico border-b border-electrico md:hidden">
            {d.resultados.map((x) => (
              <li key={x.id} className="py-3 text-[14px] leading-[20px]" data-id={x.id}>
                <Nombre x={x} />
                <p className="mt-1 [overflow-wrap:anywhere]">{[!x.nombre_protegido && giroDe(x), lugar(x), x.tamano].filter(Boolean).join(' · ')}</p>
                {x.ref && <p className="font-mono">Ref. {x.ref}</p>}
              </li>
            ))}
          </ul>
          <nav aria-label={`Páginas de ${titulo.toLowerCase()}`} className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[14px]">
            <span className="font-mono">Página {numero(pagina)} de {numero(paginas)}</span>
            <span className="flex gap-2">
              <button type="button" className={BOTON} disabled={!d.desde} onClick={() => ir(Math.max(0, d.desde - LIMITE))}>← Anterior</button>
              <button type="button" className={BOTON} disabled={d.siguiente === null} onClick={() => ir(d.siguiente!)}>Siguiente →</button>
            </span>
          </nav>
          {d.siguiente === null && d.desde + d.resultados.length < d.total && <p className="mt-2 text-[14px]">Hasta aquí llega la lista. Agrega un filtro para ver los demás.</p>}
        </>
      )}
    </section>
  );
}

export function Negocios({ pedido, alContar }: { pedido: { q: string; n: number }; alContar: (n: number | null) => void }) {
  const [form, setForm] = useState<Filtro>(VACIO);
  const [usado, setUsado] = useState<Filtro | null>(null);
  const [est, setEst] = useState<Bloque>({ cargando: false });
  const [neg, setNeg] = useState<Bloque>({ cargando: false });
  const [aviso, setAviso] = useState('');
  const raiz = useRef<HTMLDivElement>(null);
  const turno = useRef<Record<Tipo, AbortController | null>>({ establecimiento: null, negocio: null });
  const pon = { establecimiento: setEst, negocio: setNeg };

  async function traer(tipo: Tipo, f: Filtro, desde: number): Promise<number | null> {
    turno.current[tipo]?.abort();
    const c = new AbortController(), reloj = setTimeout(() => c.abort('tarde'), 20000);
    turno.current[tipo] = c;
    pon[tipo]({ cargando: true });
    let b: Bloque;
    try { b = await pedir(tipo, f, desde, c.signal); } catch { b = { cargando: false, error: 'No se pudo consultar. No significa que no haya resultados.', repetible: true }; }
    clearTimeout(reloj);
    if (turno.current[tipo] !== c) return null; // ya hay una consulta más nueva
    pon[tipo](b);
    return b.datos?.total ?? null;
  }
  async function buscar(f: Filtro) {
    setAviso('');
    setUsado(f);
    alContar(null);
    const [a, b] = await Promise.all([traer('establecimiento', f, 0), traer('negocio', f, 0)]);
    if (a !== null || b !== null) alContar((a || 0) + (b || 0));
  }
  useEffect(() => {
    if (!pedido.n) return;
    if (pedido.q) { const f = { ...VACIO, q: pedido.q }; setForm(f); void buscar(f); return; }
    for (const t of ['establecimiento', 'negocio'] as const) { turno.current[t]?.abort(); turno.current[t] = null; }
    setForm(VACIO); setUsado(null); setAviso(''); alContar(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pedido]);
  useEffect(() => { // como en la tabla de empresas: el botón flotante no tapa la lista
    const o = new IntersectionObserver(([e]) => document.documentElement.toggleAttribute('data-datos-negocios', e.isIntersecting));
    if (raiz.current) o.observe(raiz.current);
    return () => { o.disconnect(); document.documentElement.removeAttribute('data-datos-negocios'); };
  }, []);
  function enviar(e: FormEvent) {
    e.preventDefault();
    const f = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()])) as Filtro;
    if (!Object.values(f).some(Boolean)) { setAviso('Escribe un nombre o un giro, o elige un estado.'); return; }
    void buscar(f);
  }
  const ir = (t: Tipo) => (desde: number) => {
    void traer(t, usado!, desde);
    raiz.current?.querySelector(`[data-seccion=${t}]`)?.scrollIntoView();
  };
  const cambia = (k: keyof Filtro) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });
  // El mismo filtro mal escrito falla igual en las dos listas: se explica una vez.
  const mismo = !!est.error && est.error === neg.error && !est.repetible;
  return (
    <div ref={raiz} id="negocios" className="ph-no-capture mt-10 scroll-mt-20 border-t border-electrico pt-6 text-obsidian" data-ph-no-capture="" data-private="">
      <style>{'html[data-datos-negocios] a.fixed[data-evento=whatsapp]{display:none!important}'}</style>
      <h2 className="text-balance !text-[length:clamp(24px,2.4vw,32px)] !leading-[1.15]">Busca negocios por giro y municipio</h2>
      <p className="mt-2 max-w-[90ch] text-base">Prueba con giro «restaurante» y municipio «León». Ves el nombre, el giro, el municipio y cuántas personas trabajan ahí. No trae teléfono ni domicilio: con el nombre los buscas en Google Maps.</p>
      <form role="search" aria-label="Busca negocios por giro y municipio" onSubmit={enviar} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.3fr_1fr_1fr_auto] lg:items-end">
        <label className="min-w-0 text-[14px]">Nombre<input className={CAMPO} type="search" value={form.q} onChange={cambia('q')} maxLength={80} autoComplete="off" spellCheck={false} placeholder="Ej. papelería" /></label>
        <label className="min-w-0 text-[14px]">Giro<input className={CAMPO} value={form.giro} onChange={cambia('giro')} maxLength={80} autoComplete="off" placeholder="Ej. abarrotes" /></label>
        <label className="min-w-0 text-[14px]">Estado
          <select className={CAMPO} value={form.estado} onChange={cambia('estado')}>
            <option value="">Todos</option>
            {ESTADOS.map((n, i) => <option key={n} value={String(i + 1).padStart(2, '0')}>{n}</option>)}
          </select>
        </label>
        <label className="min-w-0 text-[14px]">Municipio<input className={CAMPO} value={form.municipio} onChange={cambia('municipio')} maxLength={80} autoComplete="off" placeholder="Ej. León" /></label>
        <button type="submit" className="btn-fill h-12 px-6 sm:col-span-2 lg:col-span-1">Buscar</button>
      </form>
      {aviso && <p className="mt-3" role="alert">{aviso}</p>}
      {usado && mismo && <p className="mt-4" role="alert">{est.error}</p>}
      {usado && !mismo && (
        <>
          <Seccion tipo="establecimiento" b={est} ir={ir('establecimiento')} repetir={() => void traer('establecimiento', usado, 0)} />
          <Seccion tipo="negocio" b={neg} ir={ir('negocio')} repetir={() => void traer('negocio', usado, 0)} />
        </>
      )}
      <p className="mt-6 max-w-[90ch] text-[14px]">
        Fuente: INEGI, Directorio Estadístico Nacional de Unidades Económicas (DENUE), corte del 25 de noviembre de 2026. Es la lista de negocios del país que publica el INEGI. Omona los agrupó por giro y tapó los nombres que podrían ser de una persona, sin aval del INEGI. Que un nombre mencione una marca no prueba que sea sucursal ni distribuidor.{' '}
        <a className="liga" href="/datos/fuentes/inegi-denue">Qué incluye</a> · <a className="liga" href="/datos/avisos">Pide que se quite un negocio, con su número de referencia</a>
      </p>
    </div>
  );
}
