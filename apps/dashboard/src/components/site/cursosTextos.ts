/**
 * Textos de /cursos, /cursos/prompts y /cursos/biblioteca (solo español, sin pareja en inglés).
 * Salen del borrador revisado de la página (8-dic-2026). Candados: sin fecha, sin precio, sin promesas de ingresos,
 * ventas ni resultados, sin cifras de alumnos ni testimonios, sin clientes ni empresas. El Nivel 0 se está grabando.
 * «Prompt» se usa aquí porque es el nombre de lo que se entrega: se explica en su primer uso visible.
 * Cambios contra el borrador (reglas del sitio): el h1 dice «un agente» (no «un agente de IA»: abrir con «agentes de
 * IA» es hablar del producto, paso 1 del pitch); la cifra de arriba lleva su proporción («1 de cada 8»); el formulario
 * pide correo (obligatorio) y WhatsApp (opcional) en vez de «Correo o WhatsApp (uno de los dos)».
 * 11-dic-2026: el Nivel 0 ya se publica lección por lección en /cursos/nivel-0 (textos N0, abajo). Sin fecha para la
 * lección que falta.
 */

export const LEMA_CURSO = 'Omona te hace ganar más dinero. Omona te ahorra tiempo. Omona potencia tu conocimiento.';

export const C = {
  title: 'Curso de agentes de IA en español, por niveles',
  desc: 'Aprende a encargarle el trabajo a un agente de IA: tú pides y apruebas. Nivel 0 y biblioteca de prompts gratis. Lista de espera para lo demás.',
  rotulo: 'Curso · Pon a los agentes a hacer el trabajo',
  h1: 'Sigues haciendo a mano lo que un agente ya puede hacer por ti',
  bajada:
    'Un chatbot te contesta y ya. Un agente tiene manos. Es un programa que abre el navegador, llena el formulario y arma el expediente. Tú encargas y apruebas. Aquí aprendes a encargárselo, en español y a tu nivel.',
  dato: '32 módulos planeados. Los primeros 4 son gratis (1 de cada 8).',
  boton: 'Apuntarme y recibir lo gratis',
  nivel0: { href: '/cursos/nivel-0', label: 'Ya puedes ver el Nivel 0, gratis: 7 lecciones en video', sub: 'La octava viene en camino.' },

  hoyH: 'Qué te llevas hoy',
  hoy: [
    {
      b: 'La biblioteca de prompts, gratis.',
      t: 'Un prompt es la instrucción ya escrita que copias y pegas a tu agente. Hay uno por lección.',
      liga: { href: '/cursos/prompts', label: 'Mira los 7 del Arranque' },
    },
    {
      b: 'El Nivel 0 en video, gratis.',
      t: 'Son 4 módulos de 2 lecciones. Ya están 7 de las 8; la que falta viene en camino.',
      liga: { href: '/cursos/nivel-0', label: 'Ver las lecciones' },
    },
    { b: 'Tu lugar en la lista de espera.', t: 'Los niveles de pago los grabo cuando haya 50 personas apuntadas.' },
  ],
  pruebaH: 'Prueba uno ahora:',
  pruebaSub: 'pégalo en la IA que ya usas.',
  prueba:
    'Hazme una pregunta por turno hasta listar 10 tareas que repito cada semana.\nClasifica cada una: la hace un programa (se repite igual), la hace un agente\n(pide criterio) o me toca a mí (iniciar sesión, pagar, firmar).\nEntrega una tabla y redacta mi primer encargo para un agente.',

  escaleraH: 'La escalera',
  escaleraSub: 'Entras en el escalón que te sirve.',
  escalera: [
    {
      n: 'Nivel 0 · Arranque (gratis, ya en video):',
      l: 'dejas listo a tu agente y aprendes a encargarle.',
      m: [
        'Encárgalo bien: el agente trabaja y tú apruebas',
        'Tu suscripción de Claude lista para trabajar hoy',
        'Un navegador que el agente maneja por ti (BrowserOS)',
        'Jala skills de GitHub y dale oficio a tu agente',
      ],
    },
    {
      n: 'Principiante:',
      l: 'una victoria por sesión.',
      m: [
        'Que el agente te inscriba, agende y llene formularios',
        'De la reunión a los pendientes sin tomar notas',
        'Reclama un reembolso con el expediente ya armado',
        '¿Te sirve esa herramienta? Veredicto en un mensaje',
        'Imágenes que sí parecen de tu marca',
        'Tu perfil de LinkedIn listo para que te encuentren',
        'Tu dominio y tu correo bien configurados, sin adivinar',
      ],
    },
    {
      n: 'Intermedio:',
      l: 'sistemas que corren solos.',
      m: [
        'Tus llaves en una bóveda: el agente las usa sin verlas',
        'Un segundo cerebro que se llena solo (Obsidian)',
        'Rutinas: el agente trabaja aunque no estés',
        'Escribe tu skill y no expliques lo mismo dos veces',
        'Conoce tu mercado con fuentes públicas y Apollo',
        'De la palabra clave a la página publicada (OpenSEO)',
        'Lee tus anuncios sin abrir el administrador',
        'LinkedIn: clientes, posts y comentarios con tu voz',
        'Correos uno a uno que sí llegan a la bandeja',
        'Videos con tu cara y tu voz sin grabarte',
        'Llega preparado: tu resumen 10 minutos antes',
        'Propuesta y contrato a partir del anterior',
      ],
    },
    {
      n: 'Avanzado:',
      l: 'infraestructura y equipo.',
      m: [
        'Créditos para tu proyecto: toca todas las puertas',
        'Publica tu aplicación sin administrar servidores',
        'Modelos abiertos en Kaggle sin pagar por uso',
        'Paga menos: qué modelo usar y cuánto cuesta cada corrida',
        'Protege tu negocio: correo, web, accesos y agentes',
        'WhatsApp para clientes por la vía oficial',
        'Un equipo de agentes con gerente',
        'Mira en un tablero lo que hicieron tus agentes',
      ],
    },
    { n: 'Cereza:', l: 'diriges todo desde el celular.', m: ['Hermes en tu WhatsApp: diriges todo desde el celular'] },
  ],

  formH: 'Apúntate y llévate lo gratis',
  formBoton: 'Apuntarme',
  formNota: 'Solo te escribo para avisarte del curso. Te das de baja cuando quieras.',
  listo1: 'Listo, quedaste en la lista. Aquí está la biblioteca de prompts:',
  listoLiga: 'abrir la biblioteca',
  listo2: 'Te aviso cuando salga cada módulo.',

  quienH: 'Quién enseña',
  quien: 'Victor Jiménez Gallo, de León, Guanajuato. Experto en procesos comerciales educativos + IA.',
  quienIa: 'Parte del video usa voz y avatar generados con IA a partir de mi voz y mi cara. Te lo digo desde aquí.',
  quienMasH: 'Mis credenciales',
  quienMas: 'EBC, AMIB Figura III y CS50. Enseño lo que uso todos los días, con los tropiezos anotados.',

  noEsH: 'Lo que este curso no es',
  noEs: 'No promete ingresos, ventas ni resultados. Enseña a encargar trabajo.',
  noEsMas: [
    'No es el curso de una herramienta. Las herramientas cambian y el método se queda.',
    'No enseña atajos que te cierran la cuenta: mensajes masivos desde números no oficiales, bots en LinkedIn ni correo masivo en frío.',
    'No te quita el criterio: el agente hace y tú apruebas.',
  ],

  faqH: 'Preguntas frecuentes',
  faq: [
    [
      '¿Cuánto cuesta el curso?',
      'El Nivel 0 y la biblioteca de prompts son gratis. Los demás niveles serán de pago y todavía no tienen precio: prefiero no anunciar uno que luego cambie. Si te apuntas a la lista, te aviso del precio antes de abrir y entonces decides. Apuntarte no te compromete a comprar nada.',
    ],
    [
      '¿Cuándo sale?',
      'El Nivel 0 ya salió: 7 de sus 8 lecciones están en video, gratis, y la que falta viene en camino. Los niveles de pago no tienen fecha: los grabo cuando haya 50 personas en la lista de espera; por eso apuntarte sí cambia algo. Mientras tanto te llevas la biblioteca de prompts para empezar a encargar trabajo.',
    ],
    [
      '¿Necesito saber programar?',
      'No. El Nivel 0 está pensado para quien nunca ha programado: copias la instrucción, el agente hace el trabajo y tú apruebas cada paso. Sí necesitas una computadora y un plan de pago de Claude, que contratas aparte con ellos. Los niveles avanzados son más técnicos, pero el método es el mismo.',
    ],
    [
      '¿Los videos están hechos con IA?',
      'Sí, en parte. La voz y el avatar que aparece en un círculo se generan con IA a partir de mi voz y de mi cara. Lo que ves en pantalla es un agente haciendo el trabajo, paso por paso. El contenido sale de lo que yo hago todos los días con mis propios agentes.',
    ],
    [
      '¿Qué diferencia hay entre un chatbot y un agente de IA?',
      'Un chatbot solo contesta lo que le preguntas. Un agente de IA es un programa que hace la tarea completa. Abre páginas en tu navegador, llena formularios, busca información y te deja el resultado para que lo apruebes. El curso te enseña a encargarle ese trabajo y a ponerle límites.',
    ],
  ] as [string, string][],

  cierre: 'Este curso es la tercera.',
};

