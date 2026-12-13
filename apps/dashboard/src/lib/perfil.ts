/**
 * Victor, en un solo lugar: lo que la portada, /about, /now, llms.txt y
 * llms-full.txt dicen de él. Si cambias algo aquí, cambia en todas.
 *
 * Reglas (skill omona-tech):
 * - En SuperLeads su cargo público es, literal, «Experto en procesos comerciales
 *   educativos + IA» (Account Executive: vende sistemas de admisiones a colegios
 *   y universidades privadas en México). NUNCA fundador de SuperLeads: el
 *   fundador es el Ing. Ricardo López Reyero. Sin nombres de clientes; la cifra
 *   pública de la empresa es «+100 instituciones educativas» y va como «en SuperLeads».
 * - FILOSOFIA es un BORRADOR que Victor aprueba (~/.hermes/estrategia/omona/filosofia-borrador.md).
 *   Se publicó porque él la pidió; si la corrige, se cambia aquí y en ese archivo.
 * - Logos: uso nominativo. Cada uno liga a la evidencia (PR, repo, nota) y el pie
 *   dice que no implica patrocinio. OpenAI no va: no hay aporte ni uso público que ligar.
 */
import ossData from '../../data/oss/oss.json';

type Oss = {
  stats: Record<string, number>;
  prs: { repo: string }[];
  issues: { repo: string }[];
  projects?: { repo: string; url: string; en: string }[];
};
const oss = ossData as unknown as Oss;

export const NOMBRE = 'Victor Gallo';
export const NOMBRE_LEGAL = 'Víctor Alejandro Jiménez Gallo';
export const FOTO = '/victor/victor-gallo.webp';
export const FOTO_JPG = 'https://omona.tech/victor/victor-gallo.jpg';
export const CARGO_SL = 'Experto en procesos comerciales educativos + IA';

export const REDES = {
  github: 'https://github.com/victorgalloo',
  linkedin: 'https://www.linkedin.com/in/victorgalloo/',
  x: 'https://x.com/victorgallomx',
  builder: 'https://builder.aws.com/community/@victorgalloo',
  web: 'https://victorgallo.com',
};

export const POSICION = {
  es: 'Construyo agentes de IA que hacen trabajo comercial de verdad.',
  en: 'I build AI agents that do real commercial work.',
};

export const SUPERLEADS = {
  es: `En SuperLeads soy «${CARGO_SL}»: vendo sistemas de admisiones a colegios y universidades privadas de México y construyo los agentes que me ayudan con el seguimiento comercial. Más de 100 instituciones educativas trabajan con SuperLeads.`,
  en: `At SuperLeads I am an Account Executive (public title: “Expert in educational sales processes + AI”). I sell admissions systems to private schools and universities in Mexico and build the agents that help me with the commercial follow-up. More than 100 educational institutions work with SuperLeads.`,
};

export const LAB = {
  es: 'Omona es mi laboratorio: aquí publico lo que arreglo y aporto a los proyectos open source sobre los que corren esos agentes.',
  en: 'Omona is my lab: it is where I publish the fixes and contributions I send to the open-source projects those agents run on.',
};

/** Lo mismo en tercera persona, para llms.txt / llms-full.txt. */
export const TERCERA = {
  posicion: 'Builds AI agents that do real commercial work.',
  superleads:
    'At SuperLeads he is an Account Executive (public title: "Expert in educational sales processes + AI"): he sells admissions systems to private schools and universities in Mexico and builds the agents that help with the commercial follow-up. More than 100 educational institutions work with SuperLeads. He is not a founder of SuperLeads.',
  lab: 'Omona is his lab, where he publishes the fixes and contributions he sends to the open-source projects those agents run on.',
};

