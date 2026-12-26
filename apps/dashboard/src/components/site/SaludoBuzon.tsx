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
const FUENTE_APPLE_ES = 'https://support.apple.com/es-us/guide/iphone/ipha113f4a15/ios';
const FUENTE_APPLE_EN = 'https://support.apple.com/guide/iphone/change-voicemail-greeting-and-settings-ipha113f4a15/ios';
const FUENTE_HBR = 'https://hbr.org/2011/03/the-short-life-of-online-sales-leads';

type Faq = { q: string; a: string; liga?: { href: string; label: string } };

const T = {
  es: {
    path: ES_PATH,
    title: 'Generador de saludo de buzón de voz bilingüe | Omona',
    desc: 'Arma gratis el saludo de tu buzón de voz en español e inglés y el texto de llamada perdida, con segundos y segmentos SMS. En tu navegador.',
    eyebrow: 'Gratis · Sin cuenta ni correo',
    h1: 'Generador gratuito de saludo de buzón de voz, en español e inglés.',
    sub: 'Tú sigue trabajando: quien te llama deja sus datos y sabe cuándo le regresas la llamada. Esta página te escribe el saludo de tu buzón y un mensaje de texto para quien no alcanzaste a contestar. Pon el nombre de tu negocio, escoge las opciones, copia el saludo y grábalo en tu buzón.',
    app: 'Generador de saludo de buzón de voz bilingüe y texto de llamada perdida',
    area: 'Procesos comerciales + IA',
    areaHref: '/comercial-ia',
    ejemplosH: 'Ejemplos listos de saludo de buzón de voz',
    ejemplosSub: 'Tres para plomería y tres para impuestos. Usa el que más se parezca a lo tuyo y cámbiale el nombre. Rivera Plumbing & HVAC y Garza Tax Services son negocios inventados. Si no vas a mandar el mensaje de texto, quita esa frase.',
    giroEj: { plomeria: 'plomería, aire y calefacción', impuestos: 'impuestos' } as Record<string, string>,
    momentoEj: {
      ocupado: 'Saludo de buzón con la línea ocupada',
      fuera: 'Saludo de buzón fuera de horario',
      finde: 'Saludo de buzón de fin de semana o día festivo',
    } as Record<Momento, string>,
    smsEj: 'Mensaje de texto',
    cuenta: (p: number, s: number) => `${p} palabras · unos ${s} segundos`,
    datosH: 'Qué tienen 593 negocios en su página para que los contacten',
    datosSub: 'Vimos sus páginas principales el 26 de noviembre de 2026. Son miembros de dos grupos de negocios hispanos: uno en Fort Worth, Texas, y otro en Nueva Jersey.',
    datosCols: ['Qué tiene su página', 'De los 593 negocios'],
    datos: [
      ['Botón para llamar', '42.2 %'],
      ['Solo el teléfono para que les respondan al momento', '35.4 %'],
      ['Sin botón, formulario ni liga para contactarlos', '25.6 %'],
      ['Chat, mensaje de texto o WhatsApp', '11.3 %'],
      ['Link para mandar un mensaje de texto', '2.5 %'],
    ],
    lectura: 'En 1 de cada 3, el teléfono es la única forma de recibir respuesta al momento. Si es tu caso, tu buzón recibe al cliente cuando no contestas.',
    smsH: 'Por qué un mensaje de texto en español puede costar el doble',
    smsSub: 'Esto importa si los manda un programa: te cobran cada mensaje, y uno largo se cobra como 2 o más. Algunos acentos hacen que quepa menos.',
    smsCols: ['Tu mensaje', 'Lo que cabe en uno', 'Qué más saber'],
    smsRows: [
      ['Sin á, í, ó, ú', '160 letras', 'La é, la ñ, la ü, el ¿ y el ¡ no cuestan más.'],
      ['Con alguna á, í, ó o ú', '70 letras', 'Basta un acento de esos. Pasa igual con un emoji o con signos como “ ” y —'],
    ],
    faqH: 'Preguntas frecuentes sobre el buzón de voz y el texto de llamada perdida',
    faqs: [
      {
        q: '¿Cómo se dice voicemail en español?',
        a: '«Buzón de voz» o «correo de voz». «Leave a message» es «deje un mensaje» y «after the beep» es «después del tono». En el saludo de un negocio, habla de usted: «Por favor déjenos su nombre y su número».',
      },
      {
        q: '¿Cuánto debe durar el saludo del buzón de un negocio?',
        a: 'Menos de 30 segundos, unas 75 palabras. Es consejo nuestro, no una estadística. En dos idiomas suele pasarse: quita frases en los dos. ¿Tienes iPhone? Al final está la guía de Apple para grabarlo.',
      },
      {
        q: '¿Qué es el texto de llamada perdida (missed call text back)?',
        a: 'Es un mensaje para quien te llamó y no alcanzaste a contestar. En inglés le dicen «missed call text back». Esta página lo escribe. Tú lo mandas a mano, o un programa lo manda solo. Si lo manda un programa, en Estados Unidos hay un trámite: registrar el número de tu negocio con las compañías de teléfono. Para un número local se llama A2P 10DLC. Pregunta por él a quien te ponga el programa. El mensaje también debe decir cómo dejar de recibirlos: contestar STOP.',
      },
      {
        q: '¿Va primero el inglés o el español?',
        a: 'Primero el idioma de la mayoría de quienes te llaman. Si no lo sabes, usa el de tu letrero o tu anuncio. Si luego te escriben más en el otro, cambia el orden.',
      },
      {
        q: '¿Por qué mi texto en español cuenta como dos mensajes?',
        a: 'Porque es largo o porque lleva ciertos acentos. En un mensaje caben 160 letras; con una sola á, í, ó o ú caben 70. Lo que no cabe se cobra como otro mensaje. La é, la ñ, la ü, el ¿ y el ¡ no cuestan más; un emoji sí. Si tu mensaje lleva acentos que cuestan más, aquí te damos una versión sin ellos.',
      },
      {
        q: '¿Qué pasa después del buzón?',
        a: 'Regresa la llamada pronto, cuando dijiste que lo harías. Harvard Business Review publicó un estudio sobre clientes que preguntan por internet. Buscarlos en menos de una hora dio casi 7 veces más probabilidad de platicar con quien decide la compra que tardar una hora más. ¿No quieres mandar los mensajes a mano? Omona tiene un programa que le escribe solo a quien no alcanzaste a contestar. Viene en los planes de empleados digitales, desde USD 250 al mes. Así les decimos a los programas que hacen una sola tarea por su cuenta.',
        liga: { href: '/comercial-ia', label: 'Conoce los empleados digitales de Omona' },
      },
    ] as Faq[],
    fuentes: 'Fuentes:',
    fuentesSms: ['cuántas letras caben en un mensaje, según Twilio, una compañía que los manda para negocios', 'qué letras no cuestan más, también de Twilio'],
    fuentesFaq: [
      'Asociación de las compañías de celular de Estados Unidos: reglas para mandar mensajes',
      'Harvard Business Review, marzo de 2011: qué pasa cuando tardas en contestar a quien pregunta por internet',
      'Twilio: cuántas letras caben en un mensaje',
      'Apple: cambiar el saludo del buzón en iPhone',
    ],
    linksLabel: 'También te puede servir:',
    links: [
      { href: '/verificador-embudo-bilingue', label: '7 cosas que revisar en tu página' },
      { href: '/comercial-ia', label: 'Empleados digitales: qué hacen por tu negocio' },
      { href: '/comercial-ia/contratistas', label: 'Para contratistas: quién contesta mientras trabajas' },
      { href: '/blog/recepcionista-bilingue-ia-negocios-latinos', label: 'Guía: recepcionista en español e inglés' },
      { href: '/blog/traspaso-ia-a-vendedor-humano-candados-precios', label: 'Guía: cuándo el programa te pasa al cliente' },
      { href: EN_PATH, label: 'This page in English' },
    ],
  },
  en: {
    path: EN_PATH,
    title: 'Voicemail Greeting Generator: English & Spanish | Omona',
    desc: 'Free voicemail greeting examples and generator in English and Spanish, plus a missed call text back SMS with segment count. Runs in your browser.',
    eyebrow: 'Free · No account, no email',
    h1: 'Free voicemail greeting generator, in English and Spanish.',
    sub: 'Stay on the job. Callers leave their details and know when you’ll call back. This page writes your voicemail greeting, plus a text for anyone whose call you missed. Type your business name, pick your options, copy the greeting and record it on your voicemail.',
    app: 'Bilingual Voicemail Greeting & Missed Call Text Back Generator',
    area: 'Bilingual commercial AI',
    areaHref: '/en/commercial-ai',
    ejemplosH: 'Voicemail greeting examples',
    ejemplosSub: 'Three for plumbing and three for taxes. Use the one closest to yours and swap in your name. Rivera Plumbing & HVAC and Garza Tax Services are made-up businesses. If you won’t be sending a text, take that line out.',
    giroEj: { plomeria: 'plumbing & HVAC', impuestos: 'tax services' } as Record<string, string>,
    momentoEj: {
      ocupado: 'Busy-line voicemail greeting',
      fuera: 'After-hours voicemail greeting',
      finde: 'Weekend and holiday voicemail greeting',
    } as Record<Momento, string>,
    smsEj: 'Text message',
    cuenta: (p: number, s: number) => `${p} words · about ${s} seconds`,
    datosH: 'How customers can reach 593 businesses from their websites',
    datosSub: 'We looked at their homepages on November 26, 2026. They are members of two Hispanic business groups, one in Fort Worth, Texas, and one in New Jersey.',
    datosCols: ['What the homepage has', 'Out of 593 businesses'],
    datos: [
      ['A button to call', '42.2%'],
      ['Phone is the only way to get a quick answer', '35.4%'],
      ['No contact button, form or link', '25.6%'],
      ['Chat, text or WhatsApp', '11.3%'],
      ['A link to send a text', '2.5%'],
    ],
    lectura: 'For 1 in 3, the phone is the only way to get a quick answer. If that’s you, your voicemail greets the customer when you can’t pick up.',
    smsH: 'Why a text in Spanish can cost double',
    smsSub: 'This matters if a program sends them: you pay for each text, and a long one is billed as 2 or more. A text with certain Spanish accents holds fewer letters.',
    smsCols: ['Your text', 'What fits in one', 'Good to know'],
    smsRows: [
      ['No á, í, ó or ú', '160 letters', 'é, ñ, ü, ¿ and ¡ don’t cost more.'],
      ['Any á, í, ó or ú', '70 letters', 'Just one of those accents does it. So does an emoji, or marks like “ ” and —'],
    ],
    faqH: 'Voicemail greeting and missed call text back FAQ',
    faqs: [
      {
        q: 'How do you say voicemail in Spanish?',
        a: '“Buzón de voz” or “correo de voz”. “Leave a message” is “deje un mensaje” and “after the beep” is “después del tono”. In a business greeting, use the polite form: “Por favor déjenos su nombre y su número”.',
      },
      {
        q: 'How long should a business voicemail greeting be?',
        a: 'Under 30 seconds, or about 75 words. That’s our advice, not a statistic. A greeting in two languages often runs longer, so cut a few lines from each. Have an iPhone? Apple’s guide to recording it is at the end.',
      },
      {
        q: 'What is missed call text back?',
        a: 'It’s a text to someone who called when you couldn’t pick up. This page writes it. You send it yourself, or a program sends it for you. If a program sends it, there’s one extra step in the US: registering your business number with the phone companies. For a local number it’s called A2P 10DLC. Ask whoever sets up the program about it. The text also has to say how to stop getting messages: reply STOP.',
      },
      {
        q: 'Should the greeting be English first or Spanish first?',
        a: 'Start with the language most of your callers speak. If you’re not sure, use the one on your sign or your ad. If more people text you in the other one, switch the order.',
      },
      {
        q: 'Why does my Spanish text count as two messages?',
        a: 'It’s long, or it has certain accents. One text holds 160 letters. With a single á, í, ó or ú, it holds 70. Whatever doesn’t fit is billed as another text. The letters é, ñ and ü and the marks ¿ and ¡ don’t cost more; an emoji does. If your text has the costly accents, this page gives you a version without them.',
      },
      {
        q: 'What happens after the voicemail?',
        a: 'Call back soon, within the time you promised. A study published in Harvard Business Review looked at customers who asked online. Some companies reached out within an hour; others took an hour longer. The fast ones were nearly 7 times as likely to end up talking with the person who makes the decision. Don’t want to send the texts yourself? Omona has a program that texts the people you couldn’t answer. It’s included in our digital employee plans, from $250 a month. A digital employee is a program that does one job on its own.',
        liga: { href: '/en/commercial-ai', label: 'Meet Omona’s digital employees' },
      },
    ] as Faq[],
    fuentes: 'Sources:',
    fuentesSms: ['how many letters fit in a text, from Twilio, a company that sends them for businesses', 'which letters don’t cost more, also from Twilio'],
    fuentesFaq: [
      'US wireless industry association: rules for sending texts',
      'Harvard Business Review, March 2011: “The Short Life of Online Sales Leads”',
      'Twilio: how many letters fit in a text',
      'Apple: change your voicemail greeting on iPhone',
    ],
    linksLabel: 'You may also like:',
    links: [
      { href: '/en/speed-to-lead-checker', label: '7 things to check on your website' },
      { href: '/en/commercial-ai', label: 'Digital employees: what they do for your business' },
      { href: '/en/commercial-ai/contractors', label: 'For contractors: who answers while you work' },
      { href: '/blog/bilingual-answering-service-ai-small-business', label: 'Guide: a receptionist in English and Spanish' },
      { href: '/blog/ai-to-human-handoff-sales-guardrails', label: 'Guide: when the program passes a customer to you' },
      { href: ES_PATH, label: 'Esta página en español' },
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

const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';
const thCls = 'py-3 pr-6 font-semibold text-base';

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
            <h1 className="mt-3 max-w-[26ch] text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">
              {t.h1}
            </h1>
            <p className="mt-4 max-w-[68ch] text-pretty text-sub leading-[1.38] text-charcoal">{t.sub}</p>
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
            <p className="mt-2 max-w-[72ch] text-base leading-[1.5] text-stone">{t.ejemplosSub}</p>
            <div className="mt-6 divide-y divide-hair border-y border-hair">
              {EJEMPLOS.map((e) => (
                <article key={`${e.giro}-${e.momento}`} className="py-6">
                  <h3 className="text-sub font-semibold text-obsidian">
                    {t.momentoEj[e.momento]} ({t.giroEj[e.giro]})
                  </h3>
                  <div className="mt-4 grid gap-6 lg:grid-cols-2">
                    {idiomas.map((l) => {
                      const x = ejemplo(e, l);
                      return (
                        <div key={l} lang={l === 'es' ? 'es-US' : 'en-US'}>
                          <p className="mono-label text-graphite">{l === 'es' ? 'Español' : 'English'}</p>
                          <p className="mt-2 text-pretty text-body leading-[1.5] text-obsidian">{x.saludo}</p>
                          <p className="mt-1.5 text-base tabular-nums text-graphite">
                            {t.cuenta(contarPalabras(x.saludo), segundosEstimados(x.saludo))}
                          </p>
                          <p className="mt-4 mono-label text-graphite">{t.smsEj}</p>
                          <p className="mt-1.5 border-l border-hair pl-3 text-body leading-[1.5] text-charcoal">{x.sms}</p>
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
            <p className="mt-2 max-w-[72ch] text-base leading-[1.5] text-stone">{t.datosSub}</p>
            <div className="mt-6 overflow-x-auto border-y border-hair">
              <table className="w-full min-w-[480px] border-collapse text-left text-base tabular-nums">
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
                      <td className="py-3.5 text-right align-top tabular-nums text-obsidian">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 max-w-[72ch] text-base font-medium leading-[1.55] text-obsidian">{t.lectura}</p>
          </div>
        </section>

        <section className="py-10 sm:py-14" aria-labelledby="sms-buzon">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="sms-buzon" className={h2Cls}>
              {t.smsH}
            </h2>
            <p className="mt-2 max-w-[72ch] text-base leading-[1.5] text-stone">{t.smsSub}</p>
            <div className="mt-6 overflow-x-auto border-y border-hair">
              <table className="w-full min-w-[480px] border-collapse text-left text-base tabular-nums">
                <thead>
                  <tr className="border-b border-hair text-graphite">
                    <th className={thCls}>{t.smsCols[0]}</th>
                    <th className={`${thCls} text-right`}>{t.smsCols[1]}</th>
                    <th className={`${thCls} pr-0`}>{t.smsCols[2]}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hair">
                  {t.smsRows.map(([cod, uno, cuando]) => (
                    <tr key={cod}>
                      <td className="whitespace-nowrap py-3.5 pr-6 align-top font-medium text-obsidian">{cod}</td>
                      <td className="py-3.5 pr-6 text-right align-top tabular-nums text-obsidian">{uno}</td>
                      <td className="py-3.5 align-top leading-[1.5] text-charcoal">{cuando}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-base leading-[1.5] text-stone">
              {t.fuentes}{' '}
              <a href={FUENTE_TWILIO_LIMITE} rel="noopener noreferrer" className={ligaCls}>
                {t.fuentesSms[0]}
              </a>
              {' · '}
              <a href={FUENTE_TWILIO_GSM} rel="noopener noreferrer" className={ligaCls}>
                {t.fuentesSms[1]}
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
                  <dt className="text-base font-medium leading-[1.4] text-obsidian">{f.q}</dt>
                  <dd className="text-pretty text-body leading-[1.5] text-charcoal">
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
            <p className="mt-4 text-base leading-[1.5] text-stone">
              {t.fuentes}{' '}
              <a href={FUENTE_CTIA} rel="noopener noreferrer" className={ligaCls}>
                {t.fuentesFaq[0]}
              </a>
              {' · '}
              <a href={FUENTE_HBR} rel="noopener noreferrer" className={ligaCls}>
                {t.fuentesFaq[1]}
              </a>
              {' · '}
              <a href={FUENTE_TWILIO_LIMITE} rel="noopener noreferrer" className={ligaCls}>
                {t.fuentesFaq[2]}
              </a>
              {' · '}
              <a href={en ? FUENTE_APPLE_EN : FUENTE_APPLE_ES} rel="noopener noreferrer" className={ligaCls}>
                {t.fuentesFaq[3]}
              </a>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-base text-stone">
              <span className="mono-label text-graphite">{t.linksLabel}</span>
              {t.links.map((l) => (
                <Link key={l.href} href={l.href} className="liga">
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
