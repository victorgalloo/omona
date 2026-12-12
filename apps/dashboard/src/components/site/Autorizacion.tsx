/**
 * /seguridad/autorizacion y /en/security/authorization: el cliente autoriza en línea una revisión defensiva profunda
 * (firma con su nombre + confirmación por correo + prueba del dominio). Encargo 12-dic-2026 (autorizacion-firma-1212).
 * Lo que dice esta página tiene que cuadrar con ~/.hermes/omona/seguridad/autorizacion-firma-1212/alcance-profundo.md
 * y con lo declarado a Anthropic (~/.hermes/personal/cvp/). Sin precios ni plazos nuevos.
 */
import Link from 'next/link';
import type { Metadata } from 'next';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { Wrap, Eyebrow } from './Home';
import { BASE, ORG, ORG_ID } from '@/lib/entidad';
import { SISTEMAS_AUTORIZABLES, TEXTO_AUTORIZACION, TEXTO_AUTORIZACION_SHA, VERSION_AUTORIZACION } from '@/lib/autorizacionDatos';
import { TA, TC, type LangAut } from './autorizacionTextos';
import { FormularioAutorizacion } from './FormularioAutorizacion';
import { ConfirmarAutorizacion } from './ConfirmarAutorizacion';

export function autorizacionMetadata(lang: LangAut): Metadata {
  const t = TA[lang];
  return {
    title: t.title,
    description: t.desc,
    alternates: {
      canonical: `${BASE}${t.path}`,
      languages: {
        'es-US': `${BASE}/seguridad/autorizacion`,
        'es-MX': `${BASE}/seguridad/autorizacion`,
        'en-US': `${BASE}/en/security/authorization`,
        en: `${BASE}/en/security/authorization`,
        'x-default': `${BASE}/seguridad/autorizacion`,
      },
    },
    openGraph: { title: t.title, description: t.desc, url: `${BASE}${t.path}`, type: 'website', siteName: 'Omona', locale: lang === 'es' ? 'es_MX' : 'en_US' },
    twitter: { card: 'summary_large_image', title: t.title, description: t.desc },
  };
}

export function confirmarMetadata(lang: LangAut): Metadata {
  return { title: TC[lang].title, robots: { index: false, follow: false }, alternates: { canonical: `${BASE}${TC[lang].path}` } };
}

