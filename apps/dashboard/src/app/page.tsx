import type { Metadata } from 'next';
import { LandingNav } from '@/components/landing/LandingNav';
import { BarraAviso, TiraMarcas, Hero, CasoFranja, Encuentran, Pestanas, Planes, Prueba, ParaQuien, Metodo, LaIdea, Todo, Cierre } from '@/components/site/Home';
import { HERO_FRASES, PLANES } from '@/lib/portada';
import { servicioIA } from '@/lib/servicioIA';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { HomeFooter } from '@/components/home/HomeFooter';
import { BandaEquipo } from '@/components/site/BandaEquipo';
import { JsonLd } from '@/components/seo/JsonLd';
import ossData from '../../data/oss/oss.json';
import nowData from '../../data/now/now.json';

/**
 * El título de la portada sale de su h1 (`HERO_FRASES`, la frase de Victor del 2-dic-2026): no se copia, se deriva.
 * Encargo del 2-dic-2026 («posicionarme profundamente en este header»): ≤ 58 caracteres, así que van las dos primeras
 * frases sin la coma ni la marca: «Implementamos inteligencia artificial en tu negocio» (51). La marca va en `siteName`
 * y en el JSON-LD. El h1 no cambia.
 */
const TITLE = `${HERO_FRASES[0]} ${HERO_FRASES[1].replace(/,$/, '')}`;
/**
 * 120–155 caracteres (141): la frase del encabezado, «en cualquier proceso y en cualquier industria», «empleados
 * digitales» y el precio de entrada, que sale de `PLANES`. Sin ciberseguridad aquí (encargo del 2-dic-2026).
 */
const DESC = `${TITLE}, en cualquier proceso y en cualquier industria: empleados digitales desde ${PLANES[0].precio}.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  openGraph: {
    title: TITLE,
    description: DESC,
    locale: 'es_US',
    alternateLocale: ['en_US', 'es_MX'],
    type: 'website',
    url: BASE,
    siteName: 'Omona',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC },
  alternates: {
    canonical: BASE,
    languages: {
      'es-US': BASE,
      'es-MX': BASE,
      'x-default': BASE,
    },
  },
};

/**
 * JSON-LD de la portada. La organización incluye areaServed US + MX y comparte
 * @id con victorgallo.com sin exponer razón social.
 */
const prs = (ossData as { prs: { title: string; url: string }[] }).prs;
const jsonLdGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    { ...ORG, description: ORG_DESC_ES },
    PERSON,
    // El servicio que nombra el h1, con los tres planes de `PLANES` (mismo `@id` en la página de servicio).
    servicioIA(),
    { '@type': 'WebSite', '@id': `${BASE}/#website`, name: 'Omona', url: BASE, inLanguage: 'es-US', publisher: { '@id': ORG_ID } },
    {
      '@type': 'WebPage',
      '@id': `${BASE}/#page`,
      name: TITLE,
      description: DESC,
      url: BASE,
      inLanguage: 'es-US',
      dateModified: (nowData as { updated: string }).updated,
      isPartOf: { '@id': `${BASE}/#website` },
      about: { '@id': PERSON['@id'] },
      primaryImageOfPage: { '@type': 'ImageObject', url: `${BASE}/victor/victor-gallo.jpg`, width: 824, height: 1024 },
      mainEntity: {
        '@type': 'ItemList',
        name: 'Pull requests de Victor Gallo a proyectos open source',
        itemListElement: prs.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: p.url })),
      },
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '#hero-description'] },
    },
  ],
};

/**
 * ══ LA PORTADA ══════════════════════════════════════════════════
 * v6, 27-nov-2026. Victor: «Replantea la landing de omona en base a lo aprendido
 * en mi base de conocimiento y el nuevo producto también de posicionamiento seo
 * geo chatgpt, claude, gemini». Lo aprendido («Poco texto, pero potente»): arriba
 * solo la idea; el detalle existe pero no estorba, detrás de «ver más».
 * Orden:
 *   1. héroe         en el orden del pitch (Hito 6, 30-nov-2026): tensión →
 *                    dato propio (593 portadas) → h1 de tres frases → zoom out
 *                    → un botón; a la derecha los tres productos plegados, con
 *                    agentes primero (el eje). El diagnóstico de dominio
 *                    (#diagnostico) vive dentro del «ver más» de #defensa.
 *   2. verificador   embudo / speed-to-lead del proceso comercial (#verificador)
 *   3. marcas        contribuyo a / construyo sobre (logos nominativos con evidencia)
 *   4. lo demás      cómo pienso, open source, notas, ahora y quién: una línea
 *                    cada uno, todo el contenido plegado en el HTML del servidor
 * La matriz «Sub héroe» y la ficha «Flujo comercial / Capas de defensa» viven
 * ahora dentro de los productos (v5 en el historial de git).
 */
export default function LandingPage() {
  return (
    <div className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={jsonLdGraph} />
      {/* Hito 9 (1-dic-2026): estructura de ClickFunnels. Aviso → menú con un botón → logos → banda del faro (header
          desde el 8-dic-2026) → hoja con el campo →
          pestañas «Tu …» → planes (2-dic-2026) → prueba → para quién → método → la idea → todo lo que ya funciona → cierre → pie. */}
      <BarraAviso />
      <LandingNav portada />
      {/* Espacio constante entre secciones de la portada: 72 px en celular, 112 px en escritorio. */}
      <main className="[--section-gap:72px] lg:[--section-gap:112px]">
        <TiraMarcas />
        {/* 12-dic-2026, Victor: «Coloca los 3 mejores productos en el header de Omona». El héroe (h1 «Implementamos
            inteligencia artificial…», el campo y los tres productos) vuelve a ser lo primero bajo los logos. La banda del
            faro («Te encuentran.», header del 8-dic) baja UN lugar, entera, con su titular en h2 sin cambiar cómo se ve. */}
        <Hero />
        {/* 3-dic-2026: la franja del caso SuperLeads, último renglón de la hoja. */}
        <CasoFranja />
        {/* La banda «Detrás de Omona» (12-dic-2026) sigue justo bajo el encabezado: ahora el héroe y su franja del caso. */}
        <BandaEquipo />
        <Encuentran />
        <Pestanas />
        <Planes />
        <Prueba />
        <ParaQuien />
        <Metodo />
        <LaIdea />
        <Todo />
        <Cierre />
      </main>
      <HomeFooter trasBanda />
    </div>
  );
}
