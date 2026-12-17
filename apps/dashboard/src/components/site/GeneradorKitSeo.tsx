'use client';

import { useEffect, useRef, useState } from 'react';
import { REGLAS, largo, mensajeFalta, paginaSuelta, type Lang, type Pagina } from '@/lib/kitSeo';

/**
 * Producto p-010 · herramienta gratis: 1 servicio × 1 ciudad en inglés y en español (0 tokens, sin servidor), con
 * paginaSuelta() de src/lib/kitSeo.ts (misma lógica que generar.py). Lo que escribe el dueño no sale del navegador.
 * Debajo, «Revisa tu portada»: POST /api/portada-seo (lectura pasiva de la portada, 0 tokens).
 * La primera vez que se arma con éxito o se revisa una portada manda un «uso» a /api/interes (sin datos); ?prueba=1 no.
 */

const PRODUCTO = 'p-010';
const OTRO = '__otro';
const MIN = REGLAS.topes.dueno_min;

type Giro = { es: string; en: string; servicios: Record<string, { en: string; es: string }> };
const GIROS = REGLAS.giros as unknown as Record<string, Giro>;
const CLAVES_GIRO = Object.keys(GIROS);

const TXT = {
  es: {
    negocio: 'Nombre del negocio',
    negocioPh: 'Techos García',
    giro: 'Giro',
    servicio: 'Servicio',
    otro: 'Otro',
    svcEn: 'Servicio en inglés',
    svcEnPh: 'deck repair',
    svcEs: 'Servicio en español',
    svcEsPh: 'reparación de terraza',
    ciudad: 'Ciudad y estado',
    ciudadPh: 'San Antonio, TX',
    telefono: 'Teléfono del negocio',
    telefonoPh: '(210) 555-0182',
    whatsapp: 'WhatsApp (opcional)',
    licencia: 'Número de licencia (opcional)',
    web: 'Tu web',
    webPh: 'tunegocio.com',
    idiomas: 'Idiomas que hablas',
    idiomasOp: [
      ['es_en', 'Español e inglés'],
      ['es', 'Español'],
      ['en', 'Inglés'],
    ],
    trabajoH: 'Un trabajo real que hiciste en esa ciudad',
    detalleH: 'Algo de esa ciudad que solo sabe quien trabaja ahí (el clima, las casas, las reglas)',
    enIngles: 'en inglés',
    enEspanol: 'en español',
    letras: (n: number) => `${n} letras (mínimo ${MIN})`,
    armar: 'Armar mi página',
    ejemplo: 'Llenar con el ejemplo',
    nota: 'Una página por ciudad solo sirve si dice algo tuyo de esa ciudad. Por eso te pedimos un trabajo real y un detalle del lugar.',
    faltaH: 'Antes de armar tu página, revisa esto:',
    resH: 'Tu página, en los dos idiomas',
    lblEs: 'Español',
    lblEn: 'Inglés',
    asiTeVe: 'Así te ve Google',
    letrasTitle: (n: number) => `Título: ${n} de 58 letras`,
    letrasMeta: (n: number) => `Descripción: ${n} de 155`,
    copiar: 'Copiar HTML',
    copiado: 'Copiado',
    bajarHtml: 'Descargar .html',
    bajarMd: 'Descargar .md',
    verCodigo: 'Ver el código',
    portadaH: 'Revisa tu portada',
    portadaSub: 'Leemos una sola vez la página principal de tu web, como la ve Google. No entramos a ninguna cuenta.',
    dominio: 'Tu web',
    revisar: 'Revisar mi portada',
    revisando: 'Revisando…',
    errorRed: 'No se pudo revisar. Intenta de nuevo en unos minutos.',
    filaTitle: 'Título',
    filaTitleExp: 'Es el titular que enseña Google. Lo mejor: de 1 a 60 letras.',
    filaDesc: 'Descripción',
    filaDescExp: 'Es el texto que sale bajo el titular en Google. Lo mejor: de 80 a 160 letras.',
    filaH1: 'Titular principal de la página',
    filaH1Exp: 'Le dice a Google de qué trata tu portada. Lo mejor: uno solo.',
    filaNeg: 'Tus datos escritos para Google (nombre y teléfono)',
    filaNegExp: 'Así Google sabe tu nombre y tu teléfono sin adivinar.',
    filaTel: 'Teléfono que se toca para llamar',
    filaTelExp: 'Desde el celular, tu cliente te llama con un solo toque.',
    sinTexto: 'No tiene.',
    nLetras: (n: number) => `${n} letras`,
    nH1: (n: number) => (n === 1 ? 'Tiene 1.' : `Tiene ${n}.`),
    noEncontrado: 'No los encontramos.',
    telSi: 'Sí hay.',
    telNo: 'No encontramos ninguno.',
    leida: 'Página leída: ',
  },
  en: {
    negocio: 'Business name',
    negocioPh: 'Techos García',
    giro: 'Trade',
    servicio: 'Service',
    otro: 'Other',
    svcEn: 'Service in English',
    svcEnPh: 'deck repair',
    svcEs: 'Service in Spanish',
    svcEsPh: 'reparación de terraza',
    ciudad: 'City and state',
    ciudadPh: 'San Antonio, TX',
    telefono: 'Business phone',
    telefonoPh: '(210) 555-0182',
    whatsapp: 'WhatsApp (optional)',
    licencia: 'License number (optional)',
    web: 'Your website',
    webPh: 'yourbusiness.com',
    idiomas: 'Languages you speak',
    idiomasOp: [
      ['es_en', 'English and Spanish'],
      ['es', 'Spanish'],
      ['en', 'English'],
    ],
    trabajoH: 'A real job you did in that city',
    detalleH: 'Something about that city only someone who works there knows (the weather, the houses, the rules)',
    enIngles: 'in English',
    enEspanol: 'in Spanish',
    letras: (n: number) => `${n} characters (minimum ${MIN})`,
    armar: 'Build my page',
    ejemplo: 'Fill in the example',
    nota: 'A city page only works if it says something of yours about that city. That is why we ask for a real job and a local detail.',
    faltaH: 'Before we build your page, check this:',
    resH: 'Your page, in both languages',
    lblEs: 'Spanish',
    lblEn: 'English',
    asiTeVe: 'How Google shows you',
    letrasTitle: (n: number) => `Title: ${n} of 58 characters`,
    letrasMeta: (n: number) => `Description: ${n} of 155`,
    copiar: 'Copy HTML',
    copiado: 'Copied',
    bajarHtml: 'Download .html',
    bajarMd: 'Download .md',
    verCodigo: 'See the code',
    portadaH: 'Check your homepage',
    portadaSub: 'We read your website’s main page once, the way Google sees it. We do not log into any account.',
    dominio: 'Your website',
    revisar: 'Check my homepage',
    revisando: 'Checking…',
    errorRed: 'Could not check it. Try again in a few minutes.',
    filaTitle: 'Title',
    filaTitleExp: 'It is the headline Google shows. Best: 1 to 60 characters.',
    filaDesc: 'Description',
    filaDescExp: 'It is the text under the headline on Google. Best: 80 to 160 characters.',
    filaH1: 'Main headline on the page',
    filaH1Exp: 'It tells Google what your homepage is about. Best: just one.',
    filaNeg: 'Your details written for Google (name and phone)',
    filaNegExp: 'That way Google knows your name and phone without guessing.',
    filaTel: 'Phone number you tap to call',
    filaTelExp: 'On a phone, your customer calls you with one tap.',
    sinTexto: 'None.',
    nLetras: (n: number) => `${n} characters`,
    nH1: (n: number) => (n === 1 ? 'It has 1.' : `It has ${n}.`),
    noEncontrado: 'We did not find them.',
    telSi: 'Yes.',
    telNo: 'We did not find one.',
    leida: 'Page read: ',
  },
};