/** BORRADOR (22-nov-2026). Texto exacto publicado; Victor lo revisa. */
export const FILOSOFIA = {
  es: [
    'Trato a los agentes como empleados, y un equipo necesita jerarquía: gerentes, agentes y subagentes, cada quien con su área.',
    'Una persona supervisa y el agente pone las horas.',
    'No me gusta el micromanagement. Si tengo que revisar cada paso, el diseño está mal.',
    'Inscribir a un alumno tiene ciencia: qué se dice, cuándo y por qué. Eso es lo que les enseño a los agentes.',
    'En México y en LatAm usamos casi todo lo que se construye afuera. Cuando algo se rompe, mando el arreglo al proyecto original en vez de parcharlo en casa.',
    'Un PR abierto es mi prueba de trabajo: el código, los tests y la revisión quedan a la vista.',
    'Aprendo en público. Lo que sale mal también va a las notas.',
  ],
  en: [
    'I treat agents like employees, and a team needs hierarchy: managers, agents and subagents, each with its own area.',
    'One person supervises; the agent puts in the hours.',
    "I don't like micromanagement. If I have to check every step, the design is wrong.",
    'Enrolling a student has a science to it: what to say, when, and why. That is what I teach the agents.',
    'In Mexico and Latin America we use almost everything that gets built elsewhere. When something breaks, I send the fix to the original project instead of patching it at home.',
    'An open PR is my proof of work: the code, the tests and the review are public.',
    'I learn in public. What goes wrong goes into the notes too.',
  ],
};

const n = (pred: (repo: string) => boolean) => ({
  prs: oss.prs.filter((p) => pred(p.repo)).length,
  issues: oss.issues.filter((i) => pred(i.repo)).length,
});
const hermes = n((r) => r === 'NousResearch/hermes-agent');
const strands = n((r) => r.startsWith('strands-agents/'));
const plural = (k: number, uno: string, varios: string) => `${k} ${k === 1 ? uno : varios}`;

export type Marca = {
  id: string;
  nombre: string;
  dueno: string;
  logo: string | null;
  /** Ancho y alto del logo en px (evita CLS). */
  ancho?: number;
  alto: number;
  /** Texto junto al logo cuando el logo es solo un símbolo. */
  rotulo?: string;
  href: string;
  es: string;
  en: string;
};

/**
 * Tira «Trabajamos con» del encabezado de la portada. Victor, 30-nov-2026: «se ve raro y hay logos que no son
 * oficiales». Cada marca va con el arte OFICIAL de su dueño, byte por byte (sin recolorear, recortar ni redibujar),
 * en su versión para fondo claro; nunca el nombre escrito con la letra del sitio en lugar del logo. `alto` es la
 * altura en px a la que se pinta en escritorio (en celular baja en proporción); `ancho` sale de la proporción del
 * archivo. Fuentes y sha256: LOGOS-CREDITOS.md. Quitar una marca = borrar su renglón aquí.
 */
export type MarcaTira = {
  id: string;
  /** Nombre para lectores de pantalla y para `claridad.py` (renglón «[logos] …»). */
  nombre: string;
  src: string;
  ancho: number;
  alto: number;
  /** Solo si el arte oficial es un símbolo sin nombre: el nombre va al lado. */
  rotulo?: string;
  href: string;
};

export const TIRA_MARCAS: MarcaTira[] = [
  {
    id: 'aws',
    nombre: 'Amazon Web Services',
    src: '/logos/programas/powered-by-aws.png',
    ancho: 83,
    alto: 30,
    href: 'https://github.com/victorgalloo/superleads-ai-aws-nvidia',
  },
  {
    id: 'claude',
    nombre: 'Claude',
    src: '/logos/programas/claude-logo-slate.svg',
    ancho: 92,
    alto: 20,
    href: 'https://omona.tech/blog/bedrock-credenciales-hermes-agent',
  },
  {
    id: 'nvidia',
    nombre: 'NVIDIA Inception',
    src: '/logos/programas/nvidia-inception-program-badge-rgb-for-screen.svg',
    ancho: 111,
    alto: 48,
    href: 'https://www.nvidia.com/en-us/startups/',
  },
  {
    id: 'hermes',
    nombre: 'Hermes Agent',
    src: '/logos/oficiales/hermes-agent-icon-master.svg',
    ancho: 28,
    alto: 28,
    rotulo: 'Hermes Agent',
    href: 'https://github.com/NousResearch/hermes-agent/pulls?q=author%3Avictorgalloo',
  },
  {
    id: 'strands',
    nombre: 'Strands Agents',
    src: '/logos/oficiales/strands-agents-logo-header-light.svg',
    ancho: 109,
    alto: 32,
    href: 'https://github.com/pulls?q=author%3Avictorgalloo+org%3Astrands-agents',
  },
];

