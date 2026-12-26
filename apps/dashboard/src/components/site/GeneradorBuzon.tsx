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
    giro: 'Tipo de negocio',
    momento: 'Cuándo suena este saludo',
    orden: 'En qué idioma',
    promesa: 'Cuándo regresas la llamada',
    promesaAyuda: 'El saludo lo va a prometer. Escoge lo que sí puedas cumplir.',
    horario: 'Tu horario (opcional)',
    horarioPh: 'Mon–Fri 8am–6pm',
    web: 'Tu página web (opcional)',
    webPh: 'riveraplumbing.com',
    texto: 'Que el saludo diga: «Le mandamos un mensaje de texto en un momento». Quita la palomita si no lo vas a mandar. Esta página lo escribe, pero no lo manda.',
    saludoH: 'Tu saludo, listo para grabar',
    smsH: 'Tu mensaje de texto: cópialo y mándalo tú',
    lang: { es: 'Español', en: 'English' } as Record<Idioma, string>,
    bilingue: 'Español e inglés en un solo mensaje',
    separados: 'Juntos, los dos idiomas pasan de 3 mensajes. Manda solo el del idioma de tu cliente.',
    cuenta: (p: number, s: number) => `${p} palabras · unos ${s} segundos`,
    estimado: 'a 150 palabras por minuto',
    total: 'Todo el saludo',
    largo: 'Pasa de los 30 segundos que recomendamos. Escoge un solo idioma, o quita varias frases de cada uno al grabarlo.',
    cuentaSms: (c: number, n: number) =>
      n === 1 ? `${c} letras y espacios · es ${n} mensaje` : `${c} letras y espacios · si lo manda un programa, te lo cobran como ${n} mensajes`,
    culpables: 'Lo que lo hace costar más:',
    sinAcentos: 'Ver versión sin los acentos que cuestan más',
    ocultar: 'Ocultar esta versión',
    sinAcentosH: 'Sin los acentos que cuestan más. La é y la ñ se quedan porque no encarecen.',
    copiar: 'Copiar',
    copiado: 'Copiado',
    descargar: 'Guardar todo en un archivo',
    privado: 'Lo que escribes aquí no se manda ni se guarda en ningún lado.',
    archivo: 'saludo-buzon.txt',
    stopNota: 'Mándalo a quien no alcanzaste a contestar. Si ya no quiere mensajes, te contesta STOP. Si lo manda un programa, te cobran cada mensaje.',
  },
  en: {
    negocio: 'Business name',
    negocioPh: 'Rivera Plumbing',
    vacio: '[Business name]',
    giro: 'Type of business',
    momento: 'When this greeting plays',
    orden: 'Which language',
    promesa: 'When you’ll call back',
    promesaAyuda: 'Your greeting will promise this, so pick one you can keep.',
    horario: 'Your hours (optional)',
    horarioPh: 'Mon–Fri 8am–6pm',
    web: 'Your website (optional)',
    webPh: 'riveraplumbing.com',
    texto: 'Have the greeting say, “We’ll also send you a text right away.” Uncheck this if you won’t be sending one. This page writes the text but doesn’t send it.',
    saludoH: 'Your greeting, ready to record',
    smsH: 'Your text: copy it and send it yourself',
    lang: { es: 'Español', en: 'English' } as Record<Idioma, string>,
    bilingue: 'English and Spanish in one text',
    separados: 'Together, the two languages run past 3 texts. Send only the one your customer speaks.',
    cuenta: (p: number, s: number) => `${p} words · about ${s} seconds`,
    estimado: 'at 150 words per minute',
    total: 'Whole greeting',
    largo: 'That’s over the 30 seconds we recommend. Pick one language, or skip a few lines in each when you record it.',
    cuentaSms: (c: number, n: number) =>
      n === 1 ? `${c} letters and spaces · that’s ${n} text` : `${c} letters and spaces · if you use a program to send it, you pay for ${n} texts`,
    culpables: 'What makes it cost more:',
    sinAcentos: 'See the version without the accents that cost more',
    ocultar: 'Hide this version',
    sinAcentosH: 'Without á, í, ó, ú. The é and ñ stay because they don’t cost more.',
    copiar: 'Copy',
    copiado: 'Copied',
    descargar: 'Save it all to a file',
    privado: 'What you type here isn’t sent or saved anywhere.',
    archivo: 'voicemail-greeting.txt',
    stopNota: 'Send it to anyone whose call you missed. If they don’t want more texts, they reply STOP. If a program sends it, you pay for each text.',
  },
};

const inCls =
  'campo mt-1.5 w-full px-4 font-normal text-obsidian';
