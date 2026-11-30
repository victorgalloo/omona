import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { DiagnosticoPerfilSuspendido } from '@/components/site/DiagnosticoPerfilSuspendido';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { FUENTES } from '@/lib/perfilSuspendido';

/**
 * Producto p-003 «Expediente de apelación del Perfil de Google suspendido» (gerencia de producto, carril SEO/GEO).
 * Nombre, promesa y precio los fija el gerente en ~/.hermes/omona/pmf/productos.json: no se cambian aquí.
 * Pareja ES/EN con hreflang recíproco: /perfil-google-suspendido ↔ /en/suspended-google-business-profile.
 * Diagnóstico en el navegador (0 tokens) con las reglas de data/perfil-suspendido/reglas.json, cada una con su página
 * oficial de Google. Llamado = solicitud a /api/interes (producto p-003) con las respuestas del diagnóstico.
 * Entrega sin tokens: ~/.hermes/omona/pmf/entrega/p-003/generar.py (mismas reglas). La carta de muestra es su salida.
 */

type Lang = 'es' | 'en';
const ES_PATH = '/perfil-google-suspendido';
const EN_PATH = '/en/suspended-google-business-profile';
const PRECIO = 99;
// Precios publicados de quien ya lo hace (revisados por Investigación, 28-nov-2026).
const GREEN_THUMB = 'https://www.greenthumblocal.com/gmb-reinstatement';
const WHITESPARK = 'https://whitespark.ca/gbp-reinstatement-service';

const ligaCls = 'text-obsidian underline decoration-hair underline-offset-4 hover:decoration-obsidian';
const h2Cls = 'text-[24px] font-semibold leading-[1.2] tracking-[-0.03em] text-obsidian';

// Salida real de generar.py para un negocio ficticio (dirección visible + nombre con palabras).
const CARTA_EN = `Hello Google Business Profile team,

I am the owner of Plomería Rivera, a plumbing business based in Houston, TX. Our Business Profile was suspended and I am asking you to review it for reinstatement.

Before submitting this appeal I reviewed the Guidelines for representing your business on Google (support.google.com/business/answer/3038177) and made these corrections:
- I hid the address: the profile now shows only our service area, because we travel to our customers' homes and job sites.
- I set the profile name exactly as it appears on our signage, license and invoices, with no added words.

Attached evidence, each showing the same business name and address as the profile:
- Business or trade license
- Electricity, phone, water or internet bill

Supporting photos:
- Photo of the branded vehicle

Plomería Rivera is a real business that serves customers at their homes and job sites. Thank you for your review.`;

const CARTA_ES = `Hola, equipo de Perfil de Negocio de Google:

Soy el propietario de Plomería Rivera, un negocio de plomería con base en Houston, TX. Nuestro Perfil de Negocio fue suspendido y les pido que lo revisen para reinstalarlo.

Antes de enviar esta apelación revisé las pautas para representar tu negocio en Google (support.google.com/business/answer/3038177) e hice estas correcciones:
- Oculté la dirección: el perfil ahora muestra solo nuestra zona de servicio, porque vamos al domicilio de nuestros clientes.
- Dejé el nombre del perfil exactamente como aparece en nuestro letrero, licencia y facturas, sin palabras agregadas.

Adjunto esta evidencia; cada documento muestra el mismo nombre y dirección del perfil:
- Licencia del negocio u oficio
- Recibo de luz, teléfono, agua o internet

Fotos de apoyo:
- Foto del vehículo rotulado

Plomería Rivera es un negocio real que atiende a sus clientes en sus casas y obras. Gracias por su revisión.`;

