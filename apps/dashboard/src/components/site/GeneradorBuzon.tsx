'use client';

import { useState } from 'react';
import {
  GIROS,
  MOMENTOS,
  ORDENES,
  PROMESAS,
  armarSaludo,
  armarTexto,
  codificacionSms,
  contarPalabras,
  segundosEstimados,
  sinAcentosSms,
  type DatosBuzon,
  type Giro,
  type Idioma,
  type Momento,
  type Orden,
  type Promesa,
} from '@/lib/buzon';

/**
 * Área 01 · generador de saludo de buzón + texto de llamada perdida. 0 tokens, cero fetch:
 * todo se arma con plantillas fijas de lib/buzon.ts y se recalcula al escribir.
 */

const TXT = {
  es: {
    negocio: 'Nombre del negocio',
    negocioPh: 'Plomería Rivera',
    vacio: '[Nombre del negocio]',
    giro: 'Giro',
    momento: 'Cuándo suena este saludo',
    orden: 'Idiomas y orden',
    promesa: 'Cuándo devuelve la llamada',
    promesaAyuda: 'Lo eliges tú; la herramienta no promete nada por ti.',
    horario: 'Horario (opcional)',
    horarioPh: 'Mon–Fri 8am–6pm',
    web: 'Sitio web (opcional)',
    webPh: 'riveraplumbing.com',
    texto: 'También mando un texto automático a cada llamada perdida',
    saludoH: 'Guion del saludo',
    smsH: 'Texto de llamada perdida (SMS)',
    lang: { es: 'Español', en: 'English' } as Record<Idioma, string>,
    bilingue: 'Español + inglés en un solo SMS',
    separados: 'No caben los dos idiomas en 3 segmentos: manda el del idioma del cliente.',
    palabras: 'palabras',
    seg: 's',
    estimado: 'estimado a ~150 palabras por minuto',
    total: 'Grabación completa',
    largo: 'Recórtalo: lo que no cabe en 30 s mejor mándalo por texto.',
    caracteres: 'caracteres',
    segmentos: (n: number) => (n === 1 ? '1 segmento' : `${n} segmentos`),
    culpables: 'Lo que lo pasa a UCS-2:',
    sinAcentos: 'Versión sin acentos que encarecen el SMS',
    ocultar: 'Ocultar versión sin acentos',
    sinAcentosH: 'Sin acentos que encarecen (é, ñ, ¿ y ¡ se quedan: son GSM-7)',
    copiar: 'Copiar',
    copiado: 'Copiado',
    descargar: 'Descargar .txt',
    privado: 'Nada sale de tu navegador: no se envía ni se guarda ningún dato.',
    archivo: 'saludo-buzon.txt',
    stopNota: 'El SMS lleva la instrucción STOP para darse de baja.',
  },
  en: {
    negocio: 'Business name',
    negocioPh: 'Rivera Plumbing',
    vacio: '[Business name]',
    giro: 'Industry',
    momento: 'When this greeting plays',
    orden: 'Languages and order',
    promesa: 'When you call back',
    promesaAyuda: 'You choose it; the tool does not promise anything for you.',
    horario: 'Business hours (optional)',
    horarioPh: 'Mon–Fri 8am–6pm',
    web: 'Website (optional)',
    webPh: 'riveraplumbing.com',
    texto: 'I also send an automatic text to every missed call',
    saludoH: 'Greeting script',
    smsH: 'Missed call text back (SMS)',
    lang: { es: 'Español', en: 'English' } as Record<Idioma, string>,
    bilingue: 'English + Spanish in one SMS',
    separados: 'Both languages do not fit in 3 segments: send the one in the caller’s language.',
    palabras: 'words',
    seg: 's',
    estimado: 'estimated at ~150 words per minute',
    total: 'Full recording',
    largo: 'Trim it: whatever does not fit in 30 s is better sent by text.',
    caracteres: 'characters',
    segmentos: (n: number) => (n === 1 ? '1 segment' : `${n} segments`),
    culpables: 'What switches it to UCS-2:',
    sinAcentos: 'Version without the accents that make the SMS cost more',
    ocultar: 'Hide version without accents',
    sinAcentosH: 'Without costly accents (é, ñ, ¿ and ¡ stay: they are GSM-7)',
    copiar: 'Copy',
    copiado: 'Copied',
    descargar: 'Download .txt',
    privado: 'Nothing leaves your browser: no data is sent or stored.',
    archivo: 'voicemail-greeting.txt',
    stopNota: 'The SMS includes the STOP opt-out instruction.',
  },
};

