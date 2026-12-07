/**
 * Textos de la página «Showroom»: /showroom ↔ /en/showroom (encargo del 7-dic-2026).
 * Son el texto FINAL, versión 2 (tras lectores a ciegas; `~/.hermes/omona/showroom/v2.es.md` y `v2.en.md`): aquí solo se acomodan en
 * campos para maquetarlos. No se reescriben, no se resumen y no se les agregan frases, cifras ni adjetivos.
 *
 * Candados: sin logotipo de SuperLeads ni la dirección del tablero interno, solo el nombre «SuperLeads» en texto.
 */
import { whatsappHref } from '@/lib/whatsapp';

export type Lang = 'es' | 'en';

export const ES_PATH = '/showroom';
export const EN_PATH = '/en/showroom';

/** La pantalla real, difuminada (1600 × 841). */
export const IMAGEN = { src: '/showroom/tablero.jpg', ancho: 1600, alto: 841 } as const;

export type Liga = { label: string; href: string };
/** Renglón con el arranque en negrita: «**Se les pide por WhatsApp.** Con un mensaje…». `t` vacío si es solo la negrita. */
export type Renglon = { b: string; t: string };
/** Una parada del recorrido: nombre · Qué hace · Por qué importa. */
export type Parada = { nombre: string; hace: string; importa: string };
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
  sala1: {
    id: string;
    h2: string;
    entrada: string;
    mensaje: string;
    chatbot: Columna;
    agente: Columna;
    nota: string;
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
    paradas: Parada[];
    faltaH: string;
    falta: Renglon[];
    ligaCaso: Liga;
    /** De dónde sale «52 de cada 100» (medición publicada). */
    ligaMedicion: Liga;
    ligaGithub: Liga;
  };
  seguridad: { texto: string; liga: Liga };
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
    explicacion: 'Un agente es un programa que trabaja solo en una tarea de tu negocio. No nada más contesta: la hace completa.',
    dato: 'Revisamos 593 sitios de negocios latinos en Estados Unidos. En casi 9 de cada 10 (88.7 %) no hay forma de escribirles y recibir respuesta al momento.',
    datoPie: 'Lo medimos nosotros el 26 de noviembre de 2026, en negocios de grupos de comerciantes latinos de cada ciudad.',
    ligasInternas: [
      { label: 'Ver la diferencia ↓', href: '#diferencia' },
      { label: 'Recorrer un equipo real ↓', href: '#recorrido' },
    ],
    sala1: {
      id: 'diferencia',
      h2: 'El mismo mensaje, dos resultados.',
      entrada: 'Martes, 9:40 de la noche. Tu negocio ya cerró. Una clienta escribe:',
      mensaje: '«Hola, ¿cuánto cuesta y tienen lugar esta semana?»',
      chatbot: {
        titulo: 'Con un chatbot',
        pasos: ['Contesta: «Gracias por escribir. Nuestro horario es de 9 a 6.»', 'Y ya.'],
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
      nota: 'Es un ejemplo, no un caso real: así trabaja un agente que les contesta a tus clientes. El tuyo lo armamos nosotros según cómo vende tu negocio.',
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
      entrada:
        'Soy Victor Gallo, fundador de Omona. Esto no es una demostración armada: es la pantalla que uso todos los días en SuperLeads, la empresa donde trabajo vendiendo sistemas de inscripciones a escuelas. Los agentes hacen el trabajo que se repite y yo los dirijo desde WhatsApp.',
      puente: 'Tú no vendes a escuelas. Pero estas siete tareas también están en tu negocio.',
      imagenAlt: 'Pantalla real del tablero con el que una persona dirige más de 45 agentes en SuperLeads, borrosa a propósito para que no se lean datos de clientes.',
      imagenPie: 'La pantalla real, el 1 de diciembre de 2026. Está borrosa a propósito: trae datos de clientes.',
      paradasH: 'Las 7 paradas',
      rotuloHace: 'Qué hace',
      rotuloImporta: 'Por qué importa',
      paradas: [
        {
          nombre: 'La coordinadora',
          hace: 'Le pido las cosas por WhatsApp, con texto o con nota de voz. Ella reparte el trabajo y cada mañana me dice qué me toca a mí.',
          importa: 'Diriges a todos desde tu teléfono. Y aquí nada sale a mi nombre sin que yo lo apruebe.',
        },
        {
          nombre: 'El que prepara cada reunión',
          hace: 'Investiga al cliente antes de la reunión y me manda el resumen ese mismo día.',
          importa: 'Llegas sabiendo con quién hablas, sin gastar tu tiempo en buscarlo.',
        },
        {
          nombre: 'El que te dice a quién escribirle hoy',
          hace: 'Cada mañana me dice a quién escribirle, qué decirle y por qué.',
          importa: 'En 52 de cada 100 conversaciones de venta que medimos, nadie le propuso al cliente el siguiente paso. Ahí se pierde la venta.',
        },
        {
          nombre: 'El que confirma las citas',
          hace: 'Les escribe a los clientes que tienen reunión para confirmar que van a llegar.',
          importa: 'Una cita que se olvida es una venta que no pasa.',
        },
        {
          nombre: 'El que recupera a los clientes que dejaron de contestar',
          hace: 'Ordena la lista de clientes y arma un plan de 30 días para volver a hablar con ellos.',
          importa: 'Ya gastaste en conseguir a esos clientes. Volver a hablarles cuesta menos que conseguir nuevos.',
        },
        {
          nombre: 'Los que hacen que te encuentren',
          hace: 'Unos escriben, otros arman el video y otros lo publican en cada red social. Uno más cuida que el negocio aparezca en Google.',
          importa: 'Si no te encuentran, nadie te escribe.',
        },
        {
          nombre: 'La supervisora',
          hace: 'Cada tarde revisa lo que hicieron los demás, encuentra lo que falló y lo corrige.',
          importa: 'Un agente que falla sin avisar es peor que no tenerlo. Ella revisa para que no tengas que revisar tú.',
        },
      ],
      faltaH: 'Lo que este equipo todavía no hace',
      falta: [
        { b: 'Contestarle a un cliente nuevo, como en el ejemplo de la Sala 1.', t: 'En este equipo esa parte sigue en prueba. Hoy trabaja detrás del vendedor: prepara, recuerda y da seguimiento.' },
        { b: 'Aquí no hay cifras de ventas ni nombres de clientes.', t: 'Esos datos son de SuperLeads.' },
        { b: 'SuperLeads no es cliente de Omona.', t: 'Es donde trabajo y donde armé este equipo.' },
      ],
      ligaCaso: { label: 'Ver el caso completo, con video de un minuto', href: '/casos/superleads' },
      ligaMedicion: { label: 'De dónde sale «52 de cada 100»: medición de SuperLeads, publicada', href: `${MEDICION}/README.es.md` },
      ligaGithub: { label: 'De dónde sale «más de 45 agentes»: mi perfil público de trabajo', href: GITHUB },
    },
    seguridad: {
      texto: 'Un agente con manos puede tocar tu dinero y tu correo. Por eso la seguridad va primero.',
      liga: { label: 'Mira cómo los cuidamos', href: '/seguridad' },
    },
    cierre: {
      h2: 'Esto mismo, en tu negocio.',
      texto: 'Omona te pone agentes así. Nosotros los instalamos; tú solo nos cuentas cómo vendes. Después los vigilamos todos los días y cuidamos que den resultado.',
      gana: 'Para qué sirve: que no se te vaya el cliente que escribió de noche y que no se te olvide la cita. Y que dejes de perder horas en tareas que se repiten.',
      precio: 'Tres planes: USD 250, 500 o 1,000 al mes, con uno, tres o todos los agentes. La instalación va incluida.',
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
    explicacion: "An agent is an AI program that handles one task in your business on its own. It doesn't just answer. It finishes the job.",
    dato: 'We checked 593 websites of Hispanic-owned businesses in the United States. On almost 9 out of 10 (88.7%), there is no way to send a message and get an answer right away.',
    datoPie: 'We measured this ourselves on November 26, 2026. The businesses are members of local Hispanic business groups.',
    ligasInternas: [
      { label: 'See the difference ↓', href: '#difference' },
      { label: 'Tour a real team ↓', href: '#tour' },
    ],
    sala1: {
      id: 'difference',
      h2: 'The same message, two results.',
      entrada: 'Tuesday, 9:40 at night. Your business is closed. A customer writes:',
      mensaje: '"Hi, how much is it, and do you have an opening this week?"',
      chatbot: {
        titulo: 'With a chatbot',
        pasos: ['It answers: "Thanks for your message. We are open from 9 to 6."', "That's it."],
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
      nota: 'This is an example, not a real case. It shows how an agent that answers your customers works. We build yours around how your business sells.',
      manosH: 'It can also do this',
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
      entrada:
        "I'm Victor Gallo, the founder of Omona. This isn't a staged demo. It's the screen I use every day at SuperLeads, the company I work for, which sells enrollment software to schools. The agents do the repetitive work, and I run them from WhatsApp.",
      puente: "You don't sell to schools. But your business has these seven tasks too.",
      imagenAlt: 'The real screen one person uses to run 45+ agents at SuperLeads, blurred on purpose so no customer data can be read. The screen is in Spanish.',
      imagenPie: 'The real screen on December 1, 2026. It is blurred on purpose because it shows customer data. The screen is in Spanish.',
      paradasH: 'The 7 stops',
      rotuloHace: 'What it does',
      rotuloImporta: 'Why it matters',
      paradas: [
        {
          nombre: 'The coordinator',
          hace: 'I ask for things on WhatsApp, by text or voice note. It hands out the work, and every morning it tells me what I need to do.',
          importa: 'You run everyone from your phone. And here, nothing gets sent under my name until I approve it.',
        },
        {
          nombre: 'The one that prepares every meeting',
          hace: 'It looks up the customer before the meeting and sends me a summary that same day.',
          importa: "You walk in knowing who you're talking to, without spending your own time on research.",
        },
        {
          nombre: 'The one that tells you who to contact today',
          hace: 'Every morning, it tells me who to contact, what to say, and why.',
          importa: 'In 52 out of 100 sales conversations we measured, nobody offered the customer a next step. That is where the sale is lost.',
        },
        {
          nombre: 'The one that confirms appointments',
          hace: 'It messages customers who have a meeting to confirm they are coming.',
          importa: "A forgotten appointment is a sale that doesn't happen.",
        },
        {
          nombre: 'The one that wins back customers who stopped replying',
          hace: 'It organizes the customer list and builds a 30-day plan to reach out to them again.',
          importa: 'You already paid to get those customers. Reaching out again costs less than finding new ones.',
        },
        {
          nombre: 'The ones that help people find you',
          hace: 'Some write, some make the video, and some post it on each social network. One more makes sure the business shows up on Google.',
          importa: "If people can't find you, nobody contacts you.",
        },
        {
          nombre: 'The supervisor',
          hace: 'Every afternoon, it checks what the others did, finds what failed, and fixes it.',
          importa: "An agent that fails silently is worse than having none. It checks so you don't have to.",
        },
      ],
      faltaH: "What this team doesn't do yet",
      falta: [
        { b: 'Answering a new customer, like in the Room 1 example.', t: 'On this team, that part is still being tested. Today it works behind the salesperson: it prepares, reminds, and follows up.' },
        { b: 'There are no sales numbers or customer names here.', t: 'That data belongs to SuperLeads.' },
        { b: 'SuperLeads is not an Omona customer.', t: 'It is where I work and where I built this team.' },
      ],
      ligaCaso: { label: 'See the full case study, with a one-minute video', href: '/en/case-studies/superleads' },
      ligaMedicion: { label: 'Where "52 out of 100" comes from: a SuperLeads measurement, published here', href: `${MEDICION}/README.md` },
      ligaGithub: { label: 'Where "45+ agents" comes from: my public work profile', href: GITHUB },
    },
    seguridad: {
      texto: "An agent that does real work can touch your money and your email. That's why security comes first.",
      liga: { label: 'See how we protect them', href: '/en/security' },
    },
    cierre: {
      h2: 'Same idea, applied to your business.',
      texto: 'Omona sets up agents like these for you. We install them. You just tell us how you sell. After that, we check on them every day and make sure they deliver.',
      gana: "What it is for: so you stop losing the customer who wrote at night, appointments don't get forgotten, and you stop losing hours to repetitive tasks.",
      precio: 'Three plans: $250, $500, or $1,000 a month, with one, three, or all of the agents. Setup is included.',
      planes: { label: 'See what each plan includes', href: '/#planes' },
      boton: { label: 'Ask for yours on WhatsApp', href: whatsappHref(EN_PATH) },
    },
  },
};
