import { MesaEmpresas } from '@/components/site/MesaEmpresas';
import muestra from '../../edge/muestra.json';
import type { Metadata } from 'next';
import { ConsultaMexico } from '@/components/site/ConsultaMexico';
import { LandingNav } from '@/components/landing/LandingNav';
import { TiraMarcas, Heroe, Cifras, Operamos, Cierre, Profundo } from '@/components/site/Home';
import { PORTADA_DESC, PORTADA_TITLE } from '@/lib/portada';
import { servicioIA } from '@/lib/servicioIA';
import { BASE, ORG, ORG_DESC_ES, ORG_ID, PERSON } from '@/lib/entidad';
import { HomeFooter } from '@/components/home/HomeFooter';
import { BandaEquipo } from '@/components/site/BandaEquipo';
import { Pasos } from '@/components/site/Pasos';
import { JsonLd } from '@/components/seo/JsonLd';
import ossData from '../../data/oss/oss.json';
import nowData from '../../data/now/now.json';

/**
 * Título y descripción de la portada de ciberseguridad (12-dic-2026): los literales de `.encargo/textos.md`, como
 * constantes en lib/portada.ts. La marca va en `siteName` y en el JSON-LD.
 */
const TITLE = PORTADA_TITLE;
const DESC = PORTADA_DESC;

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
 * JSON-LD de la portada. La organización incluye areaServed US + MX y comparte @id con victorgallo.com sin exponer
 * razón social. Dos servicios: la revisión defensiva de seguridad (sin Offer: no hay precio
 * nuevo) y el de implementación de IA con sus planes (`servicioIA()`, mismo `@id` que su página de servicio).
 */
const prs = (ossData as { prs: { title: string; url: string }[] }).prs;
const jsonLdGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    { ...ORG, description: ORG_DESC_ES },
    PERSON,
    {
      '@type': 'Service',
      '@id': `${BASE}/seguridad#servicio`,
      name: 'Revisión defensiva de seguridad',
      serviceType: 'Revisión defensiva de seguridad',
      provider: { '@id': ORG_ID },
      areaServed: [
        { '@type': 'Country', name: 'United States', identifier: 'US' },
        { '@type': 'Country', name: 'Mexico', identifier: 'MX' },
      ],
      url: `${BASE}/seguridad`,
      inLanguage: 'es-US',
    },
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
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '#alcance-mx'] },
    },
  ],
};

/**
 * ══ LA PORTADA ══════════════════════════════════════════════════
 * v10, 12-dic-2026 (sistema «Trama»). Victor: «Necesito el giro a ciberseguridad Pepe y yo de protagonistas junto con
 * las credenciales» · «Quita el branding actual y migrarlo a esto nuevo». Orden (cada sección con `data-seccion`):
 *   menú →
 *   a. heroe          (corrida 7) banda negra: h2 tras el buscador, la videollamada gratis y el David
 *                     en partículas (GATHER) de arte principal; al pie, la franja «protagonistas» (`EquipoFranja`):
 *                     Victor y Pepe con retrato, mismo tamaño
 *   c. credenciales   la ficha de Victor, sus credenciales, de dónde viene el equipo y lo ya probado (lavanda)
 *      marcas         la tira de logos con su aviso, aparte, en papel
 *      profundo       (corrida 6) «Empleados digitales que llegan tan profundo como tú quieras.» con el iceberg, a
 *                     sangre: cielo blanco, mar negro; en el mar, «Lo que ya operamos» (#operamos) y botón a #todo
 *   d. pasos          (corrida 12) cuatro carteles de la oferta para startups, la prueba y el verificador gratis
 *                     (#pasos, #verificador)
 *   e. cifras         por qué ahora, en noche
 *   f. operamos       (sin encabezado: vive en el mar del iceberg) planes (#planes), todo lo que ya funciona (#todo),
 *                     el investigador (#investigar) y el plegado
 *                     «Cómo trabajan, paso a paso» con la portada anterior (caso, faro, pestañas, prueba, para quién,
 *                     método y la idea)
 *   g. cierre         el lema en la banda eléctrica y un botón al campo
 *   → pie
 * (El héroe de IA, `Hero()`, y los tres productos `HeroProductos` siguen en el repo; ya no se montan aquí.)
 */
export default function LandingPage() {
  return (
    <div className="md min-h-screen bg-paper text-obsidian">
      <JsonLd data={jsonLdGraph} />
      {/* La autorización en línea y su enlace corresponden al paso 2, no a la primera visita. */}
      <LandingNav portada />
      {/* Espacio constante entre secciones de la portada: 72 px en celular, 112 px en escritorio. Entre dos secciones del
          mismo fondo, la de abajo pone la separación entera; donde cambia el fondo, cada lado pone la mitad
          (`calc(var(--section-gap)/2)`): el contenido de una sección queda siempre a una separación del de la otra. */}
      <main className="[--section-gap:72px] lg:[--section-gap:112px]">
        {process.env.NEXT_PUBLIC_READ_ONLY === '1' ? <MesaEmpresas muestra={muestra}><ConsultaMexico /></MesaEmpresas> : <ConsultaMexico />}
        <Heroe />
        <BandaEquipo />
        <TiraMarcas aviso />
        <Profundo />
        <Pasos verificador="verificador" />
        <Cifras />
        <Operamos />
        <Cierre />
      </main>
      <HomeFooter trasBanda />
    </div>
  );
}
