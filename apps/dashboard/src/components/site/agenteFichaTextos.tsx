import type { ReactNode } from 'react';
import { FUENTES_FICHA as F } from '@/lib/agenteFicha';
import { INCLUIDO_PLANES } from '@/lib/portada';

/**
 * Producto p-006 «Agente de ficha de Google» · textos ES/EN de la página (orden del pitch: tensión → dato →
 * zoom out → muestra antes del precio → escala → precio y un botón). Nombre, promesa y precio los fija el gerente en
 * ~/.hermes/omona/pmf/productos.json: no se cambian aquí. Cada cifra liga a su fuente:
 * BrightLocal 2026 (consumidores y dueños) y la medición propia de 596 portadas (posicionamiento/medicion_fichas_us.json).
 */

export type Lang = 'es' | 'en';
export const ES_PATH = '/agente-ficha-google';
export const EN_PATH = '/en/google-my-business-management';
export const BL_CONSUMIDOR = 'https://www.brightlocal.com/research/local-consumer-review-survey/';
export const BL_DUENOS = 'https://www.brightlocal.com/research/smb-report-enough-reviews/';
export const MEDICION = '/blog/como-aparecer-en-chatgpt-negocio';

export const ligaCls = 'font-semibold text-azul underline underline-offset-[3px] transition-colors hover:text-azul-fuerte';
const L = (href: string, t: ReactNode) => (
  <a href={href} className={ligaCls} rel="noopener">
    {t}
  </a>
);
const G = (k: string, lang: Lang, t: ReactNode) => L(`${F[k]}?hl=${lang}`, t);

