import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { DiagnosticoSpf } from '@/components/site/DiagnosticoSpf';
import { JsonLd } from '@/components/seo/JsonLd';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { BASE_SPF as B } from '@/lib/spf';

/**
 * Área 02 · herramienta gratuita e indexable de 0 tokens (Ciro, frente 1).
 * Pareja ES/EN con hreflang recíproco: /verificador-registro-spf ↔ /en/spf-record-checker.
 * Línea base pública = BASE_SPF (medir_spf_us.py, 604 dominios hispanos con correo, 29-nov-2026).
 */

type Lang = 'es' | 'en';

const ES_PATH = '/verificador-registro-spf';
const EN_PATH = '/en/spf-record-checker';

const pe = (n: number) => `${n.toFixed(1)} %`;
const pn = (n: number) => `${n.toFixed(1)}%`;

const T = {
  es: {
    path: ES_PATH,
    title: 'Verificador de Registro SPF Gratis (tope de 10) | Omona',
    desc: 'Revisa gratis tu registro SPF: varios registros, sintaxis, el tope de 10 consultas DNS, includes rotos y ~all vs -all. Con registro corregido para copiar.',
    eyebrow: 'Herramienta gratuita · Área 02 · Solo DNS público · 0 tokens',
    h1: 'Verificador gratuito de registro SPF.',
    sub: `El registro SPF le dice a Gmail, Outlook y a los bancos qué servidores pueden mandar correo con tu dominio. Si está roto, tus facturas reales caen en spam y una falsa pasa igual. Medimos ${B.n} negocios hispanos de EE. UU. con correo: ${pe(B.sinFuncional)} no tiene un SPF que funcione y otro ${pe(B.nueveODiez)} está a una o dos consultas de romperlo.`,
    tableH: `Qué revisan los 7 controles y cómo salieron ${B.n} negocios hispanos`,
    tableSub: `Línea base: dominios con correo (MX) de miembros de las cámaras hispanas de Fort Worth (TX) y New Jersey, leídos por DNS el 29-nov-2026 con la misma especificación que usa esta herramienta. «Un solo registro» se cuenta sobre los ${B.n}; los demás, sobre los ${B.conSpf} que publican SPF; «proveedor», sobre los ${B.proveedorMedible} con correo de Google, Microsoft 365, Zoho o GoDaddy.`,
    cols: ['Control', 'Qué revisa', 'Lo pasan'],
    rows: [
      ['Un solo registro', 'Que exista exactamente un TXT que empiece con v=spf1. Cero o dos o más = sin protección o permerror.', pe(B.pasa.registro)],
      ['Sintaxis', 'Cada término es válido: include:dominio (con dos puntos), ip4:, ip6:, a, mx, all, redirect=.', pe(B.pasa.sintaxis)],
      ['Tope de 10 consultas', 'Suma de include, a, mx, ptr, exists y redirect, siguiendo cada include hasta el fondo. Más de 10 = permerror.', pe(B.pasa.consultas)],
      ['Includes rotos', 'Que ningún include apunte a un dominio sin SPF o inexistente, y no más de 2 consultas vacías.', pe(B.pasa.vacias)],
      ['Cierre -all', 'Cómo termina: -all rechaza, ~all marca (correcto si DMARC aplica), ?all o sin all no protege.', pe(B.pasa.cierre)],
      ['Sin permisivos', 'Sin +all, sin rangos de IP enormes (/8) y sin ptr, que el estándar pide no usar.', pe(B.pasa.permisivo)],
      ['Proveedor autorizado', 'Que el include de tu proveedor de correo (según tu MX) esté en el registro.', pe(B.pasa.proveedor)],
    ],
    hallazgosH: 'Lo que encontramos en la muestra',
    hallazgos: [
      `${pe(B.sinSpf)} no publica SPF y ${pe(B.rotos)} lo tiene roto (dos registros, más de 10 consultas, include a un dominio inexistente o un término mal escrito): ${pe(B.sinFuncional)} en total.`,
      `${pe(B.masDeDiez)} pasa el tope de 10 consultas y ${pe(B.nueveODiez)} está en 9 o 10: un CRM o una herramienta de boletines más y su correo empieza a fallar. La mediana usa ${B.medianaConsultas}.`,
      `De los que sí publican SPF, ${pe(B.cierre.menos)} termina en -all y ${pe(B.cierre.tilde)} en ~all. ~all está bien solo si DMARC está en quarantine o reject.`,
      `${pe(B.proveedorNoAutorizado)} de los negocios con Google Workspace, Microsoft 365, Zoho o GoDaddy ni siquiera autoriza a su propio proveedor de correo.`,
    ],
    sintaxisH: 'Sintaxis del registro SPF: cada término y cuánto cuesta',
    sintaxisSub: 'Un registro empieza con v=spf1, lista quién puede enviar y termina con all. Cada término que obliga al receptor a consultar el DNS cuenta para el tope de 10.',
    sintaxisCols: ['Término', 'Ejemplo', 'Qué autoriza', 'Consultas'],
    sintaxis: [
      ['include:', 'include:_spf.google.com', 'Todo lo que autoriza el SPF de otro dominio (tu proveedor de correo, CRM, facturador).', '1 + lo que traiga dentro'],
      ['ip4: / ip6:', 'ip4:203.0.113.10', 'Una IP o un rango fijo (tu servidor o tu impresora multifuncional).', '0'],
      ['a', 'a', 'Las IP a las que apunta tu propio dominio.', '1'],
      ['mx', 'mx', 'Las IP de tus servidores de correo entrante.', '1'],
      ['exists:', 'exists:%{i}._spf.ejemplo.com', 'Regla dinámica que usan algunos servicios de SPF alojado.', '1'],
      ['ptr', 'ptr', 'Obsoleto: el estándar pide no usarlo (lento y poco confiable).', '1'],
      ['redirect=', 'redirect=_spf.ejemplo.com', 'Usa el SPF de otro dominio en lugar del tuyo (solo si no hay all).', '1'],
      ['-all / ~all', '-all', 'Lo que no esté arriba: -all = rechazar, ~all = marcar como sospechoso, ?all = neutral.', '0'],
    ],
    ejemplosH: 'Registro SPF para Google Workspace y Microsoft 365',
    ejemplos: [
      ['Solo Google Workspace', 'v=spf1 include:_spf.google.com ~all'],
      ['Solo Microsoft 365', 'v=spf1 include:spf.protection.outlook.com -all'],
      ['Google Workspace + Mailchimp', 'v=spf1 include:_spf.google.com include:servers.mcsv.net ~all'],
    ],
    ejemplosNota: 'Los de arriba son los que publican Google y Microsoft en su ayuda; para cualquier otro servicio, copia el include exacto de su documentación.',
    faqH: 'Preguntas frecuentes sobre SPF',
    faqs: [
      ['¿Puedo tener dos registros SPF?', 'No. El estándar (RFC 7208) prohíbe que un dominio tenga más de un registro v=spf1, y si los tiene, el receptor devuelve permerror: es como no tener SPF. Pasa mucho al conectar un CRM o un facturador que te pide «agregar un registro SPF». Lo correcto es agregar su include: al registro que ya tienes.'],
      ['¿Qué es el error «too many DNS lookups» o permerror?', 'Cada include, a, mx, ptr, exists y redirect obliga al receptor a hacer una consulta DNS, y el estándar fija un tope de 10 en total, contando las que hay dentro de cada include. Si te pasas, el resultado es permerror y Gmail u Outlook lo tratan como fallo. La herramienta te muestra cuánto cuesta cada include para saber cuál quitar.'],
      ['¿Uso ~all o -all?', 'Con ~all (softfail) el correo que no está autorizado se marca como sospechoso; con -all se rechaza. Hoy quien realmente bloquea es DMARC: si tu DMARC está en p=quarantine o p=reject, ~all es suficiente y es lo que Google recomienda. Lo que no sirve es ?all, +all o no cerrar el registro.'],
      ['¿Qué es aplanar el SPF (SPF flattening)?', 'Cambiar los include por las IP que contienen para ahorrar consultas. Funciona, pero si tu proveedor cambia sus IP y tú no actualizas el registro, tu correo legítimo empieza a fallar sin avisar. Antes de aplanar, quita includes que ya no usas o manda los boletines desde un subdominio con su propio SPF.'],
      ['¿El SPF me protege de facturas falsas?', 'Solo a medias. SPF revisa el servidor que envía, pero no el remitente que ve tu cliente. Para que una factura o un cambio de cuenta bancaria con tu dominio no llegue a nadie necesitas SPF + DKIM + DMARC en quarantine o reject. Revisa los tres en el verificador SPF/DMARC.'],
      ['¿Es seguro correr esta revisión?', 'Sí. Solo leemos registros DNS públicos (los mismos que consulta cualquier servidor de correo del mundo) a través de 1.1.1.1. No tocamos tu servidor, no enviamos correos y no guardamos el resultado.'],
    ],
    fuentes: 'Fuentes:',
    linksLabel: 'Guías y herramientas relacionadas:',
    links: [
      { href: '/verificador-dmarc-spf', label: 'Verificador SPF + DMARC + web' },
      { href: '/blog/fraude-ach-wire-facturas-falsas-contratistas', label: 'Fraude ACH y wire: facturas falsas' },
      { href: '/blog/informe-negocios-hispanos-estados-unidos-2026', label: 'Informe 2026 de negocios hispanos' },
      { href: '/verificador-cabeceras-seguridad', label: 'Verificador de cabeceras de seguridad' },
      { href: '/seguridad', label: 'Área 02 · Ciberseguridad defensiva' },
      { href: '/comercial-ia', label: 'Área 01 · Procesos comerciales + IA' },
      { href: EN_PATH, label: 'English version (US)' },
    ],
  },
  en: {
    path: EN_PATH,
    title: 'Free SPF Record Checker: 10-Lookup Limit Test | Omona',
    desc: 'Free SPF record check: multiple records, syntax, the 10 DNS lookup limit, broken includes and ~all vs -all, with a corrected record to copy.',
    eyebrow: 'Free tool · Area 02 · Public DNS only · 0 LLM tokens',
    h1: 'Free SPF record checker.',
    sub: `An SPF record tells Gmail, Outlook and banks which servers may send email for your domain. If it is broken, your real invoices land in spam and a fake one still gets through. We measured ${B.n} US Hispanic-owned businesses with email: ${pn(B.sinFuncional)} have no working SPF, and another ${pn(B.nueveODiez)} are one or two lookups away from breaking it.`,
    tableH: `What the 7 checks inspect, and how ${B.n} Hispanic businesses did`,
    tableSub: `Baseline: email domains (MX) of member businesses of the Fort Worth (TX) and New Jersey Hispanic chambers, read over DNS on Nov 29, 2026 with the same rules this tool runs. "Exactly one record" is over all ${B.n}; the rest over the ${B.conSpf} that publish SPF; "provider" over the ${B.proveedorMedible} on Google, Microsoft 365, Zoho or GoDaddy email.`,
    cols: ['Check', 'What it inspects', 'Pass rate'],
    rows: [
      ['Exactly one record', 'Exactly one TXT record starting with v=spf1. Zero, or two or more, means no protection or permerror.', pn(B.pasa.registro)],
      ['Syntax', 'Every term is valid: include:domain (colon), ip4:, ip6:, a, mx, all, redirect=.', pn(B.pasa.sintaxis)],
      ['10-lookup limit', 'Sum of include, a, mx, ptr, exists and redirect, following every nested include. Over 10 = permerror.', pn(B.pasa.consultas)],
      ['Broken includes', 'No include points to a domain without SPF or that does not exist, and no more than 2 void lookups.', pn(B.pasa.vacias)],
      ['-all ending', 'How it ends: -all rejects, ~all flags (fine with an enforced DMARC), ?all or no all does not protect.', pn(B.pasa.cierre)],
      ['No permissive terms', 'No +all, no huge IP ranges (/8) and no ptr, which the standard says not to use.', pn(B.pasa.permisivo)],
      ['Provider authorized', 'The include for your email provider (based on your MX) is in the record.', pn(B.pasa.proveedor)],
    ],
    hallazgosH: 'What we found in the sample',
    hallazgos: [
      `${pn(B.sinSpf)} publish no SPF and ${pn(B.rotos)} have a broken one (two records, over 10 lookups, an include to a non-existent domain, or a typo): ${pn(B.sinFuncional)} in total.`,
      `${pn(B.masDeDiez)} exceed the 10-lookup limit and ${pn(B.nueveODiez)} sit at 9 or 10: one more CRM or newsletter tool and their email starts failing. The median uses ${B.medianaConsultas}.`,
      `Of those that do publish SPF, ${pn(B.cierre.menos)} end with -all and ${pn(B.cierre.tilde)} with ~all. ~all is fine only when DMARC is at quarantine or reject.`,
      `${pn(B.proveedorNoAutorizado)} of businesses on Google Workspace, Microsoft 365, Zoho or GoDaddy do not even authorize their own email provider.`,
    ],
    sintaxisH: 'SPF record syntax: every term and what it costs',
    sintaxisSub: 'A record starts with v=spf1, lists who may send, and ends with all. Every term that makes the receiver query DNS counts toward the 10-lookup limit.',
    sintaxisCols: ['Term', 'Example', 'What it authorizes', 'Lookups'],
    sintaxis: [
      ['include:', 'include:_spf.google.com', 'Everything another domain’s SPF authorizes (your email provider, CRM, invoicing tool).', '1 + whatever it contains'],
      ['ip4: / ip6:', 'ip4:203.0.113.10', 'A fixed IP or range (your own server or office scanner).', '0'],
      ['a', 'a', 'The IPs your own domain points to.', '1'],
      ['mx', 'mx', 'The IPs of your inbound mail servers.', '1'],
      ['exists:', 'exists:%{i}._spf.example.com', 'Dynamic rule used by some hosted SPF services.', '1'],
      ['ptr', 'ptr', 'Deprecated: the standard says not to use it (slow and unreliable).', '1'],
      ['redirect=', 'redirect=_spf.example.com', 'Uses another domain’s SPF instead of yours (only when there is no all).', '1'],
      ['-all / ~all', '-all', 'Anything not listed: -all = reject, ~all = mark as suspicious, ?all = neutral.', '0'],
    ],
    ejemplosH: 'SPF record for Google Workspace and Microsoft 365',
    ejemplos: [
      ['Google Workspace only', 'v=spf1 include:_spf.google.com ~all'],
      ['Microsoft 365 only', 'v=spf1 include:spf.protection.outlook.com -all'],
      ['Google Workspace + Mailchimp', 'v=spf1 include:_spf.google.com include:servers.mcsv.net ~all'],
    ],
    ejemplosNota: 'The ones above are the records Google and Microsoft publish in their help docs; for any other service, copy the exact include from its documentation.',
    faqH: 'SPF FAQ',
    faqs: [
      ['Can I have multiple SPF records?', 'No. The standard (RFC 7208) forbids more than one v=spf1 record per domain, and if there are two the receiver returns permerror: it is as if you had no SPF. It happens a lot when a CRM or invoicing tool asks you to "add an SPF record". The right move is to add its include: to the record you already have.'],
      ['What is the "too many DNS lookups" or permerror error?', 'Every include, a, mx, ptr, exists and redirect makes the receiver run a DNS query, and the standard caps the total at 10, counting the ones nested inside each include. Go over and the result is permerror, which Gmail and Outlook treat as a fail. The tool shows what each include costs so you know which one to drop.'],
      ['Should I use ~all or -all?', 'With ~all (softfail) unauthorized mail is marked as suspicious; with -all it is rejected. Today the real blocking is done by DMARC: if your DMARC is at p=quarantine or p=reject, ~all is enough and is what Google recommends. What does not work is ?all, +all or leaving the record open.'],
      ['What is SPF flattening?', 'Replacing includes with the IPs they contain to save lookups. It works, but if your provider changes its IPs and you do not update the record, your legitimate email silently starts failing. Before flattening, drop includes you no longer use or send newsletters from a subdomain with its own SPF.'],
      ['Does SPF stop fake invoices?', 'Only partly. SPF checks the sending server, not the sender your client sees. To keep an invoice or bank-change email from your domain out of anyone’s inbox you need SPF + DKIM + DMARC at quarantine or reject. Check all three with the SPF/DMARC checker.'],
      ['Is it safe to run this check?', 'Yes. We only read public DNS records (the same ones every mail server in the world reads) through 1.1.1.1. We do not touch your server, send email or store the result.'],
    ],
    fuentes: 'Sources:',
    linksLabel: 'Related tools & guides:',
    links: [
      { href: '/en/dmarc-spf-checker', label: 'SPF + DMARC + website checker' },
      { href: '/blog/wire-fraud-ach-fraud-small-business', label: 'Wire fraud & ACH fraud playbook' },
      { href: '/blog/hispanic-owned-business-digital-report-2026', label: '2026 Hispanic business digital report' },
      { href: '/en/security-headers-checker', label: 'Security headers checker' },
      { href: '/en/security', label: 'Area 02 · Defensive Cybersecurity' },
      { href: '/en/commercial-ai', label: 'Area 01 · Bilingual Commercial AI' },
      { href: ES_PATH, label: 'Versión en español (EE. UU.)' },
    ],
  },
} as const;

