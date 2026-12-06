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
      'Eso lo hace por ti un programa que trabaja solo y tiene una sola meta: tu ficha de Google. Le decimos empleado digital o agente. Publica cada semana y contesta cada reseña en español o inglés. Lo de rutina lo hace solo; lo delicado te lo pregunta antes por WhatsApp. Te lo entregamos funcionando: eso es llave en mano. Tú no instalas nada: solo nos das acceso a tu ficha. Lo vigilamos todos los días y cuidamos que dé resultado. Sabemos de ventas, no solo de tecnología.',
    para: 'Para negocios locales en EE. UU. y México con su ficha ya verificada: cerrajeros, jardineros y otros oficios a domicilio, restaurantes, clínicas, talleres y salones. Ya no estás pendiente de cada reseña: solo apruebas las de 3 estrellas o menos.',
    muestraHeroCap: 'Muestra real · respuesta que deja lista el agente',
    pedir: 'Pedir mi agente',
    diagLiga: 'Diagnóstico gratis de tu ficha ↓',
    diagH: 'Diagnóstico gratis: ¿cómo está tu ficha de Google?',
    diagSub:
      '10 preguntas, cada una sacada de una página de ayuda de Google. Al final ves cómo está tu ficha y qué haría el agente la primera semana. Tus respuestas no salen de tu celular o computadora, salvo que pidas el agente.',
    semanaH: 'Qué hace el agente cada semana',
    semana: [
      ['Primera revisión', 'El tipo de negocio que dice tu ficha, servicios, descripción en español e inglés, horario y fotos. Te da la lista de cambios y tú los apruebas.'],
      ['1 publicación por semana', 'En español e inglés, con tus fotos y sin tu teléfono en el texto.'],
      ['Contesta cada reseña', 'En el idioma en que te escribieron, en 1 día hábil o menos. Las de 3 estrellas o menos te llegan antes por WhatsApp.'],
      ['Horario y servicios al día', 'Días festivos o cambios en tus servicios: nos avisas por WhatsApp.'],
      ['Tus fotos', 'Las que nos mandas, subidas con nombre y descripción.'],
      ['Aviso si cambian tus datos', 'Si Google u otra persona cambia tus datos, o si Google te bloquea la ficha.'],
      ['Reporte cada mes', 'Una página con llamadas, gente que pidió cómo llegar, clics a tu página web y reseñas, como los cuenta Google.'],
      ['Cada cambio, por escrito', 'Todo lo que cambiamos, con su fecha; te llega a ti.'],
    ],
    muestraH: 'Muestra: lo que deja listo el agente',
    muestraSub:
      'Negocio inventado: Jardines Morales, jardinería en San Antonio, TX. Es lo que escribió el agente, sin retocar: dos publicaciones y tres respuestas a reseñas.',
    guiaResenas: { href: '/blog/como-responder-resenas-de-google', label: 'Más ejemplos y cómo contestar cada reseña: guía con 8 respuestas' },
    pubCap: (n: number) => `Publicación de la semana ${n}`,
    resCap: (n: number, idioma: string) => `Reseña de ${n} ${n === 1 ? 'estrella' : 'estrellas'} · ${idioma === 'es' ? 'español' : 'inglés'}`,
    respuesta: 'Respuesta',
    espera: 'Espera tu visto bueno',
    lista: 'Lista para publicar',
    whatsapp: 'Lo que te llega por WhatsApp',
    candadosH: 'Candados del agente',
    candados: [
      'Nunca cambia el nombre, el tipo de negocio, la dirección ni el teléfono sin tu sí por escrito.',
      'Nunca pide ni compra reseñas.',
      'Una reseña de 3 estrellas o menos no se contesta sin tu sí.',
      'Cada cambio queda por escrito y te llega a ti.',
    ],
    candadosCodigo:
      'Antes de guardar cada texto, el programa lo revisa. Ninguna respuesta promete resultados ni ofrece algo por cambiar una reseña. Tampoco acepta culpas ante la ley ni da consejo médico o legal. Nunca salen dos iguales seguidas.',
    datosH: 'Por qué ahora',
    datos: [
      <>
        89 % de la gente en EE. UU. espera que el dueño conteste su reseña. 42 % no usaría un negocio que las ignora. Una respuesta copiada y pegada aleja al 50 % ({L(BL_CONSUMIDOR, 'BrightLocal, 1,002 consumidores, 2026')}).
      </>,
      <>
        85 % de los negocios tiene Perfil de Google. Pero solo 35 % lo mantiene activo y 51 % contesta sus reseñas ({L(BL_DUENOS, 'BrightLocal, 1,002 dueños de negocios de 1 a 50 empleados')}).
      </>,
      <>
        El 30 de noviembre de 2026 revisamos la página principal del sitio de 596 negocios hispanos en EE. UU. Solo 97, el 16.3 %, ligan a su ficha de Google ({L(MEDICION, 'medición propia')}).
      </>,
    ],
    comoH: 'Cómo empieza',
    como: (lang: Lang) => [
      ['1', 'Lo pides', 'Llenas el formulario de abajo. Si hiciste el diagnóstico, tus respuestas van con tu pedido.'],
      ['2', 'Te escribimos', 'Te llega un correo de victor@omona.tech con cómo pagar.'],
      [
        '3',
        'Nos agregas como administrador',
        <>
          Desde tu ficha, en Configuración → Personas y acceso. Tú sigues siendo el dueño y nos quitas cuando quieras ({G('administradores', lang, 'pasos de Google')}).
        </>,
      ],
      ['4', 'Primera semana', 'Revisamos tu ficha y apruebas cada cambio. Luego el agente trabaja cada semana y nosotros lo vigilamos.'],
    ],
    noH: 'Qué no hace',
    no: [
      'No promete salir más arriba en Maps ni más llamadas: eso lo decide Google.',
      'No abre fichas nuevas ni las verifica: la tuya ya tiene que estar verificada.',
      <>
        Si Google te bloquea la ficha, no la desbloquea: para eso está el <a href="/perfil-google-suspendido" className={ligaCls}>diagnóstico de Perfil de Google suspendido</a>.
      </>,
      <>
        ¿Google te pide verificar con video y te lo rechaza? <a href="/verificacion-google-mi-negocio" className={ligaCls}>Kit de verificación por video</a> (USD 39). ¿Te vas a mudar o cambias de nombre? <a href="/cambiar-direccion-negocio-google" className={ligaCls}>Kit para cambiar la dirección en Google</a> (USD 49).
      </>,
      'No borra reseñas ni le pide a nadie que cambie la suya.',
    ],
    politicaH: 'Lo que pide Google a quien administra tu ficha',
    politica: (lang: Lang) => [
      <>Tu ficha de Google es gratis. Lo que pagas aquí es el trabajo del agente ({G('terceros', lang, 'reglas de Google para agencias')}).</>,
      <>Google pide tu permiso claro para contestar reseñas a tu nombre; de palabra no basta. Por eso el formulario trae una casilla.</>,
      <>Cancelas cuando quieras y en 7 días hábiles o menos soltamos tu ficha.</>,
      <>Antes de contratar a alguien, nosotros incluidos, lee los {G('terceros_consejos', lang, 'consejos de Google')}.</>,
    ],
    faqH: 'Preguntas frecuentes',
    faq: [
      [
        '¿La ficha de Google, el Perfil de Negocio de Google y Google My Business son lo mismo?',
        'Sí. Google My Business o Google Mi Negocio es el nombre viejo. Hoy se llama Perfil de Negocio de Google y mucha gente le dice ficha. Es gratis y la manejas desde tu cuenta de Google.',
      ],
      [
        '¿Tengo que darles mi contraseña?',
        'No. Desde tu ficha agregas nuestra cuenta de Google como administrador. Nos quitas cuando quieras y tú sigues siendo el dueño.',
      ],
      [
        '¿Qué pasa con una reseña mala?',
        'Si tiene 3 estrellas o menos, el agente escribe la respuesta y te la manda por WhatsApp. No sale hasta que contestas SÍ o le mandas tu cambio.',
      ],
      [
        '¿Cuánto cuesta?',
        `${INCLUIDO_PLANES.es}. Tu ficha de Google es gratis; lo que pagas es el trabajo semanal del agente.`,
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
      'A program that works on its own can do that for you. Its one goal: your Google profile. We call it a digital employee, or agent. It posts every week and answers every review in English or Spanish. Routine work it handles alone; anything sensitive, it asks you first on WhatsApp. We hand it over already working: that’s turnkey. You don’t install anything: you just give us access to your profile. We check on it every day and make sure it does its job. Selling is what we know best, not just the tech.',
    para: 'For local businesses in the US and Mexico whose Google profile is already verified: locksmiths, plumbers, landscapers and other home services, restaurants, clinics, auto shops and salons. You no longer watch every review: you only approve the ones with 3 stars or fewer.',
    muestraHeroCap: 'Real sample · a reply the agent wrote and left ready',
    pedir: 'Get my agent',
    diagLiga: 'Free profile check ↓',
    diagH: 'Free check: how is your Google Business Profile doing?',
    diagSub:
      '10 questions, each based on a Google help page. At the end you see how your profile is doing and what the agent would do in week one. Your answers stay on your phone or computer unless you ask for the agent.',
    semanaH: 'What the agent does every week',
    semana: [
      ['First check-up', 'The type of business your profile shows, your services, description in English and Spanish, hours and photos. It gives you a list of changes and you OK them.'],
      ['1 post a week', 'In English and Spanish, with your photos and no phone number in the text.'],
      ['Answers every review', 'In the language it was written in, within 1 business day. Reviews with 3 stars or fewer come to you on WhatsApp first.'],
      ['Hours and services up to date', 'Holidays or changes to your services: just text us on WhatsApp.'],
      ['Your photos', 'The ones you send us, uploaded with a name and description.'],
      ['Alert if your info changes', 'If Google or someone else changes your details, or if Google blocks your profile.'],
      ['Monthly report', 'One page with calls, people who asked for directions, website visits and reviews, as Google counts them.'],
      ['Every change in writing', 'Each change we make, with its date, sent to you.'],
    ],
    muestraH: 'Sample: what the agent leaves ready',
    muestraSub:
      'Made-up business: Jardines Morales, landscaping in San Antonio, TX. This is what the agent wrote, untouched: two posts and three review replies.',
    guiaResenas: { href: '/blog/how-to-respond-to-google-reviews', label: 'More examples and how to reply to every review: guide with 8 replies' },
    pubCap: (n: number) => `Post for week ${n}`,
    resCap: (n: number, idioma: string) => `${n}-star review · ${idioma === 'es' ? 'Spanish' : 'English'}`,
    respuesta: 'Reply',
    espera: 'Waits for your approval',
    lista: 'Ready to publish',
    whatsapp: 'What you get on WhatsApp (in Spanish for this owner)',
    candadosH: 'The agent’s guardrails',
    candados: [
      'It never changes your name, type of business, address or phone number without your yes in writing.',
      'It never asks for or buys reviews.',
      'A review with 3 stars or fewer doesn’t get a reply until you say yes.',
      'Every change is written down and sent to you.',
    ],
    candadosCodigo:
      'Before any text is saved, the program checks it. No reply promises results or offers anything to change a review. None admits legal fault or gives medical or legal advice. And no two replies in a row come out the same.',
    datosH: 'Why now',
    datos: [
      <>
        89% of people in the US expect the owner to reply to their review. 42% would not use a business that ignores reviews. And a copy-paste reply puts off 50% ({L(BL_CONSUMIDOR, 'BrightLocal, 1,002 consumers, 2026')}).
      </>,
      <>
        85% of businesses have a Google Business Profile. But only 35% keep an active presence there, and 51% reply to reviews ({L(BL_DUENOS, 'BrightLocal, 1,002 owners of businesses with 1 to 50 employees')}).
      </>,
      <>
        On November 30, 2026, we checked the home pages of 596 Hispanic-owned US businesses. Only 97, or 16.3%, link to their Google profile ({L(MEDICION, 'our own measurement, in Spanish')}).
      </>,
    ],
    comoH: 'How it starts',
    como: (lang: Lang) => [
      ['1', 'You ask for it', 'Fill out the form below. If you took the free check, your answers come with your request.'],
      ['2', 'We email you', 'From victor@omona.tech, with how to pay.'],
      [
        '3',
        'You add us as a manager',
        <>
          From your Business Profile, under Business Profile settings → People and access. You stay the owner and can remove us any time ({G('administradores', lang, 'Google’s steps')}).
        </>,
      ],
      ['4', 'Week one', 'We check your profile and you OK each change. After that, the agent works every week and we keep an eye on it.'],
    ],
    noH: 'What it does not do',
    no: [
      'It won’t promise a higher spot on Maps or more calls: that’s up to Google.',
      'It does not create or verify profiles: yours must already be verified.',
      <>
        If Google blocks your profile, it can’t unblock it: for that, use the <a href="/en/suspended-google-business-profile" className={ligaCls}>suspended Google Business Profile diagnosis</a>.
      </>,
      <>
        Google keeps rejecting your verification video? <a href="/en/google-my-business-verification" className={ligaCls}>Video Verification Kit</a> (USD 39). Moving or changing your name? <a href="/en/change-business-address-on-google" className={ligaCls}>Google Business Address Change Kit</a> (USD 49).
      </>,
      'It does not delete reviews or ask anyone to change theirs.',
    ],
    politicaH: 'What Google asks of whoever manages your profile',
    politica: (lang: Lang) => [
      <>Your Google profile is free. What you pay for here is the agent’s work ({G('terceros', lang, 'Google’s rules for agencies')}).</>,
      <>Google needs your clear OK before anyone replies to reviews for you; saying it out loud isn’t enough. That’s why the form has a checkbox.</>,
      <>Cancel any time, and we give up access within 7 business days.</>,
      <>Before you hire anyone, us included, read {G('terceros_consejos', lang, 'Google’s tips')}.</>,
    ],
    faqH: 'Frequently asked questions',
    faq: [
      [
        'Is Google My Business the same as Google Business Profile?',
        'Yes. Google My Business is the old name; today it’s called Google Business Profile. It’s free and you run it from your Google Account. Google My Business management just means keeping that profile up to date: posts, review replies, hours, services and photos.',
      ],
      [
        'Do I have to give you my password?',
        'No. From your profile, you add our own Google Account as a manager. You can remove us any time, and you stay the owner.',
      ],
      [
        'What happens with a bad review?',
        'If it has 3 stars or fewer, the agent writes the reply and sends it to you on WhatsApp. Nothing goes up until you answer YES or send your changes.',
      ],
      [
        'How much does it cost?',
        `${INCLUIDO_PLANES.en}. Your Google profile itself is free; what you pay for is the agent’s weekly work.`,
      ],
    ],
    otro: { href: ES_PATH, label: 'Versión en español' },
  },
};
