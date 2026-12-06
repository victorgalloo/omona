import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { GeneradorRecordatorio } from '@/components/site/GeneradorRecordatorio';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { codificacionSms, sinAcentosSms } from '@/lib/buzon';
import { CUANDO, MOMENTOS, armarMensaje, type DatosRecordatorio } from '@/lib/recordatorio';

/**
 * Herramienta gratuita e indexable, 0 llamadas a IA: mensaje de confirmación y recordatorio de cita.
 * Pareja ES/EN con hreflang recíproco: /mensaje-confirmacion-cita ↔ /en/appointment-reminder-template (x-default → EN).
 * Los ejemplos se arman en build con lib/recordatorio.ts (las mismas plantillas que usa el generador en el navegador).
 * Dato y escala por giro = misma medición de /en/speed-to-lead-checker (593 portadas, 26-nov-2026; reserva en línea).
 */

type Lang = 'es' | 'en';

const ES_PATH = '/mensaje-confirmacion-cita';
const EN_PATH = '/en/appointment-reminder-template';

const FUENTE_TWILIO_LIMITE = 'https://www.twilio.com/docs/glossary/what-sms-character-limit';
const FUENTE_TWILIO_GSM = 'https://www.twilio.com/docs/glossary/what-is-gsm-7-character-encoding';
const FUENTE_CTIA = 'https://www.ctia.org/the-wireless-industry/industry-commitments/messaging-interoperability-sms-mms';
const FUENTE_COCHRANE = 'https://pubmed.ncbi.nlm.nih.gov/24310741';

type Faq = { q: string; a: string; liga?: { href: string; label: string; ext?: boolean } };

type Ejemplo = { titulo: string; d: Omit<DatosRecordatorio, 'orden'> };