const FUENTES = [
  { href: 'https://www.rfc-editor.org/rfc/rfc7208', label: 'RFC 7208' },
  { href: 'https://support.google.com/a/answer/33786', label: 'Google Workspace' },
  { href: 'https://learn.microsoft.com/en-us/defender-office-365/email-authentication-spf-configure', label: 'Microsoft 365' },
];

export function verificadorSpfMetadata(lang: Lang): Metadata {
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

const th = 'py-3 pr-6 font-mono text-[12px] uppercase tracking-[0.06em]';
const h2 = 'text-[24px] font-semibold leading-[1.2] tracking-[-0.03em] text-obsidian';
const wrap = 'mx-auto w-full max-w-[1080px] px-6 lg:px-12';

export function VerificadorSpfPage({ lang }: { lang: Lang }) {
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
        mainEntity: { '@id': `${url}#app` },
      },
      {
        '@type': 'WebApplication',
        '@id': `${url}#app`,
        name: en ? 'SPF Record Checker' : 'Verificador de registro SPF',
        url,
        applicationCategory: 'SecurityApplication',
        operatingSystem: 'Web',
        isAccessibleForFree: true,
        inLanguage: en ? 'en-US' : 'es-US',
        areaServed: ['US'],
        audience: { '@type': 'BusinessAudience', name: en ? 'Hispanic-owned and bilingual small businesses in the United States' : 'Negocios latinos e hispanos en Estados Unidos' },
        publisher: { '@id': ORG_ID },
      },
    ],
  };

  const link = 'underline decoration-hair underline-offset-4 hover:decoration-obsidian';

  return (
    <div lang={en ? 'en-US' : 'es-US'} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main>
        <section className="pt-14 pb-8 sm:pt-20 sm:pb-10">
          <div className={wrap}>
            <p className="eyebrow eyebrow-muted">{t.eyebrow}</p>
            <h1 className="mt-3 max-w-[26ch] text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-obsidian sm:text-[44px]">{t.h1}</h1>
            <p className="mt-4 max-w-[68ch] text-pretty text-[16px] leading-[1.58] text-charcoal">{t.sub}</p>
          </div>
        </section>

        <section className="py-4 sm:py-6">
          <div className={wrap}>
            <DiagnosticoSpf lang={lang} />
          </div>
        </section>

        <section className="py-12 sm:py-16" aria-labelledby="tabla-spf">
          <div className={wrap}>
            <h2 id="tabla-spf" className={h2}>
              {t.tableH}
            </h2>
            <p className="mt-2 max-w-[72ch] text-[14px] leading-[1.5] text-stone">{t.tableSub}</p>
            <div className="mt-6 overflow-x-auto border-y border-hair">
              <table className="w-full min-w-[620px] border-collapse text-left text-[14px] tabular-nums">
                <thead>
                  <tr className="border-b border-hair text-graphite">
                    <th className={th}>{t.cols[0]}</th>
                    <th className={th}>{t.cols[1]}</th>
                    <th className="py-3 text-right font-mono text-[12px] uppercase tracking-[0.06em]">{t.cols[2]}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hair">
                  {t.rows.map(([ctrl, det, pct]) => (
                    <tr key={ctrl}>
                      <td className="whitespace-nowrap py-3.5 pr-6 align-top font-medium text-obsidian">{ctrl}</td>
                      <td className="py-3.5 pr-6 align-top leading-[1.5] text-charcoal">{det}</td>
                      <td className="py-3.5 text-right align-top font-mono text-obsidian">{pct}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="mt-10 text-[17px] font-medium tracking-[-0.02em] text-obsidian">{t.hallazgosH}</h3>
            <ul className="mt-3 divide-y divide-hair border-y border-hair">
              {t.hallazgos.map((h) => (
                <li key={h} className="py-3 text-[15px] leading-[1.55] text-charcoal">
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-8 sm:py-10" aria-labelledby="sintaxis-spf">
          <div className={`${wrap} border-t border-hair pt-8`}>
            <h2 id="sintaxis-spf" className={h2}>
              {t.sintaxisH}
            </h2>
            <p className="mt-2 max-w-[72ch] text-[15px] leading-[1.55] text-charcoal">{t.sintaxisSub}</p>
            <div className="mt-6 overflow-x-auto border-y border-hair">
              <table className="w-full min-w-[720px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-hair text-graphite">
                    {t.sintaxisCols.map((c) => (
                      <th key={c} className={th}>
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-hair">
                  {t.sintaxis.map(([term, ej, que, cuesta]) => (
                    <tr key={term}>
                      <td className="whitespace-nowrap py-3.5 pr-6 align-top font-mono text-[13px] text-obsidian">{term}</td>
                      <td className="whitespace-nowrap py-3.5 pr-6 align-top font-mono text-[12.5px] text-charcoal">{ej}</td>
                      <td className="py-3.5 pr-6 align-top leading-[1.5] text-charcoal">{que}</td>
                      <td className="py-3.5 align-top font-mono text-[13px] text-stone">{cuesta}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-10 text-[17px] font-medium tracking-[-0.02em] text-obsidian">{t.ejemplosH}</h3>
            <dl className="mt-3 divide-y divide-hair border-y border-hair">
              {t.ejemplos.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-3 sm:grid-cols-[280px_minmax(0,1fr)] sm:gap-8">
                  <dt className="text-[14.5px] font-medium text-obsidian">{k}</dt>
                  <dd className="break-all font-mono text-[12.5px] leading-[1.6] text-charcoal">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-[13px] leading-[1.5] text-stone">{t.ejemplosNota}</p>
          </div>
        </section>

        <section className="py-10 sm:py-14" aria-labelledby="faq-spf">
          <div className={wrap}>
            <h2 id="faq-spf" className={h2}>
              {t.faqH}
            </h2>
            <dl className="mt-6 divide-y divide-hair border-y border-hair">
              {t.faqs.map(([q, a]) => (
                <div key={q} className="grid gap-2 py-5 sm:grid-cols-[280px_minmax(0,1fr)] sm:gap-8">
                  <dt className="text-[15px] font-medium leading-[1.4] text-obsidian">{q}</dt>
                  <dd className="text-pretty text-[15px] leading-[1.58] text-charcoal">{a}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[13px] leading-[1.5] text-stone">
              {t.fuentes}{' '}
              {FUENTES.map((f, i) => (
                <span key={f.href}>
                  {i > 0 && ' · '}
                  <a href={f.href} rel="noopener noreferrer" className={link}>
                    {f.label}
                  </a>
                </span>
              ))}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-stone">
              <span className="mono-label text-graphite">{t.linksLabel}</span>
              {t.links.map((l) => (
                <Link key={l.href} href={l.href} className="text-obsidian underline decoration-hair underline-offset-4 transition-colors hover:decoration-obsidian">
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