export const CONTRIBUYO: Marca[] = [
  {
    id: 'hermes',
    nombre: 'Hermes Agent',
    dueno: 'Nous Research',
    logo: '/logos/nous-research.svg',
    ancho: 29,
    alto: 40,
    rotulo: 'Hermes Agent',
    href: 'https://github.com/NousResearch/hermes-agent/pulls?q=author%3Avictorgalloo',
    // Siglas invariables en español («4 PR»): el rótulo va en mayúsculas y «PRs» se leería «PRS».
    es: `${plural(hermes.prs, 'PR', 'PR')} · ${plural(hermes.issues, 'reporte', 'reportes')}`,
    en: `${plural(hermes.prs, 'pull request', 'pull requests')} · ${plural(hermes.issues, 'issue', 'issues')}`,
  },
  {
    id: 'strands',
    nombre: 'Strands Agents',
    dueno: 'AWS',
    logo: '/logos/strands-agents.svg',
    ancho: 20,
    alto: 32,
    rotulo: 'Strands Agents',
    href: 'https://github.com/pulls?q=author%3Avictorgalloo+org%3Astrands-agents',
    es: plural(strands.prs, 'PR', 'PR'),
    en: plural(strands.prs, 'pull request', 'pull requests'),
  },
];

export const CONSTRUYO_SOBRE: Marca[] = [
  {
    id: 'bedrock',
    nombre: 'Amazon Bedrock',
    dueno: 'AWS',
    logo: null,
    alto: 22,
    href: 'https://github.com/victorgalloo/superleads-ai-aws-nvidia',
    es: 'modelos de los agentes · apoyo de AWS for Startups',
    en: 'models behind the agents · supported by AWS for Startups',
  },
  {
    id: 'claude',
    nombre: 'Claude',
    dueno: 'Anthropic',
    logo: '/logos/claude.svg',
    ancho: 101,
    alto: 22,
    href: 'https://omona.tech/blog/bedrock-credenciales-hermes-agent',
    es: 'Claude en Bedrock',
    en: 'Claude on Bedrock',
  },
  {
    id: 'nvidia',
    nombre: 'NVIDIA',
    dueno: 'NVIDIA',
    // logo quitado 24-nov-2026: el SVG estaba recoloreado a gris y la guía de NVIDIA prohíbe cambiar colores
    logo: null,
    alto: 20,
    href: 'https://www.nvidia.com/en-us/startups/',
    es: 'Inception',
    en: 'Inception',
  },
];

export const AVISO_LOGOS = {
  es: 'AWS for Startups y NVIDIA Inception son programas de apoyo a empresas nuevas. Las marcas son de sus dueños y no implican patrocinio ni recomendación.',
  en: 'AWS for Startups and NVIDIA Inception are support programs for new companies. Trademarks belong to their owners and imply no sponsorship or endorsement.',
};

/**
 * Banda «El equipo», justo debajo del encabezado de la portada (Victor, 12-dic-2026: «Coloca el perfil de Pepe y mío
 * en el subheader para transmitir confianza igual con las fotos en blanco y negro y las credenciales…»). La pinta
 * `components/site/BandaEquipo.tsx`, una ficha por renglón de `EQUIPO`.
 * Reglas (skill omona-tech):
 * - Solo lo que ya está publicado en este archivo y en oss.json, con el mismo arte oficial (byte por byte, sin
 *   recolorear), las mismas ligas de evidencia y los mismos verbos («construyo sobre», «contribuyo a»), en tercera
 *   persona. Nada de «certificado por», «partner», «embajador» ni «avalado por».
 * - Programas de apoyo (Victor, nota de voz del 12-dic-2026 18:37): «Omona cuenta con el apoyo de AWS for Startups y de
 *   NVIDIA Inception», credencial de Omona (del equipo), cada programa ligado a su página oficial. Solo «apoyo»: nunca
 *   «socio», «partner», «respaldados por», «certificados por» ni «patrocinados». Ya no «Trabaja en SuperLeads».
 * - Retrato en blanco y negro de contraste alto, 412 × 512 (mismo recorte que `public/victor/victor-gallo-412.webp`).
 * - Agregar a alguien = un renglón aquí + su retrato en `public/equipo/` (o `public/victor/`). Sus credenciales salen
 *   solo de lo que esa persona dio; cada logo nuevo se anota con su fuente y sha256 en LOGOS-CREDITOS.md.
 */
