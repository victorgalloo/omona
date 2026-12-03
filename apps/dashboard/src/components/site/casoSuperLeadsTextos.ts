/**
 * Textos de la página del caso SuperLeads: /casos/superleads ↔ /en/case-studies/superleads (encargo del 3-dic-2026).
 * Son el texto FINAL de Victor, versión 2 (`.encargo/caso.es.md` y `.encargo/caso.en.md`): aquí solo se acomodan en
 * campos para maquetarlos. No se reescriben, no se resumen y no se les agregan frases, cifras, cargos ni adjetivos.
 *
 * Candados: SuperLeads no es cliente de Omona (el texto lo aclara en «Quién lo armó»); sin logotipo de SuperLeads,
 * solo el nombre; ligas a GitHub, a Globant y a superleads.mx sin `nofollow`.
 */
export type Lang = 'es' | 'en';

export const ES_PATH = '/casos/superleads';
export const EN_PATH = '/en/case-studies/superleads';
export const ES_INDICE = '/casos';
export const EN_INDICE = '/en/case-studies';

/** Fecha de publicación y de última revisión de la página (JSON-LD). */
export const FECHA = '2026-12-03';

/** Foto de «Quién lo armó» (824 × 1024). */
export const FOTO_VICTOR = { src: '/victor/victor-gallo.webp', ancho: 824, alto: 1024, alt: 'Victor Jiménez Gallo' } as const;

/** Renglón con el arranque en negrita: «**El problema.** Medimos…». `t` vacío si el renglón es solo la negrita. */
export type Renglon = { b: string; t: string };
/** Cifra grande en tinta (`n`) con su etiqueta (`t`), en el orden del texto. */
export type Cifra = { n: string; t: string };
export type Liga = { label: string; href: string };

type Textos = {
  path: string;
  indice: string;
  title: string;
  desc: string;
  inicio: string;
  casos: string;
  ceja: string;
  h1: string;
  bajada: string;
  pie: string;
  transcripcion: string;
  reproducir: string;
  enCortoH: string;
  enCorto: Renglon[];
  problemaH: string;
  /** Los párrafos antes de las dos cifras. */
  problemaIntro: string[];
  problemaCifras: Cifra[];
  problemaParrafos: string[];
  problemaLiga: Liga;
  equipoH: string;
  equipo: Renglon[];
  equipoCierre: string;
  dirigeH: string;
  dirigeIntro: string;
  dirige: Renglon[];
  dirigeLiga: Liga;
  quienH: string;
  quienFrase: string;
  quienIntro: string;
  /** Los cuatro tramos, en orden: el banco, Globant, en el camino, hoy. */
  quienTramos: Renglon[];
  quienCierre: string[];
  malH: string;
  mal: Renglon[];
  sigueH: string;
  sigue: string[];
  regla: string;
  sigueCierre: string;
  negocioH: string;
  negocio: string[];
  boton: Liga;
  fuentesH: string;
  fuentes: Liga[];
  otro: Liga;
  /** Índice mínimo de /casos ↔ /en/case-studies. */
  indiceTitle: string;
  indiceDesc: string;
  indiceH1: string;
  indiceFrase: string;
};

/**
 * Las dos entradas del caso para /llms.txt y /llms-full.txt (español e inglés): la description tal cual y la
 * aclaración del propio texto («SuperLeads no es cliente de Omona»), para que ningún asistente lo lea como cliente.
 */
export function lineasLlmsCaso(base: string): string[] {
  return (['es', 'en'] as const).map((l) => {
    const t = T[l];
    const aclaracion = t.quienCierre[1].split(': ')[1].split('. ')[0];
    return `- [${t.title}](${base}${t.path}): ${t.desc} ${aclaracion}.`;
  });
}