const ligaBtn = 'liga text-base';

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
    <p className="mt-2 text-base tabular-nums text-graphite">
      {t.cuentaSms(c.caracteres, c.segmentos)}
      {c.codificacion === 'UCS-2' && (
        <span className="block text-base text-charcoal">
          {t.culpables}{' '}
          {c.culpables.map((x) => (
            <code key={x} className="mr-1.5 inline-block rounded-full border border-hair bg-white px-2 font-sans text-obsidian">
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
      <p className="mt-2 whitespace-pre-line text-body leading-[1.5] text-obsidian">{texto}</p>
      <ContadorSms texto={texto} lang={lang} />
      {c.codificacion === 'UCS-2' && barato !== texto && (
        <div className="mt-3">
          <button type="button" onClick={() => setVer((v) => !v)} className={ligaBtn} aria-expanded={ver}>
            {ver ? t.ocultar : t.sinAcentos}
          </button>
          {ver && (
            <div className="mt-3 border-l border-hair pl-4">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-base text-stone">{t.sinAcentosH}</p>
                <BotonCopiar texto={barato} lang={lang} />
              </div>
              <p className="mt-1.5 whitespace-pre-line text-body leading-[1.5] text-obsidian">{barato}</p>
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
      L.push(`[${t.lang[p.l]} · ${t.cuenta(contarPalabras(p.txt), segundosEstimados(p.txt))}]`);
      L.push(p.txt);
      L.push('');
    }
    L.push(`${t.total}: ${t.cuenta(contarPalabras(completo), segTotal)} (${t.estimado})`);
    if (smsLista.length) {
      L.push('');
      L.push(t.smsH);
      for (const s of smsLista) {
        const c = codificacionSms(s.texto);
        L.push('');
        L.push(`[${s.titulo} · ${t.cuentaSms(c.caracteres, c.segmentos)}]`);
        L.push(s.texto);
        if (c.codificacion === 'UCS-2') {
          const b = sinAcentosSms(s.texto);
          if (b !== s.texto) {
            const cb = codificacionSms(b);
            L.push('');
            L.push(`[${t.sinAcentosH} · ${t.cuentaSms(cb.caracteres, cb.segmentos)}]`);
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
      <form onSubmit={(e) => e.preventDefault()} className="ring-card grid gap-4 px-5 py-6 sm:grid-cols-2 sm:px-6">
        <label className="block text-base font-semibold text-grafito sm:col-span-2">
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
        <label className="block text-base font-semibold text-grafito">
          {t.giro}
          <select value={giro} onChange={(e) => setGiro(e.target.value as Giro)} className={inCls}>
            {GIROS.map((g) => (
              <option key={g.id} value={g.id}>
                {es ? g.es : g.en}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-base font-semibold text-grafito">
          {t.momento}
          <select value={momento} onChange={(e) => setMomento(e.target.value as Momento)} className={inCls}>
            {MOMENTOS.map((m) => (
              <option key={m.id} value={m.id}>
                {es ? m.es : m.en}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-base font-semibold text-grafito">
          {t.orden}
          <select value={orden} onChange={(e) => setOrden(e.target.value as Orden)} className={inCls}>
            {ORDENES.map((o) => (
              <option key={o.id} value={o.id}>
                {es ? o.es : o.en}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-base font-semibold text-grafito">
          {t.promesa}
          <select value={promesa} onChange={(e) => setPromesa(e.target.value as Promesa)} className={inCls} aria-describedby="promesa-ayuda">
            {PROMESAS.map((p) => (
              <option key={p.id} value={p.id}>
                {es ? p.es : p.en}
              </option>
            ))}
          </select>
          <span id="promesa-ayuda" className="mt-1 block text-base font-normal text-stone">
            {t.promesaAyuda}
          </span>
        </label>
        <label className="block text-base font-semibold text-grafito">
          {t.horario}
          <input type="text" maxLength={60} value={horario} onChange={(e) => setHorario(e.target.value)} placeholder={t.horarioPh} className={inCls} />
        </label>
        <label className="block text-base font-semibold text-grafito">
          {t.web}
          <input type="text" maxLength={60} value={web} onChange={(e) => setWeb(e.target.value)} placeholder={t.webPh} className={inCls} />
        </label>
        <label className="flex items-start gap-2.5 text-base leading-[1.45] text-charcoal sm:col-span-2">
          <input
            type="checkbox"
            checked={textoDeVuelta}
            onChange={(e) => setTextoDeVuelta(e.target.checked)}
            className="mt-1 h-4 w-4"
          />
          <span>{t.texto}</span>
        </label>
      </form>

      <div aria-live="polite" className="mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-sub font-semibold text-obsidian">{t.saludoH}</h2>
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
              <p lang={p.l === 'es' ? 'es-US' : 'en-US'} className="mt-2 text-body leading-[1.5] text-obsidian">
                {p.txt}
              </p>
              <p className="mt-2 text-base tabular-nums text-graphite">
                {t.cuenta(contarPalabras(p.txt), segundosEstimados(p.txt))}
              </p>
            </div>
          ))}
          <div className="py-3">
            <p className="text-base font-semibold tabular-nums text-obsidian">
              {t.total}: {t.cuenta(contarPalabras(completo), segTotal)}{' '}
              <span className="font-normal text-stone">({t.estimado})</span>
            </p>
            {segTotal > 30 && <p className="mt-1.5 text-base font-medium text-obsidian">{t.largo}</p>}
          </div>
        </div>

        {sms && (
          <>
            <h2 className="mt-10 text-sub font-semibold text-obsidian">{t.smsH}</h2>
            {smsLista.length > 1 && <p className="mt-1 text-base text-stone">{t.separados}</p>}
            <div className="mt-4 divide-y divide-hair border-y border-hair">
              {smsLista.map((s) => (
                <BloqueSms key={s.titulo} titulo={s.titulo} texto={s.texto} lang={lang} />
              ))}
            </div>
            <p className="mt-2 text-base text-stone">{t.stopNota}</p>
          </>
        )}
        <p className="mt-4 text-base text-stone">{t.privado}</p>
      </div>
    </div>
  );
}
