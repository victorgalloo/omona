import { CorreoTexto } from './CorreoTexto';
import { CORREO_CORRECCIONES } from '@/lib/datosMx';
import type { Metadata } from 'next';
import { LandingNav } from '@/components/landing/LandingNav';
import { HomeFooter } from '@/components/home/HomeFooter';
import { BASE } from '@/lib/entidad';
import { Wrap } from './Home';

const es = '/plantas-volkswagen-silao-puebla';
const en = '/en/volkswagen-plants-silao-puebla';
const mexico = 'https://www.volkswagen-newsroom.com/en/volkswagen-de-mexico-4070';
const beetle = 'https://www.volkswagen-newsroom.com/en/beetle-kaefer-16001600i-19702003-19603';
const texts = {
  es: {
    path: es, hub: '/datos', other: en, switchTo: 'English',
    title: 'Volkswagen: aperturas en Silao y Puebla',
    description: 'Volkswagen abrió la planta de motores de Silao en enero de 2013. En Puebla, la apertura de enero de 2025 fue un taller de pintura. Fuentes y fechas.',
    question: '¿Qué abrió Volkswagen en Silao y en Puebla?',
    answer: 'En enero de 2013, Volkswagen abrió una planta de motores en Silao, Guanajuato. En enero de 2025 abrió un taller de pintura 100% eléctrico dentro de su planta de Puebla. Si buscas nuevas fábricas en México, de esas dos aperturas solo cuenta la de Silao.',
    events: [
      ['1967', 'Puebla · Fabricación del Sedán', 'Volkswagen ya fabricaba el Sedán, conocido como Vocho, en Puebla desde 1967. Esa fecha corresponde al modelo. Sirve para comprobar que la fábrica ya existía, no para fechar su inauguración.'],
      ['2013-01', 'Silao · Planta de motores', 'Enero de 2013. Volkswagen sitúa la apertura y el inicio de operaciones en el mismo mes. La ficha no indica el día ni permite afirmar que ambos hechos ocurrieron el mismo día.'],
      ['2025-01', 'Puebla · Taller de pintura', 'Enero de 2025. La planta de Puebla abrió un taller de pintura eléctrico. Cambió una etapa de la fabricación dentro del mismo complejo. No se suma otra planta.'],
    ],
    how: '¿Cómo comprobar el recuento?',
    method: 'En la ficha de Volkswagen de México, busca “Silao” y “paint shop”. Anota qué se abrió, dónde y en qué mes. En la historia del Sedán busca “1967” y “Puebla”. Cuenta una planta cuando Volkswagen confirma que abrió la fábrica o que empezó a operar. No cuentes dos veces el mismo sitio por esas dos expresiones. Un anuncio de inversión o el comienzo de una obra no bastan.',
    limits: 'Comparamos solo estos dos casos. Las dos fuentes son de Volkswagen. La ficha tiene cifras a febrero de 2026, no es una lista de aperturas de ese mes. No comprobamos quién ocupa hoy cada inmueble.',
    checked: 'Revisión: 16 de diciembre de 2026', corrections: 'Para corregir una fecha, indica la planta, el dato y la fuente y escribe a', contact: 'Avisos y correcciones',
  },
  en: {
    path: en, hub: '/en/data', other: es, switchTo: 'Español',
    title: 'Volkswagen openings in Silao and Puebla',
    description: 'Volkswagen opened an engine plant in Silao in January 2013. The January 2025 opening in Puebla was a paint shop at an existing factory. Dates and sources.',
    question: 'What did Volkswagen open in Silao and Puebla?',
    answer: 'Volkswagen opened an engine plant in Silao, Guanajuato, in January 2013. In January 2025 it opened a 100% electric paint shop inside its Puebla plant. If you are counting new factories in Mexico, only Silao qualifies out of these two openings.',
    events: [
      ['1967', 'Puebla · Beetle production', 'Volkswagen built the Beetle in Puebla starting in 1967. That date refers to the model. It shows the factory already existed, but does not establish its inauguration date.'],
      ['2013-01', 'Silao · Engine plant', 'January 2013. Volkswagen places the opening and the start of operations in the same month. The profile gives no exact day and does not establish that both happened on the same day.'],
      ['2025-01', 'Puebla · Paint shop', 'January 2025. The Puebla plant opened an electric paint shop. That changed one stage of production at the existing complex. It did not add a separate plant.'],
    ],
    how: 'How can you check the count?',
    method: 'Search the Volkswagen de México profile for “Silao” and “paint shop”. Record what opened, where and in which month. Check “1967” and “Puebla” in the Beetle history. Count a plant when Volkswagen confirms the factory opened or started operating. Count the site once even if both statements appear. An investment announcement or groundbreaking alone does not qualify.',
    limits: 'This comparison covers only these two cases. Both sources are from Volkswagen. The profile reports figures as of February 2026, not openings that month. We did not verify current occupancy.',
    checked: 'Reviewed December 16, 2026', corrections: 'To correct a date, include the plant, the fact and the source and email', contact: 'Notices and corrections (Spanish)',
  },
};
type Lang = keyof typeof texts;
export function metadataVW(lang: Lang): Metadata {
  const { title, description, path } = texts[lang];
  return { title, description, alternates: { canonical: BASE + path, languages: {
    'es-MX': BASE + es, 'es-US': BASE + es, 'en-US': BASE + en, 'x-default': BASE + es,
  } }, openGraph: { type: 'article', title, description, url: BASE + path, locale: lang === 'es' ? 'es_MX' : 'en_US' } };
}
export function AperturasVW({ lang }: { lang: Lang }) {
  const t = texts[lang];
  const article = {
    '@context': 'https://schema.org', '@type': 'Article', headline: t.question, inLanguage: lang,
    mainEntityOfPage: BASE + t.path, datePublished: '2026-12-16', author: { '@type': 'Organization', name: 'Omona' },
    citation: [beetle, mexico], description: t.answer,
    articleBody: [t.answer, ...t.events.map(([date, name, body], i) => `${date} · ${name}. ${body} ${i === 0 ? beetle : mexico}`), t.method, t.limits, t.checked, BASE + '/datos/avisos'].join('\n'),
  };
  return <div className="md min-h-screen">
    <LandingNav lang={lang} />
    <main lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article).replace(/</g, '\\u003c') }} />
      <Wrap>
        <article className="mx-auto max-w-[70ch] py-12 text-lg leading-relaxed">
          <p><a className="liga" href={t.hub}>{lang === 'es' ? 'Datos de México' : 'Mexico business data'}</a> · <a className="liga" href={t.other}>{t.switchTo}</a></p>
          <h1 className="my-6 text-balance text-[length:clamp(36px,5vw,64px)] !leading-[1.1]">{t.question}</h1>
          <p className="mb-8 text-xl">{t.answer}</p>
          <table className="mb-8 w-full text-left text-base">
            <caption className="pb-2 text-left font-semibold">{lang === 'es' ? 'Nuevas fábricas en estos dos casos' : 'New factories in these two cases'}</caption>
            <tbody>
              <tr className="border-t border-hair"><th scope="row" className="py-2">Silao · 2013</th><td>{lang === 'es' ? 'Motores' : 'Engines'}</td><td>1</td></tr>
              <tr className="border-t border-hair"><th scope="row" className="py-2">Puebla · 2025</th><td>{lang === 'es' ? 'Pintura' : 'Paint'}</td><td>0</td></tr>
            </tbody>
          </table>
          {t.events.map(([date, name, body], i) => <section className="border-t border-hair py-6" key={date} id={`vw-${date}`}>
            <time dateTime={date} className="tabular-nums">{date}</time>
            <h2 className="my-2 text-2xl">{name}</h2>
            <p>{body}</p>
            <a className="liga" href={i === 0 ? beetle : mexico}>Volkswagen Newsroom · {i === 0 ? 'Beetle' : 'Volkswagen de México'}</a>
          </section>)}
          <section className="space-y-4 border-t border-hair pt-6">
            <h2 className="text-2xl">{t.how}</h2><p>{t.method}</p><p>{t.limits}</p>
            <p>{t.checked} · Omona</p><p>{t.corrections} <CorreoTexto correo={CORREO_CORRECCIONES} />. <a className="liga" href="/datos/avisos">{t.contact}</a></p>
          </section>
        </article>
      </Wrap>
    </main>
    <HomeFooter />
  </div>;
}