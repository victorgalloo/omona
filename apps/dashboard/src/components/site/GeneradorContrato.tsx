'use client';

import { useRef, useState } from 'react';
import {
  DEF,
  GIROS,
  TEMPORADAS,
  contrato,
  cuenta,
  formatoMonto,
  giro as giroDe,
  leerHoras,
  leerMonto,
  precioSugerido,
  type Datos,
  type Lang,
} from '@/lib/mantenimiento';

/**
 * Producto p-011 · herramienta gratis: el contrato de mantenimiento en español y en inglés (0 tokens, sin servidor).
 * Plantillas: data/agente-mantenimiento/reglas.json vía src/lib/mantenimiento.ts (las mismas que usa agente.py).
 * El contrato se arma a la vista mientras el dueño llena los campos. Al primer cambio (o al copiar, descargar o
 * imprimir) manda un «uso» a /api/interes, una vez por carga y sin datos; ?prueba=1 no lo manda.
 */

const PRODUCTO = 'p-011';

const TXT = {
  es: {
    negocio: 'Nombre de tu negocio',
    negocioPh: 'Frío Norte Heating & Air',
    giro: 'Giro',
    equipo: 'Equipo cubierto (si lo dejas vacío, va el de ejemplo)',
    t1: 'Visita 1',
    t2: 'Visita 2',
    precio: 'Precio al año (si lo dejas vacío, va el sugerido)',
    precioPh: 'Vacío = precio sugerido',
    calcH: 'Calculadora del precio sugerido',
    calcNota: 'El costo por hora y las horas son de ejemplo. Cámbialos por los tuyos.',
    costo: 'Tu costo por hora (USD)',
    horas: 'Horas por visita',
    margen: 'Margen %',
    usar: 'Usar este precio',
    descuento: 'Descuento en reparaciones % (0 = no se pone)',
    renovacion: 'Al terminar el año',
    renAuto: 'Se renueva sola',
    renManual: 'Termina y se avisa',
    cancelar: 'Días de aviso para cancelar',
    errPrecio: 'Escribe el precio al año, por ejemplo 289.00.',
    errSugerido: 'Escribe tu costo por hora, tus horas por visita y tu margen para sacar el precio sugerido, o escribe tu precio.',
    errDescuento: 'El descuento va de 0 a 100.',
    errCancelar: 'Los días de aviso van de 1 a 365.',
    resH: { es: 'Tu contrato en español', en: 'Tu contrato en inglés' } as Record<Lang, string>,
    copiar: 'Copiar',
    copiado: 'Copiado',
    descargar: 'Descargar .txt',
    imprimir: 'Imprimir / guardar en PDF',
    aviso: 'Plantilla informativa, no es asesoría legal. Revisa las reglas de contratos de servicio de tu estado.',
    avisoLiga: 'Ejemplo: la oficina de Texas que regula a los técnicos de aire acondicionado',
    agente: 'Esto lo haces tú una vez. El agente te avisa cada visita y cada renovación, cada lunes: ',
    agenteLiga: 'ver qué te llega',
  },
  en: {
    negocio: 'Your business name',
    negocioPh: 'Rivera Comfort Heating & Air',
    giro: 'Industry',
    equipo: 'Equipment covered (leave it empty to use the example)',
    t1: 'Visit 1',
    t2: 'Visit 2',
    precio: 'Price per year (leave it empty to use the suggested one)',
    precioPh: 'Empty = suggested price',
    calcH: 'Suggested price calculator',
    calcNota: 'The hourly cost and hours are examples. Change them to yours.',
    costo: 'Your cost per hour (USD)',
    horas: 'Hours per visit',
    margen: 'Margin %',
    usar: 'Use this price',
    descuento: 'Repair discount % (0 = left out)',
    renovacion: 'At the end of the year',
    renAuto: 'It renews automatically',
    renManual: 'It ends and you remind them',
    cancelar: 'Days of notice to cancel',
    errPrecio: 'Enter the price per year, for example 289.00.',
    errSugerido: 'Enter your cost per hour, hours per visit and margin to get the suggested price, or enter your price.',
    errDescuento: 'The discount goes from 0 to 100.',
    errCancelar: 'Days of notice go from 1 to 365.',
    resH: { en: 'Your agreement in English', es: 'Your agreement in Spanish' } as Record<Lang, string>,
    copiar: 'Copy',
    copiado: 'Copied',
    descargar: 'Download .txt',
    imprimir: 'Print / save as PDF',
    aviso: 'Informational template, not legal advice. Check your state’s rules for service contracts.',
    avisoLiga: 'Example: the Texas office that licenses A/C contractors',
    agente: 'You do this once. The agent reminds you of every visit and every renewal, every Monday: ',
    agenteLiga: 'see what you get',
  },
};