const T = {
  es: {
    path: ES_PATH,
    nombre: 'Expediente de apelación del Perfil de Google suspendido',
    title: 'Perfil de Google suspendido: cómo apelar | Omona',
    desc: 'Diagnóstico gratis con las reglas de Google: causa probable, qué corregir y qué no hacer. Expediente de apelación en español e inglés, USD 99 una vez.',
    pregunta: '¿Google suspendió tu Perfil de Negocio?',
    resultado:
      'Sabes la causa probable de la suspensión según las reglas publicadas de Google, qué corregir antes de apelar y recibes tu expediente de apelación en español e inglés listo para enviar.',
    para: 'Para dueños hispanos de negocios a domicilio en EE. UU.: plomería, HVAC, roofing, grúas, cerrajería, limpieza.',
    precioLbl: 'una vez',
    diag: 'Hacer el diagnóstico gratis',
    pedirLiga: 'Pedir mi expediente →',
    diagH: 'Diagnóstico gratis: ¿por qué te suspendieron?',
    diagSub:
      'Contesta lo que sepas. Cada respuesta se compara con una regla publicada por Google y el resultado te dice cuál, con la liga a su página. No sale de tu navegador.',
    incluyeH: 'Qué incluye el expediente',
    incluye: [
      ['Carta de apelación ES/EN', 'Escrita con tu causa y lo que corregiste, lista para pegar en la herramienta de apelaciones de Google.'],
      ['Lista de evidencias para tu causa', 'Qué documento subir (licencia, registro estatal, recibos, seguro) y qué fotos ayudan (vehículo rotulado, letrero), todo con el mismo nombre y dirección del perfil.'],
      ['Revisión de nombre, categoría y zona', 'Cada dato de tu perfil contra la regla de Google que le aplica, y cómo dejarlo.'],
      ['Lo que NO debes hacer mientras esperas', 'Perfil nuevo, segunda apelación, documentos que no coinciden: lo que suele empeorar el caso.'],
      ['Tu diagnóstico por escrito', 'La causa probable y las demás que revisar, cada una con la página oficial de Google.'],
    ],
    porqueH: 'Por qué',
    porque: (
      <>
        Quien hace esto en inglés cobra USD 349 por un caso estándar y USD 699 si la primera apelación ya fue rechazada (
        <a href={GREEN_THUMB} className={ligaCls} rel="noopener">
          Green Thumb Local
        </a>
        ), o USD 599 (
        <a href={WHITESPARK} className={ligaCls} rel="noopener">
          Whitespark
        </a>
        ). Los servicios con precio publicado que revisamos están solo en inglés. La apelación se manda una sola vez (
        <a href={`${FUENTES.apelar}?hl=es`} className={ligaCls} rel="noopener">
          Google
        </a>
        ): conviene que la primera vaya bien.
      </>
    ),
    muestraH: 'Muestra: la carta que recibes',
    muestraSub: 'Negocio ficticio con dirección visible y palabras en el nombre. La recibes en inglés y en español, con tus datos.',
    muestraCap: 'carta-apelacion-es.md (ejemplo)',
    carta: CARTA_ES,
    comoH: 'Cómo se entrega',
    como: [
      ['1', 'Haces el diagnóstico y lo pides', 'Tus respuestas viajan con la solicitud; no tienes que volver a contar el caso.'],
      ['2', 'Te escribimos con el pago', 'Recibes un correo de victor@omona.tech con la forma de pago.'],
      ['3', 'Recibes tu expediente', 'Por correo, en 2 días hábiles después del pago: una carpeta .zip con la carta ES/EN y las listas.'],
    ],
    noH: 'Qué no hace',
    no: [
      'Google decide la reinstalación. No hay garantía ni pago contra resultado: pagas el expediente, no el resultado.',
      'No entra a tu cuenta de Google ni apela por ti: tú corriges el perfil y mandas la apelación desde la herramienta de Google.',
      'No es asesoría legal. Si la suspensión viene de una restricción de tu cuenta, primero se apela la cuenta.',
    ],
    otro: { href: EN_PATH, label: 'English version' },
  },
  en: {
    path: EN_PATH,
    nombre: 'Suspended Google Business Profile Appeal Kit',
    title: 'Google Business Profile Suspended? Appeal Kit | Omona',
    desc: 'Free diagnosis against Google’s rules: probable cause, what to fix and what not to do. Bilingual appeal kit, USD 99 one time.',
    pregunta: 'Did Google suspend your Business Profile?',
    resultado:
      'You learn the probable cause of the suspension under Google’s published rules and what to fix before appealing, and you get your appeal kit in English and Spanish, ready to send.',
    para: 'For Hispanic-owned US service-area businesses: plumbing, HVAC, roofing, towing, locksmiths, cleaning.',
    precioLbl: 'one time',
    diag: 'Run the free diagnosis',
    pedirLiga: 'Request my appeal kit →',
    diagH: 'Free diagnosis: why was it suspended?',
    diagSub:
      'Answer what you know. Each answer is checked against a rule Google publishes, and the result tells you which one, with a link to its page. Nothing leaves your browser.',
    incluyeH: 'What the appeal kit includes',
    incluye: [
      ['Appeal letter EN/ES', 'Written with your cause and what you fixed, ready to paste in Google’s appeals tool.'],
      ['Evidence list for your cause', 'Which document to upload (license, state registration, bills, insurance) and which photos help (branded vehicle, signage), all with the same name and address as the profile.'],
      ['Name, category and service area review', 'Each detail on your profile against the Google rule that applies, and how to set it.'],
      ['What NOT to do while you wait', 'A new profile, a second appeal, documents that don’t match: what tends to make the case worse.'],
      ['Your diagnosis in writing', 'The probable cause and the others to check, each with its official Google page.'],
    ],
    porqueH: 'Why',
    porque: (
      <>
        Agencies charge USD 349 for a standard case and USD 699 if the first appeal was already denied (
        <a href={GREEN_THUMB} className={ligaCls} rel="noopener">
          Green Thumb Local
        </a>
        ), or USD 599 (
        <a href={WHITESPARK} className={ligaCls} rel="noopener">
          Whitespark
        </a>
        ). The priced services we reviewed are English only. An appeal can only be submitted once (
        <a href={`${FUENTES.apelar}?hl=en`} className={ligaCls} rel="noopener">
          Google
        </a>
        ), so the first one should be right.
      </>
    ),
    muestraH: 'Sample: the letter you get',
    muestraSub: 'Fictitious business with a visible address and extra words in the name. You get it in English and Spanish, with your details.',
    muestraCap: 'carta-apelacion-en.md (sample)',
    carta: CARTA_EN,
    comoH: 'How it is delivered',
    como: [
      ['1', 'Run the diagnosis and request it', 'Your answers travel with the request; you don’t have to tell the story again.'],
      ['2', 'We email you to pay', 'You get an email from victor@omona.tech with the payment method.'],
      ['3', 'You get your appeal kit', 'By email, 2 business days after payment: a .zip folder with the EN/ES letter and the lists.'],
    ],
    noH: 'What it does not do',
    no: [
      'Google decides on reinstatement. There is no guarantee and no pay-on-result: you pay for the kit, not the outcome.',
      'It does not log in to your Google account or appeal for you: you fix the profile and send the appeal from Google’s tool.',
      'It is not legal advice. If the suspension comes from an account restriction, the account is appealed first.',
    ],
    otro: { href: ES_PATH, label: 'Versión en español' },
  },
};