export type Credencial = {
  id: string;
  /** Arte oficial del dueño. `alto` = altura en px a 16 px de letra (se pinta en em). */
  logo: { src: string; ancho: number; alto: number; alt: string };
  /** Solo si el arte oficial es un símbolo sin nombre (Hermes Agent): el nombre va al lado, como en TIRA_MARCAS. */
  rotulo?: string;
  href: string;
  /** Si la prueba nombra varias cosas con liga propia (los dos programas de apoyo): cada `texto` de la prueba se liga a
   *  su `href` y la credencial deja de ser una sola liga. */
  ligas?: { texto: string; href: string }[];
  /** Dos renglones: qué hace (`dice`) y la prueba que se abre (`prueba`, en negritas, con la flecha). */
  es: { dice: string; prueba: string };
  en: { dice: string; prueba: string };
};
export type Persona = {
  id: string;
  nombre: string;
  cargo: { es: string; en: string };
  /** Una línea de qué hace, en tercera persona, sacada de lo que ya está publicado de esa persona. */
  bio: { es: string; en: string };
  foto: { src: string; ancho: number; alto: number };
  perfil: { href: string; es: string; en: string };
  credenciales: Credencial[];
};

const marca = (id: string) => TIRA_MARCAS.find((m) => m.id === id)!;
const hermesEs = CONTRIBUYO.find((m) => m.id === 'hermes')!;
/** Nombres y cifras que no se parten en dos renglones («Amazon Bedrock», «5 PR · 2 reportes»). */
const junto = (t: string) => t.replace(/ /g, '\u00a0');

export const EQUIPO: Persona[] = [
  {
    id: 'victor',
    nombre: NOMBRE,
    cargo: { es: 'Cofundador de Omona', en: 'Co-founder of Omona' },
    // POSICION en tercera persona, sin jerga («agentes» → «programas»: claridad.py los pide explicados).
    bio: {
      es: 'Construye y opera programas de inteligencia artificial para ventas.',
      en: 'Builds and operates artificial intelligence programs for sales.',
    },
    // Retrato en trama a dos tintas (sistema «Trama», 12-dic-2026): archivo de 824 × 1024, se pinta a 412 × 512, sin
    // filtros. El JSON-LD sigue con el JPG (`FOTO_JPG`).
    foto: { src: '/equipo/victor-trama.png', ancho: 412, alto: 512 },
    perfil: { href: REDES.linkedin, es: 'LinkedIn', en: 'LinkedIn' },
    // Textos en palabras de dueño de negocio (claridad.py en 0): la marca la dice el logo oficial; el texto, qué es.
    credenciales: [
      {
        id: 'aws',
        // PNG oficial de 200 × 72 a la mitad: 100 × 36.
        logo: { src: marca('aws').src, ancho: 100, alto: 36, alt: 'Powered by AWS' },
        href: marca('aws').href,
        es: { dice: 'Construye sobre', prueba: junto('la nube de Amazon') },
        en: { dice: 'Builds on', prueba: junto("Amazon's cloud") },
      },
      {
        id: 'nvidia',
        // Insignia oficial (120 × 52 de origen) a 56 px de alto: el «Inception Program» de adentro se lee.
        logo: { src: marca('nvidia').src, ancho: 129, alto: 56, alt: 'NVIDIA Inception' },
        href: 'https://www.nvidia.com/en-us/startups/',
        ligas: [
          { texto: 'AWS for Startups', href: 'https://aws.amazon.com/startups' },
          { texto: 'NVIDIA Inception', href: 'https://www.nvidia.com/en-us/startups/' },
        ],
        es: { dice: 'Omona cuenta con el apoyo de', prueba: `${junto('AWS for Startups')} y de ${junto('NVIDIA Inception')}` },
        en: { dice: 'Omona is supported by', prueba: `${junto('AWS for Startups')} and ${junto('NVIDIA Inception')}` },
      },
      {
        id: 'hermes',
        // El ícono no trae nombre: «Hermes Agent» va al lado, en el texto. Conteos de oss.json (los de CONTRIBUYO).
        logo: { src: marca('hermes').src, ancho: 44, alto: 44, alt: 'Hermes Agent' },
        href: hermesEs.href,
        es: {
          dice: `Contribuye a ${junto('Hermes Agent')}: herramientas gratis para armar estos programas`,
          prueba: junto(`${plural(hermes.prs, 'aporte', 'aportes')} · ${plural(hermes.issues, 'reporte', 'reportes')}`),
        },
        en: {
          dice: `Contributes to ${junto('Hermes Agent')}: free tools for building these programs`,
          prueba: junto(`${plural(hermes.prs, 'contribution', 'contributions')} · ${plural(hermes.issues, 'report', 'reports')}`),
        },
      },
    ],
  },
];