const ARCHIVO: Record<Lang, string> = { es: 'contrato-de-mantenimiento.txt', en: 'maintenance-agreement.txt' };
const TDLR = 'https://www.tdlr.texas.gov/acr/';

const selCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian';
const inCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian placeholder:text-graphite';
const lblCls = 'block text-base font-semibold text-grafito';

/** Entero dentro de [min, max]; null si no lo es. */
function leerEntero(s: string, min: number, max: number): number | null {
  const t = (s || '').trim().replace(/\s*%$/, '');
  if (!/^\d{1,4}$/.test(t)) return null;
  const n = Number(t);
  return n >= min && n <= max ? n : null;
}

function Copiar({ texto, t, alUsar }: { texto: string; t: (typeof TXT)['es']; alUsar: () => void }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="btn-ghost"
      onClick={() => {
        alUsar();
        navigator.clipboard?.writeText(texto).then(
          () => {
            setOk(true);
            setTimeout(() => setOk(false), 1800);
          },
          () => {},
        );
      }}
    >
      {ok ? t.copiado : t.copiar}
    </button>
  );
}

export function GeneradorContrato({ lang, ruta }: { lang: Lang; ruta: string }) {
  const t = TXT[lang];
  const g0 = giroDe('hvac');
  const [negocio, setNegocio] = useState('');
  const [giroId, setGiroId] = useState(g0.id);
  const [equipo, setEquipo] = useState('');
  const [t1, setT1] = useState(g0.temporadas_def[0]);
  const [t2, setT2] = useState(g0.temporadas_def[1]);
  const [precio, setPrecio] = useState('');
  const [costo, setCosto] = useState(DEF.costoHora);
  const [horas, setHoras] = useState(g0.horas_def);
  const [margen, setMargen] = useState(String(DEF.margen));
  const [descuento, setDescuento] = useState(String(DEF.descuento));
  const [renovacion, setRenovacion] = useState<'auto' | 'manual'>('auto');
  const [cancelar, setCancelar] = useState(String(DEF.cancelarDias));
  const usoEnviado = useRef(false);

  function usar() {
    if (usoEnviado.current || new URLSearchParams(window.location.search).has('prueba')) return;
    usoEnviado.current = true;
    fetch('/api/interes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tipo: 'uso', producto: PRODUCTO, ruta }),
    }).catch(() => {});
  }

  /** Envuelve un setter: cada cambio del dueño cuenta como uso (una vez por carga). */
  const al = (set: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    set(e.target.value);
    usar();
  };

  /** Imprimir: marca el contrato elegido con data-imprimir (el CSS de impresión oculta lo demás), imprime y quita la marca. */
  function imprimir(idioma: Lang) {
    usar();
    const pre = document.querySelector<HTMLElement>(`[data-resultado="mantenimiento"] [data-contrato="${idioma}"]`);
    if (!pre) return;
    document.querySelectorAll('[data-imprimir]').forEach((x) => x.removeAttribute('data-imprimir'));
    pre.setAttribute('data-imprimir', '');
    window.addEventListener('afterprint', () => pre.removeAttribute('data-imprimir'), { once: true });
    window.print();
  }

  const g = giroDe(giroId);
  const costoC = leerMonto(costo);
  const horasD = leerHoras(horas);
  const margenN = leerEntero(margen, 0, 500);
  const sug = costoC !== null && horasD !== null && margenN !== null ? precioSugerido(costoC, horasD, margenN).sugerido : null;
  const textoCuenta = costoC !== null && horasD !== null && margenN !== null ? cuenta(lang, costoC, horasD, margenN) : '';

  const precioC = precio.trim() ? leerMonto(precio) : sug;
  const descN = leerEntero(descuento, 0, 100);
  const cancelarN = leerEntero(cancelar, 1, 365);
  const error =
    precio.trim() && precioC === null
      ? t.errPrecio
      : precioC === null
        ? t.errSugerido
        : descN === null
          ? t.errDescuento
          : cancelarN === null
            ? t.errCancelar
            : '';

  const eq = equipo.trim();
  const datos: Datos | null =
    error || precioC === null
      ? null
      : {
          negocio: negocio.trim().slice(0, 80),
          giro: g.id,
          equipo: eq ? { es: eq, en: eq } : {},
          t1,
          t2,
          precio: precioC,
          descuento: descN ?? 0,
          renovacion,
          cancelar_dias: cancelarN ?? DEF.cancelarDias,
        };
  const textos: Record<Lang, string> | null = datos ? { es: contrato('es', datos), en: contrato('en', datos) } : null;
  const orden: Lang[] = lang === 'es' ? ['es', 'en'] : ['en', 'es'];

  function descargar(idioma: Lang) {
    if (!textos) return;
    usar();
    const blob = new Blob([textos[idioma]], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = ARCHIVO[idioma];
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <>
      {/* Al imprimir, solo se ve el contrato marcado con data-imprimir. Sin tocar globals.css. */}
      <style>{`@media print{body *{visibility:hidden!important}[data-imprimir],[data-imprimir] *{visibility:visible!important}[data-imprimir]{position:absolute;left:0;top:0;width:100%;border:0!important}}`}</style>
      <form onSubmit={(e) => e.preventDefault()} noValidate className="ring-card grid gap-4 px-5 py-6 sm:grid-cols-2 sm:px-6" data-herramienta="mantenimiento">
        <label className={lblCls}>
          {t.negocio}
          <input name="negocio" maxLength={80} value={negocio} onChange={al(setNegocio)} placeholder={t.negocioPh} className={inCls} autoComplete="organization" />
        </label>
        <label className={lblCls}>
          {t.giro}
          <select
            name="giro"
            value={giroId}
            onChange={(e) => {
              const ng = giroDe(e.target.value);
              setGiroId(ng.id);
              setT1(ng.temporadas_def[0]);
              setT2(ng.temporadas_def[1]);
              setHoras(ng.horas_def);
              usar();
            }}
            className={selCls}
          >
            {GIROS.map((x) => (
              <option key={x.id} value={x.id}>
                {x[lang]}
              </option>
            ))}
          </select>
        </label>
        <label className={`${lblCls} sm:col-span-2`}>
          {t.equipo}
          <input name="equipo" maxLength={160} value={equipo} onChange={al(setEquipo)} placeholder={g.equipo_def[lang]} className={inCls} autoComplete="off" />
        </label>
        <label className={lblCls}>
          {t.t1}
          <select name="t1" value={t1} onChange={al(setT1)} className={selCls}>
            {TEMPORADAS.map((x) => (
              <option key={x.id} value={x.id}>
                {x[lang]}
              </option>
            ))}
          </select>
        </label>
        <label className={lblCls}>
          {t.t2}
          <select name="t2" value={t2} onChange={al(setT2)} className={selCls}>
            {TEMPORADAS.map((x) => (
              <option key={x.id} value={x.id}>
                {x[lang]}
              </option>
            ))}
          </select>
        </label>

        <fieldset className="sm:col-span-2 border-y border-hair py-4">
          <legend className="text-base font-medium text-obsidian">{t.calcH}</legend>
          <p className="mt-1 text-base text-charcoal">{t.calcNota}</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            <label className={lblCls}>
              {t.costo}
              <input name="costo" inputMode="decimal" maxLength={12} value={costo} onChange={al(setCosto)} className={inCls} autoComplete="off" />
            </label>
            <label className={lblCls}>
              {t.horas}
              <input name="horas" inputMode="decimal" maxLength={4} value={horas} onChange={al(setHoras)} className={inCls} autoComplete="off" />
            </label>
            <label className={lblCls}>
              {t.margen}
              <input name="margen" inputMode="numeric" maxLength={4} value={margen} onChange={al(setMargen)} className={inCls} autoComplete="off" />
            </label>
          </div>
          <p className="mt-3 max-w-[72ch] text-body leading-[1.5] text-obsidian tabular-nums" data-cuenta aria-live="polite">
            {textoCuenta || t.errSugerido}
          </p>
          {sug !== null && (
            <p className="mt-3">
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  setPrecio(formatoMonto(sug).slice(1));
                  usar();
                }}
              >
                {t.usar}
              </button>
            </p>
          )}
        </fieldset>

        <label className={lblCls}>
          {t.precio}
          <input name="precio" inputMode="decimal" maxLength={20} value={precio} onChange={al(setPrecio)} placeholder={t.precioPh} className={inCls} autoComplete="off" />
        </label>
        <label className={lblCls}>
          {t.descuento}
          <input name="descuento" inputMode="numeric" maxLength={4} value={descuento} onChange={al(setDescuento)} className={inCls} autoComplete="off" />
        </label>
        <fieldset>
          <legend className={lblCls}>{t.renovacion}</legend>
          <div className="mt-2 grid gap-2">
            {(
              [
                ['auto', t.renAuto],
                ['manual', t.renManual],
              ] as const
            ).map(([v, l]) => (
              <label key={v} className="flex items-start gap-2.5 text-base leading-[1.45] text-charcoal">
                <input
                  type="radio"
                  name="renovacion"
                  value={v}
                  checked={renovacion === v}
                  onChange={() => {
                    setRenovacion(v);
                    usar();
                  }}
                  className="mt-0.5 h-4 w-4 accent-azul"
                />
                {l}
              </label>
            ))}
          </div>
        </fieldset>
        <label className={lblCls}>
          {t.cancelar}
          <input name="cancelar" type="number" min={1} max={365} inputMode="numeric" value={cancelar} onChange={al(setCancelar)} className={inCls} autoComplete="off" />
        </label>
      </form>

      <div aria-live="polite" className="mt-8" data-resultado="mantenimiento">
        {error ? (
          <p role="alert" className="text-base font-semibold text-obsidian">
            {error}
          </p>
        ) : (
          textos &&
          orden.map((idioma) => (
            <div key={idioma} className="mt-8 first:mt-0">
              <h3 className="text-sub font-semibold text-obsidian">{t.resH[idioma]}</h3>
              <pre
                lang={idioma}
                className="mt-4 whitespace-pre-wrap [overflow-wrap:anywhere] border-y border-hair py-4 font-sans text-body leading-[1.5] text-obsidian"
                data-contrato={idioma}
              >
                {textos[idioma]}
              </pre>
              <p className="mt-3 flex flex-wrap items-center gap-3">
                <Copiar texto={textos[idioma]} t={t} alUsar={usar} />
                <button type="button" className="btn-ghost" onClick={() => descargar(idioma)}>
                  {t.descargar}
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => imprimir(idioma)}
                >
                  {t.imprimir}
                </button>
              </p>
            </div>
          ))
        )}
        <p className="mt-6 max-w-[72ch] text-base leading-[1.5] text-charcoal">
          {t.aviso}{' '}
          <a href={TDLR} target="_blank" rel="noopener" className="liga">
            {t.avisoLiga} ↗
          </a>
        </p>
        <p className="mt-3 max-w-[72ch] text-body leading-[1.5] text-charcoal">
          {t.agente}
          <a href="#muestra" className="liga">
            {t.agenteLiga} ↓
          </a>
        </p>
      </div>
    </>
  );
}