export function perfilSuspendidoMetadata(lang: Lang): Metadata {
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
        'x-default': `${BASE}${ES_PATH}`,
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

export function PerfilSuspendidoPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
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
        inLanguage: en ? 'en-US' : 'es-US',
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: { '@id': ORG_ID },
      },
    ],
  };

  return (
    <div lang={en ? 'en-US' : 'es-US'} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main>
        <section className="pt-8 pb-8 sm:pt-20 sm:pb-12">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <p className="text-[17px] font-medium leading-[1.3] text-obsidian sm:text-[19px]">{t.pregunta}</p>
            <h1 className="mt-2 max-w-[24ch] text-balance text-[30px] font-semibold leading-[1.08] tracking-[-0.035em] text-obsidian sm:text-[44px]">
              {t.nombre}
            </h1>
            <p className="mt-4 max-w-[64ch] text-pretty text-[15.5px] leading-[1.5] text-obsidian sm:text-[16px]">{t.resultado}</p>
            <p className="mt-2 max-w-[64ch] text-pretty text-[14px] leading-[1.5] text-charcoal">{t.para}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-obsidian py-4">
              <p className="tabular-nums">
                <span className="text-[30px] font-semibold leading-none tracking-[-0.03em] text-obsidian">USD {PRECIO}</span>
                <span className="mono-label ml-2 text-stone">{t.precioLbl}</span>
              </p>
              <a href="#diagnostico" className="btn-fill">
                {t.diag}
              </a>
              <a href="#pedir" className={`${ligaCls} text-[14px]`}>
                {t.pedirLiga}
              </a>
            </div>
          </div>
        </section>

        <section id="diagnostico" className="scroll-mt-20 py-10 sm:py-12" aria-labelledby="diagnostico-h">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="diagnostico-h" className={h2Cls}>
              {t.diagH}
            </h2>
            <p className="mt-2 mb-6 max-w-[72ch] text-[14.5px] text-charcoal">{t.diagSub}</p>
            <DiagnosticoPerfilSuspendido lang={lang} ruta={t.path} />
          </div>
        </section>

        <section className="py-10 sm:py-12" aria-labelledby="incluye">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="incluye" className={h2Cls}>
              {t.incluyeH}
            </h2>
            <ol className="mt-6 divide-y divide-hair border-y border-hair">
              {t.incluye.map(([n, d], i) => (
                <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[2rem_28ch_minmax(0,1fr)]">
                  <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-[15px] font-medium text-obsidian">{n}</span>
                  <span className="col-start-2 text-[14px] leading-[1.5] text-charcoal sm:col-start-3">{d}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-[72ch] text-pretty text-[15px] leading-[1.58] text-charcoal">
              <span className="font-medium text-obsidian">{t.porqueH}. </span>
              {t.porque}
            </p>
          </div>
        </section>

        <section className="py-10 sm:py-12" aria-labelledby="muestra">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="muestra" className={h2Cls}>
              {t.muestraH}
            </h2>
            <p className="mt-2 text-[14.5px] text-charcoal">{t.muestraSub}</p>
            <figure className="mt-6 min-w-0 border-y border-hair">
              <figcaption className="mono-label border-b border-hair py-2 text-graphite">{t.muestraCap}</figcaption>
              <pre className="whitespace-pre-wrap py-3 font-mono text-[12.5px] leading-[1.6] text-obsidian">{t.carta}</pre>
            </figure>
          </div>
        </section>

        <section className="py-10 sm:py-12" aria-labelledby="como">
          <div className="mx-auto grid w-full max-w-[1080px] gap-10 px-6 lg:grid-cols-2 lg:px-12">
            <div>
              <h2 id="como" className={h2Cls}>
                {t.comoH}
              </h2>
              <ol className="mt-6 divide-y divide-hair border-y border-hair">
                {t.como.map(([n, h, d]) => (
                  <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 py-3.5">
                    <span className="mono-label tabular-nums text-graphite">{n}</span>
                    <span>
                      <span className="block text-[15px] font-medium text-obsidian">{h}</span>
                      <span className="block text-[14px] leading-[1.5] text-charcoal">{d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className={h2Cls}>{t.noH}</h2>
              <ul className="mt-6 divide-y divide-hair border-y border-hair">
                {t.no.map((x) => (
                  <li key={x} className="py-3.5 text-[14.5px] leading-[1.5] text-charcoal">
                    <span aria-hidden className="mr-2 font-mono text-ash">
                      –
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <p className="mt-8 text-[13px] text-stone">
              <Link href={t.otro.href} className={ligaCls}>
                {t.otro.label} →
              </Link>
            </p>
          </div>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
