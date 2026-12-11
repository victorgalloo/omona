import type { Metadata } from 'next';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { JsonLd } from '@/components/seo/JsonLd';
import { BotonCopiar } from '@/components/site/BotonCopiar';
import { Wrap } from '@/components/site/Home';
import { AGENTES_URL, HERRAMIENTAS, MCP_URL, OPENAPI_URL, SERVER_CARD_URL, SKILL_URL } from '@/lib/agentes';
import { BASE, ORG_ID } from '@/lib/entidad';

/**
 * «Omona para agentes» (11-dic-2026): /agentes ↔ /en/agents, con hreflang recíproco. Cómo conectar el
 * servidor MCP de omona.tech a Claude, ChatGPT, Cursor o cualquier cliente, y qué contesta cada
 * herramienta. Estática, 0 llamadas al servirla. Sistema «Contraste»: blanco, tinta, líneas de 1 px.
 */
export type Lang = 'es' | 'en';
export const ES_PATH = '/agentes';
export const EN_PATH = '/en/agents';

const T = {
  es: {
    path: ES_PATH,
    title: 'Omona para agentes de IA: verificadores por MCP, gratis y sin llave',
    desc: 'Conecta Omona a Claude, ChatGPT o Cursor: tu agente pregunta si un dominio se puede suplantar, si su SPF sirve, cómo están sus cabeceras y si la IA puede leerlo. Solo datos públicos.',
    eyebrow: 'Para agentes de IA',
    h1: 'Antes de que tu agente confíe en un dominio, que le pregunte a Omona',
    tension:
      'Tu agente lee correos, revisa facturas y visita sitios. Antes de actuar puede preguntar, en un segundo, si alguien puede mandar correo falso a nombre de ese dominio, si su SPF funciona, cómo está configurado su sitio y si la IA lo puede leer.',
    promesa: 'Gratis, sin cuenta y sin llave. Código fijo (cero tokens de IA), solo datos públicos. Responde en español o en inglés.',
    herramientasH: 'Qué puede preguntar tu agente',
    respuestaH: 'Qué le contesta',
    respuesta:
      'Por omisión, una respuesta corta para decidir: veredicto (pass, warn o fail), hasta 3 hallazgos con su arreglo, qué hacer y la liga a la página que puede leer una persona. Con detail="full" llega el informe completo.',
    conectarH: 'Cómo conectarlo',
    url: 'Dirección del servidor MCP (Streamable HTTP, sin autenticación):',
    clientes: [
      ['Claude (claude.ai o la app)', 'Ajustes → Conectores → Agregar conector personalizado. Nombre: Omona. URL: la de arriba. Sin autenticación.', ''],
      ['Claude Code', 'En la terminal:', 'claude mcp add --transport http omona https://omona.tech/mcp'],
      ['ChatGPT', 'Ajustes → Apps y conectores → Ajustes avanzados → Modo de desarrollador → Crear. URL: la de arriba. Autenticación: ninguna.', ''],
      ['Cursor', 'En ~/.cursor/mcp.json (o .cursor/mcp.json del proyecto):', '{\n  "mcpServers": {\n    "omona": { "url": "https://omona.tech/mcp" }\n  }\n}'],
      ['Sin MCP (HTTP)', 'Cualquier programa puede llamar la API directo:', `curl -s -X POST ${BASE}/api/suplantacion -H 'Content-Type: application/json' -d '{"dominio":"empresa.mx","lang":"es"}'`],
    ],
    reglasH: 'Reglas',
    reglas: [
      'Solo datos públicos: DNS que lee cualquier servidor de correo y una carga normal de la portada. Nada de rutas ocultas, puertos, accesos ni pruebas de fallas.',
      'No revisa dominios de gobierno, educación ni internos.',
      'Hasta 20 consultas por minuto por IP en cada herramienta. No es para barrer listas.',
      'Contamos las llamadas (herramienta, cliente que se declara, resultado) sin IP, sin correo y sin el dominio completo, para saber qué piden los agentes y qué no supimos contestar.',
    ],
    docsH: 'Para quien programa',
    docs: [
      ['Ficha del servidor MCP', SERVER_CARD_URL],
      ['Descripción OpenAPI', OPENAPI_URL],
      ['Guía de uso para agentes (Agent Skill)', SKILL_URL],
      ['llms.txt', `${BASE}/llms.txt`],
    ],
    pagina: 'Página para personas',
  },
  en: {
    path: EN_PATH,
    title: 'Omona for AI agents: free MCP checkers, no key',
    desc: 'Connect Omona to Claude, ChatGPT or Cursor: your agent asks whether a domain can be spoofed, whether its SPF works, how its security headers look and whether AI can read it. Public data only.',
    eyebrow: 'For AI agents',
    h1: 'Before your agent trusts a domain, it can ask Omona',
    tension:
      'Your agent reads email, checks invoices and visits websites. Before it acts, it can ask in a second whether anyone can send forged mail in that domain’s name, whether its SPF works, how its site is configured and whether AI can read it.',
    promesa: 'Free, no account, no key. Fixed code (zero AI tokens), public data only. Answers in English or Spanish.',
    herramientasH: 'What your agent can ask',
    respuestaH: 'What it gets back',
    respuesta:
      'By default a short answer made to decide: a verdict (pass, warn or fail), up to 3 findings with their fix, the next step and a link to a page a person can read. With detail="full" it gets the whole report.',
    conectarH: 'How to connect it',
    url: 'MCP server address (Streamable HTTP, no authentication):',
    clientes: [
      ['Claude (claude.ai or the app)', 'Settings → Connectors → Add custom connector. Name: Omona. URL: the one above. No authentication.', ''],
      ['Claude Code', 'In the terminal:', 'claude mcp add --transport http omona https://omona.tech/mcp'],
      ['ChatGPT', 'Settings → Apps & Connectors → Advanced settings → Developer mode → Create. URL: the one above. Authentication: none.', ''],
      ['Cursor', 'In ~/.cursor/mcp.json (or the project’s .cursor/mcp.json):', '{\n  "mcpServers": {\n    "omona": { "url": "https://omona.tech/mcp" }\n  }\n}'],
      ['Without MCP (HTTP)', 'Any program can call the API directly:', `curl -s -X POST ${BASE}/api/suplantacion -H 'Content-Type: application/json' -d '{"domain":"example.com","lang":"en"}'`],
    ],
    reglasH: 'Rules',
    reglas: [
      'Public data only: DNS records every mail server reads and one ordinary homepage load. No hidden paths, ports, logins or tests of flaws.',
      'Government, education and internal domains are not checked.',
      'Up to 20 calls per minute per IP for each tool. Not for sweeping lists.',
      'We count calls (tool, declared client, result) without IPs, emails or full domain names, to learn what agents ask for and what we could not answer.',
    ],
    docsH: 'For developers',
    docs: [
      ['MCP server card', SERVER_CARD_URL],
      ['OpenAPI description', OPENAPI_URL],
      ['Usage guide for agents (Agent Skill)', SKILL_URL],
      ['llms.txt', `${BASE}/llms.txt`],
    ],
    pagina: 'Page for people',
  },
} as const;

