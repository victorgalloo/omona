/**
 * /seguridad y /en/security: ciberseguridad para negocios, el servicio DEFENSIVO que la empresa ofrece bajo la marca
 * Omona. Desde el 12-dic-2026 (sistema «Trama», portada de ciberseguridad) dice lo mismo que la portada: arriba el
 * rótulo, el h1, el sub, el estado, el campo de la revisión pública (`DiagnosticoSaaS` con `campo`, ancla
 * `#diagnostico`) y los tres pasos (`Pasos`, el mismo componente de la portada); debajo, lo que ya tenía la página en su
 * orden: qué revisamos, lo que no hacemos, cómo trabajamos, responsable, guías, aviso y contacto. Textos de
 * `.encargo/seguridad-textos.md`.
 *
 * Reglas (skill omona-tech):
 * - Solo trabajo defensivo («revisión defensiva»), sobre sistemas del cliente y con permiso por escrito.
 * - Sin clientes, sin cifras de proyectos de SuperLeads, sin años de experiencia en seguridad ni certificaciones de
 *   seguridad: no existen. Estado honesto: todavía no hay proyectos con clientes.
 * - Credenciales de Victor: solo las verificables del CV. Omona cuenta con el apoyo de AWS for Startups y de NVIDIA Inception (Victor, 12-dic-2026).
 * - Ninguna marca de proveedor de modelos junto a lo que hace el servicio.
 * - PRs: «aportes abiertos»; el conteo y el estado salen de oss.json.
 */
import Link from 'next/link';
import type { Metadata } from 'next';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { Wrap, Eyebrow } from './Home';
import { BASE, ORG, ORG_ID, PERSON } from '@/lib/entidad';
import { NOMBRE_LEGAL, REDES } from '@/lib/perfil';
import { HERO_SEG, HERO_SEG_EN, OFERTA, agenda } from '@/lib/portada';
import ossData from '../../../data/oss/oss.json';
import { Pasos } from './Pasos';

type Lang = 'es' | 'en';

export const PERSONA_MORAL_ES = 'una persona moral formalmente establecida en México';
export const PERSONA_MORAL_EN = 'a formally incorporated Mexican legal entity';
export const CORREO_SEGURIDAD = 'victor@omona.tech';

const s = (ossData as unknown as { stats: Record<string, number> }).stats;

