/**
 * /comercial-ia y /en/commercial-ai: «Procesos comerciales + IA», el área
 * central de experiencia real de Victor bajo la marca Omona, integrada con la
 * práctica de ciberseguridad defensiva (/seguridad).
 *
 * Reglas (DESIGN_SYSTEM.md + skill omona-tech):
 * - Cero tarjetas (.ring-card grids): franjas arquitectónicas abiertas con
 *   divisores de 1 px (border-y border-hair, divide-y divide-hair, tabular-nums).
 * - Sin publicar denominación social ni RFC: siempre «persona moral formalmente
 *   establecida en México».
 * - Separación estricta con SuperLeads: cero clientes de SuperLeads, cero .edu.mx,
 *   Victor nunca como fundador de SuperLeads (cargo literal: «Experto en procesos
 *   comerciales educativos + IA»). En Omona el alcance comercial es para empresas
 *   B2B y PyMEs en México fuera de educación.
 */
import { Fragment } from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { Wrap, Eyebrow } from './Home';
import { BASE, ORG, ORG_ID, PERSON } from '@/lib/entidad';
import { NOMBRE_LEGAL, REDES } from '@/lib/perfil';
import { IMPLEMENTAR } from '@/lib/portada';
import { CORREO_SEGURIDAD, PERSONA_MORAL_EN, PERSONA_MORAL_ES } from './Seguridad';

type Lang = 'es' | 'en';

const AGENDA_COMERCIAL_ES =
  'mailto:victor@omona.tech?subject=Diagn%C3%B3stico%20de%20proceso%20comercial%20%2B%20IA%20%E2%80%94%20Omona';
const AGENDA_COMERCIAL_EN =
  'mailto:victor@omona.tech?subject=Commercial%20Process%20%2B%20AI%20Architecture%20Review%20%E2%80%94%20Omona';

