/**
 * Textos de la página «Showroom»: /showroom ↔ /en/showroom (encargo del 7-dic-2026).
 * Son el texto FINAL, versión 3 («profundízalo», 7-dic-2026, tras lectores a ciegas; `~/.hermes/omona/showroom/v3/v3.es.md` y
 * `v3.en.md`): aquí solo se acomodan en campos para maquetarlos. No se reescriben, no se resumen y no se les agregan
 * frases, cifras ni adjetivos. De dónde sale cada «Así se ve» y cada hora de «Un día de este equipo»: al final de `v3.es.md`.
 *
 * Candados: sin logotipo de SuperLeads ni la dirección del tablero interno, solo el nombre «SuperLeads» en texto.
 * Los ejemplos son genéricos: sin nombres de clientes, escuelas, personas del equipo, montos ni métricas internas.
 */
import { whatsappHref } from '@/lib/whatsapp';

export type Lang = 'es' | 'en';

export const ES_PATH = '/showroom';
export const EN_PATH = '/en/showroom';

/** La pantalla real, difuminada (1600 × 841). */
export const IMAGEN = { src: '/showroom/tablero.jpg', ancho: 1600, alto: 841 } as const;

/**
 * El video vertical del encabezado (9:16, autoalojado, sin voz). `null` = la página sale sin el bloque del video y el
 * encabezado queda como en la versión 2. `segundos` es la duración real del archivo: el pie la dice.
 */
export type Video = { src: string; poster: string; ancho: number; alto: number; segundos: number };
export const VIDEO: Video | null = { src: '/showroom/reel.mp4', poster: '/showroom/reel.jpg', ancho: 720, alto: 1280, segundos: 37 };

export type Liga = { label: string; href: string };
/** Renglón con el arranque en negrita: «**Se les pide por WhatsApp.** Con un mensaje…». `t` vacío si es solo la negrita. */
export type Renglon = { b: string; t: string };
/** Una parada del recorrido: nombre · Qué hace · Por qué importa · «Así se ve» (un ejemplo genérico y verdadero; plegado). */
export type Parada = { nombre: string; hace: string; importa: string; asi?: string };
/** Un momento de «Un día de este equipo»: la hora y qué pasa. */
export type Momento = { hora: string; que: string };
/** Una pregunta del dueño con su respuesta (solo hechos ya publicados en el sitio). */
export type Pregunta = { p: string; r: string };
/** Una columna de la Sala 1: título, pasos numerados y cierre. */
export type Columna = { titulo: string; pasos: string[]; cierre: string };

type Textos = {
  path: string;
  title: string;
  desc: string;
  /** Breadcrumb del JSON-LD (no se ve en la página). */
  inicio: string;
  nombre: string;
  /** Rótulo accesible de la franja de seguridad (no se ve). */
  seguridadAria: string;
  ceja: string;
  h1: string;
  bajada: string;
  explicacion: string;
  dato: string;
  datoPie: string;
  ligasInternas: Liga[];
  /** Pie y nombre accesible del video del encabezado. */
  videoPie: (segundos: number) => string;
  videoAria: string;
  sala1: {
    id: string;
    h2: string;
    /** Rótulo sobre el caso: se dice que es un ejemplo ANTES de leerlo. */
    rotuloEjemplo: string;
    entrada: string;
    mensaje: string;
    chatbot: Columna;
    agente: Columna;
    /** Qué es ejemplo y qué ya hace el equipo real, de frente. El último párrafo termina con `notaLiga`. */
    nota: string[];
    notaLiga: Liga;
    manosH: string;
    manosIntro: string;
    manos: string[];
  };
  sala2: {
    id: string;
    h2: string;
    entrada: string;
    /** Puente entre el equipo de SuperLeads y el negocio del lector. */
    puente: string;
    imagenAlt: string;
    imagenPie: string;
    paradasH: string;
    rotuloHace: string;
    rotuloImporta: string;
    rotuloAsi: string;
    paradas: Parada[];
    dia: { id: string; h: string; intro: string; momentos: Momento[] };
    dirige: { h: string; items: Renglon[] };
    faltaH: string;
    falta: Renglon[];
    ligaCaso: Liga;
    /** De dónde sale «52 de cada 100» (medición publicada). */
    ligaMedicion: Liga;
    ligaGithub: Liga;
  };
  seguridad: { texto: string; liga: Liga };
  preguntas: { id: string; h2: string; items: Pregunta[] };
  /** `planes`: liga informativa a los planes. `boton`: el único llamado de la página (WhatsApp). */
  cierre: { h2: string; texto: string; gana: string; precio: string; planes: Liga; boton: Liga };
};