const inCls =
  'mt-1.5 h-11 w-full border border-hair bg-white px-3 text-[15px] text-obsidian focus:border-obsidian focus:outline-none focus-visible:ring-2 focus-visible:ring-obsidian/30';
const ligaBtn =
  'text-[13px] text-obsidian underline decoration-hair underline-offset-4 transition-colors hover:decoration-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-obsidian/30';

function BotonCopiar({ texto, lang }: { texto: string; lang: 'es' | 'en' }) {
  const t = TXT[lang];
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard
          .writeText(texto)
          .then(() => {
            setOk(true);
            setTimeout(() => setOk(false), 1500);
          })
          .catch(() => {});
      }}
      className={ligaBtn}
    >
      {ok ? t.copiado : t.copiar}
    </button>
  );
}

function ContadorSms({ texto, lang }: { texto: string; lang: 'es' | 'en' }) {
  const t = TXT[lang];
  const c = codificacionSms(texto);
  return (
    <p className="mt-2 font-mono text-[12px] tabular-nums text-graphite">
      {c.caracteres} {t.caracteres} · {c.codificacion} · {t.segmentos(c.segmentos)}
      {c.codificacion === 'UCS-2' && (
        <span className="block font-sans text-[13px] text-charcoal">
          {t.culpables}{' '}
          {c.culpables.map((x) => (
            <code key={x} className="mr-1.5 border border-hair bg-white px-1 font-mono text-obsidian">
              {x}
            </code>
          ))}
        </span>
      )}
    </p>
  );
}