type Tx = (typeof TXT)['es'];

const selCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian';
const inCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian placeholder:text-graphite';
const lblCls = 'block text-base font-semibold text-grafito';
const preCls = 'whitespace-pre-wrap font-sans text-body leading-[1.5] text-obsidian [overflow-wrap:anywhere]';

type Estado = Record<string, string>;

type Portada = {
  dominio: string;
  url: string;
  title: { texto: string; letras: number } | null;
  descripcion: { texto: string; letras: number } | null;
  h1: { n: number; texto: string[] };
  negocio: { tipo: string; nombre: string; telefono: string; direccion: boolean; area: boolean } | null;
  tel_liga: boolean;
};

function primerServicio(giro: string): string {
  const k = Object.keys(GIROS[giro]?.servicios ?? {});
  return k[0] ?? OTRO;
}

const INICIAL: Estado = {
  negocio: '',
  giro: CLAVES_GIRO[0],
  servicio: primerServicio(CLAVES_GIRO[0]),
  servicio_en: '',
  servicio_es: '',
  ciudad: '',
  telefono: '',
  whatsapp: '',
  licencia: '',
  web: '',
  idiomas: 'es_en',
  trabajo_en: '',
  trabajo_es: '',
  detalle_en: '',
  detalle_es: '',
};