function Lista({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-3 grid gap-2">
      {items.map((x) => (
        <li key={x} className="flex gap-3 text-base leading-[1.5] text-charcoal">
          <span aria-hidden className="text-obsidian">·</span>
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

export function AutorizacionPage({ lang }: { lang: LangAut }) {
  const t = TA[lang];
  const url = `${BASE}${t.path}`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [{ '@type': 'WebPage', '@id': `${url}#page`, name: t.title, description: t.desc, url, inLanguage: lang === 'es' ? 'es-MX' : 'en-US', publisher: { '@id': ORG_ID } }, ORG],
  };
  const capa = (c: 'A' | 'B') => SISTEMAS_AUTORIZABLES.filter((s) => s.capa === c);
  return (
    <div lang={lang === 'es' ? 'es-MX' : 'en-US'} className="md min-h-screen bg-paper text-obsidian">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <LandingNav lang={lang} />
      <main>
        <header className="pb-8 pt-16 sm:pt-24">
          <Wrap>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <Eyebrow>{t.eyebrow}</Eyebrow>
              <Link href={t.other.href} hrefLang={lang === 'es' ? 'en-US' : 'es-MX'} className="mono-label text-charcoal hover:text-obsidian">
                {t.other.label} →
              </Link>
            </div>
            <h1 className="text-heading-lg max-w-[24ch] text-balance text-obsidian">{t.h1}</h1>
            <p className="mt-6 max-w-[60ch] text-sub leading-[1.38] text-charcoal">{t.sub}</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <a href="#firma" className="btn-fill">{t.formH} ↓</a>
              <Link href={lang === 'es' ? '/seguridad' : '/en/security'} className="liga self-center">{t.back}</Link>
            </div>
          </Wrap>
        </header>

        <section className="py-8 sm:py-12" aria-labelledby="profunda">
          <Wrap>
            <h2 id="profunda" className="text-heading text-obsidian">{t.profH}</h2>
            <p className="mt-2 max-w-[62ch] text-body leading-[1.55] text-charcoal">{t.profP}</p>
            <div className="mt-6 grid gap-8 lg:grid-cols-2">
              {(['A', 'B'] as const).map((c) => (
                <div key={c} className="border-t border-hair pt-4">
                  <h3 className="text-sub font-semibold text-obsidian">{c === 'A' ? t.capaA : t.capaB}</h3>
                  <p className="mt-2 text-base leading-[1.5] text-charcoal">{c === 'A' ? t.capaAP : t.capaBP}</p>
                  <ul className="mt-3 grid gap-2">
                    {capa(c).map((s) => (
                      <li key={s.id} className="grid grid-cols-[3ch_minmax(0,1fr)] gap-3 text-base leading-[1.5] text-charcoal">
                        <span className="font-mono text-obsidian">{s.id}</span>
                        <span>{s[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-8 grid gap-8 lg:grid-cols-3">
              <div className="border-t border-hair pt-4">
                <h3 className="text-sub font-semibold text-obsidian">{t.nuncaH}</h3>
                <Lista items={t.nunca} />
              </div>
              <div className="border-t border-hair pt-4">
                <h3 className="text-sub font-semibold text-obsidian">{t.pruebaH}</h3>
                <Lista items={t.prueba} />
              </div>
              <div className="border-t border-hair pt-4">
                <h3 className="text-sub font-semibold text-obsidian">{t.huellaH}</h3>
                <Lista items={t.huella} />
              </div>
            </div>
          </Wrap>
        </section>

        <section className="py-8 sm:py-12" aria-labelledby="texto">
          <Wrap>
            <h2 id="texto" className="text-heading text-obsidian">{t.textoH}</h2>
            <p className="mt-2 text-base text-charcoal">{t.textoP}</p>
            <pre className="ring-card mt-4 max-h-[70vh] max-w-[80ch] overflow-auto whitespace-pre-wrap px-5 py-5 font-sans text-base leading-[1.55] text-obsidian [overflow-wrap:anywhere] sm:px-6" data-texto-version={`${VERSION_AUTORIZACION}-${lang}`} tabIndex={0}>
              {TEXTO_AUTORIZACION[lang]}
            </pre>
            <p className="mt-3 text-base text-charcoal">
              {t.textoSha} · <span className="whitespace-nowrap">{VERSION_AUTORIZACION}-{lang}</span>
            </p>
            <p className="mt-1 max-w-[80ch] font-mono text-base text-obsidian [overflow-wrap:anywhere]">{TEXTO_AUTORIZACION_SHA[lang]}</p>
          </Wrap>
        </section>

        <section id="firma" className="scroll-mt-24 py-8 sm:py-12" aria-labelledby="firma-h">
          <Wrap>
            <h2 id="firma-h" className="text-heading text-obsidian">{t.formH}</h2>
            <p className="mb-5 mt-2 max-w-[62ch] text-base leading-[1.5] text-charcoal">{t.formP}</p>
            <FormularioAutorizacion lang={lang} />
            <p className="mt-4 text-base text-charcoal">
              <Link href="/privacidad#autorizaciones" className="liga">{t.privacidad} →</Link>
            </p>
          </Wrap>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

export function ConfirmarPage({ lang }: { lang: LangAut }) {
  const t = TC[lang];
  return (
    <div lang={lang === 'es' ? 'es-MX' : 'en-US'} className="md min-h-screen bg-paper text-obsidian">
      <LandingNav lang={lang} />
      <main className="pb-16 pt-16 sm:pt-24">
        <Wrap>
          <Eyebrow>{TA[lang].eyebrow}</Eyebrow>
          <h1 className="text-heading-lg mb-8 max-w-[24ch] text-balance text-obsidian">{t.h1}</h1>
          <div className="max-w-[860px]">
            <ConfirmarAutorizacion lang={lang} />
          </div>
        </Wrap>
      </main>
      <HomeFooter />
    </div>
  );
}
