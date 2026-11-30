import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { GeneradorBuzon } from '@/components/site/GeneradorBuzon';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import {
  armarSaludo,
  armarTexto,
  codificacionSms,
  contarPalabras,
  segundosEstimados,
  type DatosBuzon,
  type Giro,
  type Momento,
  type Promesa,
} from '@/lib/buzon';

/**
 * Área 01 · herramienta gratuita e indexable de 0 tokens: saludo de buzón de voz bilingüe + texto de llamada perdida.
 * Pareja ES/EN con hreflang recíproco: /generador-saludo-buzon-de-voz ↔ /en/voicemail-greeting-generator (x-default → EN).
 * Los 6 ejemplos se arman en build con lib/buzon.ts (las mismas plantillas que usa el generador en el navegador).
 * Franja de datos = misma medición de /en/speed-to-lead-checker (593 portadas, 26-nov-2026).
 */

type Lang = 'es' | 'en';

const ES_PATH = '/generador-saludo-buzon-de-voz';
const EN_PATH = '/en/voicemail-greeting-generator';

const FUENTE_TWILIO_LIMITE = 'https://www.twilio.com/docs/glossary/what-sms-character-limit';
const FUENTE_TWILIO_GSM = 'https://www.twilio.com/docs/glossary/what-is-gsm-7-character-encoding';
const FUENTE_CTIA = 'https://www.ctia.org/the-wireless-industry/industry-commitments/messaging-interoperability-sms-mms';
const FUENTE_HBR = 'https://hbr.org/2011/03/the-short-life-of-online-sales-leads';

type Faq = { q: string; a: string; liga?: { href: string; label: string } };