function sinHttps(url: string): string {
  return url.replace(/^https?:\/\//, '');
}

function bajar(nombre: string, texto: string, tipo: string) {
  const blob = new Blob([texto], { type: `${tipo};charset=utf-8` });
  const href = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = href;
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}

function CopiarHtml({ texto, t }: { texto: string; t: Tx }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="btn-ghost"
      onClick={() => {
        navigator.clipboard?.writeText(texto).then(
          () => {
            setOk(true);
            setTimeout(() => setOk(false), 2000);
          },
          () => {},
        );
      }}
    >
      {ok ? t.copiado : t.copiar}
    </button>
  );
}

function Bloque({ p, t, lblIdioma }: { p: Pagina; t: Tx; lblIdioma: string }) {
  const base = p.url.split('/').filter(Boolean).pop() || 'pagina';
  return (
    <div className="min-w-0" data-lang={p.lang}>
      <p className="mono-label text-graphite">{lblIdioma}</p>
      <div lang={p.lang} className="mt-2 border-y border-hair py-3">
        <p className="mono-label text-graphite">{t.asiTeVe}</p>
        <p className="mt-1.5 text-base text-charcoal [overflow-wrap:anywhere]">{sinHttps(p.url)}</p>
        <p className="mt-1 text-sub font-semibold leading-[1.38] text-obsidian">{p.title}</p>
        <p className="mt-1 text-base leading-[1.5] text-charcoal">{p.meta}</p>
        <p className="mono-label mt-2 tabular-nums text-graphite">
          {t.letrasTitle(largo(p.title))} · {t.letrasMeta(largo(p.meta))}
        </p>
      </div>
      <p lang={p.lang} className="mt-3 text-body font-semibold text-obsidian">
        {p.h1}
      </p>
      <p className="mt-3 flex flex-wrap items-center gap-3">
        <CopiarHtml texto={p.html} t={t} />
        <button type="button" className="btn-ghost" onClick={() => bajar(`${base}.html`, p.html, 'text/html')}>
          {t.bajarHtml}
        </button>
        <button type="button" className="btn-ghost" onClick={() => bajar(`${base}.md`, p.md, 'text/markdown')}>
          {t.bajarMd}
        </button>
      </p>
      <details className="mt-3 border-y border-hair py-2">
        <summary className="liga cursor-pointer text-base">{t.verCodigo}</summary>
        <pre lang={p.lang} className={`mt-2 ${preCls}`}>
          {p.html}
        </pre>
      </details>
    </div>
  );
}

function Fila({ ok, h, exp, dato }: { ok: boolean; h: string; exp: string; dato: React.ReactNode }) {
  return (
    <li className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-3.5" data-ok={ok ? '1' : '0'}>
      <span aria-hidden className="text-body font-semibold text-obsidian">
        {ok ? '✓' : '✗'}
      </span>
      <span>
        <span className="block text-base font-medium text-obsidian">
          <span className="sr-only">{ok ? '✓ ' : '✗ '}</span>
          {h}
        </span>
        <span className="block text-base leading-[1.5] text-obsidian [overflow-wrap:anywhere]">{dato}</span>
        <span className="block text-base leading-[1.5] text-charcoal">{exp}</span>
      </span>
    </li>
  );
}

import { Pausa } from './Pausa';

export function GeneradorKitSeo(props: Parameters<typeof GeneradorKitSeoActivo>[0]) {
  if (process.env.NEXT_PUBLIC_READ_ONLY === '1') return <Pausa lang={props.lang} />;
  return <GeneradorKitSeoActivo {...props} />;
}