/** /cursos/prompts: los 7 del Arranque, públicos e indexables. */
export const P = {
  title: 'Prompts para agentes de IA, gratis y en español',
  desc: 'Los 7 prompts del Arranque del curso, listos para copiar: la instrucción ya escrita que le pegas a tu agente de IA. Apúntate y recibe los demás.',
  rotulo: 'Curso · Biblioteca de prompts',
  h1: 'Prompts para tu agente, listos para copiar y pegar',
  queEs: 'Un prompt es la instrucción ya escrita que copias y pegas a tu agente: el programa de IA que hace el trabajo por ti.',
  dato: 'Aquí van gratis los 7 del Arranque, cerca del 10 % de la biblioteca. Los otros 61 te llegan al apuntarte.',
  boton: 'Apuntarme y recibir los demás',
  corchetes: 'Llena los [corchetes] con tus datos antes de pegarlo.',
  formH: 'Apúntate y recibe los otros 61',
  volver: { href: '/cursos', label: 'El curso completo, nivel por nivel' },
  nivel0: { href: '/cursos/nivel-0', label: 'Mira cada prompt en acción: el Nivel 0 en video, gratis' },
};

/** /cursos/biblioteca: los 68, noindex; se llega desde el mensaje de éxito del formulario. */
export const B = {
  title: 'Biblioteca de prompts del curso',
  desc: 'Los 68 prompts del curso «Pon a los agentes a hacer el trabajo», por nivel, listos para copiar.',
  version: 'Versión 1. Si alguno te falla, dímelo y lo corrijo.',
  versionLiga: { href: '/cursos', label: 'Volver al curso' },
  rotulo: 'Curso · Pon a los agentes a hacer el trabajo',
  h1: 'Biblioteca de prompts: 68 instrucciones para tu agente',
  queEs: 'Un prompt es la instrucción ya escrita que copias y pegas a tu agente. Llena los [corchetes] con tus datos.',
  nivelesSub: {
    Arranque: 'dejas listo a tu agente y aprendes a encargarle',
    Principiante: 'una victoria por sesión',
    Intermedio: 'sistemas que corren solos',
    Avanzado: 'infraestructura y equipo',
    Cereza: 'diriges todo desde el celular',
  } as Record<string, string>,
};