export const T = {
  es: {
    path: ES_PATH,
    nombre: 'Agente de ficha de Google',
    title: 'Agente de ficha de Google · Perfil de Negocio | Omona',
    desc: `Un agente publica cada semana en tu Perfil de Negocio de Google y contesta cada reseña en su idioma. Diagnóstico gratis. ${INCLUIDO_PLANES.es}.`,
    tension: (
      <>
        9 de cada 10 clientes esperan que contestes su reseña en Google. Solo la mitad de los dueños lo hace ({L(BL_DUENOS, 'BrightLocal, 2026')}).
      </>
    ),
    h1: 'Agente de ficha de Google: tu Perfil de Negocio de Google al día cada semana',
    zoom:
      'Hoy eso lo opera un agente, en español y en inglés: publica cada semana, contesta cada reseña en el idioma en que se escribió y lo delicado te lo pregunta antes por WhatsApp. Operamos más de 30 agentes a diario en procesos comerciales; este atiende tu ficha.',
    para: 'Para negocios locales en EE. UU. y México con su ficha ya verificada: oficios a domicilio, restaurantes, clínicas, talleres y salones.',
    muestraHeroCap: 'Muestra real · respuesta que deja lista el agente',
    pedir: 'Pedir mi agente',
    diagLiga: 'Diagnóstico gratis de tu ficha ↓',
    diagH: 'Diagnóstico gratis: ¿cómo está tu ficha de Google?',
    diagSub:
      '10 preguntas sobre tu ficha. Cada una se compara con una página de ayuda de Google y el resultado te dice qué haría el agente la primera semana. Tus respuestas no salen de tu navegador.',
    semanaH: 'Qué hace el agente cada semana',
    semana: [
      ['Revisión inicial', 'Categorías, servicios, descripción en español e inglés, horario y fotos, con la lista de cambios que tú apruebas.'],
      ['1 publicación por semana', 'En español e inglés, con tus fotos, sin teléfono en el texto.'],
      ['Respuesta a cada reseña', 'En el idioma en que se escribió, en máximo 1 día hábil. Las de 3 estrellas o menos te llegan antes por WhatsApp.'],
      ['Horario y servicios al día', 'Días festivos y cambios de servicios cuando nos avisas por WhatsApp.'],
      ['Tus fotos', 'Las que mandas, subidas con nombre y descripción.'],
      ['Aviso de cambios', 'Si Google o un tercero cambia tus datos, o si el perfil queda suspendido.'],
      ['Reporte mensual', 'Una página con llamadas, rutas, clics al sitio y reseñas, tal como los muestra Google.'],
      ['Bitácora', 'Cada cambio, con su fecha; la recibes tú.'],
    ],
    muestraH: 'Muestra: lo que deja listo el agente',
    muestraSub:
      'Negocio ficticio: Jardines Morales, jardinería en San Antonio, TX. Es la salida del agente tal cual, sin retoques: dos publicaciones y tres respuestas a reseñas.',
    guiaResenas: { href: '/blog/como-responder-resenas-de-google', label: 'Más ejemplos y cómo contestar cada reseña: guía con 8 respuestas' },
    pubCap: (n: number) => `Publicación de la semana ${n}`,
    resCap: (n: number, idioma: string) => `Reseña de ${n} ${n === 1 ? 'estrella' : 'estrellas'} · ${idioma === 'es' ? 'español' : 'inglés'}`,
    respuesta: 'Respuesta',
    espera: 'Espera tu visto bueno',
    lista: 'Lista para publicar',
    whatsapp: 'Lo que te llega por WhatsApp',
    candadosH: 'Candados del agente',
    candados: [
      'Nunca cambia nombre, categoría, dirección ni teléfono sin tu sí por escrito.',
      'Nunca pide ni compra reseñas.',
      'Una reseña de 3 estrellas o menos no se contesta sin tu visto bueno.',
      'Cada cambio queda en una bitácora que recibes.',
    ],
    candadosCodigo:
      'Además, revisado en código antes de guardar cualquier texto: ninguna respuesta promete resultados, ofrece algo a cambio de cambiar una reseña, admite culpa legal ni da consejo médico o legal, y dos respuestas seguidas no salen iguales.',
    datosH: 'Por qué ahora',
    datos: [
      <>
        89 % de los consumidores en EE. UU. espera que el dueño conteste su reseña, 42 % no usaría un negocio que las ignora y una respuesta genérica de plantilla aleja al 50 % ({L(BL_CONSUMIDOR, 'BrightLocal, 1,002 consumidores, 2026')}).
      </>,
      <>
        85 % de los negocios tiene Perfil de Google, pero solo 35 % lo mantiene activo y 51 % contesta sus reseñas ({L(BL_DUENOS, 'BrightLocal, 1,002 dueños de negocios de 1 a 50 empleados')}).
      </>,
      <>
        De 596 portadas de negocios hispanos en EE. UU. que medimos el 30 de noviembre de 2026, solo 16.3 % (97) liga a su Perfil de Google desde su sitio ({L(MEDICION, 'medición propia')}).
      </>,
    ],
    comoH: 'Cómo empieza',
    como: (lang: Lang) => [
      ['1', 'Pides', 'Con el formulario de abajo. Tus respuestas del diagnóstico viajan con la solicitud.'],
      ['2', 'Te escribimos', 'De victor@omona.tech, con la forma de pago.'],
      [
        '3',
        'Nos agregas como administrador',
        <>
          Desde tu Perfil de Negocio, en Configuración → Personas y acceso. Tú sigues de propietario y nos quitas cuando quieras ({G('administradores', lang, 'pasos de Google')}).
        </>,
      ],
      ['4', 'Primera semana', 'Revisión de tu ficha y la lista de cambios que apruebas; después, la operación semanal.'],
    ],
    noH: 'Qué no hace',
    no: [
      'No ofrece posición en Maps ni más llamadas: lo que muestra Google lo decide Google.',
      'No crea ni verifica perfiles: tu ficha ya debe estar verificada.',
      <>
        No levanta suspensiones: para eso está el <a href="/perfil-google-suspendido" className={ligaCls}>diagnóstico de Perfil de Google suspendido</a>.
      </>,
      <>
        ¿Google te pide verificar con video y te lo rechaza? <a href="/verificacion-google-mi-negocio" className={ligaCls}>Kit de verificación por video</a> (USD 39). ¿Te vas a mudar o cambias de nombre? <a href="/cambiar-direccion-negocio-google" className={ligaCls}>Kit para cambiar la dirección en Google</a> (USD 49).
      </>,
      'No borra reseñas ni le pide a nadie que cambie la suya.',
    ],
    politicaH: 'Lo que pide Google a quien administra tu ficha',
    politica: (lang: Lang) => [
      <>El Perfil de Negocio de Google es gratis; lo que se paga aquí es la operación del agente ({G('terceros', lang, 'política de terceros de Google')}).</>,
      <>Google exige tu aprobación explícita para contestar reseñas a tu nombre; de palabra no basta. Por eso la casilla del formulario y tu sí por escrito.</>,
      <>Te das de baja cuando quieras y soltamos el acceso en máximo 7 días hábiles.</>,
      <>Antes de contratar a cualquier tercero, lee los consejos de Google para {G('terceros_consejos', lang, 'trabajar con terceros')}.</>,
    ],
    faqH: 'Preguntas frecuentes',
    faq: [
      [
        '¿La ficha de Google, el Perfil de Negocio de Google y Google My Business son lo mismo?',
        'Sí. Google My Business (o Google Mi Negocio) es el nombre viejo; hoy se llama Perfil de Negocio de Google y mucha gente le dice ficha de Google. Es gratis y se administra desde tu cuenta de Google.',
      ],
      [
        '¿Tengo que darles mi contraseña?',
        'No. Nos agregas como administrador desde tu perfil, con nuestra propia cuenta de Google, y nos quitas cuando quieras. Tú sigues de propietario.',
      ],
      [
        '¿Qué pasa con una reseña mala?',
        'Si tiene 3 estrellas o menos, el agente prepara la respuesta y te la manda por WhatsApp. No se publica hasta que contestas SÍ o mandas tu cambio.',
      ],
      [
        '¿Cuánto cuesta?',
        `${INCLUIDO_PLANES.es}. El Perfil de Negocio de Google es gratis; lo que se paga es la operación semanal del agente.`,
      ],
    ],
    otro: { href: EN_PATH, label: 'English version' },
  },
  en: {
    path: EN_PATH,
    nombre: 'Google My Business Management Agent',
    title: 'Google My Business Management Agent, EN + ES | Omona',
    desc: `An agent posts weekly on your Google Business Profile and replies to every review in its language. Free profile check. ${INCLUIDO_PLANES.en}.`,
    tension: (
      <>
        9 in 10 customers expect you to reply to their Google review. Only half of business owners do ({L(BL_DUENOS, 'BrightLocal, 2026')}).
      </>
    ),
    h1: 'Google My Business management, run by an agent in English and Spanish',
    zoom:
      'An agent can run it now, in English and Spanish: it posts every week, replies to every review in the language it was written in, and asks you on WhatsApp before anything sensitive. We run more than 30 agents a day on sales processes; this one looks after your profile.',
    para: 'For local businesses in the US and Mexico whose profile is already verified: home services, restaurants, clinics, auto shops and salons.',
    muestraHeroCap: 'Real sample · a reply the agent leaves ready',
    pedir: 'Get my agent',
    diagLiga: 'Free profile check ↓',
    diagH: 'Free check: how is your Google Business Profile doing?',
    diagSub:
      '10 questions about your profile. Each one is checked against a Google help page, and the result tells you what the agent would do in week one. Your answers never leave your browser.',
    semanaH: 'What the agent does every week',
    semana: [
      ['Initial review', 'Categories, services, description in English and Spanish, hours and photos, with a list of changes you approve.'],
      ['1 post per week', 'In English and Spanish, with your photos, no phone number in the text.'],
      ['A reply to every review', 'In the language it was written in, within 1 business day. Reviews with 3 stars or fewer reach you on WhatsApp first.'],
      ['Hours and services up to date', 'Holidays and service changes whenever you tell us on WhatsApp.'],
      ['Your photos', 'The ones you send, uploaded with a name and description.'],
      ['Change alerts', 'If Google or a third party changes your details, or if the profile gets suspended.'],
      ['Monthly report', 'One page with calls, directions, website clicks and reviews, as Google shows them.'],
      ['Change log', 'Every change, dated; you get it.'],
    ],
    muestraH: 'Sample: what the agent leaves ready',
    muestraSub:
      'Fictitious business: Jardines Morales, landscaping in San Antonio, TX. This is the agent’s output as is, unedited: two posts and three review replies.',
    guiaResenas: { href: '/blog/how-to-respond-to-google-reviews', label: 'More examples and how to reply to every review: guide with 8 replies' },
    pubCap: (n: number) => `Post for week ${n}`,
    resCap: (n: number, idioma: string) => `${n}-star review · ${idioma === 'es' ? 'Spanish' : 'English'}`,
    respuesta: 'Reply',
    espera: 'Waits for your approval',
    lista: 'Ready to publish',
    whatsapp: 'What you get on WhatsApp (in Spanish for this owner)',
    candadosH: 'The agent’s guardrails',
    candados: [
      'It never changes your name, category, address or phone number without your written yes.',
      'It never asks for or buys reviews.',
      'A review with 3 stars or fewer is not answered without your approval.',
      'Every change goes into a change log you receive.',
    ],
    candadosCodigo:
      'On top of that, checked in code before any text is saved: no reply promises results, offers anything to change a review, admits legal fault or gives medical or legal advice, and two replies in a row never come out the same.',
    datosH: 'Why now',
    datos: [
      <>
        89% of US consumers expect the owner to reply to their review, 42% would not use a business that ignores reviews, and a generic template reply puts off 50% ({L(BL_CONSUMIDOR, 'BrightLocal, 1,002 consumers, 2026')}).
      </>,
      <>
        85% of businesses have a Google Business Profile, but only 35% keep an active presence there and 51% reply to reviews ({L(BL_DUENOS, 'BrightLocal, 1,002 owners of businesses with 1 to 50 employees')}).
      </>,
      <>
        Of 596 Hispanic-owned US business homepages we measured on November 30, 2026, only 16.3% (97) link to their Google Business Profile ({L(MEDICION, 'our own measurement, in Spanish')}).
      </>,
    ],
    comoH: 'How it starts',
    como: (lang: Lang) => [
      ['1', 'You request it', 'With the form below. Your diagnosis answers travel with the request.'],
      ['2', 'We email you', 'From victor@omona.tech, with the payment method.'],
      [
        '3',
        'You add us as a manager',
        <>
          From your Business Profile, under Business Profile settings → People and access. You stay the owner and can remove us any time ({G('administradores', lang, 'Google’s steps')}).
        </>,
      ],
      ['4', 'Week one', 'A review of your profile and the list of changes you approve; then the weekly routine.'],
    ],
    noH: 'What it does not do',
    no: [
      'It does not offer a position on Maps or more calls: what Google shows is up to Google.',
      'It does not create or verify profiles: yours must already be verified.',
      <>
        It does not lift suspensions: for that there is the <a href="/en/suspended-google-business-profile" className={ligaCls}>suspended Google Business Profile diagnosis</a>.
      </>,
      <>
        Google keeps rejecting your verification video? <a href="/en/google-my-business-verification" className={ligaCls}>Video Verification Kit</a> (USD 39). Moving or changing your name? <a href="/en/change-business-address-on-google" className={ligaCls}>Google Business Address Change Kit</a> (USD 49).
      </>,
      'It does not delete reviews or ask anyone to change theirs.',
    ],
    politicaH: 'What Google asks of whoever manages your profile',
    politica: (lang: Lang) => [
      <>Google Business Profile is free; what you pay for here is the agent running it ({G('terceros', lang, 'Google’s third-party policies')}).</>,
      <>Google requires your explicit approval to reply to reviews on your behalf; verbal consent is not enough. That is why the form has a checkbox and we ask for your written yes.</>,
      <>Cancel whenever you want and we release access within 7 business days.</>,
      <>Before hiring any third party, read Google’s tips for {G('terceros_consejos', lang, 'working with third parties')}.</>,
    ],
    faqH: 'Frequently asked questions',
    faq: [
      [
        'Is Google My Business the same as Google Business Profile?',
        'Yes. Google My Business (GMB) is the old name; today it is Google Business Profile (GBP). It is free and you manage it from your Google Account. Google My Business management means keeping that profile up to date: posts, review replies, hours, services and photos.',
      ],
      [
        'Do I have to give you my password?',
        'No. You add us as a manager from your profile, with our own Google Account, and remove us whenever you want. You stay the owner.',
      ],
      [
        'What happens with a bad review?',
        'If it has 3 stars or fewer, the agent drafts the reply and sends it to you on WhatsApp. Nothing is published until you answer YES or send your change.',
      ],
      [
        'How much does it cost?',
        `${INCLUIDO_PLANES.en}. Google Business Profile itself is free; what you pay for is the agent’s weekly work.`,
      ],
    ],
    otro: { href: ES_PATH, label: 'Versión en español' },
  },
};