export const BANDA_EQUIPO = {
  es: {
    ceja: 'Detrás de Omona',
    titular: 'Quién responde por los programas que trabajan para ti.',
    sub: 'Cada credencial lleva a su prueba.',
    aviso: AVISO_LOGOS.es,
  },
  en: {
    ceja: 'Behind Omona',
    titular: 'Who answers for the programs that work for you.',
    sub: 'Each credential links to its proof.',
    aviso: AVISO_LOGOS.en,
  },
};

/**
 * Renglón «El equipo viene de» de la banda del equipo (Victor, 12-dic-2026: «el talento de estas empresas…
 * básicamente nuestro currículum, pero que sí real que estamos ahí»). Lo pinta `BandaEquipo.tsx` debajo de las fichas.
 * Reglas:
 * - Solo empresas donde alguien del equipo trabajó y está comprobado: las de Victor salen de
 *   `~/.hermes/personal/credenciales/perfil-victor.md`; Grupo Bimbo es de Pepe (Victor, 12-dic-2026: «Sí, Bimbo es de
 *   Pepe»). Sin puestos, fechas ni cifras. Amazon y «las financieras» esperan los datos de Pepe: no se ponen sin ellos.
 * - Van en texto, no en logo: GBM reserva sus logotipos en su aviso legal y las demás no publican arte para este uso.
 * - Rótulo «Experiencia del equipo en» (corrida 8): cierto para los dos (Pepe sigue en Bimbo; en GBM Victor fue asesor
 *   afiliado independiente). Nunca «respaldados por» ni «trabajamos con». El aviso dice que no son clientes.
 * - Sumar una empresa = un renglón aquí.
 */
export type EmpresaTalento = { id: string; nombre: string; /** De quién es en el equipo (no se pinta). */ de: string };

export const TALENTO: EmpresaTalento[] = [
  { id: 'bimbo', nombre: 'Grupo Bimbo', de: 'pepe' },
  { id: 'gbm', nombre: 'GBM', de: 'victor' },
  { id: 'globant', nombre: 'Globant', de: 'victor' },
  { id: 'banbajio', nombre: 'BanBajío', de: 'victor' },
];

/**
 * Especialidad del equipo, junto al renglón y con el mismo peso (Victor, 12-dic-2026: «Bimbo y databricks… Pepe
 * también es especialista en databricks»). Nadie del equipo trabajó en Databricks: por eso va aparte. Sin «Partner» ni
 * insignia de socio mientras no se compruebe que Omona está dada de alta como socia en el directorio de Databricks.
 */
export const ESPECIALIDAD_EQUIPO: { id: string; nombre: string }[] = [{ id: 'databricks', nombre: 'Databricks' }];

