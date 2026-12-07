import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { FormularioInteres, type Campo } from '@/components/site/FormularioInteres';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';

/**
 * Producto p-002 «Kit anti-desvío de pagos» (gerencia de producto, carril ciberseguridad defensiva).
 * Nombre, promesa y precio los fija el gerente en ~/.hermes/omona/pmf/productos.json: no se cambian aquí.
 * Pareja ES/EN con hreflang recíproco: /kit-anti-desvio-pagos ↔ /en/wire-fraud-protection-kit.
 * Llamado = solicitud a /api/interes (producto p-002) con casilla de autorización del dueño del dominio.
 * Entrega sin tokens, solo DNS público: ~/.hermes/omona/pmf/entrega/p-002/generar.py (+ vigilar.py a 30/90 días).
 * El protocolo de la muestra es el mismo de entrega/p-002/plantillas.py: si cambias uno, cambia el otro.
 */

type Lang = 'es' | 'en';
const ES_PATH = '/kit-anti-desvio-pagos';
const EN_PATH = '/en/wire-fraud-protection-kit';
const PRODUCTO = 'p-002';
const PRECIO = 199;
const IC3 = 'https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf';

const ligaCls = 'text-azul underline underline-offset-4 transition-colors hover:text-azul-fuerte';
const h2Cls = 'text-titular-chico font-semibold text-obsidian';

// Negocio ficticio: salida tal cual de `generar.py --muestra` y `generar.py --muestra en` (entrega/p-002).
// generar.py arma el mismo archivo con el DNS real del cliente; si cambias el formato allá, regenera aquí.
const MUESTRA_REGISTROS = {
  es: `; techosrivera-ejemplo.com · Google Workspace
; SPF: 1 de 10 consultas
techosrivera-ejemplo.com.  TXT  "v=spf1 include:_spf.google.com ~all"

; Paso 1 · desde hoy
_dmarc.techosrivera-ejemplo.com.  TXT  "v=DMARC1; p=none; rua=mailto:dmarc@techosrivera-ejemplo.com; adkim=r; aspf=r; fo=1"
; Paso 2 · a los 14 días  → p=quarantine
; Paso 3 · a los 45 días  → p=reject

; DKIM: lo genera Google en tu consola (selector google):
; los clics exactos están en instalar.md.`,
  en: `; techosrivera-ejemplo.com · Google Workspace
; SPF: 1 of 10 lookups
techosrivera-ejemplo.com.  TXT  "v=spf1 include:_spf.google.com ~all"

; Step 1 · from today
_dmarc.techosrivera-ejemplo.com.  TXT  "v=DMARC1; p=none; rua=mailto:dmarc@techosrivera-ejemplo.com; adkim=r; aspf=r; fo=1"
; Step 2 · after 14 days  → p=quarantine
; Step 3 · after 45 days  → p=reject

; DKIM: Google creates it in your admin console (selector google):
; the exact clicks are in install.md.`,
};