const T = {
  es: {
    path: '/comercial-ia',
    other: { href: '/en/commercial-ai', label: 'English (US)' },
    eyebrow: 'Negocios latinos en Estados Unidos · español e inglés',
    h1: 'Tu WhatsApp bilingüe le contesta a cada cliente en menos de un minuto, antes de que se vaya con otro.',
    sub: 'Te armamos y te manejamos un sistema que le contesta a tus clientes por WhatsApp, por tu página o por mensaje de texto. Les pregunta una cosa a la vez, confirma citas y le pasa el cliente listo a tu vendedor. Nunca inventa un precio: si no está en tu lista, se lo pasa a una persona.',
    ctaPrimary: 'Escríbenos: revisamos cómo vendes y te damos precio →',
    ctaSecondary: 'Guía: contestar en español e inglés al momento →',
    ctaSecondaryHref: '/blog/recepcionista-bilingue-ia-negocios-latinos',
    ctaMail: AGENDA_COMERCIAL_ES,
    ctaArch: 'Cómo está hecho por dentro →',
    dataEyebrow: 'Revisamos las páginas de 593 negocios de cámaras de comercio hispanas · nov. 2026',
    dataSub: 'Leímos la página de inicio de cada negocio de las cámaras hispanas de Fort Worth, Texas, y New Jersey, sin llenar formularios. Casi 9 de cada 10 no le dan al cliente cómo escribir y recibir respuesta al momento.',
    metrics: [
      ['11 %', 'te deja escribirle al momento: chat, mensaje de texto o WhatsApp (67 de 593)'],
      ['35 %', 'solo tiene el teléfono para que lo encuentres rápido (210 de 593)'],
      ['26 %', 'tiene su página en español y en inglés (151 de 593)'],
      ['3.5 %', 'tiene su página en los dos idiomas y además te deja escribir al momento (21 de 593)'],
    ] as [string, string][],
    toolLead: '¿Tu página pasa estas 7 revisiones? Que el cliente te pueda escribir al momento. Que tu botón de WhatsApp o de texto ya traiga el mensaje escrito. Que te llamen con un toque. Que tenga formulario de contacto y citas en línea. Que esté en español y en inglés, y que Google lo sepa. Revisarla no cuesta nada.',
    toolCta: 'Revisa tu página gratis en 2 segundos →',
    toolHref: '/verificador-embudo-bilingue',
    stagesH: 'Qué hace el sistema por ti, paso a paso',
    stagesSub: 'El trabajo lo hacen agentes: programas que trabajan solos. Primero ponemos las reglas de cómo vendes. Luego los programas las siguen y no se las pueden saltar.',
    stagesGuideLead: '¿Quieres ver cómo frenamos los precios inventados? Lo explicamos con 558 páginas que revisamos:',
    stagesGuideCta: 'Cuándo el programa le pasa el cliente a una persona →',
    stagesGuideHref: '/blog/traspaso-ia-a-vendedor-humano-candados-precios',
    giroLead: 'Para tu tipo de negocio:',
    giros: [
      { href: '/comercial-ia/contratistas', label: 'Contratistas: tu WhatsApp bilingüe →' },
      { href: '/comercial-ia/seguros-e-impuestos', label: 'Agencias de seguros y oficinas de impuestos →' },
    ],
    stages: [
      {
        k: '01',
        h: 'Primero entendemos cómo vendes',
        p: 'Antes de prender nada, vemos qué necesitas saber de cada cliente y qué preguntas se le hacen, en qué orden. El sistema hace una pregunta a la vez. También anota en tu lista de clientes de dónde llegó cada uno.',
      },
      {
        k: '02',
        h: 'Contesta en menos de un minuto y nunca inventa precios',
        p: 'Le contesta a tu cliente por WhatsApp en menos de 60 segundos. Solo da los precios que están en tu lista. Si le piden un precio, un descuento o una condición que no está ahí, se lo pasa a una persona de tu equipo.',
      },
      {
        k: '03',
        h: 'Te pasa al cliente listo para cerrar',
        p: 'Contesta las dudas de siempre, confirma citas y le vuelve a escribir a quien dejó de contestar, sin que te bloqueen el número. Cuando el cliente pide hablar con alguien o ya quiere comprar, tu vendedor recibe un resumen. Así nadie le hace repetir todo.',
      },
      {
        k: '04',
        h: 'Un programa vigila a los demás, y aparte te ayudamos a cuidar el correo',
        p: 'Varios programas se reparten el trabajo y uno los supervisa. Medimos si siguen las reglas y qué resultado dan. También revisamos tu correo para que sea más difícil que alguien mande cotizaciones falsas a tu nombre.',
      },
    ],
    contrastYesH: 'Lo que SÍ hacemos',
    contrastYes: [
      'Revisamos cómo vendes hoy, desde que el cliente te escribe hasta que te paga.',
      'Armamos programas que contestan tu WhatsApp con reglas fijas, y los probamos antes de prenderlos.',
      'Confirmamos citas, le preparamos la llamada a tu vendedor y le volvemos a escribir a clientes que se enfriaron.',
      'Cuidamos tu dirección web, tu correo, quién entra a qué y dónde guardas tus contraseñas. Así es más difícil que alguien se haga pasar por ti.',
    ],
    contrastNoH: 'Lo que NO hacemos',
    contrastNo: [
      'Un chat suelto que contesta, pero no sabe vender ni le pasa el cliente a nadie.',
      'Dejar que un programa improvise precios, descuentos o compromisos.',
      'Mandar mensajes masivos que nadie pidió. Eso hace que te bloqueen el WhatsApp.',
      'Prometerte un número de ventas o el primer lugar en Google.',
    ],
    area2Eyebrow: 'También cuidamos tu correo',
    bridgeH: 'Por qué cuidamos tu correo mientras te contestamos el WhatsApp',
    bridgeP: 'Cuando un programa entra a tu WhatsApp, a tu lista de clientes y a tu correo, te ayuda a vender más rápido. Pero también es una puerta más que hay que cuidar. Por eso lo armamos para que los datos de tus clientes no queden a la vista, y para que sea más difícil mandar facturas falsas a tu nombre.',
    bridgeBtnSecurity: 'Ve cómo cuidamos tu negocio →',
    bridgeBtnCheck: 'Revisa gratis si pueden usar tu correo →',
    whoH: 'Quién está detrás',
    whoSub: 'Alguien que ha vendido de verdad y que maneja estos programas todos los días.',
    creds: [
      ['Ventas y programas', 'Víctor vende sistemas de ventas y arma los programas que les dan seguimiento a los clientes todos los días. Hoy tiene trabajando más de 30 empleados digitales: programas que trabajan solos, cada uno con una sola meta. Una meta puede ser, por ejemplo, recordarles la cita a tus clientes, que te encuentren en Google, escribirle al que te dejó en visto o buscar clientes nuevos.'],
      ['Dónde ha trabajado', 'Atendió a pequeñas y medianas empresas en el banco BanBajío. Hizo tecnología para ventas en Globant. Y dio asesoría financiera en una casa de bolsa mexicana.'],
      ['Estudios y código', 'Estudió Contaduría y Finanzas. Se certificó en México como asesor de inversiones. Tomó el curso de programación CS50 de Harvard. Publica código abierto, que cualquiera puede revisar, y aporta a Hermes Agent y Strands Agents.'],
      ['Quién opera Omona', `Omona atiende a distancia, en español e inglés, a negocios latinos en Estados Unidos y a empresas en México. Es una empresa registrada: la opera ${PERSONA_MORAL_ES}, desde León, Guanajuato, bajo la dirección de ${NOMBRE_LEGAL}.`],
    ] as [string, string][],
  },
  en: {
    path: '/en/commercial-ai',
    other: { href: '/comercial-ia', label: 'Español (EE. UU.)' },
    eyebrow: 'For Hispanic-owned businesses in the US · English and Spanish',
    h1: 'Every customer who texts you gets a bilingual reply in under a minute, before they go hire someone else.',
    sub: 'We set up and run a system that answers your customers on WhatsApp, by text, or on your website. It asks one question at a time, confirms appointments, and hands the customer to your salesperson with a short summary. It never makes up a price. If it\'s not on your price list, a person on your team takes over.',
    ctaPrimary: 'Email us for a sales review and a price →',
    ctaSecondary: 'Guide: answer in English and Spanish, right away →',
    ctaSecondaryHref: '/blog/bilingual-answering-service-ai-small-business',
    ctaMail: AGENDA_COMERCIAL_EN,
    ctaArch: 'How it works under the hood →',
    dataEyebrow: 'We checked the websites of 593 Hispanic chamber businesses · Nov 2026',
    dataSub: 'We read the homepage of each Hispanic chamber member in Fort Worth, Texas, and New Jersey, without filling out forms. Almost 9 in 10 give customers no way to text and get an answer right away.',
    metrics: [
      ['11%', 'let you text them right away: chat, text, or WhatsApp (67 of 593)'],
      ['35%', 'only have the phone as a fast way to reach them (210 of 593)'],
      ['26%', 'have their website in both English and Spanish (151 of 593)'],
      ['3.5%', 'have a bilingual website and also let you text right away (21 of 593)'],
    ] as [string, string][],
    toolLead: 'Does your website pass these 7 checks? Customers can message you right away. Your WhatsApp or text button comes with the message already typed. One tap to call. A contact form. Online booking. Spanish and English, and Google knows you have both. Finding out is free.',
    toolCta: 'Check your website free in 2 seconds →',
    toolHref: '/en/speed-to-lead-checker',
    stagesH: 'What the system does for you, step by step',
    stagesSub: 'The work is done by AI agents: programs that work on their own. First we write down the rules of how you sell. Then the programs follow them, and they can\'t skip them.',
    stagesGuideLead: 'Want to see how we stop made-up prices? We walk through it with 558 websites we checked:',
    stagesGuideCta: 'When the program hands the customer to a person →',
    stagesGuideHref: '/blog/ai-to-human-handoff-sales-guardrails',
    giroLead: 'For your kind of business:',
    giros: [
      { href: '/en/commercial-ai/contractors', label: 'Contractors: a bilingual answer line →' },
      { href: '/en/commercial-ai/insurance-agencies', label: 'Insurance agents and tax offices →' },
    ],
    stages: [
      {
        k: '01',
        h: 'First, we learn how you sell',
        p: 'Before we turn anything on, we figure out what you need to know about each customer and what to ask, in what order. The system asks one question at a time. It also notes in your customer list where each one came from.',
      },
      {
        k: '02',
        h: 'Answers in under a minute and never makes up prices',
        p: 'It answers your customer on WhatsApp in under 60 seconds. It only gives prices that are on your list. If someone asks for a price, a discount, or a term that isn\'t there, it hands them to a person on your team.',
      },
      {
        k: '03',
        h: 'Passes the customer to you, ready to close',
        p: 'It answers the usual questions, confirms appointments, and follows up with people who went quiet, without getting your number blocked. When a customer asks for a person or is ready to buy, your salesperson gets a short summary. Nobody has to repeat themselves.',
      },
      {
        k: '04',
        h: 'One program keeps an eye on the others, and we help guard your email too',
        p: 'Several programs split the work, and one keeps an eye on the rest. We track whether they follow the rules and what results they bring. We also check your email so it\'s harder for someone to send fake quotes in your name.',
      },
    ],
    contrastYesH: 'What we do',
    contrastYes: [
      'We look at how you sell today, from the first message to the day you get paid.',
      'We build programs that answer your WhatsApp with fixed rules, and we test them before they go live.',
      'We confirm appointments, prep your salesperson before each call, and follow up with customers who went quiet.',
      'We look after your web address, your email, who can get into what, and where your passwords live. That makes it harder for someone to pretend to be you.',
    ],
    contrastNoH: 'What we don\'t do',
    contrastNo: [
      'A chat box that answers but can\'t sell or hand the customer to anyone.',
      'Let a program make up prices, discounts, or promises.',
      'Blast messages nobody asked for. That gets your WhatsApp blocked.',
      'Promise you a number of sales or the top spot on Google.',
    ],
    area2Eyebrow: 'We also help guard your email',
    bridgeH: 'Why we look after your email while we answer your WhatsApp',
    bridgeP: 'When a program plugs into your WhatsApp, your customer list, and your email, it helps you sell faster. But it\'s also one more door to lock. So we set it up to keep your customers\' info from getting out, and to make fake invoices in your name harder to send.',
    bridgeBtnSecurity: 'See how we protect your business →',
    bridgeBtnCheck: 'Check for free if someone can use your email →',
    whoH: 'Who\'s behind this',
    whoSub: 'Someone who has really sold, and who runs these programs every day.',
    creds: [
      ['Sales and programs', 'Víctor sells sales systems and builds the programs that follow up with customers every day. Today he has more than 30 digital employees at work: programs that run on their own, each with just one goal. For example, a goal could be reminding your customers of appointments, getting you found on Google, following up with whoever left you on read, or finding new customers.'],
      ['Where he\'s worked', 'Small-business banking at BanBajío, a Mexican bank. Sales tech at Globant. Financial advice at a Mexican brokerage firm.'],
      ['Training and code', 'He studied accounting and finance. He earned a Mexican certification to advise on investments. He took Harvard\'s CS50 coding course. He shares open source code anyone can read, and he contributes to Hermes Agent and Strands Agents.'],
      ['Who runs Omona', `Omona works remotely, in English and Spanish, with Hispanic-owned businesses in the US and companies in Mexico. It's run by ${PERSONA_MORAL_EN} in León, Guanajuato, led by ${NOMBRE_LEGAL}.`],
    ] as [string, string][],
  },
} as const;