const T = {
  es: {
    path: ES_PATH,
    title: 'Generador de saludo de buzón de voz bilingüe | Omona',
    desc: 'Arma gratis el saludo de tu buzón de voz en español e inglés y el texto de llamada perdida, con segundos y segmentos SMS. En tu navegador.',
    eyebrow: 'Herramienta gratuita · Área 01 · En tu navegador · 0 tokens',
    h1: 'Generador gratuito de saludo de buzón de voz, en español e inglés.',
    sub: 'Escribe el nombre de tu negocio, elige giro y momento, y sale el guion del buzón en español, inglés o ambos, más el SMS que mandas a cada llamada perdida, con segundos y segmentos contados. Plantillas fijas, sin IA: nada sale de tu navegador.',
    app: 'Generador de saludo de buzón de voz bilingüe y texto de llamada perdida',
    area: 'Procesos comerciales + IA',
    areaHref: '/comercial-ia',
    ejemplosH: 'Ejemplos listos de saludo de buzón de voz',
    ejemplosSub: 'Seis guiones armados con las mismas plantillas del generador, para un taller de plomería y HVAC y para una oficina de impuestos. Rivera Plumbing & HVAC y Garza Tax Services son negocios de ejemplo, no clientes.',
    giroEj: { plomeria: 'plomería y HVAC', impuestos: 'impuestos' } as Record<string, string>,
    momentoEj: {
      ocupado: 'Saludo de buzón con la línea ocupada',
      fuera: 'Saludo de buzón fuera de horario',
      finde: 'Saludo de buzón de fin de semana o día festivo',
    } as Record<Momento, string>,
    smsEj: 'SMS de llamada perdida',
    palabras: 'palabras',
    caracteres: 'caracteres',
    seg: (n: number) => (n === 1 ? '1 segmento' : `${n} segmentos`),
    datosH: 'Cuando nadie contesta: qué les queda a 593 negocios hispanos',
    datosSub: 'Portadas públicas de 593 miembros de las cámaras hispanas de Fort Worth (TX) y New Jersey, leídas el 26-nov-2026; misma medición del verificador de respuesta rápida.',
    datosCols: ['Qué tiene la portada', 'Negocios'],
    datos: [
      ['Botón para llamar (tel:)', '42.2 %'],
      ['El teléfono es su único canal rápido', '35.4 %'],
      ['Sin canal de contacto visible', '25.6 %'],
      ['Algún canal de texto inmediato (chat, sms:, WhatsApp)', '11.3 %'],
      ['Enlace sms:', '2.5 %'],
    ],
    lectura: 'En 1 de cada 3 negocios la llamada es la única vía rápida. Si nadie contesta, el buzón y el texto de vuelta son lo único que queda.',
    smsH: 'Cuánto cuesta un SMS en español',
    smsSub: 'Una sola «á» pasa todo el mensaje de GSM-7 a UCS-2 y lo parte en más segmentos. Cada segmento se cobra como un mensaje.',
    smsCols: ['Codificación', '1 SMS', 'Por segmento si son varios', 'Cuándo se usa'],
    smsRows: [
      ['GSM-7', '160', '153', 'Letras sin acento, números, é, ñ, ü, ¿ y ¡ (y ^ { } [ ] ~ | € \\ que cuentan 2)'],
      ['UCS-2', '70', '67', 'Basta un carácter fuera de GSM-7: á, í, ó, ú, comillas tipográficas, raya (—) o emoji'],
    ],
    faqH: 'Preguntas frecuentes sobre el buzón de voz y el texto de llamada perdida',
    faqs: [
      {
        q: '¿Cómo se dice voicemail en español?',
        a: '«Buzón de voz» (también «correo de voz»). «Leave a message» es «deje un mensaje» y «after the beep» es «después del tono». En un saludo de negocio en EE. UU. conviene hablar de «usted»: «Por favor déjenos su nombre y su número».',
      },
      {
        q: '¿Cuánto debe durar el saludo del buzón de un negocio?',
        a: 'Recomendamos menos de 30 segundos: unas 75 palabras a ~150 palabras por minuto. Es una recomendación práctica, no una estadística. Lo que no cabe (dirección, enlaces, detalles) mejor mándalo por texto. Un saludo bilingüe completo suele pasar de 30 s: recorta en los dos idiomas.',
      },
      {
        q: '¿Qué es el texto de llamada perdida (missed call text back)?',
        a: 'Un SMS automático que sale a cada llamada que no contestaste. En EE. UU., el número de negocio que manda SMS desde una aplicación debe estar registrado en A2P 10DLC, y el mensaje debe decir cómo darse de baja (responder STOP), según los principios de mensajería de CTIA.',
      },
      {
        q: '¿Va primero el inglés o el español?',
        a: 'Primero el idioma de la mayoría de quienes te llaman. Si no lo sabes, el del letrero o el anuncio por el que te encontraron. Después mídelo con el idioma en que te llegan los mensajes y ajusta el orden.',
      },
      {
        q: '¿Por qué mi texto en español cuenta como dos mensajes?',
        a: 'Porque un solo carácter fuera del alfabeto GSM-7 (á, í, ó, ú, comillas tipográficas, raya o emoji) pasa todo el SMS a UCS-2: 70 caracteres por mensaje en vez de 160, y 67 en vez de 153 por segmento cuando son varios. La é, la ñ, la ü, ¿ y ¡ sí están en GSM-7. El generador te dice qué carácter lo encareció y te da una versión sin esos acentos.',
      },
      {
        q: '¿Qué pasa después del buzón?',
        a: 'La venta se va con quien contesta primero. Harvard Business Review auditó 2,241 empresas de EE. UU.: las que contestaron en menos de 1 hora tuvieron casi 7 veces más probabilidad de calificar al prospecto que las que tardaron una hora más. El buzón y el texto solo ganan tiempo: devuelve la llamada en el plazo que prometiste.',
        liga: { href: '/verificador-embudo-bilingue', label: 'Revisa tu sitio con el verificador de respuesta rápida' },
      },
    ] as Faq[],
    fuentes: 'Fuentes:',
    linksLabel: 'Guías y áreas relacionadas:',
    links: [
      { href: '/verificador-embudo-bilingue', label: 'Verificador de respuesta rápida' },
      { href: '/comercial-ia', label: 'Área 01 · Procesos comerciales + IA' },
      { href: '/comercial-ia/contratistas', label: 'Recepcionista bilingüe para contratistas' },
      { href: '/blog/recepcionista-bilingue-ia-negocios-latinos', label: 'Recepcionista bilingüe con IA (593 sitios)' },
      { href: '/blog/traspaso-ia-a-vendedor-humano-candados-precios', label: 'Traspaso a humano sin inventar precios' },
      { href: EN_PATH, label: 'English version (US)' },
    ],
  },
  en: {
    path: EN_PATH,
    title: 'Voicemail Greeting Generator: English & Spanish | Omona',
    desc: 'Free voicemail greeting examples and generator in English and Spanish, plus a missed call text back SMS with segment count. Runs in your browser.',
    eyebrow: 'Free tool · Area 01 · Runs in your browser · 0 tokens',
    h1: 'Free voicemail greeting generator, in English and Spanish.',
    sub: 'Type your business name, pick your trade and the moment, and get the voicemail script in English, Spanish or both, plus the text you send to every missed call, with seconds and SMS segments counted. Fixed templates, no AI: nothing leaves your browser.',
    app: 'Bilingual Voicemail Greeting & Missed Call Text Back Generator',
    area: 'Bilingual commercial AI',
    areaHref: '/en/commercial-ai',
    ejemplosH: 'Voicemail greeting examples',
    ejemplosSub: 'Six scripts built with the same templates as the generator, for a plumbing and HVAC shop and for a tax office. Rivera Plumbing & HVAC and Garza Tax Services are sample businesses, not clients.',
    giroEj: { plomeria: 'plumbing & HVAC', impuestos: 'tax services' } as Record<string, string>,
    momentoEj: {
      ocupado: 'Busy-line voicemail greeting',
      fuera: 'After-hours voicemail greeting',
      finde: 'Weekend and holiday voicemail greeting',
    } as Record<Momento, string>,
    smsEj: 'Missed call text back',
    palabras: 'words',
    caracteres: 'characters',
    seg: (n: number) => (n === 1 ? '1 segment' : `${n} segments`),
    datosH: 'When nobody answers: what 593 Hispanic businesses have left',
    datosSub: 'Public homepages of 593 member businesses of the Fort Worth (TX) and New Jersey Hispanic chambers, read on Nov 26, 2026; same measurement as the speed-to-lead checker.',
    datosCols: ['What the homepage has', 'Businesses'],
    datos: [
      ['Click-to-call button (tel:)', '42.2%'],
      ['Phone is the only fast channel', '35.4%'],
      ['No visible contact channel', '25.6%'],
      ['Any instant text channel (chat, sms:, WhatsApp)', '11.3%'],
      ['sms: link', '2.5%'],
    ],
    lectura: 'For 1 in 3 businesses, a phone call is the only fast way in. If nobody answers, the voicemail and the text back are all that is left.',
    smsH: 'Why Spanish texts can cost double',
    smsSub: 'A single «á» switches the whole message from GSM-7 to UCS-2 and splits it into more segments. Each segment is billed as one message.',
    smsCols: ['Encoding', '1 SMS', 'Per segment if several', 'When it applies'],
    smsRows: [
      ['GSM-7', '160', '153', 'Unaccented letters, digits, é, ñ, ü, ¿ and ¡ (plus ^ { } [ ] ~ | € \\, which count as 2)'],
      ['UCS-2', '70', '67', 'One character outside GSM-7 is enough: á, í, ó, ú, curly quotes, em dash (—) or emoji'],
    ],
    faqH: 'Voicemail greeting and missed call text back FAQ',
    faqs: [
      {
        q: 'How do you say voicemail in Spanish?',
        a: '“Buzón de voz” (also “correo de voz”). “Leave a message” is “deje un mensaje” and “after the beep” is “después del tono”. For a US business greeting, use the formal “usted”: “Por favor déjenos su nombre y su número”.',
      },
      {
        q: 'How long should a business voicemail greeting be?',
        a: 'We recommend under 30 seconds: about 75 words at ~150 words per minute. This is a practical recommendation, not a statistic. Whatever does not fit (address, links, details) is better sent by text. A full bilingual greeting often runs past 30 s, so trim both languages.',
      },
      {
        q: 'What is missed call text back?',
        a: 'An automatic SMS sent to every call you could not pick up. In the US, a business number that sends SMS from an application must be registered for A2P 10DLC, and the message must say how to opt out (reply STOP), under the CTIA messaging principles.',
      },
      {
        q: 'Should the greeting be English first or Spanish first?',
        a: 'Lead with the language most of your callers speak. If you do not know, use the language of the sign or ad they found you through. Then measure it with the language your incoming messages arrive in, and adjust the order.',
      },
      {
        q: 'Why does my Spanish text count as two messages?',
        a: 'Because a single character outside the GSM-7 alphabet (á, í, ó, ú, curly quotes, em dash or emoji) switches the whole SMS to UCS-2: 70 characters per message instead of 160, and 67 instead of 153 per segment when there are several. é, ñ, ü, ¿ and ¡ are in GSM-7. The generator shows which character made it cost more and gives you a version without those accents.',
      },
      {
        q: 'What happens after the voicemail?',
        a: 'The sale goes to whoever answers first. Harvard Business Review audited 2,241 US companies: those that answered within 1 hour were nearly 7 times as likely to qualify the lead as those that waited one more hour. The voicemail and the text only buy time: call back within the window you promised.',
        liga: { href: '/en/speed-to-lead-checker', label: 'Check your website with the speed-to-lead checker' },
      },
    ] as Faq[],
    fuentes: 'Sources:',
    linksLabel: 'Related guides & areas:',
    links: [
      { href: '/en/speed-to-lead-checker', label: 'Speed-to-lead checker' },
      { href: '/en/commercial-ai', label: 'Area 01 · Bilingual Commercial AI' },
      { href: '/en/commercial-ai/contractors', label: 'Contractor answering service' },
      { href: '/blog/bilingual-answering-service-ai-small-business', label: 'Bilingual answering service guide (593 sites)' },
      { href: '/blog/ai-to-human-handoff-sales-guardrails', label: 'AI-to-human handoff without invented prices' },
      { href: ES_PATH, label: 'Versión en español (EE. UU.)' },
    ],
  },
};