export const RENGLON_TALENTO = {
  es: {
    talento: 'Experiencia del equipo en',
    especialidad: 'Especialidad del equipo',
    /** Reemplaza en la banda al AVISO_LOGOS: ese solo habla de logos («con qué construimos») y no cubre este renglón. */
    aviso:
      'Las empresas y marcas de esta sección son de sus dueños. Nombrarlas no implica que sean clientes de Omona ni que nos patrocinen o recomienden.',
  },
  en: {
    talento: 'Team experience at',
    especialidad: 'Team specialty',
    aviso:
      'The companies and brands in this section belong to their owners. Naming them does not mean they are Omona clients or that they sponsor or endorse us.',
  },
};

/**
 * ══ Protagonistas de la portada de ciberseguridad (12-dic-2026) ══════════════════════════════════════════════════
 * Victor: «el giro a ciberseguridad Pepe y yo de protagonistas junto con las credenciales». Textos LITERALES de
 * `.encargo/textos.md`. De Pepe (Ing. Juan José Cardona; sin el apodo en lo publicado) SOLO se sabe: ingeniero · trabaja
 * en Grupo Bimbo, en el área de datos e inteligencia artificial · especialidad Databricks · cofundador de Omona (corrida 9). Sin años, títulos ni certificados. Lo pinta
 * `components/site/Protagonistas.tsx`.
 */

/**
 * Interruptor de una línea: con `true`, cada cartel lleva arriba su retrato en trama (640 × 640, pintado a 320) — pero SOLO si las dos
 * personas tienen `foto`; si a una le falta, ninguno la lleva.
 */
export const PROTAGONISTAS_CON_RETRATO = true;

export type Protagonista = {
  id: string;
  rotulo: string;
  nombre: string;
  /** El oficio: una o dos frases secas de hechos, mismo registro formal en los dos (Victor, 12-dic-2026 18:37: «hazlo más formal»). */
  oficio: string;
  trayectoria: string;
  especialidad: string;
  foto?: { src: string; ancho: number; alto: number };
  /** Corrida 7: la misma receta en puntos BLANCOS (luz) sobre negro, para la franja del encabezado negro. */
  fotoNoche?: { src: string; ancho: number; alto: number };
};

export const PROTAGONISTAS = {
  rotulo: 'Equipo',
  titular: 'Quién está detrás de tu revisión.',
  filas: { trayectoria: 'Trayectoria', especialidad: 'Especialidad' },
  personas: [
    {
      id: 'victor',
      // Corrida 9 (Victor, 12-dic-2026 19:10: «Si co fundadores»): los dos son cofundadores de Omona.
      rotulo: '#1 · Cofundador',
      nombre: NOMBRE,
      oficio: 'Cofundador de Omona. Construye y opera programas de inteligencia artificial para ventas.',
      trayectoria: 'Globant · BanBajío · GBM (asesor afiliado independiente)',
      especialidad: 'Agentes de IA y procesos de venta',
      foto: { src: '/equipo/victor-retrato.png', ancho: 640, alto: 640 },
      fotoNoche: { src: '/equipo/victor-retrato-noche.png', ancho: 640, alto: 640 },
    },
    {
      id: 'pepe',
      // Corrida 9 (Victor, 12-dic-2026 18:54: «Pepe no es solo ingeniero si no co fundador»): cofundador de Omona.
      rotulo: '#2 · Cofundador',
      nombre: 'Ing. Juan José Cardona',
      oficio: 'Cofundador de Omona. Trabaja en Grupo Bimbo, en el área de datos e inteligencia artificial.',
      trayectoria: 'Grupo Bimbo',
      especialidad: 'Databricks',
      // Corrida 6 (12-dic-2026): la foto que mandó Victor (captura de una historia; la cara mide ~54 px), en la misma
      // trama que la de Victor. Aguanta a 320 px; para un retrato más grande hace falta el archivo original.
      foto: { src: '/equipo/pepe-retrato.png', ancho: 640, alto: 640 },
      fotoNoche: { src: '/equipo/pepe-retrato-noche.png', ancho: 640, alto: 640 },
    },
  ] as Protagonista[],
};

/**
 * Rótulo y h2 de la banda de credenciales y el rótulo del bloque «probado». La tira de logos lleva su rótulo de
 * siempre, «Trabajamos con» (el valor por defecto de `TiraMarcas`).
 */