const T = {
  es: {
    path: ES_PATH,
    nombre: 'Kit anti-desvío de pagos',
    title: 'Fraude por transferencia bancaria: kit USD 199 | Omona',
    desc: 'Registros SPF, DKIM y DMARC para tu correo y un protocolo ES/EN para verificar cambios de cuenta antes de pagar. Contra fraude por wire y ACH. USD 199.',
    eyebrow: 'Ciberseguridad defensiva · Fraude por transferencia bancaria',
    para: 'Para dueños hispanos de negocios en EE. UU. (contratistas, logística, bienes raíces, despachos) que cobran o pagan facturas por wire o ACH con Google Workspace o Microsoft 365 y cuyo dominio no tiene DMARC aplicado.',
    resultado:
      'Recibes los registros SPF, DKIM y DMARC exactos para tu proveedor de correo con el plan para llevarlos a política aplicada, y un protocolo escrito en español e inglés para verificar cualquier cambio de cuenta bancaria antes de pagar.',
    precioLbl: 'una vez',
    pedir: 'Pedir mi kit',
    gratis: 'Antes, revisa tu dominio gratis →',
    incluyeH: 'Qué incluye',
    incluye: [
      ['Registros para tu proveedor', 'SPF, DKIM y DMARC para Google Workspace o Microsoft 365, con los remitentes que detectamos en tu DNS (facturación, boletines) y el SPF dentro del límite de 10 consultas.'],
      ['Plan de 3 pasos con fechas', 'p=none → quarantine → reject, un paso a la vez, para no perder correo legítimo en el camino.'],
      ['Protocolo de cambio de cuenta ES/EN', 'Llamada a un número conocido y doble aprobación arriba de un monto. Listo para imprimir y firmar.'],
      ['Leyendas anti-fraude ES/EN', 'Para el pie de tus facturas, tu firma de correo y el primer correo a un proveedor nuevo.'],
      ['Revisión a los 30 y 90 días', 'Volvemos a leer tus registros y te avisamos por correo qué paso sigue.'],
    ],
    porqueH: 'Por qué',
    porque: (
      <>
        En 2025 el FBI recibió denuncias por USD 3,046,598,558 en pérdidas por compromiso de correo empresarial (BEC), y el 72 %
        salió por wire o ACH (
        <a href={IC3} className={ligaCls} rel="noopener">
          IC3 2025
        </a>
        ). Medimos 604 dominios de negocios miembros de cámaras hispanas en Texas y Nueva Jersey: el 62.7 % se puede suplantar
        hoy y solo el 18.9 % tiene DMARC en p=reject; con Google Workspace, 135 de 159 (84.9 %) se pueden suplantar (
        <Link href="/blog/fraude-ach-wire-facturas-falsas-contratistas" className={ligaCls}>
          medición propia, 26-nov-2026
        </Link>
        ). Los registros cierran tu dominio exacto; el protocolo frena el cambio de cuenta aunque el correo se vea legítimo o
        llegue de un{' '}
        <Link href="/blog/suplantacion-correo-dominios-parecidos" className={ligaCls}>
          dominio parecido al tuyo
        </Link>
        . Antes de pagar:{' '}
        <Link href="/blog/facturas-falsas-como-saber-si-una-es-falsa" className={ligaCls}>
          cómo saber si una factura es falsa
        </Link>
        .
      </>
    ),
    muestraH: 'Muestra: el protocolo completo',
    muestraSub: 'Negocio ficticio. Este es el protocolo que recibes, con el nombre de tu negocio y tu monto; va también en inglés.',
    protoTitulo: 'Protocolo de cambio de cuenta bancaria · Techos Rivera (ejemplo)',
    proto: [
      ['Ningún cambio de cuenta bancaria se acepta por correo, mensaje de texto, WhatsApp ni por una llamada que nos hagan.', 'Aunque venga del correo de siempre y la factura se vea idéntica.'],
      ['Se confirma llamando a un número que ya teníamos', 'antes de la solicitud (contrato, factura anterior, directorio del proveedor). Nunca al número que viene en el correo con los datos nuevos.'],
      ['En la llamada se confirma con una persona conocida:', 'banco, últimos 4 dígitos de la cuenta nueva y motivo del cambio. Se anota fecha, hora, número marcado y con quién se habló.'],
      ['Doble aprobación:', 'todo pago arriba de USD 5,000, y el primer pago a una cuenta nueva, lo aprueban dos personas. La segunda revisa la nota de la llamada antes de autorizar.'],
      ['Urgencia o secreto = alto.', 'Si alguien presiona («hoy mismo», «no le digas a nadie», «estoy en junta»), se detiene el pago y se avisa al dueño.'],
      ['Si el dinero ya salió:', 'llamar de inmediato al banco y pedir que intente recuperar la transferencia (recall), denunciar en ic3.gov el mismo día y avisar al proveedor real por un número conocido.'],
    ],
    registrosH: 'registros.txt (ejemplo)',
    comoH: 'Cómo se entrega',
    como: [
      ['1', 'Pides tu kit', 'Llenas el formulario de abajo con tu dominio y tu proveedor de correo.'],
      ['2', 'Te escribimos con el pago', 'Recibes un correo de victor@omona.tech con la forma de pago.'],
      ['3', 'Recibes tu kit', 'Por correo, en 2 días hábiles después del pago: una carpeta .zip con todos los archivos.'],
    ],
    noH: 'Qué no hace',
    no: [
      'No entra a tu correo, a tu DNS ni a tu banco: solo lee registros públicos de DNS. Los cambios los haces tú (o tu persona de sistemas) con las instrucciones.',
      'No frena un dominio parecido al tuyo (tu-empresa.co): DMARC solo protege tu dominio exacto. Para eso es el protocolo de llamada.',
      'No garantiza que no haya fraude ni sustituye a tu banco, tu seguro o un abogado. No es asesoría legal ni bancaria.',
    ],
    pedirH: 'Pide tu kit · USD 199 una vez',
    pedirSub: 'Sin pago en esta página: te escribimos con la forma de pago.',
    campos: [
      { name: 'dominio', label: 'Dominio de tu correo', tipo: 'texto', placeholder: 'tunegocio.com', requerido: true, mono: true },
      {
        name: 'proveedor',
        label: 'Proveedor de correo',
        tipo: 'opcion',
        opciones: [
          { v: 'google', l: 'Google Workspace (Gmail con tu dominio)' },
          { v: 'microsoft365', l: 'Microsoft 365 (Outlook)' },
          { v: 'otro', l: 'Otro' },
          { v: 'nose', l: 'No sé' },
        ],
      },
    ] as Campo[],
    casilla: { name: 'autorizacion', label: 'Soy dueño o administrador de este dominio.' },
    otro: { href: EN_PATH, label: 'English version' },
  },
  en: {
    path: EN_PATH,
    nombre: 'Wire Fraud Protection Kit',
    title: 'Wire Fraud Protection Kit: Stop ACH Fraud | Omona',
    desc: 'SPF, DKIM and DMARC records for your email provider plus a bilingual protocol to verify bank account changes before paying. USD 199, one time.',
    eyebrow: 'Defensive cybersecurity · Wire & ACH fraud',
    para: 'For Hispanic-owned US businesses (contractors, logistics, real estate, professional firms) that send or receive invoice payments by wire or ACH on Google Workspace or Microsoft 365, and whose domain has no enforced DMARC.',
    resultado:
      'You get the exact SPF, DKIM and DMARC records for your email provider with the plan to move them to an enforced policy, plus a written protocol in Spanish and English to verify any bank account change before you pay.',
    precioLbl: 'one time',
    pedir: 'Get my kit',
    gratis: 'First, check your domain for free →',
    incluyeH: 'What is included',
    incluye: [
      ['Records for your provider', 'SPF, DKIM and DMARC for Google Workspace or Microsoft 365, with the senders we detect in your DNS (billing, newsletters) and SPF kept under the 10-lookup limit.'],
      ['3-step plan with dates', 'p=none → quarantine → reject, one step at a time, so no legitimate email gets lost on the way.'],
      ['Bank account change protocol ES/EN', 'Callback to a known number and dual approval above an amount. Ready to print and sign.'],
      ['Anti-fraud notices ES/EN', 'For your invoice footer, your email signature and the first email to a new vendor.'],
      ['Check at 30 and 90 days', 'We read your records again and email you the next step.'],
    ],
    porqueH: 'Why',
    porque: (
      <>
        In 2025 the FBI received complaints totaling USD 3,046,598,558 in business email compromise (BEC) losses, and 72% left by
        wire or ACH (
        <a href={IC3} className={ligaCls} rel="noopener">
          IC3 2025
        </a>
        ). We measured 604 domains of Hispanic chamber member businesses in Texas and New Jersey: 62.7% can be spoofed today and
        only 18.9% have DMARC at p=reject; on Google Workspace, 135 of 159 (84.9%) can be spoofed (
        <Link href="/blog/wire-fraud-ach-fraud-small-business" className={ligaCls}>
          own measurement, Nov 26, 2026
        </Link>
        ). The records lock your exact domain; the protocol stops the account change even when the email looks legitimate or
        comes from a{' '}
        <Link href="/blog/how-to-stop-email-spoofing-lookalike-domains" className={ligaCls}>
          look-alike domain
        </Link>
        . Before you pay:{' '}
        <Link href="/blog/fake-invoice-email-what-to-check-before-paying" className={ligaCls}>
          how to spot a fake invoice email
        </Link>
        .
      </>
    ),
    muestraH: 'Sample: the full protocol',
    muestraSub: 'Fictitious business. This is the protocol you get, with your business name and your amount; it also comes in Spanish.',
    protoTitulo: 'Bank account change protocol · Rivera Roofing (sample)',
    proto: [
      ['No bank account change is accepted by email, text message, WhatsApp or by a call someone makes to us.', 'Even if it comes from the usual email address and the invoice looks identical.'],
      ['We confirm by calling a number we already had', 'before the request (contract, earlier invoice, vendor directory). Never the number in the email with the new details.'],
      ['On the call we confirm with a person we know:', 'bank, last 4 digits of the new account and reason for the change. We write down date, time, number dialed and who we spoke with.'],
      ['Dual approval:', 'every payment above USD 5,000, and the first payment to a new account, is approved by two people. The second one reads the call note before authorizing.'],
      ['Urgency or secrecy = stop.', 'If anyone pushes ("today", "don\'t tell anyone", "I\'m in a meeting"), the payment stops and the owner is told.'],
      ['If the money already left:', 'call the bank right away and ask them to try to recall the wire, file at ic3.gov the same day and warn the real vendor through a known number.'],
    ],
    registrosH: 'dns-records.txt (sample)',
    comoH: 'How it is delivered',
    como: [
      ['1', 'Request your kit', 'Fill in the form below with your domain and your email provider.'],
      ['2', 'We email you to pay', 'You get an email from victor@omona.tech with the payment method.'],
      ['3', 'You get your kit', 'By email, 2 business days after payment: a .zip folder with every file.'],
    ],
    noH: 'What it does not do',
    no: [
      'It does not log in to your email, your DNS or your bank: it only reads public DNS records. You (or your IT person) make the changes with the instructions.',
      'It does not stop a look-alike domain (your-company.co): DMARC only protects your exact domain. That is what the callback protocol is for.',
      'It does not promise there will be no fraud and does not replace your bank, your insurer or a lawyer. It is not legal or banking advice.',
    ],
    pedirH: 'Get your kit · USD 199 one time',
    pedirSub: 'No payment on this page: we email you the payment method.',
    campos: [
      { name: 'dominio', label: 'Your email domain', tipo: 'texto', placeholder: 'yourbusiness.com', requerido: true, mono: true },
      {
        name: 'proveedor',
        label: 'Email provider',
        tipo: 'opcion',
        opciones: [
          { v: 'google', l: 'Google Workspace (Gmail on your domain)' },
          { v: 'microsoft365', l: 'Microsoft 365 (Outlook)' },
          { v: 'otro', l: 'Other' },
          { v: 'nose', l: 'Not sure' },
        ],
      },
    ] as Campo[],
    casilla: { name: 'autorizacion', label: 'I own or administer this domain.' },
    otro: { href: ES_PATH, label: 'Versión en español' },
  },
};