type Ejemplo = { negocio: string; giro: Giro; momento: Momento; promesa: Promesa };

const EJEMPLOS: Ejemplo[] = [
  { negocio: 'Rivera Plumbing & HVAC', giro: 'plomeria', momento: 'ocupado', promesa: 'hora' },
  { negocio: 'Rivera Plumbing & HVAC', giro: 'plomeria', momento: 'fuera', promesa: 'siguiente' },
  { negocio: 'Rivera Plumbing & HVAC', giro: 'plomeria', momento: 'finde', promesa: 'siguiente' },
  { negocio: 'Garza Tax Services', giro: 'impuestos', momento: 'ocupado', promesa: 'hoy' },
  { negocio: 'Garza Tax Services', giro: 'impuestos', momento: 'fuera', promesa: 'siguiente' },
  { negocio: 'Garza Tax Services', giro: 'impuestos', momento: 'finde', promesa: 'siguiente' },
];

function ejemplo(e: Ejemplo, l: Lang) {
  const d: DatosBuzon = { ...e, orden: l, textoDeVuelta: true };
  return { saludo: armarSaludo(d)[l] ?? '', sms: armarTexto(d)[l] ?? '' };
}

export function saludoBuzonMetadata(lang: Lang): Metadata {
  const t = T[lang];
  const url = `${BASE}${t.path}`;
  return {
    title: { absolute: t.title },
    description: t.desc,
    alternates: {
      canonical: url,
      languages: {
        'es-US': `${BASE}${ES_PATH}`,
        'es-MX': `${BASE}${ES_PATH}`,
        'en-US': `${BASE}${EN_PATH}`,
        en: `${BASE}${EN_PATH}`,
        'x-default': `${BASE}${EN_PATH}`,
      },
    },
    openGraph: {
      title: t.title,
      description: t.desc,
      url,
      type: 'website',
      siteName: 'Omona',
      locale: lang === 'es' ? 'es_US' : 'en_US',
      alternateLocale: lang === 'es' ? ['es_MX', 'en_US'] : ['es_US', 'es_MX'],
    },
    twitter: { card: 'summary_large_image', title: t.title, description: t.desc },
  };
}