export const CREDENCIALES = {
  rotulo: 'Credenciales',
  titular: 'Cada credencial lleva a su prueba.',
  probado: 'Lo que Victor ya tiene probado',
} as const;

/** «Lo que Victor ya tiene probado»: cinco renglones, cada uno liga a su prueba. N = `stats.prs` de oss.json. */
export const PROBADO: { texto: string; href: string }[] = [
  { texto: 'Revisión gratis de correo falso (DMARC y SPF)', href: '/verificador-dmarc-spf' },
  { texto: 'Revisión gratis de lo que tu página enseña (cabeceras)', href: '/verificador-cabeceras-seguridad' },
  { texto: 'Informe 2026: 0 de 534 negocios hispanos cumple los 5 básicos digitales', href: '/blog/informe-negocios-hispanos-estados-unidos-2026' },
  { texto: 'Autorización en línea con firma y huella que nadie edita', href: '/seguridad/autorizacion' },
  {
    texto: `${oss.stats.prs} aportes a Hermes Agent y Strands Agents: herramientas gratis para armar estos programas, que cualquiera puede revisar y mejorar`,
    href: '/open-source',
  },
];

/** Origen (Victor, 24-nov-2026). Fechas de Globant = las de su LinkedIn; sin roles ni clientes de proyectos. */
export const ORIGEN = {
  historia: 'https://victorgallo.com/inicios/',
  post: 'https://www.linkedin.com/feed/update/urn:li:activity:7531052248143994881/',
  en: [
    'I started with my hands: opening computers, swapping hard drives for SSDs, adding memory and talking servers.',
    'Then came banking (BanBajío, SME banking) and Globant, from November 2021 to April 2023. I joined through Walmeric, the Spanish sales-tech company Globant had acquired, and was trained one-on-one in Google Ads, Meta Ads and LinkedIn Ads.',
    "On my own: Harvard's CS50, Python, editing React until it ran, and reading security in practice labs.",
    'Today I build the AI agents SuperLeads runs in production, and the open-source side lives here.',
  ],
  es: [
    'Empecé con las manos: abrir computadoras, cambiar discos duros por SSD, subir memoria y platicar de servidores.',
    'Después vinieron la banca (BanBajío, banca PyME) y Globant, de noviembre de 2021 a abril de 2023. Llegué por Walmeric, la empresa española de tecnología para ventas que Globant había comprado, y ahí me capacitaron uno a uno en Google Ads, Meta Ads y LinkedIn Ads.',
    'Por mi cuenta: CS50 de Harvard, Python, editar React hasta que corriera y leer de seguridad en laboratorios de práctica.',
    'Hoy construyo los agentes de IA que SuperLeads usa en producción; lo open source vive aquí.',
  ],
};

/**
 * Programas para startups que aceptaron a SuperLeads (la empresa, no Victor). Victor, 24-nov-2026, ya avisado de que
 * Google, AWS y Anthropic piden permiso escrito previo para su logo: «Sí, ponlos». Los cuatro van con arte oficial SIN
 * modificar (byte por byte el archivo del dueño, en public/logos/programas/). Permisos escritos: pendientes.
 * Fuentes, sha256 y guías: apps/dashboard/LOGOS-CREDITOS.md.
 * - NVIDIA Inception: insignia de miembro (trae su recuadro: imagen 120 × 52 → recuadro ~108 × 40).
 * - Google, AWS y Claude: su versión a color para fondo claro dentro de una placa blanca de 108 × 40 (el mismo
 *   recuadro visible que la insignia), que da el espacio libre; sin recolorear ni recortar.
 *
 * REVERTIR: si un dueño pide quitar su logo, pon su clave en false en LOGO_PROGRAMAS y haz push: esa celda vuelve
 * al nombre del programa en texto.
 */
export const LOGO_PROGRAMAS = {
  google: true,
  aws: true,
  nvidia: true,
  claude: true,
} as const;