const T = {
  es: {
    path: ES_PATH,
    title: 'Mensaje de confirmación de cita: plantillas | Omona',
    desc: 'Plantillas gratis de mensaje de confirmación y recordatorio de cita por WhatsApp, SMS o correo, en español e inglés. Se arman en tu navegador.',
    tension: 'Cada cita que no llega es una hora que ya pagaste y no cobras.',
    h1: 'Mensaje de confirmación de cita y recordatorio, listos para que sí lleguen',
    dato: 'De 593 negocios hispanos en EE. UU. que revisamos el 26-nov-2026, solo el 4.7 % (28 de 593) deja apartar cita en línea. Esa herramienta manda el recordatorio sola. En los demás, depende de que alguien se acuerde.',
    datoLiga: { href: '/verificador-embudo-bilingue', label: 'ver la medición' },
    ahora: 'Elige tu giro, escribe fecha y hora, y sale el mensaje listo para copiar o abrir en WhatsApp. Nada sale de tu navegador.',
    cta: 'Arma tu mensaje',
    app: 'Generador de mensaje de confirmación y recordatorio de cita',
    area: 'Procesos comerciales + IA',
    areaHref: '/comercial-ia',
    cuandoH: 'Qué mandar y cuándo',
    cuandoCols: ['Mensaje', 'Cuándo', 'Para qué'],
    ejemplosH: 'Ejemplos de mensaje de confirmación y recordatorio de cita',
    ejemplosSub: 'Armados con las mismas plantillas del generador. Clínica Dental Sonrisa y Taller Hernández son negocios de ejemplo, no clientes.',
    ejemplos: [
      {
        titulo: 'Recordatorio un día antes por SMS (clínica dental en Houston)',
        d: {
          negocio: 'Clínica Dental Sonrisa',
          giro: 'clinica',
          momento: 'dia-antes',
          canal: 'sms',
          cliente: 'Ana',
          hora: '10:00',
          direccion: '100 Main St, Houston, TX',
        },
      },
      {
        titulo: 'Confirmación al agendar por WhatsApp (taller mecánico en Monterrey)',
        d: {
          negocio: 'Taller Hernández',
          giro: 'taller',
          momento: 'confirmacion',
          canal: 'whatsapp',
          cliente: 'Luis',
          fecha: 'jueves 11 de diciembre',
          hora: '9:00',
          direccion: 'Av. Constitución 100, Monterrey, N. L.',
        },
      },
      {
        titulo: 'Política de cancelación con cuota de $25, por SMS',
        d: { negocio: 'Clínica Dental Sonrisa', giro: 'clinica', momento: 'politica', canal: 'sms', horasAviso: 24, cuota: '25' },
      },
    ] as Ejemplo[],
    caracteres: 'caracteres',
    seg: (n: number) => (n === 1 ? '1 segmento' : `${n} segmentos`),
    sinAcentos: 'sin á, í, ó, ú',
    escalaH: 'Cuántos negocios hispanos dejan apartar cita en línea, por giro',
    escalaSub: 'Misma medición: portadas públicas de 593 miembros de las cámaras hispanas de Fort Worth (TX) y New Jersey.',
    escalaCols: ['Giro', 'Deja apartar cita en línea'],
    escala: [
      ['Salud', '12.9 % (4 de 31)'],
      ['Restaurantes', '13.8 % (4 de 29)'],
      ['Finanzas y seguros', '9.1 % (8 de 88)'],
      ['Servicios profesionales', '7.8 % (5 de 64)'],
      ['Construcción y contratistas', '1.3 % (1 de 75)'],
      ['Total', '4.7 % (28 de 593)'],
    ],
    escalaPie: 'Lectura pasiva de la portada pública, 26-nov-2026; lo que se pinta solo con JavaScript no se ve, así que es un piso.',
    smsH: 'Cuánto cuesta un SMS en español',
    smsSub: 'Una sola «á» pasa todo el mensaje de GSM-7 a UCS-2 y lo parte en más segmentos. Cada segmento se cobra como un mensaje.',
    smsCols: ['Codificación', '1 SMS', 'Por segmento si son varios', 'Cuándo se usa'],
    smsRows: [
      ['GSM-7', '160', '153', 'Letras sin acento, números, é, ñ, ü, ¿ y ¡ (y ^ { } [ ] ~ | € \\ que cuentan 2)'],
      ['UCS-2', '70', '67', 'Basta un carácter fuera de GSM-7: á, í, ó, ú, comillas tipográficas, raya (—) o emoji'],
    ],
    unoH: 'Por qué «Responda 1» y no «Responda SÍ»',
    uno: 'La «Í» de «SÍ» no está en GSM-7: con ella el SMS entero pasa a UCS-2 y cabe en 70 caracteres en vez de 160. Un «1» se entiende igual, se contesta con un dedo y no encarece el mensaje.',
    faqH: 'Preguntas frecuentes sobre el recordatorio de cita',
    faqs: [
      {
        q: '¿Cuándo mando el recordatorio de cita?',
        a: 'Manda la confirmación al agendar. Después, un recordatorio un día antes y otro 2 horas antes. Si no llegó, escribe ese mismo día para ofrecer otro horario.',
      },
      {
        q: '¿De verdad sirve un recordatorio por mensaje?',
        a: 'Una revisión Cochrane juntó 7 estudios con 5,841 pacientes. Con recordatorio por mensaje llegó el 78.6 %; sin recordatorio, el 67.8 %. Y costó menos que llamar.',
        liga: { href: FUENTE_COCHRANE, label: 'Ver el estudio en PubMed', ext: true },
      },
      {
        q: '¿Puedo cobrar por no presentarse (no-show fee)?',
        a: 'Sí, si el cliente la aceptó por escrito antes de agendar y la ve en la confirmación. Revisa las reglas de tu estado y de tu procesador de tarjetas. Si atiendes con seguro médico, revisa también las de la aseguradora. Esto no es asesoría legal.',
      },
      {
        q: '¿Por qué «Responda 1» y no «Responda SÍ»?',
        a: 'Porque la «Í» saca el SMS del alfabeto barato (GSM-7): el mensaje pasa de 160 a 70 caracteres y se cobra en más partes. Con «1» el cliente contesta igual de fácil.',
      },
      {
        q: '¿Necesito permiso para mandar SMS desde mi negocio?',
        a: 'El cliente debe haberte dado su número para recibir mensajes. En EE. UU., el número que manda desde una aplicación va registrado en A2P 10DLC, y el mensaje dice cómo darse de baja (responder STOP), según la asociación de la industria celular de EE. UU. (CTIA). En WhatsApp, el cliente es quien guarda tu número o te escribe primero.',
        liga: { href: FUENTE_CTIA, label: 'Principios de mensajería de CTIA', ext: true },
      },
      {
        q: '¿Y si quiero que se mande solo?',
        a: 'Un programa de agenda en línea lo manda solo. Si tus citas llegan por WhatsApp, el agente de seguimiento te deja cada mañana a quién escribir y su mensaje ya escrito.',
        liga: { href: '/agente-seguimiento-whatsapp', label: 'Ver el agente de seguimiento' },
      },
    ] as Faq[],
    fuentes: 'Fuentes:',
    cochrane: 'Gurol-Urganci y otros, «Mobile phone messaging reminders for attendance at healthcare appointments», Cochrane (2013)',
    linksLabel: 'Guías relacionadas:',
    links: [
      { href: '/blog/recordatorio-y-mensaje-de-confirmacion-de-cita', label: 'Guía: cuándo mandar cada recordatorio y cómo avisar tu regla si no llegan' },
      { href: '/blog/politicas-de-cancelacion-para-negocios', label: 'Políticas de cancelación listas para copiar, por giro' },
      { href: '/generador-saludo-buzon-de-voz', label: 'Generador de saludo de buzón de voz' },
      { href: '/agente-seguimiento-whatsapp', label: 'Agente de seguimiento por WhatsApp' },
      { href: '/agente-contratos-mantenimiento', label: 'Agente de contratos de mantenimiento' },
      { href: '/agente-documentos-taxes', label: 'Agente de documentos para hacer taxes' },
      { href: '/verificador-embudo-bilingue', label: 'Verificador de respuesta rápida' },
      { href: EN_PATH, label: 'English version (US)' },
    ],
  },
  en: {
    path: EN_PATH,
    title: 'Appointment Reminder Text Templates (Free) | Omona',
    desc: 'Free appointment reminder templates for text, WhatsApp and email, in English and Spanish, plus a no-show policy. Built in your browser, no sign-up.',
    tension: "Every no-show is an hour you already paid for and can't bill.",
    h1: 'Appointment reminder text templates that cut no-shows',
    dato: 'Of 593 Hispanic-owned businesses in the US we checked on Nov 26, 2026, only 4.7 % (28 of 593) let clients book online. That kind of tool sends the reminder for you. Everywhere else, it depends on someone remembering.',
    datoLiga: { href: '/en/speed-to-lead-checker', label: 'see the data' },
    ahora: 'Pick your industry, type the date and time, and get a message ready to copy or open in WhatsApp. Nothing leaves your browser.',
    cta: 'Build your message',
    app: 'Appointment Confirmation & Reminder Text Generator',
    area: 'Bilingual commercial AI',
    areaHref: '/en/commercial-ai',
    cuandoH: 'What to send and when',
    cuandoCols: ['Message', 'When', 'Why'],
    ejemplosH: 'Appointment reminder text examples',
    ejemplosSub: 'Built with the same templates as the generator. Sonrisa Dental Clinic and Rivera Plumbing & HVAC are sample businesses, not clients.',
    ejemplos: [
      {
        titulo: 'Text reminder one day before (dental clinic in Houston)',
        d: {
          negocio: 'Sonrisa Dental Clinic',
          giro: 'clinica',
          momento: 'dia-antes',
          canal: 'sms',
          cliente: 'Ana',
          hora: '10:00 AM',
          direccion: '100 Main St, Houston, TX',
        },
      },
      {
        titulo: 'WhatsApp reminder 2 hours before (plumbing & HVAC home visit)',
        d: {
          negocio: 'Rivera Plumbing & HVAC',
          giro: 'domicilio',
          momento: 'mismo-dia',
          canal: 'whatsapp',
          cliente: 'Mike',
          hora: '2:00 PM',
          direccion: '1405 Elm St, Fort Worth, TX',
        },
      },
      {
        titulo: 'No-show policy with a $25 fee, by text',
        d: { negocio: 'Sonrisa Dental Clinic', giro: 'clinica', momento: 'politica', canal: 'sms', horasAviso: 24, cuota: '25' },
      },
    ] as Ejemplo[],
    caracteres: 'characters',
    seg: (n: number) => (n === 1 ? '1 segment' : `${n} segments`),
    sinAcentos: 'without á, í, ó, ú',
    escalaH: 'How many Hispanic-owned businesses let clients book online, by industry',
    escalaSub: 'Same measurement: public homepages of 593 member businesses of the Fort Worth (TX) and New Jersey Hispanic chambers.',
    escalaCols: ['Industry', 'Lets clients book online'],
    escala: [
      ['Health care', '12.9 % (4 of 31)'],
      ['Restaurants', '13.8 % (4 of 29)'],
      ['Finance & insurance', '9.1 % (8 of 88)'],
      ['Professional services', '7.8 % (5 of 64)'],
      ['Construction & contractors', '1.3 % (1 of 75)'],
      ['Total', '4.7 % (28 of 593)'],
    ],
    escalaPie: 'Passive read of the public homepage, Nov 26, 2026; anything drawn only with JavaScript is not seen, so this is a floor.',
    smsH: 'Why Spanish texts can cost double',
    smsSub: 'A single «á» switches the whole message from GSM-7 to UCS-2 and splits it into more segments. Each segment is billed as one message.',
    smsCols: ['Encoding', '1 SMS', 'Per segment if several', 'When it applies'],
    smsRows: [
      ['GSM-7', '160', '153', 'Unaccented letters, digits, é, ñ, ü, ¿ and ¡ (plus ^ { } [ ] ~ | € \\, which count as 2)'],
      ['UCS-2', '70', '67', 'One character outside GSM-7 is enough: á, í, ó, ú, curly quotes, em dash (—) or emoji'],
    ],
    unoH: 'Why “Reply 1” and not “Reply YES”',
    uno: 'In Spanish, “SÍ” carries an “Í” that is not in GSM-7: the whole text switches to UCS-2 and fits 70 characters instead of 160. A “1” works in both languages, takes one tap and costs nothing extra.',
    faqH: 'Appointment reminder text FAQ',
    faqs: [
      {
        q: 'When should I send an appointment reminder?',
        a: 'Send the confirmation at booking. Then send one reminder a day before and another 2 hours before. If they did not show, write the same day to offer another time.',
      },
      {
        q: 'Do text reminders really work?',
        a: 'A Cochrane review pooled 7 studies with 5,841 patients. With a text reminder, 78.6 % showed up; with no reminder, 67.8 %. And it cost less than calling.',
        liga: { href: FUENTE_COCHRANE, label: 'See the study on PubMed', ext: true },
      },
      {
        q: 'Can I charge a no-show fee?',
        a: 'Yes, if the client accepted it in writing before booking and sees it in the confirmation. Check the rules of your state and your card processor. If you take health insurance, check the insurer’s rules too. This is not legal advice.',
      },
      {
        q: 'Why “Reply 1” and not “Reply SÍ” in Spanish?',
        a: 'Because the “Í” takes the text out of the cheap alphabet (GSM-7): the message drops from 160 to 70 characters and is billed in more parts. With “1” the client replies just as easily.',
      },
      {
        q: 'Do I need permission to text clients from my business?',
        a: 'The client must have given you their number to receive messages. In the US, a number that sends from an application is registered for A2P 10DLC, and the message says how to opt out (reply STOP), under the rules of the US wireless industry association (CTIA). On WhatsApp, the client saves your number or writes to you first.',
        liga: { href: FUENTE_CTIA, label: 'CTIA messaging principles', ext: true },
      },
      {
        q: 'What if I want reminders to go out on their own?',
        a: 'An online booking app sends them on its own. If your appointments come in through WhatsApp, the follow-up agent gives you, every morning, who to write to and the message already written.',
        liga: { href: '/en/quote-follow-up-agent', label: 'See the follow-up agent' },
      },
    ] as Faq[],
    fuentes: 'Sources:',
    cochrane: 'Gurol-Urganci et al., “Mobile phone messaging reminders for attendance at healthcare appointments”, Cochrane (2013)',
    linksLabel: 'Related guides:',
    links: [
      { href: '/blog/appointment-reminder-text-templates', label: 'Guide: when to send each reminder, plus a no-show policy text' },
      { href: '/blog/no-show-policy-template', label: 'No-show and cancellation policy templates, by type of business' },
      { href: '/en/voicemail-greeting-generator', label: 'Voicemail greeting generator' },
      { href: '/en/quote-follow-up-agent', label: 'Quote follow-up agent' },
      { href: '/en/hvac-maintenance-agreement', label: 'HVAC maintenance agreement agent' },
      { href: '/en/tax-organizer-agent', label: 'Tax Organizer and Missing Documents Agent' },
      { href: '/en/speed-to-lead-checker', label: 'Speed-to-lead checker' },
      { href: ES_PATH, label: 'Versión en español (EE. UU.)' },
    ],
  },
};