const ligaCls = 'text-obsidian underline decoration-hair underline-offset-4 transition-colors hover:decoration-obsidian';
const h2Cls = 'text-[24px] font-semibold leading-[1.2] tracking-[-0.03em] text-obsidian';
const thCls = 'py-3 pr-6 font-mono text-[12px] uppercase tracking-[0.06em]';

export function SaludoBuzonPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const inLanguage = en ? 'en-US' : 'es-US';
  const idiomas: Lang[] = en ? ['en', 'es'] : ['es', 'en'];

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      en ? ORG : { ...ORG, description: ORG_DESC_ES },
      PERSON,
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: t.title,
        description: t.desc,
        inLanguage,
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: { '@id': ORG_ID },
        mainEntity: { '@id': `${url}#app` },
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Omona', item: BASE },
            { '@type': 'ListItem', position: 2, name: t.area, item: `${BASE}${t.areaHref}` },
            { '@type': 'ListItem', position: 3, name: t.app, item: url },
          ],
        },
      },
      {
        '@type': 'WebApplication',
        '@id': `${url}#app`,
        name: t.app,
        url,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        isAccessibleForFree: true,
        inLanguage,
        areaServed: ['US'],
        audience: {
          '@type': 'BusinessAudience',
          name: en ? 'Hispanic-owned and bilingual small businesses in the United States' : 'Negocios latinos e hispanos en Estados Unidos',
        },
        publisher: { '@id': ORG_ID },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage,
        mainEntity: t.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div lang={inLanguage} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main>
        <section className="pt-14 pb-8 sm:pt-20 sm:pb-10">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <p className="eyebrow eyebrow-muted">{t.eyebrow}</p>
            <h1 className="mt-3 max-w-[26ch] text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-obsidian sm:text-[44px]">
              {t.h1}
            </h1>
            <p className="mt-4 max-w-[68ch] text-pretty text-[16px] leading-[1.58] text-charcoal">{t.sub}</p>
          </div>
        </section>

        <section className="py-4 sm:py-6">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <GeneradorBuzon lang={lang} />
          </div>
        </section>

        <section className="py-12 sm:py-16" aria-labelledby="ejemplos-buzon">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="ejemplos-buzon" className={h2Cls}>
              {t.ejemplosH}
            </h2>
            <p className="mt-2 max-w-[72ch] text-[14px] leading-[1.5] text-stone">{t.ejemplosSub}</p>
            <div className="mt-6 divide-y divide-hair border-y border-hair">
              {EJEMPLOS.map((e) => (
                <article key={`${e.giro}-${e.momento}`} className="py-6">
                  <h3 className="text-[17px] font-semibold leading-[1.3] tracking-[-0.015em] text-obsidian">
                    {t.momentoEj[e.momento]} ({t.giroEj[e.giro]})
                  </h3>
                  <div className="mt-4 grid gap-6 lg:grid-cols-2">
                    {idiomas.map((l) => {
                      const x = ejemplo(e, l);
                      const c = codificacionSms(x.sms);
                      return (
                        <div key={l} lang={l === 'es' ? 'es-US' : 'en-US'}>
                          <p className="mono-label text-graphite">{l === 'es' ? 'Español' : 'English'}</p>
                          <p className="mt-2 text-pretty text-[15px] leading-[1.6] text-obsidian">{x.saludo}</p>
                          <p className="mt-1.5 font-mono text-[12px] tabular-nums text-graphite">
                            {contarPalabras(x.saludo)} {t.palabras} · ~{segundosEstimados(x.saludo)} s
                          </p>
                          <p className="mt-4 mono-label text-graphite">{t.smsEj}</p>
                          <p className="mt-1.5 border-l border-hair pl-3 text-[14.5px] leading-[1.55] text-charcoal">{x.sms}</p>
                          <p className="mt-1.5 font-mono text-[12px] tabular-nums text-graphite">
                            {c.caracteres} {t.caracteres} · {c.codificacion} · {t.seg(c.segmentos)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-14" aria-labelledby="datos-buzon">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="datos-buzon" className={h2Cls}>
              {t.datosH}
            </h2>
            <p className="mt-2 max-w-[72ch] text-[14px] leading-[1.5] text-stone">{t.datosSub}</p>
            <div className="mt-6 overflow-x-auto border-y border-hair">
              <table className="w-full min-w-[480px] border-collapse text-left text-[14px] tabular-nums">
                <thead>
                  <tr className="border-b border-hair text-graphite">
                    <th className={thCls}>{t.datosCols[0]}</th>
                    <th className={`${thCls} pr-0 text-right`}>{t.datosCols[1]}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hair">
                  {t.datos.map(([k, v]) => (
                    <tr key={k}>
                      <td className="py-3.5 pr-6 align-top text-charcoal">{k}</td>
                      <td className="py-3.5 text-right align-top font-mono text-obsidian">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 max-w-[72ch] text-[15px] font-medium leading-[1.55] text-obsidian">{t.lectura}</p>
          </div>
        </section>

        <section className="py-10 sm:py-14" aria-labelledby="sms-buzon">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="sms-buzon" className={h2Cls}>
              {t.smsH}
            </h2>
            <p className="mt-2 max-w-[72ch] text-[14px] leading-[1.5] text-stone">{t.smsSub}</p>
            <div className="mt-6 overflow-x-auto border-y border-hair">
              <table className="w-full min-w-[640px] border-collapse text-left text-[14px] tabular-nums">
                <thead>
                  <tr className="border-b border-hair text-graphite">
                    <th className={thCls}>{t.smsCols[0]}</th>
                    <th className={`${thCls} text-right`}>{t.smsCols[1]}</th>
                    <th className={`${thCls} text-right`}>{t.smsCols[2]}</th>
                    <th className={`${thCls} pr-0`}>{t.smsCols[3]}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hair">
                  {t.smsRows.map(([cod, uno, varios, cuando]) => (
                    <tr key={cod}>
                      <td className="whitespace-nowrap py-3.5 pr-6 align-top font-medium text-obsidian">{cod}</td>
                      <td className="py-3.5 pr-6 text-right align-top font-mono text-obsidian">{uno}</td>
                      <td className="py-3.5 pr-6 text-right align-top font-mono text-obsidian">{varios}</td>
                      <td className="py-3.5 align-top leading-[1.5] text-charcoal">{cuando}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[13px] leading-[1.5] text-stone">
              {t.fuentes}{' '}
              <a href={FUENTE_TWILIO_LIMITE} rel="noopener noreferrer" className={ligaCls}>
                Twilio, «What is the SMS character limit?»
              </a>
              {' · '}
              <a href={FUENTE_TWILIO_GSM} rel="noopener noreferrer" className={ligaCls}>
                Twilio, «What is GSM-7 character encoding?»
              </a>
              .
            </p>
          </div>
        </section>

        <section className="py-10 sm:py-14" aria-labelledby="faq-buzon">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="faq-buzon" className={h2Cls}>
              {t.faqH}
            </h2>
            <dl className="mt-6 divide-y divide-hair border-y border-hair">
              {t.faqs.map((f) => (
                <div key={f.q} className="grid gap-2 py-5 sm:grid-cols-[280px_minmax(0,1fr)] sm:gap-8">
                  <dt className="text-[15px] font-medium leading-[1.4] text-obsidian">{f.q}</dt>
                  <dd className="text-pretty text-[15px] leading-[1.58] text-charcoal">
                    {f.a}
                    {f.liga && (
                      <>
                        {' '}
                        <Link href={f.liga.href} className={ligaCls}>
                          {f.liga.label} →
                        </Link>
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[13px] leading-[1.5] text-stone">
              {t.fuentes}{' '}
              <a href={FUENTE_CTIA} rel="noopener noreferrer" className={ligaCls}>
                CTIA, Messaging Principles and Best Practices
              </a>
              {' · '}
              <a href={FUENTE_HBR} rel="noopener noreferrer" className={ligaCls}>
                Oldroyd, McElheran &amp; Elkington, «The Short Life of Online Sales Leads», Harvard Business Review (2011)
              </a>
              {' · '}
              <a href={FUENTE_TWILIO_LIMITE} rel="noopener noreferrer" className={ligaCls}>
                Twilio
              </a>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-stone">
              <span className="mono-label text-graphite">{t.linksLabel}</span>
              {t.links.map((l) => (
                <Link key={l.href} href={l.href} className={ligaCls}>
                  {l.label} →
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