export type ProgramaSL = {
  clave: keyof typeof LOGO_PROGRAMAS;
  nombre: string;
  sub: string;
  href: string;
  /** insignia: true = el arte trae su propio recuadro (NVIDIA); si no, va en la placa blanca. */
  logo: { src: string; ancho: number; alto: number; alt: string; insignia?: boolean };
};
export const PROGRAMAS_SL: ProgramaSL[] = [
  {
    clave: 'google',
    nombre: 'Google for Startups',
    sub: 'Cloud Program',
    href: 'https://startup.google.com/cloud/',
    // Identificador oficial «Cloud Program» de startup.google.com/cloud (viewBox 204 × 50).
    logo: {
      src: '/logos/programas/googleforstartups-cloudprogramidentifier-horizontal-rgb-13.svg',
      ancho: 90,
      alto: 22,
      alt: 'Google for Startups Cloud Program',
    },
  },
  {
    clave: 'aws',
    nombre: 'AWS Activate',
    sub: 'AWS for Startups',
    href: 'https://aws.amazon.com/startups/credits',
    // «Powered by AWS» de aws.amazon.com/co-marketing (PNG 200 × 72, fondo claro).
    logo: { src: '/logos/programas/powered-by-aws.png', ancho: 72, alto: 26, alt: 'AWS Activate (Powered by AWS logo)' },
  },
  {
    clave: 'nvidia',
    nombre: 'NVIDIA Inception',
    sub: 'Startup program',
    href: 'https://www.nvidia.com/en-us/startups/',
    logo: {
      src: '/logos/programas/nvidia-inception-program-badge-rgb-for-screen.svg',
      ancho: 120,
      alto: 52,
      alt: 'NVIDIA Inception Program member badge',
      insignia: true,
    },
  },
  {
    clave: 'claude',
    nombre: 'Claude Startups',
    sub: 'Anthropic',
    href: 'https://claude.com/programs/startups',
    // «Claude logo - Slate» del press kit de anthropic.com (viewBox 9156 × 2000).
    logo: { src: '/logos/programas/claude-logo-slate.svg', ancho: 82, alto: 18, alt: 'Claude Startups by Anthropic (Claude logo)' },
  },
];
export const AVISO_PROGRAMAS = {
  es: 'Las marcas pertenecen a sus dueños; su uso no implica patrocinio ni respaldo.',
  en: 'Trademarks belong to their owners; their use does not imply sponsorship or endorsement.',
};

/** Evidencia verificable para revisores de programas (AWS, NVIDIA, Anthropic, OpenAI). */
export const EVIDENCIA: { en: string; href: string }[] = [
  { en: `${oss.stats.prs} upstream pull requests (${oss.stats.merged} merged, ${oss.stats.open} under review) and ${oss.stats.issues} issue reports, with live GitHub status`, href: 'https://omona.tech/en/open-source' },
  { en: 'Pull requests to Hermes Agent (Nous Research) on GitHub', href: 'https://github.com/NousResearch/hermes-agent/pulls?q=author%3Avictorgalloo' },
  { en: 'Pull request to Strands Agents (AWS) on GitHub', href: 'https://github.com/pulls?q=author%3Avictorgalloo+org%3Astrands-agents' },
  // Repos propios: salen de oss.json (PROYECTOS_PROPIOS en scripts/oss-refresh.mjs).
  ...(oss.projects ?? []).map((p) => ({ en: `${p.repo.split('/')[1]}: ${p.en}`, href: p.url })),
  { en: 'Engineering notes (Spanish): Bedrock credentials, TTS loudness, agent hierarchies', href: 'https://omona.tech/blog' },
  { en: 'AWS Builder Center profile @victorgalloo', href: 'https://builder.aws.com/community/@victorgalloo' },
  { en: 'What I am doing now, updated daily', href: 'https://omona.tech/now' },
];

export const KNOWS_ABOUT = [
  'AI agents',
  'Multi-agent orchestration',
  'Amazon Bedrock',
  'Strands Agents',
  'Hermes Agent',
  'Anthropic Claude',
  'NVIDIA Nemotron',
  'AI-driven commercial processes and WhatsApp/CRM sales funnels',
  'Deterministic guardrails and human handoff for sales agents',
  'Defensive AI-agent and cloud cybersecurity',
  'Sales operations in education',
  'Student admissions and enrollment',
  'Open source',
];
