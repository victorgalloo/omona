/**
 * La entidad: Omona (organización) y Victor Gallo (persona, cofundador).
 *
 * Este archivo declara SOLO la organización y la persona: sin ofertas ni precios aquí.
 * Desde el 2-dic-2026 el servicio y sus planes (USD 250 / 500 / 1,000 al mes) se declaran
 * aparte, en `lib/servicioIA.ts`, con `provider` = `ORG_ID`. (El 22-nov-2026 Omona era solo
 * el laboratorio open source de Victor y no llevaba servicios; eso ya no aplica.)
 *
 * Los `@id` son los mismos que usa victorgallo.com (`https://victorgallo.com/#victor`),
 * así los buscadores y los motores generativos unen las dos páginas como una
 * sola persona sin que ninguna de las dos lo grite. Si cambias redes o cargo,
 * cámbialo también en ~/victorgallo-com (inicio.py) — skill `omona-tech`.
 *
 * Regla: Victor es cofundador de Omona (con el Ing. Juan José Cardona), NUNCA de SuperLeads (ahí es «Experto en procesos
 * comerciales educativos + IA», Account Executive; el fundador es Ricardo López Reyero).
 * v2 (22-nov-2026): jobTitle/worksFor iguales a los de victorgallo.com (mismo @id), más
 * knowsAbout, image y sameAs completos para motores de IA. Textos de Victor: lib/perfil.ts.
 */
import { CARGO_SL, FOTO_JPG, KNOWS_ABOUT, REDES } from './perfil';

export const BASE = 'https://omona.tech';
export const ORG_ID = `${BASE}/#org`;
export const PERSON_ID = 'https://victorgallo.com/#victor';

// La MISMA lista que publica victorgallo.com (build.py: REDES + GITHUB_PAGES + AWS_BUILDER) más el propio
// victorgallo.com. Dos listas distintas para el mismo @id le restan certeza a quien une la entidad:
// si agregas o quitas un perfil, hazlo en los dos sitios.
export const PERSON_SAME_AS = [
  REDES.web,
  REDES.linkedin,
  'https://open.spotify.com/show/60qzhpDBnYBmHSvoOHZEcJ',
  'https://medium.com/@victor_76481',
  'https://www.tiktok.com/@victor.gallo842',
  REDES.x,
  'https://www.facebook.com/VictorGallogbm',
  'https://www.facebook.com/profile.php?id=61596452925767',
  REDES.github,
  'https://victorgalloo.github.io/',
  REDES.builder,
  'https://dev.to/victorgallomx',
];

export const PERSON_REF = { '@id': PERSON_ID };

export const PERSON = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'Victor Gallo',
  alternateName: 'Víctor Alejandro Jiménez Gallo',
  url: 'https://victorgallo.com',
  sameAs: PERSON_SAME_AS,
  image: FOTO_JPG,
  jobTitle: CARGO_SL,
  worksFor: { '@type': 'Organization', '@id': 'https://superleads.mx/#org', name: 'SuperLeads', url: 'https://superleads.mx' },
  // La relación con Omona va del lado de la organización (`founder`).
  homeLocation: { '@type': 'Place', name: 'León, Guanajuato, México' },
  nationality: { '@type': 'Country', name: 'México' },
  knowsLanguage: ['es', 'en'],
  knowsAbout: KNOWS_ABOUT,
};

export const ORG = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Omona',
  url: BASE,
  logo: `${BASE}/logo-mark.png`,
  description:
    'AI agents that run the commercial process of Hispanic-owned businesses in the United States, in Spanish and English: getting found on Google and AI assistants, first response in under 60 seconds, follow-up and human handoff with deterministic guardrails. Also defensive cybersecurity (BEC/wire fraud, FTC Safeguards) and open-source engineering.',
  // Corrida 9 (Victor, 12-dic-2026 18:54 y 19:10: «Si co fundadores»): los dos son cofundadores de Omona. `founder`
  // (no `founders`, que schema.org da por reemplazada) con los dos. Sin más datos que los publicados.
  founder: [
    PERSON_REF,
    { '@type': 'Person', name: 'Juan José Cardona', honorificPrefix: 'Ing.', jobTitle: 'Co-founder of Omona', knowsAbout: ['Databricks', 'Data and artificial intelligence'] },
  ],
  areaServed: [
    { '@type': 'Country', name: 'United States', identifier: 'US' },
    { '@type': 'Country', name: 'Mexico', identifier: 'MX' },
  ],
  knowsLanguage: ['es-US', 'en-US', 'es-MX'],
  address: { '@type': 'PostalAddress', addressLocality: 'León', addressRegion: 'Guanajuato', addressCountry: 'MX' },
  email: 'victor@omona.tech',
};

/**
 * Desde el 12-dic-2026 (portada de ciberseguridad) empieza por la ciberseguridad para negocios (revisión defensiva);
 * después, lo demás que ya decía, con las mismas palabras.
 */
export const ORG_DESC_ES =
  'Ciberseguridad para negocios (revisión defensiva: fraude ACH/BEC, FTC Safeguards Rule), operada como persona moral formalmente establecida en México. Además, agentes de IA que operan el proceso comercial de negocios latinos en Estados Unidos, en español e inglés: posicionamiento en Google y asistentes de IA, primera respuesta en menos de 60 segundos, seguimiento y traspaso a humano con candados en código, y contribuciones verificables a código abierto.';

export const AUTOR = {
  nombre: 'Victor Gallo',
  url: 'https://victorgallo.com',
  github: 'https://github.com/victorgalloo',
  linkedin: 'https://www.linkedin.com/in/victorgalloo/',
  bio: 'Construye agentes de IA sobre Amazon Bedrock y aporta a Hermes Agent (Nous Research) y a Strands Agents (AWS). Omona es su laboratorio open source. León, Gto.',
  bioEn: 'Builds AI agents on Amazon Bedrock and contributes to Hermes Agent (Nous Research) and Strands Agents (AWS). Omona is his open-source lab. León, Mexico.',
  /** Bajo cada guía del blog, para dueños de negocio. `bio` sigue en /open-source, que la gerencia de copy no toca. */
  bioGuias: 'Cofundador de Omona, empresa que ofrece simulacros de hackeo con permiso del dueño. Vive en León, Guanajuato. Arma programas con inteligencia artificial que hacen solos una tarea y publica gratis parte de su código.',
  bioGuiasEn: 'Co-founder of Omona. When a business owner asks, Omona tries to break into their website or app and shows how to fix what it finds. Victor also builds AI tools that do one job on their own. Lives in León, Mexico.',
};