function GeneradorKitSeoActivo({ lang, ruta }: { lang: Lang; ruta: string }) {
  const t = TXT[lang];
  const [d, setD] = useState<Estado>(INICIAL);
  const [paginas, setPaginas] = useState<Record<Lang, Pagina> | null>(null);
  const [faltan, setFaltan] = useState<string[] | null>(null);
  const [dominio, setDominio] = useState('');
  const [portada, setPortada] = useState<Portada | null>(null);
  const [errPortada, setErrPortada] = useState('');
  const [revisando, setRevisando] = useState(false);
  const usoEnviado = useRef(false);
  const resultado = useRef<HTMLDivElement>(null);
  const dominioTocado = useRef(false);

  const giro = GIROS[d.giro];
  const catalogo = Object.entries(giro?.servicios ?? {});
  const conOtro = catalogo.length === 0 || d.servicio === OTRO;
  const orden: Lang[] = lang === 'en' ? ['en', 'es'] : ['es', 'en'];

  useEffect(() => {
    const w = new URLSearchParams(window.location.search).get('web');
    if (w) {
      dominioTocado.current = true;
      setDominio(w.slice(0, 200));
    }
  }, []);

  useEffect(() => {
    if ((paginas || faltan) && resultado.current) resultado.current.focus();
  }, [paginas, faltan]);

  function marcarUso() {
    if (usoEnviado.current || new URLSearchParams(window.location.search).has('prueba')) return;
    usoEnviado.current = true;
    fetch('/api/interes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tipo: 'uso', producto: PRODUCTO, ruta }),
    }).catch(() => {});
  }

  function poner(k: string, v: string) {
    setD((x) => {
      const n = { ...x, [k]: v };
      if (k === 'giro') {
        n.servicio = primerServicio(v);
      }
      return n;
    });
    if (k === 'web' && !dominioTocado.current) setDominio(v);
  }

  function llenarEjemplo() {
    const m = REGLAS.muestra as Record<string, string>;
    setD({ ...INICIAL, ...m, servicio_en: '', servicio_es: '' });
    if (!dominioTocado.current) setDominio(m.web || '');
    setPaginas(null);
    setFaltan(null);
  }

  function armar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    let servicio = d.servicio;
    if (conOtro) {
      const en = d.servicio_en.trim();
      const es = d.servicio_es.trim();
      servicio = en || es ? `${en} / ${es}` : '';
    }
    const r = paginaSuelta({
      negocio: d.negocio,
      giro: d.giro,
      servicio,
      ciudad: d.ciudad,
      telefono: d.telefono,
      whatsapp: d.whatsapp,
      licencia: d.licencia,
      web: d.web,
      idiomas: d.idiomas,
      trabajo_en: d.trabajo_en,
      trabajo_es: d.trabajo_es,
      detalle_en: d.detalle_en,
      detalle_es: d.detalle_es,
    });
    if (r.ok) {
      setFaltan(null);
      setPaginas(r.paginas);
      marcarUso();
    } else {
      setPaginas(null);
      const cods = Array.from(new Set(r.faltan.map((c) => c.split(': ')[0])));
      setFaltan(cods.map((c) => mensajeFalta(c, lang)));
    }
  }

  async function revisar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setRevisando(true);
    setErrPortada('');
    setPortada(null);
    try {
      const r = await fetch('/api/portada-seo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dominio, lang }),
      });
      const j = (await r.json().catch(() => ({}))) as Portada & { error?: string };
      if (!r.ok || j.error) setErrPortada(j.error || t.errorRed);
      else {
        setPortada(j);
        marcarUso();
      }
    } catch {
      setErrPortada(t.errorRed);
    } finally {
      setRevisando(false);
    }
  }

  const area = (k: string, etiqueta: string, idioma: Lang) => (
    <label className={lblCls}>
      {etiqueta}
      <textarea
        name={k}
        lang={idioma}
        rows={3}
        maxLength={REGLAS.topes.dueno_max}
        value={d[k]}
        onChange={(e) => poner(k, e.target.value)}
        className={`${inCls} py-3`}
      />
      <span className="mono-label mt-1 block tabular-nums text-graphite">{t.letras(largo(d[k].replace(/\s+/g, ' ').trim()))}</span>
    </label>
  );

  return (
    <>
      <form onSubmit={armar} className="ring-card grid gap-4 px-5 py-6 sm:grid-cols-2 sm:px-6" data-herramienta="kit-seo">
        <label className={lblCls}>
          {t.negocio}
          <input name="negocio" maxLength={80} placeholder={t.negocioPh} value={d.negocio} onChange={(e) => poner('negocio', e.target.value)} className={inCls} autoComplete="organization" />
        </label>
        <label className={lblCls}>
          {t.giro}
          <select name="giro" value={d.giro} onChange={(e) => poner('giro', e.target.value)} className={selCls}>
            {CLAVES_GIRO.map((k) => (
              <option key={k} value={k}>
                {GIROS[k][lang]}
              </option>
            ))}
          </select>
        </label>
        {catalogo.length > 0 && (
          <label className={`${lblCls} sm:col-span-2`}>
            {t.servicio}
            <select name="servicio" value={d.servicio} onChange={(e) => poner('servicio', e.target.value)} className={selCls}>
              {catalogo.map(([k, s]) => (
                <option key={k} value={k}>
                  {s[lang]}
                </option>
              ))}
              <option value={OTRO}>{t.otro}</option>
            </select>
          </label>
        )}
        {conOtro && (
          <>
            <label className={lblCls}>
              {t.svcEn}
              <input name="servicio_en" lang="en" maxLength={60} placeholder={t.svcEnPh} value={d.servicio_en} onChange={(e) => poner('servicio_en', e.target.value)} className={inCls} autoComplete="off" />
            </label>
            <label className={lblCls}>
              {t.svcEs}
              <input name="servicio_es" lang="es" maxLength={60} placeholder={t.svcEsPh} value={d.servicio_es} onChange={(e) => poner('servicio_es', e.target.value)} className={inCls} autoComplete="off" />
            </label>
          </>
        )}
        <label className={lblCls}>
          {t.ciudad}
          <input name="ciudad" maxLength={80} placeholder={t.ciudadPh} value={d.ciudad} onChange={(e) => poner('ciudad', e.target.value)} className={inCls} autoComplete="off" />
        </label>
        <label className={lblCls}>
          {t.telefono}
          <input name="telefono" inputMode="tel" maxLength={20} placeholder={t.telefonoPh} value={d.telefono} onChange={(e) => poner('telefono', e.target.value)} className={inCls} autoComplete="tel" />
        </label>
        <label className={lblCls}>
          {t.whatsapp}
          <input name="whatsapp" inputMode="tel" maxLength={20} value={d.whatsapp} onChange={(e) => poner('whatsapp', e.target.value)} className={inCls} autoComplete="off" />
        </label>
        <label className={lblCls}>
          {t.licencia}
          <input name="licencia" maxLength={40} value={d.licencia} onChange={(e) => poner('licencia', e.target.value)} className={inCls} autoComplete="off" />
        </label>
        <label className={lblCls}>
          {t.web}
          <input name="web" inputMode="url" maxLength={200} placeholder={t.webPh} value={d.web} onChange={(e) => poner('web', e.target.value)} className={inCls} autoComplete="url" />
        </label>
        <label className={lblCls}>
          {t.idiomas}
          <select name="idiomas" value={d.idiomas} onChange={(e) => poner('idiomas', e.target.value)} className={selCls}>
            {t.idiomasOp.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <fieldset className="grid gap-4 sm:col-span-2 sm:grid-cols-2">
          <legend className="mb-2 text-base font-semibold text-obsidian">{t.trabajoH}</legend>
          {area('trabajo_en', t.enIngles, 'en')}
          {area('trabajo_es', t.enEspanol, 'es')}
        </fieldset>
        <fieldset className="grid gap-4 sm:col-span-2 sm:grid-cols-2">
          <legend className="mb-2 text-base font-semibold text-obsidian">{t.detalleH}</legend>
          {area('detalle_en', t.enIngles, 'en')}
          {area('detalle_es', t.enEspanol, 'es')}
        </fieldset>
        <div className="sm:col-span-2">
          <p className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="submit" className="btn-fill">
              {t.armar}
            </button>
            <button type="button" className="liga text-base" onClick={llenarEjemplo}>
              {t.ejemplo}
            </button>
          </p>
          <p className="mt-3 max-w-[72ch] text-base leading-[1.5] text-charcoal">{t.nota}</p>
        </div>
      </form>

      {faltan && (
        <div ref={resultado} tabIndex={-1} role="alert" className="mt-6 border-y border-hair py-4" data-resultado="error">
          <p className="text-base font-semibold text-obsidian">{t.faltaH}</p>
          <ul className="mt-2">
            {faltan.map((m) => (
              <li key={m} className="text-base leading-[1.5] text-obsidian">
                <span aria-hidden className="mr-2 text-graphite">
                  –
                </span>
                {m}
              </li>
            ))}
          </ul>
        </div>
      )}

      {paginas && (
        <div ref={resultado} tabIndex={-1} aria-live="polite" className="mt-8" data-resultado="ok">
          <h3 className="text-sub font-semibold text-obsidian">{t.resH}</h3>
          <div className="mt-4 grid gap-x-8 gap-y-8 lg:grid-cols-2">
            {orden.map((l) => (
              <Bloque key={l} p={paginas[l]} t={t} lblIdioma={l === 'es' ? t.lblEs : t.lblEn} />
            ))}
          </div>
        </div>
      )}

      <div className="pt-12">
        <h3 className="text-sub font-semibold text-obsidian">{t.portadaH}</h3>
        <p className="mt-1 max-w-[72ch] text-base leading-[1.5] text-charcoal">{t.portadaSub}</p>
        <form onSubmit={revisar} className="ring-card mt-4 grid gap-4 px-5 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:px-6" data-herramienta="portada-seo">
          <label className={lblCls}>
            {t.dominio}
            <input
              name="dominio"
              inputMode="url"
              maxLength={200}
              required
              placeholder={t.webPh}
              value={dominio}
              onChange={(e) => {
                dominioTocado.current = true;
                setDominio(e.target.value);
              }}
              className={inCls}
              autoComplete="url"
            />
          </label>
          <div>
            <button type="submit" className="btn-fill" disabled={revisando}>
              {revisando ? t.revisando : t.revisar}
            </button>
          </div>
        </form>
        {errPortada && (
          <p role="alert" className="mt-3 text-base font-semibold text-obsidian">
            {errPortada}
          </p>
        )}
        {portada && (
          <div className="mt-6" aria-live="polite" data-portada="ok">
            <p className="mono-label text-graphite [overflow-wrap:anywhere]">
              {t.leida}
              {sinHttps(portada.url)}
            </p>
            <ul className="mt-3 divide-y divide-hair border-y border-hair">
              <Fila
                ok={!!portada.title && portada.title.letras >= 1 && portada.title.letras <= 60}
                h={t.filaTitle}
                exp={t.filaTitleExp}
                dato={portada.title ? `«${portada.title.texto}» · ${t.nLetras(portada.title.letras)}` : t.sinTexto}
              />
              <Fila
                ok={!!portada.descripcion && portada.descripcion.letras >= 80 && portada.descripcion.letras <= 160}
                h={t.filaDesc}
                exp={t.filaDescExp}
                dato={portada.descripcion ? `«${portada.descripcion.texto}» · ${t.nLetras(portada.descripcion.letras)}` : t.sinTexto}
              />
              <Fila
                ok={portada.h1.n === 1}
                h={t.filaH1}
                exp={t.filaH1Exp}
                dato={
                  <>
                    {t.nH1(portada.h1.n)}
                    {portada.h1.texto.map((x, i) => (
                      <span key={i} className="block">
                        «{x}»
                      </span>
                    ))}
                  </>
                }
              />
              <Fila
                ok={!!portada.negocio}
                h={t.filaNeg}
                exp={t.filaNegExp}
                dato={portada.negocio ? `${portada.negocio.tipo} · ${portada.negocio.nombre || '—'}${portada.negocio.telefono ? ` · ${portada.negocio.telefono}` : ''}` : t.noEncontrado}
              />
              <Fila ok={portada.tel_liga} h={t.filaTel} exp={t.filaTelExp} dato={portada.tel_liga ? t.telSi : t.telNo} />
            </ul>
          </div>
        )}
      </div>
    </>
  );
}