const T = {
  es: {
    path: '/seguridad',
    other: { href: '/en/security', label: 'English (US)' },
    eyebrow: 'Seguridad · Revisión defensiva',
    h1: 'Ciberseguridad para startups, en cuatro pasos.',
    sub: 'Sabrás por dónde pueden entrar a tu startup antes de que lo sepa alguien más. Revisamos 4 frentes: tu código, tu nube, tu correo y tus agentes de IA, sin frenar a tu equipo ni tocar producción. Solo trabajo defensivo, sobre lo que es tuyo y con tu permiso por escrito.',
    status: 'Servicio nuevo: todavía no hay proyectos con clientes.',
    campo: { frase: HERO_SEG.frase, boton: HERO_SEG.boton },
    pillarLabel: 'Leer guía pilar para negocios latinos en EE. UU. (ACH, FTC Safeguards, Cyber Insurance e IA) →',
    wispLabel: 'Plan WISP del IRS y FTC Safeguards para preparadores de impuestos (con medición de 604 dominios hispanos) →',
    wispHref: '/blog/plan-wisp-irs-ftc-safeguards-preparadores-impuestos',
    pagosLabel: 'Fraude ACH y wire: facturas y W-9 falsos (Microsoft 365 vs. Google Workspace en 604 dominios) →',
    pagosHref: '/blog/fraude-ach-wire-facturas-falsas-contratistas',
    seguroLabel: 'Seguro cibernético: requisitos y solicitud (solo 17.3 % de 595 negocios hispanos pasa el escaneo externo) →',
    seguroHref: '/blog/seguro-cibernetico-pequenas-empresas',
    informeLabel: 'Informe 2026 de negocios hispanos en EE. UU.: 0 de 534 cumple los 5 básicos digitales (con CSV) →',
    informeHref: '/blog/informe-negocios-hispanos-estados-unidos-2026',
    contactCta: 'Escribir a',
    servicesH: 'Qué revisamos',
    servicesSub: 'Puedes empezar por lo más básico o pedir todo junto. Siempre con alcance firmado.',
    services: [
      {
        k: '01',
        h: 'Tu correo y tu dominio',
        p: 'Que nadie mande correos con tu nombre: revisamos y dejamos bien los registros que dicen quién puede escribir desde tu dominio (SPF, DKIM y DMARC).',
      },
      {
        k: '02',
        h: 'Tus cuentas y tu nube',
        p: 'Quién entra a qué: permisos de tus cuentas de negocio y de tu nube, bajas de quien ya no trabaja contigo y llaves guardadas fuera del código.',
      },
      {
        k: '03',
        h: 'Tu página y tu código',
        p: 'Lo que tu página enseña a cualquiera desde fuera y los repositorios de código que nos autorices revisar.',
      },
      {
        k: '04',
        h: 'Tus agentes de IA',
        p: 'Probamos tus asistentes en un entorno de prueba para que no suelten datos de tus clientes ni obedezcan instrucciones escondidas en lo que leen.',
      },
    ],
    servicesCierre:
      'Recibes un reporte en español o inglés con cada hallazgo, qué tan grave es y cómo arreglarlo. Si lo acordamos, revisamos otra vez cuando lo corrijas.',
    notH: 'Lo que NO hacemos',
    not: [
      'Revisar sistemas que no son tuyos o sin permiso de su dueño.',
      'Aprovechar fallas, probar contraseñas ni tirar tu servicio.',
      'Engañar a tu gente para probarla.',
      'Tocar producción sin un acuerdo por escrito.',
    ],
    // Aparte de esta revisión, que no cambia. No se liga a /seguridad/autorizacion: esa hoja no cubre un pentest.
    pentest: ['¿Quieres que intentemos entrar?', 'Eso es un pentest, un servicio aparte.'],
    howH: 'Cómo trabajamos',
    howSub: 'Las reglas van en el contrato. Si una no se cumple, no se empieza.',
    how: [
      ['Autorización por escrito', 'Antes de cualquier prueba, el cliente firma la autorización y el alcance: repositorios, cuentas de nube, entornos, fechas y un contacto designado.'],
      ['Solo sistemas del cliente', 'Nada fuera de lo listado en el alcance. Si algo pertenece a un tercero, no se toca.'],
      ['Revisión humana', 'Una persona revisa cada hallazgo antes de que entre al reporte. Nada corre contra sistemas del cliente sin una acción explícita del responsable.'],
      ['Datos mínimos', 'Trabajamos en entornos de prueba o con copias cuando se puede, ocultamos datos personales antes de que lleguen a un modelo, no usamos datos del cliente para entrenar modelos y borramos las copias de trabajo al cerrar el proyecto.'],
      ['Bitácora', 'Registro fechado de cada proyecto: alcance, instrucciones y acciones, guardado durante el plazo del contrato.'],
      ['Divulgación responsable', 'Los hallazgos se entregan solo al contacto que designe el cliente. Si una falla es de un proveedor externo, se le reporta a ese proveedor con el consentimiento del cliente.'],
    ] as [string, string][],
    whoH: 'Responsable',
    whoRole: 'Representante legal y responsable de los servicios de seguridad',
    whoSub: 'Solo listamos credenciales que se pueden verificar.',
    creds: [
      ['Formación', 'Licenciatura en Contaduría y Finanzas, Escuela Bancaria y Comercial (EBC), 2015–2019.'],
      ['Certificaciones', 'Asesor en Estrategias de Inversión, Figura III, AMIB (2019).'],
      ['Cursos', 'CS50: Introduction to Computer Science, Harvard Online (certificado de conclusión). Curso de Databricks «Advantages of the Lakehouse» (2026).'],
      ['Agentes en producción', `Construye y opera agentes de IA que trabajan todos los días en SuperLeads: programas conectados a su sistema de clientes y un equipo de agentes siempre encendido en la nube de Amazon. Omona cuenta con el apoyo de AWS for Startups y de NVIDIA Inception.`],
      ['Código abierto', `Programas que cualquiera puede revisar y mejorar. Aportes abiertos a Hermes Agent (Nous Research) y Strands Agents (AWS), herramientas gratis para armar agentes: ${s.prs} aportes y ${s.issues} reportes${s.merged === 0 ? ', en revisión de quienes los mantienen' : ` (${s.merged} aceptados)`}.`],
    ] as [string, string][],
    ossLink: 'Ver los aportes y su estado en GitHub, un sitio donde el código es público',
    discH: 'Aviso legal',
    disc: [
      `Los servicios se representan y prestan a través de ${PERSONA_MORAL_ES} (una empresa registrada), bajo la marca Omona, con domicilio en León, Guanajuato, México.`,
      'Cada proyecto se hace solo con contrato por escrito y alcance firmado.',
      'Ninguna revisión garantiza seguridad absoluta. Los hallazgos son recomendaciones; decidir y aplicar los cambios le corresponde al cliente.',
      'No probamos ningún sistema sin la autorización de su dueño.',
      'El uso de modelos de IA sigue las políticas de uso de cada proveedor.',
      'AWS for Startups y NVIDIA Inception son programas de apoyo a empresas nuevas. Las marcas de los proveedores de modelos, nube o chips que usamos son de sus dueños y no implican patrocinio ni recomendación.',
      'La disponibilidad de algunos servicios depende de que los programas de los proveedores nos aprueben.',
    ],
    contactH: 'Contacto de seguridad',
    contactP: 'Para cotizar un alcance en EE. UU. o México, o reportar un problema de seguridad en este sitio.',
    title: 'Ciberseguridad para negocios: revisión defensiva',
    desc: 'Ciberseguridad para tu negocio en tres pasos: revisión gratis de tu correo y tu página, kit contra pagos desviados y revisión profunda con tu firma.',
    locale: 'es_US',
  },
  en: {
    path: '/en/security',
    other: { href: '/seguridad', label: 'Español (EE. UU.)' },
    eyebrow: 'Security · Defensive review',
    h1: 'Cybersecurity for startups, in four steps.',
    sub: 'Know where someone could get into your startup before anyone else does. We review 4 fronts: your code, your cloud, your email and your AI agents, without slowing your team down or touching production. Defensive work only, on systems you own, with your written permission.',
    status: 'New service: there are no customer engagements yet.',
    campo: { frase: HERO_SEG_EN.frase, boton: HERO_SEG_EN.boton },
    pillarLabel: 'Read our cybersecurity guide for US Hispanic small businesses (in Spanish) →',
    wispLabel: 'IRS WISP & FTC Safeguards Rule for tax preparers (with data on 604 Hispanic business domains) →',
    wispHref: '/blog/irs-wisp-ftc-safeguards-tax-preparers',
    pagosLabel: 'Wire fraud & ACH fraud playbook (Microsoft 365 vs. Google Workspace across 604 domains) →',
    pagosHref: '/blog/wire-fraud-ach-fraud-small-business',
    seguroLabel: 'Cyber insurance checklist for small business (only 17.3% of 595 Hispanic businesses pass the outside-in scan) →',
    seguroHref: '/blog/cyber-insurance-small-business-checklist',
    informeLabel: '2026 report on US Hispanic-owned businesses: 0 of 534 pass all 5 digital basics (with CSV) →',
    informeHref: '/blog/hispanic-owned-business-digital-report-2026',
    contactCta: 'Write to',
    servicesH: 'What we review',
    servicesSub: 'Start with the basics or ask for everything at once. Always with a signed scope.',
    services: [
      {
        k: '01',
        h: 'Your email and your domain',
        p: 'Nobody sends email in your name: we review and fix the records that say who can send from your domain (SPF, DKIM and DMARC).',
      },
      {
        k: '02',
        h: 'Your accounts and your cloud',
        p: 'Who gets into what: permissions on your business and cloud accounts, removing people who no longer work with you, and keys kept out of the code.',
      },
      {
        k: '03',
        h: 'Your website and your code',
        p: 'What your website shows anyone from the outside, and the code repositories you authorize us to review.',
      },
      {
        k: '04',
        h: 'Your AI agents',
        p: "We test your assistants in a test environment so they don't leak customer data or follow instructions hidden in what they read.",
      },
    ],
    servicesCierre:
      'You get a report in English or Spanish with each finding, how serious it is and how to fix it. If we agree on it, we check again after you fix it.',
    notH: 'What we do NOT do',
    not: [
      "Review systems you don't own or without the owner's permission.",
      'Exploit flaws, try passwords or take your service down.',
      'Trick your people to test them.',
      'Touch production without a written agreement.',
    ],
    howH: 'How we work',
    howSub: 'These rules go into the contract. If one isn’t met, the work doesn’t start.',
    how: [
      ['Written authorization', 'Before any test, the customer signs the authorization and scope: repositories, cloud accounts, environments, dates and a designated contact.'],
      ['Customer-owned systems only', 'Nothing outside the listed scope. If something belongs to a third party, we don’t touch it.'],
      ['Human review', 'A person reviews every finding before it goes into the report. Nothing runs against customer systems without an explicit action by the person responsible.'],
      ['Minimal data', 'We work in staging or on copies where possible, mask personal data before it reaches a model, never use customer data to train models, and delete working copies when the engagement closes.'],
      ['Logs', 'A dated record per engagement of scope, instructions given to the AI and actions, kept for the contract period.'],
      ['Responsible disclosure', 'Findings go only to the customer’s designated contact. If a flaw belongs to a third-party vendor, it is reported to that vendor with the customer’s consent.'],
    ] as [string, string][],
    whoH: 'Responsible person',
    whoRole: 'Legal representative and person responsible for the security services',
    whoSub: 'We only list credentials that can be verified.',
    creds: [
      ['Education', 'B.A. in Accounting and Finance, Escuela Bancaria y Comercial (EBC), 2015–2019.'],
      ['Certifications', 'Investment Strategies Advisor, Figure III, AMIB (Mexican Association of Securities Firms), 2019.'],
      ['Courses', 'CS50: Introduction to Computer Science, Harvard Online (certificate of completion). Databricks course “Advantages of the Lakehouse” (2026).'],
      ['Agents in production', 'Builds and operates AI agents that work every day at SuperLeads, where he is an Account Executive: programs connected to its customer system and an always-on agent team on Amazon’s cloud. Omona is supported by AWS for Startups and NVIDIA Inception.'],
      ['Open source', `Code anyone can review and improve. Open contributions to Hermes Agent (Nous Research) and Strands Agents (AWS), free tools for building agents: ${s.prs} contributions and ${s.issues} reports${s.merged === 0 ? ', under maintainer review' : ` (${s.merged} merged)`}.`],
    ] as [string, string][],
    ossLink: 'See the contributions and their status on GitHub, a site where the code is public',
    discH: 'Disclaimer',
    disc: [
      `Services are represented and provided by ${PERSONA_MORAL_EN} (a registered company), under the brand Omona, based in León, Guanajuato, Mexico.`,
      'Every engagement happens only under a written contract and a signed scope.',
      'No review guarantees absolute security. Findings are recommendations; deciding on and applying changes is the customer’s responsibility.',
      'We don’t test any system without its owner’s authorization.',
      'Use of AI models follows each provider’s usage policies.',
      'AWS for Startups and NVIDIA Inception are support programs for new companies. Trademarks of the model, cloud or chip providers we use belong to their owners and imply no sponsorship or endorsement.',
      'Availability of some services is subject to approval by the providers’ programs.',
    ],
    contactH: 'Security contact',
    contactP: 'To scope an engagement for your US or cross-border team, or report a security issue on this site.',
    title: 'Cybersecurity for small business: defensive review',
    desc: 'Cybersecurity for your business in three steps: a free check of your email and website, a payment fraud kit and a deep review you sign.',
    locale: 'en_US',
  },
};