const GITHUB = 'https://github.com/victorgalloo/victorgalloo/blob/aafb073/README.md';
const MEDICION = 'https://github.com/victorgalloo/superleads-ai-aws-nvidia/blob/main';

export const T: Record<Lang, Textos> = {
  es: {
    path: ES_PATH,
    title: 'Showroom: mira la diferencia entre un chatbot y un agente | Omona',
    desc: 'Un chatbot te contesta y ya. Un agente tiene manos. Mira qué hace cada uno con el mismo mensaje y recorre un equipo real de más de 45 agentes que dirige una sola persona.',
    inicio: 'Inicio',
    nombre: 'Showroom',
    seguridadAria: 'Seguridad',
    ceja: 'Showroom',
    h1: 'Te venden inteligencia artificial y te instalan un chatbot.',
    bajada: 'Un chatbot te contesta y ya. Un agente tiene manos.',
    explicacion: 'Nosotros instalamos agentes: programas que trabajan solos en una tarea de tu negocio. No nada más contestan: la hacen completa.',
    dato: 'Revisamos 593 sitios de negocios latinos en Estados Unidos. En casi 9 de cada 10 (88.7 %) no hay forma de escribirles y recibir respuesta al momento.',
    datoPie: 'Lo medimos nosotros el 26 de noviembre de 2026. Abrimos la página de cada negocio de los grupos de comerciantes latinos de Fort Worth, Texas, y de New Jersey. Buscamos un botón de WhatsApp, de mensaje de texto o un chat.',
    ligasInternas: [
      { label: 'Ver la diferencia ↓', href: '#diferencia' },
      { label: 'Recorrer un equipo real ↓', href: '#recorrido' },
      { label: 'Un día de este equipo ↓', href: '#dia' },
    ],
    videoPie: (n) => `${n} segundos, sin voz: la diferencia y el equipo, en un vistazo.`,
    videoAria: 'Video vertical con música y sin voz: lo que hace un chatbot y lo que hace un agente con el mismo mensaje, y el equipo real de agentes.',
    sala1: {
      id: 'diferencia',
      h2: 'El mismo mensaje, dos resultados.',
      rotuloEjemplo: 'Ejemplo',
      entrada: 'Martes, 9:40 de la noche. Tu negocio ya cerró. Una clienta escribe:',
      mensaje: '«Hola, ¿cuánto cuesta y tienen lugar esta semana?»',
      chatbot: {
        titulo: 'Con un chatbot',
        pasos: [
          'Contesta: «Gracias por escribir. Nuestro horario es de 9 a 6.»',
          'Y ya.',
        ],
        cierre: 'Mañana alguien tiene que acordarse de escribirle. Si nadie se acuerda, se fue.',
      },
      agente: {
        titulo: 'Con un agente',
        pasos: [
          'Le contesta con el precio que tú le diste.',
          'Revisa tu agenda y le ofrece dos horarios.',
          'Aparta la cita y te avisa.',
          'Un día antes le manda el recordatorio.',
          'Si pidió una cotización y no contestó, le vuelve a escribir a los dos días.',
          'Lo anota en tu lista de clientes.',
        ],
        cierre: 'Tú te enteras en la mañana, con la cita ya en la agenda.',
      },
      nota: [
        'Esto es un ejemplo para ver la diferencia. No es un caso real.',
        'Lo que ya es real: el equipo de abajo hace todos los días tres de esos pasos. Recuerda la cita, le vuelve a escribir a quien no contestó y lo anota en la lista de clientes. Ahí, al cliente nuevo todavía le contesta primero un vendedor.',
        'El agente que contesta es uno de los que instala Omona. Responde en menos de un minuto, en español o en inglés, y solo da los precios de tu lista.',
      ],
      notaLiga: { label: 'Ver cómo funciona', href: '/comercial-ia' },
      manosH: 'También tiene manos para esto',
      manosIntro: 'Un agente no nada más platica. Entra a los programas que ya usas y hace el trabajo:',
      manos: [
        'Recordar citas.',
        'Buscar clientes nuevos e investigarlos antes de que les hables.',
        'Escribir correos personalizados, uno por cliente.',
        'Conciliar tus facturas: revisar que lo que cobraste coincida con lo que te pagaron.',
        'Sacar tu inventario.',
        'Abrir una página de internet y llenar el trámite él solo.',
      ],
    },
    sala2: {
      id: 'recorrido',
      h2: 'Recorre un equipo real: más de 45 agentes, dirigidos por una persona.',
      entrada: 'Soy Victor Gallo, cofundador de Omona. Lo de arriba era un ejemplo. Esto ya es real: es la pantalla que uso todos los días en SuperLeads, la empresa donde trabajo vendiendo sistemas de inscripciones a escuelas. Los agentes hacen el trabajo que se repite y yo los dirijo desde WhatsApp.',
      puente: 'Tú no vendes a escuelas. Pero estas siete tareas también están en tu negocio.',
      imagenAlt: 'Pantalla real del tablero con el que una persona dirige más de 45 agentes en SuperLeads, borrosa a propósito para que no se lean datos de clientes.',
      imagenPie: 'La pantalla real, el 1 de diciembre de 2026. Está borrosa a propósito: trae datos de clientes.',
      paradasH: 'Las 7 paradas',
      rotuloHace: 'Qué hace',
      rotuloImporta: 'Por qué importa',
      rotuloAsi: 'Así se ve',
      paradas: [
        {
          nombre: 'La coordinadora',
          hace: 'Le pido las cosas por WhatsApp, con texto o con nota de voz. Ella reparte el trabajo y cada mañana me dice qué me toca a mí.',
          importa: 'Diriges a todos desde tu teléfono, sin aprender un programa nuevo.',
          asi: 'Le dicto un encargo en una nota de voz. Ella se lo pasa al agente que le toca y me contesta cuando quedó. A las 9 de la mañana me llega un solo mensaje con lo mío: por ejemplo, «te toca aprobar tres mensajes».',
        },
        {
          nombre: 'El que prepara cada reunión',
          hace: 'Investiga al cliente y me manda el resumen poco antes de la reunión.',
          importa: 'Llegas sabiendo con quién hablas, sin gastar tu tiempo en buscarlo.',
          asi: 'Tengo reunión a las 4. Diez minutos antes me llega al teléfono un aviso que se lee en un minuto. Dice quién es el cliente, en qué quedamos la última vez y qué proponerle hoy.',
        },
        {
          nombre: 'El que te dice a quién escribirle hoy',
          hace: 'Cada mañana me dice a quién escribirle, qué decirle y por qué.',
          importa: 'En 52 de cada 100 conversaciones de venta que medimos, nadie le propuso al cliente el siguiente paso. Ahí se pierde la venta.',
          asi: 'Me pone enfrente al cliente que toca hoy, con el motivo y el mensaje ya escrito. Un motivo de ejemplo: «pidió una propuesta y lleva una semana sin contestar».',
        },
        {
          nombre: 'El que confirma las citas',
          hace: 'Les escribe a los clientes que tienen reunión para confirmar que van a llegar.',
          importa: 'Una cita que se olvida es una venta que no pasa.',
          asi: 'Un cliente tiene reunión el jueves a las 4. El miércoles a las 4 le llega el recordatorio y el jueves a las 9 de la mañana, otro. Si contesta «confirmo», el agente le responde.',
        },
        {
          nombre: 'El que recupera a los clientes que dejaron de contestar',
          hace: 'Ordena la lista de clientes y arma un plan de 30 días para volver a hablar con ellos.',
          importa: 'Ya gastaste en conseguir a esos clientes. Volver a hablarles cuesta menos que conseguir nuevos.',
          asi: 'Revisa la lista completa y aparta a los que llevan más de un mes sin moverse. A los que ya están platicando con un vendedor no los toca. Por WhatsApp salen pocos mensajes al día, uno por uno. No son envíos masivos.',
        },
        {
          nombre: 'Los que hacen que te encuentren',
          hace: 'Unos escriben, otros arman el video y otros lo publican en cada red social. Uno más cuida que el negocio aparezca en Google.',
          importa: 'Si no te encuentran, nadie te escribe.',
          asi: 'En la mañana uno revisa el sitio y arregla lo que encuentra, como un título mal puesto o una página lenta. En la tarde otro mejora las páginas que salen en la segunda página de Google, para subirlas a la primera.',
        },
        {
          nombre: 'La supervisora',
          hace: 'Cada tarde revisa lo que hicieron los demás, encuentra lo que falló y lo corrige.',
          importa: 'Un agente que falla sin avisar es peor que no tenerlo. Ella revisa para que no tengas que revisar tú.',
          asi: 'Lee cómo le fue a cada agente. Si uno falló varias veces por lo mismo, le corrige la instrucción. Al día siguiente mide si sirvió; si no, lo regresa como estaba. Me lo cuenta en seis renglones.',
        },
      ],
      dia: {
        id: 'dia',
        h: 'Un día de este equipo',
        intro: 'Así corre hoy, hora por hora.',
        momentos: [
          { hora: '7:40 de la mañana', que: 'Una revisora lee lo que se publica hoy. Lo que no pasa, se rehace.' },
          { hora: '8:40', que: 'Se repasa lo pendiente: lo que pedí y lo que se atoró.' },
          { hora: '9:00', que: 'Me llega un WhatsApp con lo que me toca a mí. A los clientes con reunión hoy les llega su recordatorio.' },
          { hora: '10 minutos antes de cada reunión', que: 'El resumen del cliente, en mi teléfono.' },
          { hora: '3:30 de la tarde', que: 'Se mejoran las páginas que casi salen en la primera página de Google.' },
          { hora: '4:15', que: 'La supervisora revisa a cada agente y corrige al que falló.' },
          { hora: '6:00', que: 'El corte del día: qué se cerró, qué falló y qué falta que yo decida.' },
          { hora: '11:30 de la noche', que: 'Se guarda el registro del día.' },
        ],
      },
      dirige: {
        h: 'Cómo se dirige',
        items: [
          { b: 'Por WhatsApp.', t: 'Con texto o con nota de voz.' },
          { b: 'Lo que va a mi nombre empieza a prueba.', t: 'El agente escribe el mensaje y yo lo apruebo, hasta que le digo «ya manda solo».' },
          { b: 'Dos avisos al día.', t: 'En la mañana, lo que me toca a mí. En la tarde, lo hecho y lo pendiente.' },
        ],
      },
      faltaH: 'Lo que este equipo todavía no hace',
      falta: [
        { b: 'Contestarle él solo a un cliente nuevo, como en el ejemplo de arriba.', t: 'En este equipo esa parte sigue en prueba. Hoy al cliente nuevo le contesta un vendedor, y los agentes trabajan detrás de él: preparan, recuerdan y dan seguimiento.' },
        { b: 'Aquí no hay cifras de ventas ni nombres de clientes.', t: 'Esos datos son de SuperLeads.' },
        { b: 'SuperLeads no es cliente de Omona.', t: 'Es donde trabajo y donde armé este equipo. A ti te atiende Omona, la empresa que fundé.' },
      ],
      ligaCaso: { label: 'Ver el caso completo, con video de un minuto', href: '/casos/superleads' },
      ligaMedicion: { label: 'De dónde sale «52 de cada 100»: medición de SuperLeads, publicada', href: `${MEDICION}/README.es.md` },
      ligaGithub: { label: 'De dónde sale «más de 45 agentes»: mi perfil público de trabajo', href: GITHUB },
    },
    seguridad: {
      texto: 'Un agente con manos puede tocar tu dinero y tu correo. Por eso la seguridad va primero.',
      liga: { label: 'Mira cómo los cuidamos', href: '/seguridad' },
    },
    preguntas: {
      id: 'preguntas',
      h2: 'Lo que pregunta un dueño antes de pedirlo.',
      items: [
        { p: '¿Tengo que saber de tecnología?', r: 'No. Nosotros los instalamos y los conectamos; tú no configuras nada. Para tu WhatsApp y tus citas no necesitas página web.' },
        { p: '¿Y si se equivoca?', r: 'Trabaja con tus precios y tus reglas, y lo probamos antes de prenderlo. Si le piden algo que no está en tu lista, se lo pasa a una persona de tu equipo.' },
        { p: '¿Es seguro darle acceso?', r: 'Es una puerta más de tu negocio y la cuidamos. Cuidamos tu correo y tus contraseñas. También cuidamos que los datos de tus clientes no queden a la vista y que sea más difícil que alguien se haga pasar por ti.' },
        { p: '¿Con cuál empiezo?', r: 'Omona instala siete agentes, uno para cada parte de tu venta. Son: que te encuentren, la primera respuesta, la llamada perdida, el seguimiento, las citas, tu ficha de Google y tus pagos seguros. Escríbenos y revisamos cómo vendes hoy. Con eso vemos cuál te sirve primero. El plan de un agente cuesta USD 250 al mes.' },
      ],
    },
    cierre: {
      h2: 'Esto mismo, en tu negocio.',
      texto: 'Omona te pone agentes así. Nosotros los instalamos; tú solo nos cuentas cómo vendes. Después los vigilamos todos los días y cuidamos que den resultado.',
      gana: 'Para qué sirve: que no se te vaya el cliente que escribió de noche y que no se te olvide la cita. Y que dejes de perder horas en tareas que se repiten.',
      precio: 'Tres planes: USD 250, 500 o 1,000 al mes, con uno, tres o los siete agentes de Omona. La instalación va incluida.',
      planes: { label: 'Ver qué incluye cada plan', href: '/#planes' },
      boton: { label: 'Pide el tuyo por WhatsApp', href: whatsappHref(ES_PATH) },
    },
  },
  en: {
    path: EN_PATH,
    title: 'Showroom: see the difference between a chatbot and an AI agent | Omona',
    desc: 'A chatbot only answers. An AI agent does the work. See what each one does with the same message, and take a tour of a real team of 45+ agents run by one person.',
    inicio: 'Home',
    nombre: 'Showroom',
    seguridadAria: 'Security',
    ceja: 'Showroom',
    h1: 'They sell you AI, but all they install is a chatbot.',
    bajada: 'A chatbot only answers. An agent does the work.',
    explicacion: "We install agents: AI programs that each handle one task in your business on their own. They don't just answer. They finish the job.",
    dato: 'We checked 593 websites of Hispanic-owned businesses in the United States. On almost 9 out of 10 (88.7%), there is no way to send a message and get an answer right away.',
    datoPie: 'We measured this ourselves on November 26, 2026. We opened the website of every business in the local Hispanic business groups of Fort Worth, Texas, and New Jersey. We looked for a WhatsApp button, a text button, or a chat.',
    ligasInternas: [
      { label: 'See the difference ↓', href: '#difference' },
      { label: 'Tour a real team ↓', href: '#tour' },
      { label: 'A day with this team ↓', href: '#day' },
    ],
    videoPie: (n) => `${n} seconds, in Spanish, no voice-over: a quick look at the difference and the team.`,
    videoAria: 'Vertical video in Spanish, with music and no voice-over: what a chatbot does and what an agent does with the same message, and the real team of agents.',
    sala1: {
      id: 'difference',
      h2: 'One message, two outcomes.',
      rotuloEjemplo: 'Example',
      entrada: 'Tuesday, 9:40 p.m. Your business is closed. A customer writes:',
      mensaje: '"Hi, how much is it, and do you have an opening this week?"',
      chatbot: {
        titulo: 'With a chatbot',
        pasos: [
          'It answers: "Thanks for your message. We are open from 9 to 6."',
          "That's it.",
        ],
        cierre: 'Tomorrow, someone has to remember to write back. If nobody does, the customer is gone.',
      },
      agente: {
        titulo: 'With an agent',
        pasos: [
          'It answers with the price you gave it.',
          'It checks your calendar and offers two times.',
          'It books the appointment and lets you know.',
          'The day before, it sends a reminder.',
          "If the customer asked for a quote and didn't reply, it follows up two days later.",
          'It adds the customer to your customer list.',
        ],
        cierre: 'You find out in the morning, with the appointment already on your calendar.',
      },
      nota: [
        'This is an example to show the difference. It is not a real case.',
        "What's working today: the team below handles three of those steps every day. It sends the reminder, follows up with people who didn't reply, and logs it in the customer list. On that team, a salesperson still handles the first reply to new customers.",
        'The agent that answers is one of the agents Omona installs. It replies in under a minute, in English or Spanish, and only gives prices that are on your list.',
      ],
      notaLiga: { label: 'See how it works', href: '/en/commercial-ai' },
      manosH: 'What else it can do',
      manosIntro: "An agent doesn't just chat. It works inside the tools you already use:",
      manos: [
        'Send appointment reminders.',
        'Find new customers and look them up before you call.',
        'Write a personalized email for each customer.',
        'Check that your invoices match what you were paid.',
        'Count your inventory.',
        'Fill out online forms on its own.',
      ],
    },
    sala2: {
      id: 'tour',
      h2: 'Take a tour of a real team: 45+ agents, run by one person.',
      entrada: "I'm Victor Gallo, a co-founder of Omona. The part above was an example. This part is real: it's the screen I use every day at SuperLeads, the company I work for, which sells enrollment software to schools. The agents do the repetitive work, and I run them from WhatsApp.",
      puente: "You don't sell to schools. But your business has these seven tasks too.",
      imagenAlt: 'The real screen one person uses to run 45+ agents at SuperLeads, blurred on purpose so no customer data can be read. The screen is in Spanish.',
      imagenPie: 'The real screen on December 1, 2026. It is blurred on purpose because it shows customer data. The screen is in Spanish.',
      paradasH: 'The 7 stops',
      rotuloHace: 'What it does',
      rotuloImporta: 'Why it matters',
      rotuloAsi: 'See an example',
      paradas: [
        {
          nombre: 'The coordinator',
          hace: 'I ask for things on WhatsApp, by text or voice note. It assigns the work, and every morning it tells me what I need to do.',
          importa: 'You manage it all from your phone, with no new software to learn.',
          asi: "I record a voice note with a request. It passes the job to the right agent and gets back to me when it's done. At 9 a.m. I get one message with my own to-dos, like \"you need to approve three messages.\"",
        },
        {
          nombre: 'The one that prepares every meeting',
          hace: 'It looks up the customer and sends me a summary shortly before the meeting.',
          importa: "You walk in knowing who you're talking to, without spending your own time on research.",
          asi: 'I have a meeting at 4. Ten minutes before, my phone gets a note I can read in a minute. It says who the customer is, what we agreed on last time, and what to offer today.',
        },
        {
          nombre: 'The one that tells you who to contact today',
          hace: 'Every morning, it tells me who to contact, what to say, and why.',
          importa: 'In 52 out of 100 sales conversations we measured, nobody offered the customer a next step. That is where the sale is lost.',
          asi: "It shows me the customer to contact today, with the reason and the message already written. A sample reason: \"asked for a proposal and hasn't replied in a week.\"",
        },
        {
          nombre: 'The one that confirms appointments',
          hace: 'It messages customers who have a meeting to confirm they are coming.',
          importa: "A forgotten appointment is a sale that doesn't happen.",
          asi: 'A customer has a meeting on Thursday at 4. On Wednesday at 4 they get a reminder, and on Thursday at 9 a.m. they get another. If they reply "confirmed," the agent answers back.',
        },
        {
          nombre: 'The one that wins back customers who stopped replying',
          hace: 'It organizes the customer list and builds a 30-day plan to reach out to them again.',
          importa: 'You already paid to get those customers. Reaching out again costs less than finding new ones.',
          asi: 'It goes through the whole list and pulls out the customers with no activity for over a month. It leaves alone anyone who is already talking to a salesperson. On WhatsApp it sends only a few messages a day, one at a time. No mass messaging.',
        },
        {
          nombre: 'The ones that help people find you',
          hace: 'Some write, some make the video, and some post it on each social network. One more makes sure the business shows up on Google.',
          importa: "If people can't find you, nobody contacts you.",
          asi: 'In the morning, one checks the website and fixes what it finds, like a bad page title or a slow page. In the afternoon, another improves the pages that sit on page two of Google, to move them up to page one.',
        },
        {
          nombre: 'The supervisor',
          hace: 'Every afternoon, it checks what the others did, finds what failed, and fixes it.',
          importa: "An agent that fails silently is worse than having none. It checks so you don't have to.",
          asi: "It reads how each agent's day went. If one failed several times for the same reason, it rewrites that agent's instructions. The next day it checks whether the fix worked. If not, it puts things back. I get it all in six lines.",
        },
      ],
      dia: {
        id: 'day',
        h: 'A day with this team',
        intro: 'Here is how today runs, hour by hour.',
        momentos: [
          { hora: '7:40 a.m.', que: "A reviewer reads what goes out today. Anything that doesn't pass gets redone." },
          { hora: '8:40 a.m.', que: 'Anything unfinished gets reviewed: what I asked for and what got stuck.' },
          { hora: '9:00 a.m.', que: 'I get one WhatsApp message with my own to-dos. Customers with a meeting today get their reminder.' },
          { hora: '10 minutes before each meeting', que: 'The customer summary, on my phone.' },
          { hora: '3:30 p.m.', que: 'Pages that are close to page one of Google get improved.' },
          { hora: '4:15 p.m.', que: 'The supervisor checks each agent and fixes the one that failed.' },
          { hora: '6:00 p.m.', que: 'The daily wrap-up: what got done, what failed, and what I still need to decide.' },
          { hora: '11:30 p.m.', que: 'Everything done today goes into the log.' },
        ],
      },
      dirige: {
        h: 'How I run it',
        items: [
          { b: 'On WhatsApp.', t: 'By text or voice note.' },
          { b: 'At first, nothing goes out under my name without my approval.', t: 'The agent drafts each message and I approve it. Once I trust it, I let it send on its own.' },
          { b: 'Two updates a day.', t: 'In the morning, my own to-dos. In the afternoon, what got done and what is still open.' },
        ],
      },
      faltaH: "What this team doesn't do yet",
      falta: [
        { b: 'Answering a brand-new customer on its own, like in the example above.', t: 'On this team, that part is still being tested. Today a salesperson answers new customers, and the agents work behind them: they prepare, remind, and follow up.' },
        { b: 'There are no sales numbers or customer names here.', t: 'That data belongs to SuperLeads.' },
        { b: 'SuperLeads is not an Omona customer.', t: 'It is where I work and where I built this team. You would be working with Omona, the company I founded.' },
      ],
      ligaCaso: { label: 'See the full case study, with a one-minute video', href: '/en/case-studies/superleads' },
      ligaMedicion: { label: 'Where "52 out of 100" comes from: a SuperLeads measurement, published here', href: `${MEDICION}/README.md` },
      ligaGithub: { label: 'Where "45+ agents" comes from: my public work profile', href: GITHUB },
    },
    seguridad: {
      texto: "An agent that does real work can touch your money and your email. That's why security comes first.",
      liga: { label: 'See how we protect them', href: '/en/security' },
    },
    preguntas: {
      id: 'questions',
      h2: 'Questions owners ask first.',
      items: [
        { p: 'Do I need to be good with technology?', r: "No. We install them and connect them. You don't set up anything. You don't need a website for WhatsApp or appointments." },
        { p: 'What if it makes a mistake?', r: "It works with your prices and your rules, and we test it before we turn it on. If someone asks for something that isn't on your list, it hands the conversation to a person on your team." },
        { p: 'Is it safe to give it access?', r: "It's one more door into your business, so we lock it. We protect your email and passwords. We also keep your customers' info from getting out and make it harder for anyone to pretend to be you." },
        { p: 'Which one do I start with?', r: "Omona installs seven agents, one for each step of your sales process. They cover getting found, the first reply, missed calls, follow-up, appointments, your Google profile, and safe payments. Message us and we'll look at how you sell today. That tells us which one helps you first. The one-agent plan is $250 a month." },
      ],
    },
    cierre: {
      h2: 'Same idea, applied to your business.',
      texto: 'Omona sets up agents like these for you. We install them. You just tell us how you sell. After that, we check on them every day and keep pushing for results.',
      gana: "What it's for: so you stop losing customers who message after hours, appointments don't get forgotten, and you stop losing hours to repetitive tasks.",
      precio: 'Three plans: $250, $500, or $1,000 a month, with one, three, or all seven Omona agents. Setup is included.',
      planes: { label: 'See what each plan includes', href: '/#planes' },
      boton: { label: 'Message us on WhatsApp', href: whatsappHref(EN_PATH) },
    },
  },
};