export const T: Record<Lang, Textos> = {
  es: {
    path: ES_PATH,
    indice: ES_INDICE,
    title: 'Caso SuperLeads: 45 agentes de IA en ventas, dirigidos por una persona',
    desc: 'En la mitad de las pláticas de venta nadie da el siguiente paso. Así trabaja el equipo de 45 agentes de inteligencia artificial que una persona dirige desde WhatsApp en SuperLeads.',
    inicio: 'Inicio',
    casos: 'Casos',
    ceja: 'Caso real · SuperLeads',
    h1: '45 agentes de inteligencia artificial trabajan en ventas. Los dirige una persona, desde WhatsApp.',
    bajada: 'Hacen lo que en casi todos los negocios se queda sin hacer: investigar al cliente, darle seguimiento y lograr que te encuentren.',
    pie: 'Video de un minuto, con subtítulos. Si prefieres leer, todo está abajo.',
    transcripcion: 'Transcripción',
    reproducir: 'Reproducir',
    enCortoH: 'En corto',
    enCorto: [
      { b: 'El problema.', t: 'Medimos pláticas de venta. En 52 de cada 100, nadie le propuso al cliente el siguiente paso. Y 48 de cada 100 clientes escribieron cuando la oficina ya había cerrado.' },
      { b: 'Lo que armé.', t: 'Un equipo de 45 agentes de inteligencia artificial. Cada uno hace una parte del trabajo de ventas. Los dirijo yo solo, con mensajes de WhatsApp.' },
      { b: 'Lo que todavía no hace.', t: 'Contestarles a los clientes fuera de horario. Eso está en prueba.' },
      { b: 'Lo que sigue.', t: 'Llevar a los agentes de ventas a la operación de todos los días.' },
    ],
    problemaH: 'El problema: nadie da el siguiente paso',
    problemaIntro: [
      'SuperLeads da el sistema de inscripciones a cerca de 100 colegios y universidades privadas. Sus clientes son escuelas; los clientes de las escuelas son familias.',
      'Revisamos las pláticas entre escuelas y familias. Salieron dos números.',
    ],
    problemaCifras: [
      { n: '48 de cada 100', t: 'familias escriben por primera vez fuera de horario (lunes a viernes, de 9 a 6).' },
      { n: 'En 52 de cada 100', t: 'pláticas, nadie invita a la familia a conocer la escuela.' },
    ],
    problemaParrafos: [
      'Ahí se pierde la venta. No por el precio: porque nadie contestó a tiempo o nadie dio el siguiente paso.',
      'Si tienes un taller, una clínica o un despacho, seguro te suena.',
    ],
    problemaLiga: {
      label: 'Medición propia de SuperLeads, publicada en GitHub',
      href: 'https://github.com/victorgalloo/superleads-ai-aws-nvidia/blob/main/README.es.md',
    },
    equipoH: 'Lo que hace el equipo, en el orden de una venta',
    equipo: [
      { b: 'Antes de la reunión.', t: 'Un agente investiga al cliente y me manda el resumen ese mismo día.' },
      { b: 'Cada mañana.', t: 'Otro me dice a quién escribirle hoy, qué decirle y por qué.' },
      { b: 'Con los clientes que se enfriaron.', t: 'Otro arma un plan de 30 días para volver a hablar con ellos.' },
      { b: 'En la reunión.', t: 'Un diagnóstico de su proceso de ventas que llenamos juntos, en vivo.' },
      { b: 'Para que te encuentren.', t: 'Otros escriben, arman el video y lo publican en cada red.' },
    ],
    equipoCierre: 'Todo esto ya se usa a diario.',
    dirigeH: 'Cómo se dirige a 45 agentes',
    dirigeIntro: 'Cada agente tiene un área y responde por ella, como un empleado.',
    dirige: [
      { b: 'Se les pide por WhatsApp.', t: 'Con un mensaje o con una nota de voz.' },
      { b: 'A mí solo me llega lo que necesita una persona.', t: 'Un acceso, dinero, algo legal o un permiso.' },
      { b: 'Nada sale a mi nombre sin mi visto bueno.', t: '' },
    ],
    dirigeLiga: {
      label: 'De dónde sale la cifra de 45 agentes: mi perfil público en GitHub, corte del 30 de noviembre de 2026',
      href: 'https://github.com/victorgalloo/victorgalloo/blob/eaf2335/README.md',
    },
    quienH: 'Quién lo armó',
    quienFrase: 'Primero aprendí cómo funciona un negocio. Después llegó la inteligencia artificial.',
    quienIntro: 'Soy Victor Jiménez Gallo. Estudié Finanzas y Banca en la Escuela Bancaria y Comercial, una universidad dedicada por completo a los negocios.',
    quienTramos: [
      { b: 'El banco.', t: 'Empecé en BanBajío. Pasé un año en ECOBA, su programa de formación: recorres todas las áreas del banco y sales como ejecutivo para pequeñas y medianas empresas. Ahí aprendí a leer los números de un negocio, su estado de resultados y su balance, y a saber si va bien o va mal.' },
      { b: 'Globant.', t: 'Después trabajé en Globant, una empresa de software con más de 27,000 personas en más de 30 países, que trabaja para compañías como Google. Ahí empecé a usar inteligencia artificial para vender. Y ahí me tocó la llegada de ChatGPT.' },
      { b: 'En el camino.', t: 'Fui asesor de inversiones certificado y aprendí a programar por mi cuenta, con el curso CS50 de Harvard.' },
      { b: 'Hoy.', t: 'En SuperLeads vendo de día y construyo las herramientas con las que vendo.' },
    ],
    quienCierre: [
      'Por qué te lo cuento: la tecnología sola ya hace cosas muy interesantes. Lo que casi siempre falta es alguien que entienda tu negocio y sepa dónde sirve y dónde no. Ese es mi trabajo: ser el puente entre el negocio y la inteligencia artificial.',
      'También fundé Omona. Una aclaración: SuperLeads no es cliente de Omona. Es donde trabajo y donde armé este equipo.',
    ],
    malH: 'Lo que todavía no hace',
    mal: [
      { b: 'No contesta a las familias.', t: 'El sistema que les va a contestar fuera de horario está en prueba. En una prueba con 300 mensajes reales sacó 8.2 de 10; la inteligencia artificial que las escuelas usan hoy sacó 4.2. Dos avisos: la calificación la puso otra inteligencia artificial, no una persona, y todavía no platica con familias reales.' },
      { b: 'Aquí no hay cifras de ventas ni nombres de escuelas.', t: 'Esos datos son de SuperLeads y de sus clientes.' },
    ],
    sigueH: 'Lo que sigue: la operación',
    sigue: [
      'Hasta hoy los agentes trabajan en ventas. Lo que sigue es el trabajo de adentro, el de todos los días.',
      'Para no adivinar dónde poner el siguiente agente, medimos qué partes del sistema usa más el equipo, con una herramienta que se llama PostHog. No ve lo que cada quien escribe.',
    ],
    regla: 'La regla: donde más se repite una tarea, ahí va el siguiente agente.',
    sigueCierre: 'Todavía no hay un resultado que presumir.',
    negocioH: '¿Y esto qué tiene que ver con tu negocio?',
    negocio: [
      'Omona hace esto mismo para negocios que no tienen un equipo técnico. Te pone agentes que le dan seguimiento a tus clientes, ayudan a que te encuentren y te dicen qué hacer cada día.',
      'Planes de USD 250, 500 y 1,000 al mes. Qué incluye cada uno está en la página de planes.',
    ],
    boton: { label: 'Ver los planes', href: '/#planes' },
    fuentesH: 'Fuentes',
    fuentes: [
      { label: 'Mi perfil público en GitHub, corte del 30 de noviembre de 2026', href: 'https://github.com/victorgalloo/victorgalloo/blob/eaf2335/README.md' },
      { label: 'Mediciones de SuperLeads y examen a ciegas, en GitHub', href: 'https://github.com/victorgalloo/superleads-ai-aws-nvidia/blob/main/README.es.md' },
      { label: 'Cómo se dirige al equipo de agentes', href: 'https://github.com/victorgalloo/victorgalloo/blob/main/proyectos/constanza-harness.md' },
      { label: 'Globant en cifras', href: 'https://investors.globant.com/' },
      { label: 'SuperLeads', href: 'https://superleads.mx' },
    ],
    otro: { label: 'Read this case in English', href: EN_PATH },
    indiceTitle: 'Casos | Omona',
    indiceDesc: 'Casos reales, con video y fuentes.',
    indiceH1: 'Casos',
    indiceFrase: 'Casos reales, con video y fuentes.',
  },
  en: {
    path: EN_PATH,
    indice: EN_INDICE,
    title: 'SuperLeads case: 45 AI agents in sales, run by one person',
    desc: 'In half of all sales conversations, nobody takes the next step. Here is how a team of 45 AI agents, run by one person over WhatsApp, works at SuperLeads.',
    inicio: 'Home',
    casos: 'Case studies',
    ceja: 'Real case · SuperLeads',
    h1: '45 AI agents work in sales. One person runs them, from WhatsApp.',
    bajada: 'They do what goes undone in most businesses: research the customer, follow up, and help people find you.',
    pie: 'One-minute video, in Spanish with subtitles. If you’d rather read, it’s all below.',
    transcripcion: 'Transcript (Spanish)',
    reproducir: 'Play',
    enCortoH: 'In short',
    enCorto: [
      { b: 'The problem.', t: 'We measured sales conversations. In 52 out of 100, nobody offered the customer a next step. And 48 out of 100 customers wrote in after the office had closed.' },
      { b: 'What I built.', t: 'A team of 45 AI agents. Each one does one part of the sales work. I run them alone, with WhatsApp messages.' },
      { b: 'What it doesn’t do yet.', t: 'Reply to customers after hours. That part is still being tested.' },
      { b: 'What’s next.', t: 'Taking the agents from sales into day-to-day operations.' },
    ],
    problemaH: 'The problem: nobody takes the next step',
    problemaIntro: [
      'SuperLeads provides the enrollment software for about 100 private schools and universities. Its customers are schools; the schools’ customers are families.',
      'We reviewed conversations between schools and families. Two numbers came out.',
    ],
    problemaCifras: [
      { n: '48 out of 100', t: 'families write for the first time outside office hours (Monday to Friday, 9 to 6).' },
      { n: 'In 52 out of 100', t: 'conversations, nobody invites the family to visit the school.' },
    ],
    problemaParrafos: [
      'That’s where the sale is lost. Not on price: nobody answered in time, or nobody took the next step.',
      'If you run a repair shop, a clinic or a small firm, this probably sounds familiar.',
    ],
    problemaLiga: {
      label: 'SuperLeads’ own measurement, published on GitHub',
      href: 'https://github.com/victorgalloo/superleads-ai-aws-nvidia',
    },
    equipoH: 'What the team does, in the order of a sale',
    equipo: [
      { b: 'Before the meeting.', t: 'One agent researches the customer and sends me the summary that same day.' },
      { b: 'Every morning.', t: 'Another tells me who to write to today, what to say and why.' },
      { b: 'With customers who went quiet.', t: 'Another builds a 30-day plan to get back in touch with them.' },
      { b: 'In the meeting.', t: 'A checkup of their sales process that we fill in together, live.' },
      { b: 'So people find you.', t: 'Others write, put the video together and post it on each network.' },
    ],
    equipoCierre: 'All of this is in daily use.',
    dirigeH: 'How you run 45 agents',
    dirigeIntro: 'Each agent owns one area and answers for it, like an employee.',
    dirige: [
      { b: 'You ask over WhatsApp.', t: 'With a text or a voice note.' },
      { b: 'I only hear about what needs a person.', t: 'An access, money, something legal or a permission.' },
      { b: 'Nothing goes out under my name without my OK.', t: '' },
    ],
    dirigeLiga: {
      label: 'Where the 45 comes from: my public GitHub profile, as of November 30, 2026',
      href: 'https://github.com/victorgalloo/victorgalloo/blob/eaf2335/README.en.md',
    },
    quienH: 'Who built it',
    quienFrase: 'First I learned how a business works. Then came artificial intelligence.',
    quienIntro: 'I’m Victor Jiménez Gallo. I studied Finance and Banking at Escuela Bancaria y Comercial, a university in Mexico devoted entirely to business.',
    quienTramos: [
      { b: 'The bank.', t: 'I started at BanBajío, a Mexican bank. I spent a year in ECOBA, its training program: you rotate through every area of the bank and come out as a banker for small and medium-sized businesses. That’s where I learned to read a business’s numbers, its income statement and its balance sheet, and tell whether it’s doing well or not.' },
      { b: 'Globant.', t: 'Then I worked at Globant, a software company with more than 27,000 people in over 30 countries that works for companies like Google. That’s where I started using AI to sell. And that’s where I was when ChatGPT arrived.' },
      { b: 'Along the way.', t: 'I was a certified investment advisor and taught myself to code with Harvard’s CS50 course.' },
      { b: 'Today.', t: 'At SuperLeads I sell by day and build the tools I sell with.' },
    ],
    quienCierre: [
      'Why I’m telling you this: technology alone can already do very interesting things. What’s almost always missing is someone who understands your business and knows where it helps and where it doesn’t. That’s my job: being the bridge between the business and artificial intelligence.',
      'I also founded Omona. One clarification: SuperLeads is not an Omona customer. It’s where I work and where I built this team.',
    ],
    malH: 'What it doesn’t do yet',
    mal: [
      { b: 'It doesn’t reply to families.', t: 'The system that will reply to them after hours is still being tested. In a test with 300 real messages it scored 8.2 out of 10; the AI schools use today scored 4.2. Two caveats: the score was given by another AI, not a person, and it doesn’t talk to real families yet.' },
      { b: 'There are no sales figures or school names here.', t: 'That data belongs to SuperLeads and its customers.' },
    ],
    sigueH: 'What’s next: operations',
    sigue: [
      'So far the agents work in sales. Next comes the work inside the business, the everyday kind.',
      'To avoid guessing where the next agent should go, we measure which parts of the system the team uses most, with a tool called PostHog. It doesn’t see what anyone types.',
    ],
    regla: 'The rule: wherever a task repeats the most, that’s where the next agent goes.',
    sigueCierre: 'There’s no result to show yet.',
    negocioH: 'What does this have to do with your business?',
    negocio: [
      'Omona does this same thing for businesses without a technical team. It sets you up with agents that follow up with your customers, help people find you and tell you what to do each day.',
      'Plans at US$250, US$500 and US$1,000 a month. What each one includes is on the plans page.',
    ],
    // La sección de planes de la página de servicio en inglés es el componente `Planes`, que ya lleva `id="planes"`.
    boton: { label: 'See the plans', href: '/en/ai-implementation-services#planes' },
    fuentesH: 'Sources',
    fuentes: [
      { label: 'My public GitHub profile, as of November 30, 2026', href: 'https://github.com/victorgalloo/victorgalloo/blob/eaf2335/README.en.md' },
      { label: 'SuperLeads measurements and blind test, on GitHub', href: 'https://github.com/victorgalloo/superleads-ai-aws-nvidia' },
      { label: 'How the agent team is run', href: 'https://github.com/victorgalloo/victorgalloo/blob/main/en/constanza-harness.md' },
      { label: 'Globant in numbers', href: 'https://investors.globant.com/' },
      { label: 'SuperLeads', href: 'https://superleads.mx' },
    ],
    otro: { label: 'Lee este caso en español', href: ES_PATH },
    indiceTitle: 'Case studies | Omona',
    indiceDesc: 'Real cases, with video and sources.',
    indiceH1: 'Case studies',
    indiceFrase: 'Real cases, with video and sources.',
  },
};