export function seguridadMetadata(lang: Lang): Metadata {
  const t = T[lang];
  return {
    title: t.title,
    description: t.desc,
    alternates: {
      canonical: `${BASE}${t.path}`,
      languages: {
        'es-US': `${BASE}/seguridad`,
        'es-MX': `${BASE}/seguridad`,
        'en-US': `${BASE}/en/security`,
        en: `${BASE}/en/security`,
        'x-default': `${BASE}/seguridad`,
      },
    },
    openGraph: {
      title: t.title,
      description: t.desc,
      url: `${BASE}${t.path}`,
      type: 'website',
      siteName: 'Omona',
      locale: t.locale,
      alternateLocale: lang === 'es' ? ['en_US', 'es_MX'] : ['es_US', 'es_MX'],
    },
    twitter: { card: 'summary_large_image', title: t.title, description: t.desc },
  };
}

function Head({ id, h, sub }: { id?: string; h: string; sub?: string }) {
  return (
    <div className="mb-6">
      <h2 id={id} className="text-heading">
        {h}
      </h2>
      {sub && <p className="mt-3 max-w-[60ch] text-base leading-[1.5] text-stone">{sub}</p>}
    </div>
  );
}

const linkCls = 'liga';

export function SeguridadPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const url = `${BASE}${t.path}`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        name: t.title,
        description: t.desc,
        url,
        inLanguage: lang === 'es' ? 'es-US' : 'en-US',
        about: { '@id': ORG_ID },
        publisher: { '@id': ORG_ID },
      },
      PERSON,
      ORG,
    ],
  };
  const guias = [
    { href: '/blog/ciberseguridad-negocios-latinos-estados-unidos', label: t.pillarLabel },
    { href: t.wispHref, label: t.wispLabel },
    { href: t.pagosHref, label: t.pagosLabel },
    { href: t.seguroHref, label: t.seguroLabel },
    { href: t.informeHref, label: t.informeLabel },
  ];

  return (
    <div lang={lang === 'es' ? 'es-US' : 'en-US'} className="md min-h-screen bg-paper text-obsidian">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <LandingNav lang={lang} />
      <main>
        {/* Arriba: rótulo, h1, sub, estado, el campo de la revisión pública y los tres pasos. Desde 1024 px, la misma
            composición de la portada: texto a la izquierda, directo sobre la foto de cabeza (`Cabeza`, la cámara). */}
        <header className="banda banda-cierre pb-[clamp(40px,5vw,72px)] pt-[clamp(32px,4vw,64px)]">
          <Wrap>
            <div className="grid items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center">
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                  <Eyebrow>{t.eyebrow}</Eyebrow>
                  <Link href={t.other.href} hrefLang={lang === 'es' ? 'en-US' : 'es-US'} className="liga text-base">
                    {t.other.label} →
                  </Link>
                </div>
                <h1 className="mt-2 max-w-[20ch] text-balance !leading-[1.1] text-white">{t.h1}</h1>
                <p className="mt-6 max-w-[58ch] text-pretty text-sub leading-[1.4] text-white">{t.sub}</p>
                <p className="mt-4 max-w-[58ch] text-pretty text-base leading-[1.5] text-white">{t.status}</p>
                {/* Corrida 12: UN botón (agendar la videollamada), el paso sin riesgo y la liga al verificador gratis, que
                    bajó bajo los pasos (`#diagnostico`). */}
                <p className="mt-8">
                  <a href={agenda(lang === 'en' ? 'seguridad-en-encabezado' : 'seguridad-encabezado')} className="btn-fill" data-cta="agenda-encabezado">
                    {OFERTA[lang].boton}
                  </a>
                </p>
                <p className="mt-3 max-w-[58ch] text-pretty text-base leading-[1.5] text-white">{OFERTA[lang].riesgo}</p>
                <p className="mt-4 text-base leading-[1.5] text-white">
                  {OFERTA[lang].verificador.pregunta}{' '}
                  <a href="#diagnostico" className="liga">
                    {OFERTA[lang].verificador.liga}
                  </a>
                </p>
              </div>
            </div>
            <div className="mt-[clamp(40px,5vw,64px)]">
              <Pasos lang={lang} encabezado={false} verificador="diagnostico" />
            </div>
          </Wrap>
        </header>

        <section className="panel-noche py-[clamp(48px,6vw,88px)]" aria-labelledby="servicios">
          <Wrap>
            <Head id="servicios" h={t.servicesH} sub={t.servicesSub} />
            <ol className="border-y border-dotted border-linea">
              {t.services.map((x, i) => (
                <li
                  key={x.k}
                  className="grid gap-2 border-b border-dotted border-linea py-5 last:border-b-0 md:grid-cols-[3rem_26ch_minmax(0,1fr)] md:items-baseline md:gap-8"
                >
                  <span className="paso-num text-electrico">#{i + 1}</span>
                  <h3 className="text-sub font-semibold text-obsidian">{x.h}</h3>
                  <p className="text-base leading-[1.5] text-obsidian">{x.p}</p>
                </li>
              ))}
            </ol>
            <p className="mt-5 max-w-[72ch] text-pretty text-base font-medium leading-[1.5] text-obsidian">{t.servicesCierre}</p>
            <div className="mt-10">
              <h3 className="text-sub font-semibold text-obsidian">{t.notH}</h3>
              <ul className="mt-3 grid border-t border-dotted border-linea sm:grid-cols-2 sm:gap-x-8">
                {t.not.map((x) => (
                  <li key={x} className="flex gap-3 border-b border-dotted border-linea py-3 text-base leading-[1.5] text-obsidian">
                    <span aria-hidden className="font-mono text-electrico">
                      ×
                    </span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              {'pentest' in t && <p className="mt-5 text-base leading-[1.5] text-obsidian">{t.pentest[0]} <a href="/" className="liga">{t.pentest[1]}</a></p>}
            </div>
          </Wrap>
        </section>

        <section className="py-[clamp(48px,6vw,88px)]" aria-labelledby="como">
          <Wrap>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
              {/* El titular acompaña a la lista #1–#6 al bajar (pegado a 96 px del borde en escritorio). */}
              <div className="lg:sticky lg:top-24 lg:self-start">
                <Head id="como" h={t.howH} sub={t.howSub} />
              </div>
              <ol className="border-y border-dotted border-linea">
                {t.how.map(([h, p], i) => (
                  <li key={h} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 border-b border-dotted border-linea py-4 last:border-b-0">
                    <span className="paso-num pt-1 text-electrico">#{i + 1}</span>
                    <div>
                      <p className="text-body font-semibold text-obsidian">{h}</p>
                      <p className="mt-1 text-pretty text-base leading-[1.5] text-obsidian">{p}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Wrap>
        </section>

        <section className="panel-noche py-[clamp(48px,6vw,88px)]" aria-labelledby="responsable">
          <Wrap>
            <Eyebrow>{t.whoH}</Eyebrow>
            <h2 id="responsable" className="text-heading">
              {NOMBRE_LEGAL}
            </h2>
            <p className="mt-3 max-w-[60ch] text-body leading-[1.5] text-obsidian">{t.whoRole}</p>
            <p className="mt-1 max-w-[60ch] text-base leading-[1.5] text-stone">{t.whoSub}</p>
            <dl className="mt-8 border-y border-dotted border-linea">
              {t.creds.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-dotted border-linea py-3.5 last:border-b-0 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-6">
                  <dt className="paso-num pt-[3px] text-electrico">{k}</dt>
                  <dd className="text-pretty text-base leading-[1.5] text-obsidian">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-base">
              <Link href={lang === 'es' ? '/open-source' : '/en/open-source'} className={linkCls}>
                {t.ossLink} →
              </Link>
              <a href={REDES.linkedin} className={linkCls} rel="noopener noreferrer">
                LinkedIn ↗
              </a>
              <a href={REDES.github} className={linkCls} rel="noopener noreferrer">
                GitHub ↗
              </a>
              <a href={REDES.web} rel="author" className={linkCls}>
                victorgallo.com ↗
              </a>
            </p>
          </Wrap>
        </section>

        {/* Guías: las cinco ligas que antes iban en el encabezado, como índice con filete punteado. */}
        <section className="pt-[clamp(48px,6vw,88px)]" aria-labelledby="guias">
          <Wrap>
            <h2 id="guias" className="sello">
              {lang === 'es' ? 'Guías' : 'Guides'}
            </h2>
            <ul className="mt-3 border-y border-dotted border-linea">
              {guias.map((g) => (
                <li key={g.href} className="border-b border-dotted border-linea last:border-b-0">
                  <Link href={g.href} className="liga flex min-h-[52px] items-center py-3 text-base">
                    {g.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Wrap>
        </section>

        {/* Sin padding abajo: el pie ya pone su separación (antes sumaban ~200 px vacíos). */}
        <section className="pt-[clamp(48px,6vw,88px)]" aria-labelledby="aviso">
          <Wrap>
            <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]">
              <div>
                <h2 id="aviso" className="text-heading">
                  {t.discH}
                </h2>
                <ul className="mt-4 border-t border-dotted border-linea">
                  {t.disc.map((x) => (
                    <li key={x} className="border-b border-dotted border-linea py-2.5 text-pretty text-base leading-[1.55] text-obsidian">
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              {/* Caja de contacto arriba, alineada con «Aviso legal»: en escritorio sube lo que mide su relleno, así su
                  titular queda en el mismo renglón que el de «Aviso legal». Texto en tinta (no metadatos). */}
              <div className="tarjeta-blanca self-start p-6 lg:-mt-6">
                <h2 className="text-heading">{t.contactH}</h2>
                <p className="mt-3 text-base leading-[1.5] text-obsidian">{t.contactP}</p>
                <p className="mt-4">
                  <a href={agenda(lang === 'en' ? 'seguridad-en-cierre' : 'seguridad-cierre')} className="btn-fill" data-cta="agenda-cierre">
                    {OFERTA[lang].boton}
                  </a>
                </p>
                <p className="mt-4 text-base leading-[1.5] text-obsidian">
                  {NOMBRE_LEGAL}
                  <br />
                  <a href={`mailto:${CORREO_SEGURIDAD}`} className={linkCls}>
                    {CORREO_SEGURIDAD}
                  </a>
                </p>
                <p className="mt-4 text-base">
                  <a href="/.well-known/security.txt" className={linkCls}>
                    security.txt ↗
                  </a>
                </p>
              </div>
            </div>
          </Wrap>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