export function metadataComercialIA(lang: Lang): Metadata {
  const en = lang === 'en';
  const title = en
    ? 'Bilingual AI Sales Agents for US Businesses | Omona'
    : 'Agentes de IA Bilingües para Negocios en EE. UU.';
  const description = en
    ? 'Bilingual Spanish-English AI sales agents on WhatsApp, web & CRM for US Hispanic businesses: fast response, zero invented prices & clean handoff.'
    : 'Embudos comerciales y agentes de IA bilingües (español + inglés) en WhatsApp y CRM para negocios latinos en EE. UU., con candados en código.';
  const url = `${BASE}${en ? '/en/commercial-ai' : '/comercial-ia'}`;
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: {
        'es-US': `${BASE}/comercial-ia`,
        'es-MX': `${BASE}/comercial-ia`,
        'en-US': `${BASE}/en/commercial-ai`,
        en: `${BASE}/en/commercial-ai`,
        'x-default': `${BASE}/comercial-ia`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Omona',
      locale: en ? 'en_US' : 'es_US',
      alternateLocale: en ? ['es_US', 'es_MX'] : ['en_US', 'es_MX'],
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export function ComercialIA({ lang = 'es' }: { lang?: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      ORG,
      PERSON,
      {
        '@type': 'WebPage',
        '@id': `${BASE}${t.path}#page`,
        url: `${BASE}${t.path}`,
        name: t.h1,
        description: t.sub,
        inLanguage: en ? 'en-US' : 'es-US',
        isPartOf: { '@id': `${BASE}/#website` },
        about: { '@id': ORG_ID },
      },
    ],
  };

  return (
    <div lang={en ? 'en-US' : 'es-US'} className="md min-h-screen bg-paper text-obsidian">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LandingNav lang={lang} />
      <main>
        {/* 1. Héroe arquitectónico */}
        <header className="pb-12 pt-14 sm:pb-20 sm:pt-24">
          <Wrap>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <Eyebrow>{t.eyebrow}</Eyebrow>
              <Link href={t.other.href} hrefLang={en ? 'es-US' : 'en-US'} className="mono-label text-stone hover:text-obsidian">
                {t.other.label} →
              </Link>
            </div>
            <h1 className="max-w-[26ch] text-heading-lg text-balance text-obsidian">{t.h1}</h1>
            <p className="mt-6 max-w-[64ch] text-sub leading-[1.38] text-charcoal">{t.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={t.ctaMail} className="btn-fill">
                {t.ctaPrimary}
              </a>
              <Link href={t.ctaSecondaryHref} className="btn-ghost">
                {t.ctaSecondary}
              </Link>
              <Link href="/blog/procesos-comerciales-ia-whatsapp-arquitectura" className="btn-ghost">
                {t.ctaArch}
              </Link>
            </div>

            {/* Franja de datos propios (0 cards: divisores de 1 px) */}
            <div className="mt-14 border-t border-hair pt-6">
              <p className="mono-label text-graphite">{t.dataEyebrow}</p>
              <p className="mt-1.5 text-base leading-[1.5] text-stone">{t.dataSub}</p>
              <dl className="mt-5 grid divide-y divide-hair border-y border-hair tabular-nums sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
                {t.metrics.map(([val, label], idx) => (
                  <div key={val + label} className={`py-5 ${idx > 0 ? 'lg:pl-6' : ''} ${idx < 3 ? 'lg:pr-6' : ''}`}>
                    <dt className="text-titular-chico font-semibold leading-none text-obsidian">{val}</dt>
                    <dd className="mt-2 text-base leading-[1.45] text-charcoal">{label}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-base leading-[1.5] text-charcoal">
                {t.toolLead}{' '}
                <Link href={t.toolHref} className="liga underline underline-offset-4">
                  {t.toolCta}
                </Link>
              </p>
            </div>
          </Wrap>
        </header>

        {/* 2. Cuatro etapas del sistema comercial con IA */}
        <section className="py-12 sm:py-20" aria-labelledby="etapas-comercial">
          <Wrap>
            <h2 id="etapas-comercial" className="text-heading text-obsidian">
              {t.stagesH}
            </h2>
            <p className="mt-2.5 max-w-[58ch] text-base leading-[1.5] text-stone">{t.stagesSub}</p>
            <ol className="mt-8 divide-y divide-hair border-y border-hair">
              {t.stages.map((sItem) => (
                <li key={sItem.k} className="grid gap-3 py-6 md:grid-cols-[5ch_minmax(0,22rem)_minmax(0,1fr)] md:gap-8">
                  <span className="mono-label pt-1 text-grafito">{sItem.k}</span>
                  <h3 className="text-sub font-semibold text-obsidian">{sItem.h}</h3>
                  <p className="text-base leading-[1.55] text-charcoal">{sItem.p}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-base leading-[1.5] text-charcoal">
              {t.stagesGuideLead}{' '}
              <Link href={t.stagesGuideHref} className="liga underline underline-offset-4">
                {t.stagesGuideCta}
              </Link>
            </p>
            <p className="mt-2 text-base leading-[1.5] text-charcoal">
              {t.giroLead}{' '}
              {t.giros.map((g, i) => (
                <Fragment key={g.href}>
                  {i > 0 ? (
                    <span aria-hidden className="mx-2 text-graphite">
                      ·
                    </span>
                  ) : null}
                  <Link href={g.href} className="liga underline underline-offset-4">
                    {g.label}
                  </Link>
                </Fragment>
              ))}
            </p>
            {/* La página de servicio del h1 de la portada (encargo del 2-dic-2026), con el texto de la búsqueda. */}
            <p className="mt-2 text-base leading-[1.5] text-charcoal">
              <Link href={IMPLEMENTAR[lang].href} className="liga underline underline-offset-4">
                {IMPLEMENTAR[lang].label}
              </Link>
            </p>
          </Wrap>
        </section>

        {/* 3. Alcance claro: Qué SÍ hacemos vs Qué NO hacemos */}
        <section className="py-10 sm:py-16" aria-labelledby="alcance-comercial">
          <Wrap>
            <div className="grid gap-10 border-y border-hair py-10 lg:grid-cols-2 lg:divide-x lg:divide-hair lg:gap-0">
              <div className="lg:pr-10">
                <h2 id="alcance-comercial" className="text-sub font-semibold text-obsidian">
                  {t.contrastYesH}
                </h2>
                <ul className="mt-5 space-y-3">
                  {t.contrastYes.map((line) => (
                    <li key={line} className="flex gap-3 text-base leading-[1.5] text-charcoal">
                      <span aria-hidden className="mono-label pt-0.5 text-terminal-green">✓</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-hair pt-8 lg:border-t-0 lg:pl-10 lg:pt-0">
                <h2 className="text-sub font-semibold text-obsidian">{t.contrastNoH}</h2>
                <ul className="mt-5 space-y-3">
                  {t.contrastNo.map((line) => (
                    <li key={line} className="flex gap-3 text-base leading-[1.5] text-charcoal">
                      <span aria-hidden className="mono-label pt-0.5 text-stone">—</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Wrap>
        </section>

        {/* 4. Puente con el Área 02: Ciberseguridad */}
        <section className="py-10 sm:py-16" aria-labelledby="puente-seguridad">
          <Wrap>
            <div className="grid gap-6 border-b border-hair pb-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <div className="max-w-[62ch]">
                <Eyebrow>{t.area2Eyebrow}</Eyebrow>
                <h2 id="puente-seguridad" className="text-heading text-obsidian">
                  {t.bridgeH}
                </h2>
                <p className="mt-3 text-base leading-[1.55] text-charcoal">{t.bridgeP}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href={en ? '/en/security' : '/seguridad'} className="btn-ghost">
                  {t.bridgeBtnSecurity}
                </Link>
                <Link href={en ? '/en/security#diagnostico' : '/#diagnostico'} className="btn-fill">
                  {t.bridgeBtnCheck}
                </Link>
              </div>
            </div>
          </Wrap>
        </section>

        {/* 5. Dirección comercial y respaldo */}
        <section className="py-10 sm:py-16" aria-labelledby="responsable-comercial">
          <Wrap>
            <h2 id="responsable-comercial" className="text-heading text-obsidian">
              {t.whoH}
            </h2>
            <p className="mt-2 text-base leading-[1.5] text-stone">{t.whoSub}</p>
            <dl className="mt-8 divide-y divide-hair border-y border-hair">
              {t.creds.map(([k, v]) => (
                <div key={k} className="grid gap-2 py-4 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-8">
                  <dt className="mono-label pt-1 text-graphite">{k}</dt>
                  <dd className="text-base leading-[1.55] text-charcoal">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mono-label mt-6 flex flex-wrap gap-x-5 gap-y-2 text-stone">
              <a href={`mailto:${CORREO_SEGURIDAD}`} className="liga">
                {CORREO_SEGURIDAD}
              </a>
              <a href={REDES.linkedin} rel="me" className="hover:text-obsidian">
                LinkedIn
              </a>
              <a href={REDES.github} rel="me" className="hover:text-obsidian">
                GitHub
              </a>
              <a href={REDES.web} rel="author" className="hover:text-obsidian">
                victorgallo.com
              </a>
            </p>
          </Wrap>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