export function kitAntiDesvioMetadata(lang: Lang): Metadata {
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

export function KitAntiDesvioPage({ lang }: { lang: Lang }) {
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
        <section className="pt-10 pb-8 sm:pt-20 sm:pb-12">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <p className="eyebrow eyebrow-muted">{t.eyebrow}</p>
            <h1 className="mt-3 max-w-[22ch] text-balance text-titular-chico font-semibold text-obsidian sm:text-titular">
              {t.nombre}
            </h1>
            <p className="mt-4 max-w-[64ch] text-pretty text-sub leading-[1.38] text-obsidian">{t.resultado}</p>
            <p className="mt-3 max-w-[64ch] text-pretty text-body leading-[1.5] text-charcoal">{t.para}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-hair py-4">
              <p className="tabular-nums">
                <span className="text-titular-chico font-semibold leading-none text-obsidian">USD {PRECIO}</span>
                <span className="mono-label ml-2 text-grafito">{t.precioLbl}</span>
              </p>
              <a href="#pedir" className="btn-fill">
                {t.pedir}
              </a>
              <Link href={en ? '/en/dmarc-spf-checker' : '/verificador-dmarc-spf'} className="liga text-base">
                {t.gratis}
              </Link>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-12" aria-labelledby="incluye">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="incluye" className={h2Cls}>
              {t.incluyeH}
            </h2>
            <ol className="mt-6 divide-y divide-hair border-y border-hair">
              {t.incluye.map(([n, d], i) => (
                <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 gap-y-1 py-3.5 sm:grid-cols-[2rem_26ch_minmax(0,1fr)]">
                  <span className="mono-label tabular-nums text-graphite">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-base font-medium text-obsidian">{n}</span>
                  <span className="col-start-2 text-base leading-[1.5] text-charcoal sm:col-start-3">{d}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-[72ch] text-pretty text-body leading-[1.5] text-charcoal">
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
            <p className="mt-2 text-base text-charcoal">{t.muestraSub}</p>
            <div className="mt-6 grid gap-8 lg:grid-cols-2">
              <figure className="min-w-0 border-y border-hair">
                <figcaption className="border-b border-hair py-2 text-base font-semibold text-obsidian">{t.protoTitulo}</figcaption>
                <ol className="divide-y divide-hair">
                  {t.proto.map(([a, d], i) => (
                    <li key={a} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-3 py-3 text-base leading-[1.5] text-charcoal">
                      <span className="mono-label tabular-nums text-graphite">{i + 1}</span>
                      <span>
                        <span className="font-medium text-obsidian">{a}</span> {d}
                      </span>
                    </li>
                  ))}
                </ol>
              </figure>
              <figure className="min-w-0 border-y border-hair">
                <figcaption className="mono-label border-b border-hair py-2 text-graphite">{t.registrosH}</figcaption>
                <pre className="overflow-x-auto py-3 font-mono text-base leading-[1.55] text-obsidian">{MUESTRA_REGISTROS[lang]}</pre>
              </figure>
            </div>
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
                      <span className="block text-base font-medium text-obsidian">{h}</span>
                      <span className="block text-base leading-[1.5] text-charcoal">{d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className={h2Cls}>{t.noH}</h2>
              <ul className="mt-6 divide-y divide-hair border-y border-hair">
                {t.no.map((x) => (
                  <li key={x} className="py-3.5 text-base leading-[1.5] text-charcoal">
                    <span aria-hidden className="mr-2 text-graphite">
                      –
                    </span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="pedir" className="scroll-mt-20 py-10 sm:py-14" aria-labelledby="pedir-h">
          <div className="mx-auto w-full max-w-[1080px] px-6 lg:px-12">
            <h2 id="pedir-h" className={h2Cls}>
              {t.pedirH}
            </h2>
            <p className="mt-2 mb-6 text-base text-charcoal">{t.pedirSub}</p>
            <FormularioInteres lang={lang} producto={PRODUCTO} ruta={t.path} campos={t.campos} boton={t.pedir} casilla={t.casilla} pago={{ usd: PRECIO }} />
            <p className="mt-8 text-base text-stone">
              <Link href={t.otro.href} className="liga">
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
