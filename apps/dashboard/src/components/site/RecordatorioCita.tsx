import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { GeneradorRecordatorio } from '@/components/site/GeneradorRecordatorio';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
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
    tension: 'Gratis · Que tu cliente de las 10 llegue, o te avise a tiempo y le des esa hora a otro.',
    h1: 'Mensaje de confirmación de cita y recordatorio, listos para que sí lleguen',
    dato: 'En una revisión de citas médicas, con recordatorio por mensaje llegó el 78.6 % de los pacientes; sin recordatorio, el 67.8 %.',
    datoLiga: { href: FUENTE_COCHRANE, label: 'Ver el estudio' },
    ahora: 'Escoge tu tipo de negocio y pon fecha y hora. La página escribe el mensaje; tú lo mandas por mensaje de texto, WhatsApp o correo. Sin abrir cuenta.',
    cta: 'Escribe tu mensaje gratis',
    app: 'Generador de mensaje de confirmación y recordatorio de cita',
    area: 'Procesos comerciales + IA',
    areaHref: '/comercial-ia',
    cuandoH: 'Qué mandar y cuándo',
    cuandoCols: ['Mensaje', 'Cuándo', 'Para qué'],
    ejemplosH: 'Ejemplos de mensaje de confirmación y recordatorio de cita',
    ejemplosSub: 'Los negocios y los clientes son inventados.',
    ejemplos: [
      {
        titulo: 'Recordatorio un día antes, por mensaje de texto (dentista)',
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
        titulo: 'Confirmación al agendar, por WhatsApp (taller)',
        d: {
          negocio: 'Taller Hernández',
          giro: 'taller',
          momento: 'confirmacion',
          canal: 'whatsapp',
          cliente: 'Luis',
          fecha: 'jueves 14 de enero',
          hora: '9:00',
          direccion: 'Av. Constitución 100, Monterrey, N. L.',
        },
      },
      {
        titulo: 'Política de cancelación con cuota de $25 (salón)',
        d: { negocio: 'Salón Rosy', giro: 'salon', momento: 'politica', canal: 'sms', horasAviso: 24, cuota: '25' },
      },
    ] as Ejemplo[],
    escalaH: '¿Tu página deja apartar cita? Solo 28 de 593 lo permiten',
    escalaSub: 'Abrimos la página principal de 593 negocios el 26 de noviembre de 2026. Son miembros de dos grupos de negocios hispanos, en Fort Worth, Texas, y Nueva Jersey.',
    escalaCols: ['Tipo de negocio', 'Deja apartar cita'],
    escala: [
      ['Salud', '12.9 % (4 de 31)'],
      ['Restaurantes', '13.8 % (4 de 29)'],
      ['Finanzas y seguros', '9.1 % (8 de 88)'],
      ['Servicios profesionales', '7.8 % (5 de 64)'],
      ['Construcción', '1.3 % (1 de 75)'],
      ['Todos, con otros giros', '4.7 % (28 de 593)'],
    ],
    escalaPie: 'Es lo que se veía al abrir la página; puede haber algunos más que no alcanzamos a ver.',
    smsH: '¿Usas un programa que manda mensajes? Cuida los acentos',
    smsSub: 'Si los mandas tú a mano, sáltate esta parte. El programa cobra cada mensaje, y uno largo cuenta como 2 o más. Por WhatsApp o correo no aplica.',
    smsCols: ['Tu mensaje', 'Lo que cabe', 'Ojo'],
    smsRows: [
      ['Sin á, í, ó, ú', '160 letras', 'La é y la ñ no encarecen.'],
      ['Con á, í, ó o ú', '70 letras', 'Basta un acento de esos, o un emoji.'],
    ],
    unoH: 'Por qué «Responda 1» y no «Responda SÍ»',
    uno: 'La «Í» de «SÍ» baja lo que cabe a 70 letras. El «1» no.',
    faqH: 'Preguntas frecuentes sobre el recordatorio de cita',
    faqs: [
      {
        q: '¿Cuándo mando el recordatorio de cita?',
        a: 'Confirma al agendar y recuérdale un día antes y 2 horas antes. Si no llegó, escríbele ese mismo día.',
      },
      {
        q: '¿De verdad sirve un recordatorio por mensaje?',
        a: 'En citas médicas, sí. Una revisión de 2013 juntó varios experimentos con miles de pacientes de consultorios y hospitales. Con mensaje llegó el 78.6 %; con llamada, el 80.3 %; sin recordatorio, el 67.8 %. En dos de esos estudios el mensaje costó menos de la mitad que la llamada.',
        liga: { href: FUENTE_COCHRANE, label: 'Ver el estudio', ext: true },
      },
      {
        q: '¿Puedo cobrar por no presentarse (no-show fee)?',
        a: 'Depende de tu estado y de la compañía con la que cobras tarjetas: revisa sus reglas. Pide que el cliente acepte la cuota por escrito antes de agendar y repítela en la confirmación. Si recibes seguro médico, revisa también las del seguro. Esto no es asesoría legal.',
      },
      {
        q: '¿Por qué «Responda 1» y no «Responda SÍ»?',
        a: 'Se contesta con un dedo y no encarece el mensaje.',
      },
      {
        q: '¿Necesito permiso para mandar SMS desde mi negocio?',
        a: 'El cliente tiene que haberte dado su número y aceptado que le escribas. Si usas un programa que los manda, en Estados Unidos hay que registrar tu número con las compañías de teléfono; pregúntale a quien te ponga el programa. Esos mensajes también deben decir cómo dejar de recibirlos: para eso es STOP.',
        liga: { href: FUENTE_CTIA, label: 'Ver las reglas', ext: true },
      },
      {
        q: '¿Y si quiero que se mande solo?',
        a: 'Muchas agendas en línea lo mandan solas. Omona, la empresa que hizo esta página, tiene otra cosa: un programa que te deja escritos la confirmación y el recordatorio de cada cita. Tú solo les das enviar. Le decimos empleado digital y se paga: viene en los planes, desde USD 250 al mes.',
        liga: { href: '/comercial-ia', label: 'Conoce los empleados digitales' },
      },
    ] as Faq[],
    fuentes: 'Fuentes:',
    fuentesSms: ['cuántas letras caben', 'qué letras no encarecen'],
    fuentesFaq: [
      'revisión de 2013 sobre recordatorios de citas médicas',
      'reglas de la asociación de compañías de celular de Estados Unidos',
    ],
    linksLabel: 'También te sirve:',
    links: [
      { href: '/blog/recordatorio-y-mensaje-de-confirmacion-de-cita', label: '13 ejemplos de confirmación' },
      { href: '/blog/politicas-de-cancelacion-para-negocios', label: 'Reglas de cancelación por tipo de negocio' },
      { href: '/generador-saludo-buzon-de-voz', label: 'Saludo de buzón de voz' },
      { href: '/agente-seguimiento-whatsapp', label: 'Seguimiento a clientes por WhatsApp' },
      { href: '/agente-contratos-mantenimiento', label: 'Para aire acondicionado: contratos de mantenimiento' },
      { href: '/agente-documentos-taxes', label: 'Para contadores: juntar los papeles de impuestos' },
      { href: '/verificador-embudo-bilingue', label: '7 cosas que revisar en tu página' },
      { href: EN_PATH, label: 'English' },
    ],
  },
  en: {
    path: EN_PATH,
    title: 'Appointment Reminder Text Templates (Free) | Omona',
    desc: 'Free appointment reminder templates for text, WhatsApp and email, in English and Spanish, plus a no-show policy. Built in your browser, no sign-up.',
    tension: 'Free · Help your 10 o’clock show up, or tell you in time to fill the spot.',
    h1: 'Appointment reminder text templates that cut no-shows',
    dato: 'In a review of medical appointments, 78.6% of patients showed up when they got a text reminder. With no reminder, 67.8% did.',
    datoLiga: { href: FUENTE_COCHRANE, label: 'See the study' },
    ahora: 'Pick your type of business and add the date and time. This page writes the message; you send it by text, WhatsApp or email. No sign-up.',
    cta: 'Write my free message',
    app: 'Appointment Confirmation & Reminder Text Generator',
    area: 'Bilingual commercial AI',
    areaHref: '/en/commercial-ai',
    cuandoH: 'What to send and when',
    cuandoCols: ['Message', 'When', 'Why'],
    ejemplosH: 'Appointment reminder text examples',
    ejemplosSub: 'The businesses and clients are made up.',
    ejemplos: [
      {
        titulo: 'Appointment reminder one day before, by text (dentist)',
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
        titulo: 'Appointment reminder 2 hours before, by WhatsApp (plumber)',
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
        titulo: 'No-show policy with a $25 fee (hair salon)',
        d: { negocio: "Rosy's Hair Salon", giro: 'salon', momento: 'politica', canal: 'sms', horasAviso: 24, cuota: '25' },
      },
    ] as Ejemplo[],
    escalaH: 'Can clients book on your website? Only 28 of 593 businesses let them',
    escalaSub: 'We opened the homepages of 593 businesses on November 26, 2026. They belong to two Hispanic business groups, one in Fort Worth, Texas, and one in New Jersey.',
    escalaCols: ['Type of business', 'Lets clients book'],
    escala: [
      ['Health care', '12.9% (4 of 31)'],
      ['Restaurants', '13.8% (4 of 29)'],
      ['Finance and insurance', '9.1% (8 of 88)'],
      ['Professional services', '7.8% (5 of 64)'],
      ['Construction', '1.3% (1 of 75)'],
      ['All, with other types', '4.7% (28 of 593)'],
    ],
    escalaPie: 'We only checked homepages, so we may have missed a few.',
    smsH: 'Texting in Spanish with a program? Watch the accents',
    smsSub: 'If you text clients yourself, or only in English, skip this part. The program bills each text, and a long one counts as 2 or more. It doesn’t apply to WhatsApp or email.',
    smsCols: ['Your text', 'What fits in one', 'Good to know'],
    smsRows: [
      ['No á, í, ó or ú', '160 characters', 'é and ñ don’t cost more.'],
      ['Any á, í, ó or ú', '70 characters', 'Just one does it. So does an emoji.'],
    ],
    unoH: 'Why “Reply 1” and not a word',
    uno: 'It takes one tap and works in English and Spanish.',
    faqH: 'Appointment reminder text FAQ',
    faqs: [
      {
        q: 'When should I send an appointment reminder?',
        a: 'Confirm when they book, then remind them the day before and 2 hours before. If they don’t show, message them that same day.',
      },
      {
        q: 'Do text reminders really work?',
        a: 'For medical appointments, yes. A 2013 review combined several experiments with thousands of patients at clinics and hospitals. With a text, 78.6% showed up; with a call, 80.3%; with no reminder, 67.8%. In two of those studies, the text cost less than half as much as the call.',
        liga: { href: FUENTE_COCHRANE, label: 'See the study', ext: true },
      },
      {
        q: 'Can I charge a no-show fee?',
        a: 'It depends on your state and the company that handles your card payments, so check their rules. Have the client agree to the fee in writing before they book, and repeat it in the confirmation. If you take health insurance, check the insurer’s rules too. This is not legal advice.',
      },
      {
        q: 'Why “Reply 1” and not “Reply SÍ” in Spanish?',
        a: 'The “Í” in “SÍ” cuts a text from 160 characters to 70. “YES” in English doesn’t.',
      },
      {
        q: 'Do I need permission to text clients from my business?',
        a: 'The client has to have given you their number and agreed to get messages from you. If you use a program that sends texts, in the US your number has to be registered with the phone companies; ask whoever sets up the program. Those texts also have to say how to stop them. That’s what STOP is for.',
        liga: { href: FUENTE_CTIA, label: 'See the rules', ext: true },
      },
      {
        q: 'What if I want reminders to go out on their own?',
        a: 'Many online booking tools send them for you. Omona, the company behind this page, has something different: a program that writes the confirmation and the reminder for every appointment. You just hit send. We call it a digital employee, and it’s paid: it comes with our plans, from $250 a month.',
        liga: { href: '/en/commercial-ai', label: 'Meet the digital employees' },
      },
    ] as Faq[],
    fuentes: 'Sources:',
    fuentesSms: ['how many characters fit in one text', 'which letters don’t cost more'],
    fuentesFaq: ['2013 review of medical appointment reminders', 'texting rules from the US wireless industry association'],
    linksLabel: 'You may also like:',
    links: [
      { href: '/blog/appointment-reminder-text-templates', label: 'When to send each reminder' },
      { href: '/blog/no-show-policy-template', label: 'Cancellation policies by type of business' },
      { href: '/en/voicemail-greeting-generator', label: 'Voicemail greeting generator' },
      { href: '/en/quote-follow-up-agent', label: 'WhatsApp follow-up' },
      { href: '/en/hvac-maintenance-agreement', label: 'For HVAC: maintenance agreements' },
      { href: '/en/tax-organizer-agent', label: 'For tax preparers: collecting paperwork' },
      { href: '/en/speed-to-lead-checker', label: '7 things to check on your website' },
      { href: ES_PATH, label: 'Español' },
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
              <a href={t.datoLiga.href} rel="noopener noreferrer" className={ligaCls}>
                {t.datoLiga.label}
              </a>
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
                return (
                  <article key={e.titulo} className="py-6">
                    <h3 className="text-sub font-semibold text-obsidian">{e.titulo}</h3>
                    <p className="mt-3 max-w-[72ch] whitespace-pre-line border-l border-hair pl-3 text-body leading-[1.5] text-obsidian">
                      {texto}
                    </p>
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
            <h3 className="mt-8 text-sub font-semibold text-obsidian">{t.unoH}</h3>
            <p className="mt-2 max-w-[72ch] text-pretty text-body leading-[1.5] text-charcoal">{t.uno}</p>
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
                {t.fuentesFaq[0]}
              </a>
              {' · '}
              <a href={FUENTE_CTIA} rel="noopener noreferrer" className={ligaCls}>
                {t.fuentesFaq[1]}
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