export function recordatorioCitaMetadata(lang: Lang): Metadata {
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

export function RecordatorioCitaPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const inLanguage = en ? 'en-US' : 'es-US';
  const nombreMomento = (id: string) => {
    const m = MOMENTOS.find((x) => x.id === id);
    return m ? (en ? m.en : m.es) : id;
  };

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
            <p className="max-w-[68ch] text-pretty text-sub leading-[1.38] text-charcoal">{t.tension}</p>
            <h1 className="mt-3 max-w-[26ch] text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">
              {t.h1}
            </h1>
            <p className="mt-4 max-w-[68ch] text-pretty text-body leading-[1.5] text-charcoal">
              {t.dato}{' '}
              <Link href={t.datoLiga.href} className={ligaCls}>
                {t.datoLiga.label}
              </Link>
            </p>
            <p className="mt-4 max-w-[68ch] text-pretty text-sub leading-[1.38] text-charcoal">{t.ahora}</p>
            <div className="mt-6">
              <a href="#generador" className="btn-fill">
                {t.cta}
              </a>
            </div>
          </div>
        </section>

        <section id="generador" className="scroll-mt-20 py-4 sm:py-6">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <GeneradorRecordatorio lang={lang} />
          </div>
        </section>

        <section className="py-12 sm:py-16" aria-labelledby="cuando-cita">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="cuando-cita" className={h2Cls}>
              {t.cuandoH}
            </h2>
            <div className="mt-6 overflow-x-auto border-y border-hair">
              <table className="w-full min-w-[560px] border-collapse text-left text-base">
                <thead>
                  <tr className="border-b border-hair text-graphite">
                    <th className={thCls}>{t.cuandoCols[0]}</th>
                    <th className={thCls}>{t.cuandoCols[1]}</th>
                    <th className={`${thCls} pr-0`}>{t.cuandoCols[2]}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hair">
                  {CUANDO.map((c) => (
                    <tr key={c.momento}>
                      <td className="py-3.5 pr-6 align-top font-medium text-obsidian">{nombreMomento(c.momento)}</td>
                      <td className="py-3.5 pr-6 align-top text-obsidian">{c[lang].cuando}</td>
                      <td className="py-3.5 align-top leading-[1.5] text-charcoal">{c[lang].para}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-14" aria-labelledby="ejemplos-cita">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="ejemplos-cita" className={h2Cls}>
              {t.ejemplosH}
            </h2>
            <p className="mt-2 max-w-[72ch] text-base leading-[1.5] text-stone">{t.ejemplosSub}</p>
            <div className="mt-6 divide-y divide-hair border-y border-hair">
              {t.ejemplos.map((e) => {
                const texto = armarMensaje({ ...e.d, orden: lang })[lang] ?? '';
                const sms = e.d.canal === 'sms';
                const c = codificacionSms(texto);
                const barato = sinAcentosSms(texto);
                const cb = codificacionSms(barato);
                return (
                  <article key={e.titulo} className="py-6">
                    <h3 className="text-sub font-semibold text-obsidian">{e.titulo}</h3>
                    <p className="mt-3 max-w-[72ch] whitespace-pre-line border-l border-hair pl-3 text-body leading-[1.5] text-obsidian">
                      {texto}
                    </p>
                    {sms && (
                      <p className="mt-1.5 text-base tabular-nums text-graphite">
                        {c.caracteres} {t.caracteres} · {c.codificacion} · {t.seg(c.segmentos)}
                        {barato !== texto && cb.segmentos < c.segmentos && (
                          <>
                            {' '}
                            ({t.sinAcentos}: {t.seg(cb.segmentos)})
                          </>
                        )}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-14" aria-labelledby="escala-cita">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="escala-cita" className={h2Cls}>
              {t.escalaH}
            </h2>
            <p className="mt-2 max-w-[72ch] text-base leading-[1.5] text-stone">{t.escalaSub}</p>
            <div className="mt-6 overflow-x-auto border-y border-hair">
              <table className="w-full min-w-[480px] border-collapse text-left text-base tabular-nums">
                <thead>
                  <tr className="border-b border-hair text-graphite">
                    <th className={thCls}>{t.escalaCols[0]}</th>
                    <th className={`${thCls} pr-0 text-right`}>{t.escalaCols[1]}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hair">
                  {t.escala.map(([k, v], i) => {
                    const total = i === t.escala.length - 1;
                    return (
                      <tr key={k}>
                        <td className={`py-3.5 pr-6 align-top ${total ? 'font-semibold text-obsidian' : 'text-charcoal'}`}>{k}</td>
                        <td className={`py-3.5 text-right align-top tabular-nums text-obsidian ${total ? 'font-semibold' : ''}`}>{v}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-4 max-w-[72ch] text-base leading-[1.5] text-stone">{t.escalaPie}</p>
          </div>
        </section>

        <section className="py-10 sm:py-14" aria-labelledby="sms-cita">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="sms-cita" className={h2Cls}>
              {t.smsH}
            </h2>
            <p className="mt-2 max-w-[72ch] text-base leading-[1.5] text-stone">{t.smsSub}</p>
            <div className="mt-6 overflow-x-auto border-y border-hair">
              <table className="w-full min-w-[640px] border-collapse text-left text-base tabular-nums">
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
                      <td className="py-3.5 pr-6 text-right align-top tabular-nums text-obsidian">{uno}</td>
                      <td className="py-3.5 pr-6 text-right align-top tabular-nums text-obsidian">{varios}</td>
                      <td className="py-3.5 align-top leading-[1.5] text-charcoal">{cuando}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="mt-8 text-sub font-semibold text-obsidian">{t.unoH}</h3>
            <p className="mt-2 max-w-[72ch] text-pretty text-body leading-[1.5] text-charcoal">{t.uno}</p>
            <p className="mt-4 text-base leading-[1.5] text-stone">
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

        <section className="py-10 sm:py-14" aria-labelledby="faq-cita">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="faq-cita" className={h2Cls}>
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
                        {f.liga.ext ? (
                          <a href={f.liga.href} rel="noopener noreferrer" className={ligaCls}>
                            {f.liga.label} →
                          </a>
                        ) : (
                          <Link href={f.liga.href} className={ligaCls}>
                            {f.liga.label} →
                          </Link>
                        )}
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-base leading-[1.5] text-stone">
              {t.fuentes}{' '}
              <a href={FUENTE_COCHRANE} rel="noopener noreferrer" className={ligaCls}>
                {t.cochrane}
              </a>
              {' · '}
              <a href={FUENTE_CTIA} rel="noopener noreferrer" className={ligaCls}>
                CTIA, Messaging Principles and Best Practices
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