/** /cursos/nivel-0: las lecciones publicadas del Nivel 0, en video y en orden. Sin fecha para la que falta. */
export const N0 = {
  title: 'Curso gratis de agentes de IA: Nivel 0 en video',
  desc: 'El Nivel 0 del curso, gratis y en español: encargarle bien a un agente, revisar lo que entrega, darle un navegador y skills. Cada lección trae su prompt.',
  rotulo: 'Curso · Nivel 0 · Arranque · gratis',
  h1: 'Tu agente regresa con preguntas porque nadie te enseñó a encargarle',
  bajada:
    'Si le pides algo en un renglón, adivina o te pregunta todo, y terminas haciéndolo tú. Un agente es un programa de IA que hace el trabajo por ti: abre páginas, compara y llena formularios. Aquí lo ves trabajar en pantalla. Tú encargas y apruebas.',
  queEs: 'Cada lección trae su prompt: la instrucción ya escrita que copias y pegas a tu agente.',
  cuenta: (hay: number, total: number, faltan: number) =>
    faltan > 0
      ? `${hay} de ${total} lecciones, de unos 4 minutos cada una. La que falta viene en camino.`
      : `Las ${total} lecciones, de unos 4 minutos cada una.`,
  ia: 'La voz y la cara de Victor en estos videos se generaron con IA a partir de las suyas, con su autorización.',
  copiar: 'El prompt de esta lección, para pegarlo a tu agente:',
  verPrompt: 'Ver el prompt',
  transcripcion: 'Leer la transcripción',
  falta: (n: number) => (n === 1 ? 'Falta una lección del módulo M01 y viene en camino.' : `Faltan ${n} lecciones y vienen en camino.`),
  sigueH: 'Para seguir',
  sigue: 'Los prompts del Arranque, listos para copiar, y la lista de espera para los demás niveles:',
  ligaPrompts: 'ver los prompts',
  ligaCurso: 'apuntarme',
  cierre: 'Este curso es la tercera.',
};