function BloqueSms({ titulo, texto, lang }: { titulo: string; texto: string; lang: 'es' | 'en' }) {
  const t = TXT[lang];
  const [ver, setVer] = useState(false);
  const c = codificacionSms(texto);
  const barato = sinAcentosSms(texto);
  return (
    <div className="py-4">
      <div className="flex items-baseline justify-between gap-4">
        <p className="mono-label text-graphite">{titulo}</p>
        <BotonCopiar texto={texto} lang={lang} />
      </div>
      <p className="mt-2 whitespace-pre-line text-[15px] leading-[1.55] text-obsidian">{texto}</p>
      <ContadorSms texto={texto} lang={lang} />
      {c.codificacion === 'UCS-2' && barato !== texto && (
        <div className="mt-3">
          <button type="button" onClick={() => setVer((v) => !v)} className={ligaBtn} aria-expanded={ver}>
            {ver ? t.ocultar : t.sinAcentos}
          </button>
          {ver && (
            <div className="mt-3 border-l border-hair pl-4">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-[13px] text-stone">{t.sinAcentosH}</p>
                <BotonCopiar texto={barato} lang={lang} />
              </div>
              <p className="mt-1.5 whitespace-pre-line text-[15px] leading-[1.55] text-obsidian">{barato}</p>
              <ContadorSms texto={barato} lang={lang} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function GeneradorBuzon({ lang }: { lang: 'es' | 'en' }) {
  const t = TXT[lang];
  const es = lang === 'es';
  const [negocio, setNegocio] = useState('');
  const [giro, setGiro] = useState<Giro>('general');
  const [momento, setMomento] = useState<Momento>('fuera');
  const [orden, setOrden] = useState<Orden>(es ? 'es-en' : 'en-es');
  const [promesa, setPromesa] = useState<Promesa>('siguiente');
  const [horario, setHorario] = useState('');
  const [web, setWeb] = useState('');
  const [textoDeVuelta, setTextoDeVuelta] = useState(true);

  const d: DatosBuzon = {
    negocio: negocio.trim() || t.vacio,
    giro,
    momento,
    orden,
    promesa,
    horario,
    web,
    textoDeVuelta,
  };
  const saludo = armarSaludo(d);
  const sms = textoDeVuelta ? armarTexto(d) : null;
  const partes = saludo.orden.map((l) => ({ l, txt: saludo[l] ?? '' }));
  const completo = partes.map((p) => p.txt).join(' ');
  const segTotal = segundosEstimados(completo);

  const smsLista: { titulo: string; texto: string }[] = [];
  if (sms?.bilingue) smsLista.push({ titulo: t.bilingue, texto: sms.bilingue });
  else if (sms) for (const l of saludo.orden) if (sms[l]) smsLista.push({ titulo: t.lang[l], texto: sms[l]! });

  function todoTxt(): string {
    const L: string[] = [];
    L.push(`${t.saludoH} — ${negocio.trim() || t.vacio}`);
    L.push('');
    for (const p of partes) {
      L.push(`[${t.lang[p.l]} · ${contarPalabras(p.txt)} ${t.palabras} · ~${segundosEstimados(p.txt)} ${t.seg}]`);
      L.push(p.txt);
      L.push('');
    }
    L.push(`${t.total}: ${contarPalabras(completo)} ${t.palabras} · ~${segTotal} ${t.seg} (${t.estimado})`);
    if (smsLista.length) {
      L.push('');
      L.push(t.smsH);
      for (const s of smsLista) {
        const c = codificacionSms(s.texto);
        L.push('');
        L.push(`[${s.titulo} · ${c.caracteres} ${t.caracteres} · ${c.codificacion} · ${t.segmentos(c.segmentos)}]`);
        L.push(s.texto);
        if (c.codificacion === 'UCS-2') {
          const b = sinAcentosSms(s.texto);
          if (b !== s.texto) {
            const cb = codificacionSms(b);
            L.push('');
            L.push(`[${t.sinAcentosH} · ${cb.caracteres} ${t.caracteres} · ${cb.codificacion} · ${t.segmentos(cb.segmentos)}]`);
            L.push(b);
          }
        }
      }
    }
    L.push('');
    L.push('omona.tech');
    return L.join('\n');
  }

  function descargar() {
    const blob = new Blob([todoTxt()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = t.archivo;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div>
      <form onSubmit={(e) => e.preventDefault()} className="grid gap-4 border-y border-obsidian bg-white px-4 py-5 sm:grid-cols-2 sm:px-5">
        <label className="block text-[13.5px] font-medium text-obsidian sm:col-span-2">
          {t.negocio}
          <input
            type="text"
            maxLength={60}
            value={negocio}
            onChange={(e) => setNegocio(e.target.value)}
            placeholder={t.negocioPh}
            autoComplete="organization"
            className={inCls}
          />
        </label>
        <label className="block text-[13.5px] font-medium text-obsidian">
          {t.giro}
          <select value={giro} onChange={(e) => setGiro(e.target.value as Giro)} className={inCls}>
            {GIROS.map((g) => (
              <option key={g.id} value={g.id}>
                {es ? g.es : g.en}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-[13.5px] font-medium text-obsidian">
          {t.momento}
          <select value={momento} onChange={(e) => setMomento(e.target.value as Momento)} className={inCls}>
            {MOMENTOS.map((m) => (
              <option key={m.id} value={m.id}>
                {es ? m.es : m.en}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-[13.5px] font-medium text-obsidian">
          {t.orden}
          <select value={orden} onChange={(e) => setOrden(e.target.value as Orden)} className={inCls}>
            {ORDENES.map((o) => (
              <option key={o.id} value={o.id}>
                {es ? o.es : o.en}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-[13.5px] font-medium text-obsidian">
          {t.promesa}
          <select value={promesa} onChange={(e) => setPromesa(e.target.value as Promesa)} className={inCls} aria-describedby="promesa-ayuda">
            {PROMESAS.map((p) => (
              <option key={p.id} value={p.id}>
                {es ? p.es : p.en}
              </option>
            ))}
          </select>
          <span id="promesa-ayuda" className="mt-1 block text-[12.5px] font-normal text-stone">
            {t.promesaAyuda}
          </span>
        </label>
        <label className="block text-[13.5px] font-medium text-obsidian">
          {t.horario}
          <input type="text" maxLength={60} value={horario} onChange={(e) => setHorario(e.target.value)} placeholder={t.horarioPh} className={inCls} />
        </label>
        <label className="block text-[13.5px] font-medium text-obsidian">
          {t.web}
          <input type="text" maxLength={60} value={web} onChange={(e) => setWeb(e.target.value)} placeholder={t.webPh} className={inCls} />
        </label>
        <label className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-charcoal sm:col-span-2">
          <input
            type="checkbox"
            checked={textoDeVuelta}
            onChange={(e) => setTextoDeVuelta(e.target.checked)}
            className="mt-1 h-4 w-4 accent-obsidian"
          />
          <span>{t.texto}</span>
        </label>
      </form>

      <div aria-live="polite" className="mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-[20px] font-semibold leading-[1.25] tracking-[-0.02em] text-obsidian">{t.saludoH}</h2>
          <div className="flex items-center gap-3">
            <BotonCopiar texto={todoTxt()} lang={lang} />
            <button type="button" onClick={descargar} className="btn-fill">
              {t.descargar}
            </button>
          </div>
        </div>
        <div className="mt-4 divide-y divide-hair border-y border-hair">
          {partes.map((p) => (
            <div key={p.l} className="py-4">
              <div className="flex items-baseline justify-between gap-4">
                <p className="mono-label text-graphite">{t.lang[p.l]}</p>
                <BotonCopiar texto={p.txt} lang={lang} />
              </div>
              <p lang={p.l === 'es' ? 'es-US' : 'en-US'} className="mt-2 text-[15.5px] leading-[1.6] text-obsidian">
                {p.txt}
              </p>
              <p className="mt-2 font-mono text-[12px] tabular-nums text-graphite">
                {contarPalabras(p.txt)} {t.palabras} · ~{segundosEstimados(p.txt)} {t.seg}
              </p>
            </div>
          ))}
          <div className="py-3">
            <p className="font-mono text-[12px] tabular-nums text-obsidian">
              {t.total}: {contarPalabras(completo)} {t.palabras} · ~{segTotal} {t.seg}{' '}
              <span className="font-sans text-stone">({t.estimado})</span>
            </p>
            {segTotal > 30 && <p className="mt-1.5 text-[14px] font-medium text-obsidian">{t.largo}</p>}
          </div>
        </div>

        {sms && (
          <>
            <h2 className="mt-10 text-[20px] font-semibold leading-[1.25] tracking-[-0.02em] text-obsidian">{t.smsH}</h2>
            {smsLista.length > 1 && <p className="mt-1 text-[13.5px] text-stone">{t.separados}</p>}
            <div className="mt-4 divide-y divide-hair border-y border-hair">
              {smsLista.map((s) => (
                <BloqueSms key={s.titulo} titulo={s.titulo} texto={s.texto} lang={lang} />
              ))}
            </div>
            <p className="mt-2 text-[13px] text-stone">{t.stopNota}</p>
          </>
        )}
        <p className="mt-4 text-[13px] text-stone">{t.privado}</p>
      </div>
    </div>
  );
}