export function agentesMetadata(lang: Lang): Metadata {
  const t = T[lang];
  const url = `${BASE}${t.path}`;
  return {
    title: { absolute: t.title },
    description: t.desc,
    alternates: {
      canonical: url,
      languages: {
        'es-MX': `${BASE}${ES_PATH}`,
        'es-US': `${BASE}${ES_PATH}`,
        'en-US': `${BASE}${EN_PATH}`,
        en: `${BASE}${EN_PATH}`,
        'x-default': `${BASE}${ES_PATH}`,
      },
    },
    openGraph: { title: t.title, description: t.desc, url, type: 'website', siteName: 'Omona', locale: lang === 'es' ? 'es_MX' : 'en_US' },
    twitter: { card: 'summary_large_image', title: t.title, description: t.desc },
  };
}

const h2Cls = 'max-w-[24em] text-balance text-titular text-obsidian';
const seccionCls = 'pb-[var(--section-gap)]';
const preCls = 'mt-3 overflow-x-auto whitespace-pre border border-obsidian bg-paper p-4 font-mono text-[14px] leading-[1.5] text-obsidian';

export function AgentesPage({ lang }: { lang: Lang }) {
  const t = T[lang];
  const en = lang === 'en';
  const url = `${BASE}${t.path}`;
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: t.title,
        description: t.desc,
        inLanguage: en ? 'en-US' : 'es-MX',
        isPartOf: { '@id': `${BASE}/#website` },
        publisher: { '@id': ORG_ID },
      },
      {
        '@type': 'WebAPI',
        '@id': `${BASE}/mcp#api`,
        name: 'Omona free checkers (MCP)',
        description: t.desc,
        url: AGENTES_URL[lang],
        documentation: SKILL_URL,
        provider: { '@id': ORG_ID },
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      },
    ],
  };
  return (
    <div lang={en ? 'en-US' : 'es-MX'} className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={graph} />
      <LandingNav lang={en ? 'en' : undefined} />
      <main className="[--section-gap:72px] lg:[--section-gap:112px]">
        <header className="pb-[var(--section-gap)] pt-12 sm:pt-20">
          <Wrap>
            <p className="mono-label text-obsidian">{t.eyebrow}</p>
            <h1 className="mt-4 max-w-[22ch] text-balance text-heading-lg text-obsidian">{t.h1}</h1>
            <p className="mt-5 max-w-[46em] text-pretty text-sub font-medium text-obsidian">{t.tension}</p>
            <p className="mt-6 max-w-[46em] border-l border-obsidian pl-4 text-pretty text-body text-obsidian">{t.promesa}</p>
            <p className="mt-8 text-body font-medium text-obsidian">{t.url}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <code id="mcp-url" className="border border-obsidian px-4 py-2 font-mono text-[16px] text-obsidian">
                {MCP_URL}
              </code>
              <BotonCopiar texto={MCP_URL} para="mcp-url" lang={lang} />
            </div>
          </Wrap>
        </header>

        <section className={seccionCls} aria-labelledby="herramientas">
          <Wrap>
            <h2 id="herramientas" className={h2Cls}>
              {t.herramientasH}
            </h2>
            <ul className="mt-8 grid gap-0 border-t border-obsidian">
              {HERRAMIENTAS.map((h) => (
                <li key={h.nombre} className="border-b border-obsidian py-5">
                  <p className="font-mono text-[15px] text-obsidian">{h.nombre}</p>
                  <p className="mt-1 text-titular-chico font-semibold text-obsidian">{h.titulo}</p>
                  <p className="mt-2 max-w-[52em] text-pretty text-body text-obsidian">{en ? h.descripcion : h.descripcionEs}</p>
                  <p className="mt-2 text-body">
                    <a className="liga" href={h.pagina[lang]}>
                      {t.pagina}
                    </a>
                  </p>
                </li>
              ))}
            </ul>
            <h3 className="mt-12 text-titular-chico font-semibold text-obsidian">{t.respuestaH}</h3>
            <p className="mt-3 max-w-[46em] text-pretty text-body text-obsidian">{t.respuesta}</p>
          </Wrap>
        </section>

        <section className={seccionCls} aria-labelledby="conectar">
          <Wrap>
            <h2 id="conectar" className={h2Cls}>
              {t.conectarH}
            </h2>
            <div className="mt-8 grid gap-10">
              {t.clientes.map(([nombre, paso, bloque], i) => (
                <div key={nombre}>
                  <h3 className="text-titular-chico font-semibold text-obsidian">{nombre}</h3>
                  <p className="mt-2 max-w-[46em] text-pretty text-body text-obsidian">{paso}</p>
                  {bloque ? (
                    <div className="mt-1 flex flex-col items-start gap-2">
                      <pre id={`bloque-${i}`} className={preCls}>
                        {bloque}
                      </pre>
                      <BotonCopiar texto={bloque} para={`bloque-${i}`} lang={lang} />
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </Wrap>
        </section>

        <section className={seccionCls} aria-labelledby="reglas">
          <Wrap>
            <h2 id="reglas" className={h2Cls}>
              {t.reglasH}
            </h2>
            <ul className="mt-6 max-w-[46em] list-disc space-y-3 pl-5 text-body text-obsidian">
              {t.reglas.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <h3 className="mt-12 text-titular-chico font-semibold text-obsidian">{t.docsH}</h3>
            <ul className="mt-4 space-y-2 text-body">
              {t.docs.map(([nombre, href]) => (
                <li key={href}>
                  <a className="liga" href={href}>
                    {nombre}
                  </a>
                </li>
              ))}
            </ul>
          </Wrap>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}
