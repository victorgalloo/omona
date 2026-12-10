/**
 * Páginas de servicio por giro del Área 01 (frente 2 de posicionamiento/frentes.md).
 *
 * ChatGPT cita páginas de SERVICIO con título = servicio + público + lugar,
 * FAQPage y hreflang. Cada giro lleva solo el dato propio que la medición sí
 * separa (`por_categoria` de medicion_embudo_us_hispanos.json y
 * medicion_precios_handoff_us.json, ~/.hermes/omona/comercial/). Precio = el de
 * los planes de empleados digitales (`PLANES` en portada.ts, desde USD 250 al
 * mes, 2-dic-2026): la FAQ «¿Cuánto cuesta?» y el `AggregateOffer` del JSON-LD
 * salen de ahí. Cero sector educativo.
 *
 * Cifras de construcción (medición 26 y 28-nov-2026, cámaras hispanas FWHCC TX +
 * SHCCNJ NJ): 75 portadas activas (embudo) y 71 con texto (precios); 69 con
 * correo y sitio (lectura tipo aseguradora, medicion_seguro_us.json). Pago en línea
 * y financiamiento: 7-dic-2026, mismos 75 (medicion_pago_contratistas.json).
 * Si se re-mide, se cambian aquí y en /llms*.txt.
 */

export type GiroLang = 'es' | 'en';
export type Liga = { href: string; label: string };

export type GiroTexto = {
  path: string;
  other: Liga;
  title: string; // <title> absoluto, ≤ 55
  description: string; // ≤ 155
  eyebrow: string;
  h1: string;
  sub: string;
  ctaTool: Liga;
  ctaMail: Liga;
  dataEyebrow: string;
  dataSub: string;
  metrics: [string, string][];
  dataNota: string;
  porqueH: string;
  porque: string[];
  porqueFuente: Liga;
  oficiosH: string;
  oficiosSub: string;
  oficiosCols: [string, string, string];
  oficios: [string, string, string][];
  guionH: string;
  guionSub: string;
  guion: { rotulo: string; texto: string }[];
  etapasH: string;
  etapas: { k: string; h: string; p: string }[];
  candadosH: string;
  candados: string[];
  puenteH: string;
  puenteP: string;
  puenteLigas: Liga[];
  faqH: string;
  faq: { q: string; a: string }[];
  guiasH: string;
  guias: Liga[];
  servicio: string; // serviceType del JSON-LD
  audiencia: string;
  /** Pitch, paso 1: primera línea visible = el problema del cliente (si falta, se pinta `eyebrow`). */
  tension?: string;
  /** Pitch, paso 3: una cifra propia con muestra y fecha bajo el h1, ligada a su fuente. */
  dato?: { texto: string; fuente: Liga };
  /** Rótulo de la franja de correo (si falta, el de siempre). */
  puenteEyebrow?: string;
};

const MAIL_ES =
  'mailto:victor@omona.tech?subject=Contestadora%20biling%C3%BCe%20para%20contratistas%20%E2%80%94%20Omona';
const MAIL_EN = 'mailto:victor@omona.tech?subject=Bilingual%20contractor%20answering%20service%20%E2%80%94%20Omona';

const HBR = 'https://hbr.org/2011/03/the-short-life-of-online-sales-leads';

export const CONTRATISTAS: Record<GiroLang, GiroTexto> = {
  es: {
    path: '/comercial-ia/contratistas',
    other: { href: '/en/commercial-ai/contractors', label: 'English (US)' },
    title: 'Recepcionista bilingüe con IA para contratistas | Omona',
    description:
      'Contestadora bilingüe con IA para contratistas latinos en EE. UU.: respuesta en menos de 60 s, sin inventar cotizaciones y traspaso al dueño.',
    eyebrow: 'Área 01 · Por giro · Construcción y oficios · EE. UU.',
    h1: 'Recepcionista bilingüe con IA para contratistas en Estados Unidos.',
    sub: 'Para plomeros, técnicos de HVAC, electricistas, roofers y remodeladores latinos que están en la obra cuando suena el teléfono: el cliente recibe respuesta en español o en inglés en menos de 60 segundos, el agente pregunta lo necesario para el estimado sin inventar precios y te pasa el trabajo con un resumen.',
    ctaTool: { href: '/verificador-embudo-bilingue', label: 'Mide tu sitio gratis →' },
    ctaMail: { href: MAIL_ES, label: 'Escribir a Victor →' },
    dataEyebrow: 'Medición propia · 75 sitios de contratistas hispanos en EE. UU. (nov–dic 2026)',
    dataSub:
      'Lectura pasiva de las portadas públicas de los miembros de construcción y oficios de las cámaras hispanas de Fort Worth (TX) y New Jersey, sin enviar formularios:',
    metrics: [
      ['16 %', 'ofrece un canal de texto inmediato: chat, SMS o WhatsApp (12 de 75)'],
      ['40 %', 'tiene el teléfono como único canal rápido (30 de 75)'],
      ['24 %', 'no muestra ningún canal de contacto en la portada (18 de 75)'],
      ['12 %', 'ofrece el sitio en español y en inglés (9 de 75); en toda la muestra, 25.5 %'],
      ['90.1 %', 'no publica ninguna fuente de precio (64 de 71 sitios con texto)'],
      ['38.0 %', 'pide cotización a la medida (27 de 71); ninguno promete quién ni cuándo contesta'],
      ['2.7 %', 'tiene WhatsApp en su portada (2 de 75, 26-nov-2026); ninguno con el mensaje ya escrito'],
      ['2.7 %', 'deja pagar una factura en línea desde su portada (2 de 75, 7-dic-2026)'],
      ['14.7 %', 'ofrece financiamiento o pagos a plazos (11 de 75, 7-dic-2026)'],
    ],
    dataNota:
      'Los chats que se cargan solo con JavaScript no se ven en el HTML: las cifras de canal inmediato son un piso. Detalle por sitio privado; aquí solo agregados.',
    porqueH: 'Por qué el contratista pierde el trabajo en el primer minuto',
    porque: [
      'Cuando a un cliente se le revienta un tubo o se le apaga el aire, llama al primero de la lista y, si cae en buzón, marca al segundo. El contratista está arriba de un techo, manejando o con las manos ocupadas, y devuelve la llamada una hora después, cuando el cliente ya contrató a otro.',
      'En la medición, 4 de cada 10 contratistas dependen solo del teléfono y apenas 2.7 % (2 de 75) es bilingüe y además contesta por texto al instante. El estudio clásico de Harvard Business Review sobre 2,241 empresas de EE. UU. encontró que la primera respuesta tardaba 42 horas en promedio y que contestar en menos de una hora multiplicaba casi por 7 la probabilidad de calificar al cliente.',
    ],
    porqueFuente: { href: HBR, label: 'Fuente: The Short Life of Online Sales Leads, HBR, marzo 2011' },
    oficiosH: 'Qué pregunta primero el agente en cada oficio',
    oficiosSub:
      'Una sola pregunta por mensaje. La primera separa la emergencia del estimado; las reglas de traspaso están en código, no se le dejan al modelo.',
    oficiosCols: ['Oficio', 'Primera pregunta', 'Pasa a una persona en cuanto…'],
    oficios: [
      ['Plomería', '¿Está saliendo agua ahora mismo?', 'hay agua saliendo o huele a gas (con gas: salir de la casa y llamar al 911 o a la compañía de gas)'],
      ['HVAC', '¿Se quedó sin aire o sin calefacción?', 'hay adultos mayores, bebés o calor/frío extremo, o huele a quemado'],
      ['Electricidad', '¿Hay chispas, olor a quemado o se fue la luz en toda la casa?', 'hay chispas, humo o cables expuestos (primero: no tocar y cortar el breaker si es seguro)'],
      ['Techos (roofing)', '¿Es una gotera activa o una revisión o cotización?', 'hay gotera activa o daño por tormenta que necesita lona hoy'],
      ['Remodelación y obra general', '¿Qué quiere hacer y en qué código postal?', 'el cliente pide visita para estimado: el agente agenda, la persona cotiza'],
      ['Jardinería y paisajismo', '¿Es mantenimiento recurrente o un proyecto?', 'es un proyecto a la medida o una queja de un cliente actual'],
    ],
    guionH: 'Muestra: texto tras una llamada perdida, en los dos idiomas',
    guionSub:
      'Plantilla fija (sin IA) que sale por SMS o WhatsApp cuando no alcanzas a contestar. El cliente elige idioma con una letra y el agente sigue en ese idioma.',
    guion: [
      {
        rotulo: 'Primer mensaje (bilingüe)',
        texto:
          'Hola, le escribe [Negocio]. Vimos su llamada y estamos en una obra. ¿Seguimos en español (E) o en inglés (I)?\nHi, this is [Business]. We saw your call and we are on a job. Reply E for Spanish or I for English.',
      },
      {
        rotulo: 'Si contesta E',
        texto:
          'Gracias. Para mandarle a la persona correcta: ¿es una emergencia (agua, gas, sin luz o sin aire) o quiere un estimado?',
      },
      {
        rotulo: 'Si es estimado',
        texto:
          '¿En qué código postal es el trabajo? Con eso le confirmo si le damos servicio y le ofrezco horarios para la visita. El precio se lo da [Nombre] en persona.',
      },
      {
        rotulo: 'Al pasar el caso al dueño',
        texto:
          'Resumen: plomería · emergencia: no · fuga bajo el lavabo · ZIP 76106 · español · prefiere mañana 9–11 · fotos: sí. Llamar al cliente antes de las 5 pm.',
      },
    ],
    etapasH: 'Qué construimos para un contratista',
    etapas: [
      {
        k: '01',
        h: 'Captura en todos los canales',
        p: 'Llamada perdida, SMS, WhatsApp, formulario web y Google: todo cae en una sola bandeja y recibe el primer mensaje en menos de 60 segundos, de día o de noche.',
      },
      {
        k: '02',
        h: 'Calificación de una pregunta por turno',
        p: 'Tipo de trabajo, urgencia, código postal, si es dueño o inquilino y fotos. Lo que necesitas para decidir si vas, sin un formulario de 12 campos.',
      },
      {
        k: '03',
        h: 'Candado de precios en código',
        p: 'El agente solo menciona precios que estén en tu lista autorizada (por ejemplo, la visita de diagnóstico). Todo lo demás se agenda como visita para estimado.',
      },
      {
        k: '04',
        h: 'Traspaso con resumen al dueño o al estimador',
        p: 'Emergencias, clientes molestos o quien pide hablar con una persona pasan de inmediato, con el resumen del caso, para que nadie le vuelva a preguntar todo.',
      },
    ],
    candadosH: 'Lo que el agente nunca hace',
    candados: [
      'Dar un precio, descuento o fecha de terminación que no esté en tu lista autorizada.',
      'Diagnosticar por mensaje una fuga de gas, chispas o un riesgo eléctrico: manda a la persona y da la indicación de seguridad.',
      'Pedir datos de tarjeta o de cuenta bancaria por texto, ni mandar cambios de cuenta para pagos.',
      'Escribir por SMS a quien no dio su consentimiento: respeta STOP, el consentimiento previo de la TCPA y el registro A2P 10DLC de tu número.',
    ],
    puenteH: 'Si cobras por transferencia, tu correo también es parte del embudo',
    puenteP:
      'En la lectura tipo aseguradora de 69 contratistas de la misma muestra, 68.1 % no aplica DMARC en su dominio: cualquiera puede mandar una factura «a su nombre» con otra cuenta de banco. Solo 8.7 % cumple las 6 señales externas que revisa una aseguradora.',
    puenteLigas: [
      { href: '/blog/fraude-ach-wire-facturas-falsas-contratistas', label: 'Fraude ACH y wire en contratistas →' },
      { href: '/verificador-dmarc-spf', label: 'Revisa tu SPF y DMARC gratis →' },
    ],
    faqH: 'Preguntas frecuentes',
    faq: [
      {
        q: '¿Qué es una recepcionista bilingüe con IA para contratistas?',
        a: 'Es un agente que contesta llamadas perdidas, SMS, WhatsApp y formularios de tu negocio en español o en inglés en menos de 60 segundos, hace las preguntas del estimado una por una y te pasa el trabajo con un resumen. No sustituye al dueño: le quita el primer minuto.',
      },
      {
        q: '¿La IA puede dar cotizaciones a mis clientes?',
        a: 'Solo los precios que tú autorices por escrito, como la visita de diagnóstico. En la medición, 90.1 % de los contratistas no publica ningún precio y 38.0 % cotiza a la medida, así que por defecto el agente agenda la visita y el precio lo das tú.',
      },
      {
        q: '¿Qué conviene más: un servicio de contestación con personas o uno con IA?',
        a: 'Para un contratista conviene la mezcla: la IA contesta al instante y a cualquier hora en los dos idiomas, y las emergencias, los clientes molestos y el cierre pasan a una persona. Un servicio solo humano cobra por minuto o por llamada y casi nunca contesta por texto.',
      },
      {
        q: '¿Funciona por WhatsApp y por SMS en Estados Unidos?',
        a: 'Sí. Por SMS, el número debe estar registrado en A2P 10DLC y solo se escribe a quien dio su consentimiento (TCPA), respetando STOP. Por WhatsApp, se usa la plataforma de WhatsApp Business con la aceptación del cliente.',
      },
      {
        q: '¿Qué pasa con una emergencia de noche?',
        a: 'La primera pregunta separa la emergencia. Si hay agua saliendo, gas, chispas o una casa sin calefacción, el agente avisa de inmediato a la persona de guardia y le da al cliente la indicación de seguridad; no intenta resolverla por mensaje.',
      },
      {
        q: '¿Cuánto cuesta?',
        a: 'Va incluida en los planes de empleados digitales: USD 250, 500 o 1,000 al mes, con la instalación incluida. El de USD 250 trae una recepcionista y unas 1,000 conversaciones al mes.',
      },
      {
        q: '¿Cómo sé cómo está hoy mi sitio?',
        a: 'Con el verificador gratuito de respuesta rápida: en 2 segundos revisa 7 controles (texto inmediato, mensaje precargado, clic para llamar, formulario, agenda, español e inglés) y los compara con 593 negocios hispanos de EE. UU.',
      },
    ],
    guiasH: 'Para seguir leyendo',
    guias: [
      { href: '/blog/recepcionista-bilingue-ia-negocios-latinos', label: 'Recepcionista bilingüe con IA (593 sitios)' },
      { href: '/blog/traspaso-ia-a-vendedor-humano-candados-precios', label: 'Traspaso de IA a humano sin inventar precios' },
      { href: '/blog/informe-negocios-hispanos-estados-unidos-2026', label: 'Informe 2026: 534 negocios hispanos' },
      { href: '/blog/como-aparecer-en-chatgpt-contratistas', label: 'Cómo aparecer en ChatGPT si eres contratista' },
      { href: '/comercial-ia', label: 'Procesos comerciales + IA' },
      { href: '/kit-seo-contratistas', label: 'Kit de SEO para contratistas →' },
      { href: '/bookkeeping-en-espanol', label: 'Contabilidad mensual en español →' },
      { href: '/agente-contratos-de-limpieza', label: 'Agente de contratos de limpieza y jardinería →' },
    ],
    servicio: 'Recepcionista y contestadora bilingüe con IA para contratistas',
    audiencia: 'Contratistas y oficios hispanos en Estados Unidos (plomería, HVAC, electricidad, techos, remodelación)',
  },
  en: {
    path: '/en/commercial-ai/contractors',
    other: { href: '/comercial-ia/contratistas', label: 'Español (EE. UU.)' },
    title: 'Bilingual Contractor Answering Service (AI) | Omona',
    description:
      'Bilingual AI answering service for contractors, plumbers, HVAC and roofers: Spanish + English replies in under a minute, no invented quotes, clean handoff.',
    eyebrow: 'Area 01 · By industry · Construction & home services · US',
    h1: 'Bilingual answering service for contractors in the US, run by AI.',
    sub: 'For plumbing, HVAC, electrical, roofing and remodeling contractors who are on a job when the phone rings: every lead gets a reply in English or Spanish in under 60 seconds, the agent asks what the estimate needs without inventing prices, and hands you the job with a summary.',
    ctaTool: { href: '/en/speed-to-lead-checker', label: 'Check your website free →' },
    ctaMail: { href: MAIL_EN, label: 'Email Victor →' },
    dataEyebrow: 'Original data · 75 Hispanic contractor websites in the US (Nov–Dec 2026)',
    dataSub:
      'Passive read of the public homepages of construction and trades members of the Fort Worth (TX) and New Jersey Hispanic chambers, no forms submitted:',
    metrics: [
      ['16%', 'offer an instant text channel: chat, SMS or WhatsApp (12 of 75)'],
      ['40%', 'rely on the phone as their only fast channel (30 of 75)'],
      ['24%', 'show no contact channel at all on the homepage (18 of 75)'],
      ['12%', 'offer the site in both Spanish and English (9 of 75); 25.5% across the full sample'],
      ['90.1%', 'publish no public price source (64 of 71 sites with text)'],
      ['38.0%', 'ask for a custom quote (27 of 71); none promise who answers or when'],
      ['2.7%', 'have WhatsApp on their homepage (2 of 75, Nov 26, 2026); none with the message already written'],
      ['2.7%', 'let customers pay an invoice online from their homepage (2 of 75, Dec 7, 2026)'],
      ['14.7%', 'offer financing or payment plans (11 of 75, Dec 7, 2026)'],
    ],
    dataNota:
      'Chat widgets injected only by JavaScript are not visible in the HTML, so instant-channel figures are a floor. Per-site detail stays private; only aggregates are published.',
    porqueH: 'Why contractors lose the job in the first minute',
    porque: [
      'When a pipe bursts or the AC dies, the homeowner calls the first contractor on the list and, if it goes to voicemail, dials the next one. The contractor is on a roof, driving or elbow-deep in a job, and calls back an hour later, after the customer has already hired someone else.',
      'In our measurement, 4 in 10 contractors rely on the phone alone and only 2.7% (2 of 75) are bilingual and also answer by text instantly. The classic Harvard Business Review audit of 2,241 US companies found the average first response took 42 hours, and firms that replied within an hour were nearly 7 times as likely to qualify the lead.',
    ],
    porqueFuente: { href: HBR, label: 'Source: The Short Life of Online Sales Leads, HBR, March 2011' },
    oficiosH: 'What the agent asks first, trade by trade',
    oficiosSub:
      'One question per message. The first one separates an emergency from an estimate; handoff rules live in code, not in the model.',
    oficiosCols: ['Trade', 'First question', 'Hands off to a person as soon as…'],
    oficios: [
      ['Plumbing', 'Is water coming out right now?', 'water is actively leaking or there is a gas smell (gas: leave the house and call 911 or the gas utility)'],
      ['HVAC', 'Are you without cooling or without heat?', 'there are seniors or babies at home, extreme heat or cold, or a burning smell'],
      ['Electrical', 'Any sparks, burning smell, or is the whole house out?', 'there are sparks, smoke or exposed wires (first: do not touch, shut the breaker if safe)'],
      ['Roofing', 'Is it an active leak, or an inspection or quote?', 'there is an active leak or storm damage that needs a tarp today'],
      ['Remodeling & general contracting', 'What do you want done, and in which ZIP code?', 'the customer wants an estimate visit: the agent books it, a person prices it'],
      ['Landscaping', 'Is it recurring maintenance or a one-time project?', 'it is a custom project or a complaint from a current customer'],
    ],
    guionH: 'Sample: missed call text back, in both languages',
    guionSub:
      'A fixed template (no AI) sent by SMS or WhatsApp when you cannot pick up. The customer picks a language with one letter and the agent continues in it.',
    guion: [
      {
        rotulo: 'First message (bilingual)',
        texto:
          'Hi, this is [Business]. We saw your call and we are on a job. Reply E for Spanish or I for English.\nHola, le escribe [Negocio]. Vimos su llamada y estamos en una obra. ¿Seguimos en español (E) o en inglés (I)?',
      },
      {
        rotulo: 'If they reply I',
        texto: 'Thanks. So we send the right person: is this an emergency (water, gas, no power or no AC/heat) or do you want an estimate?',
      },
      {
        rotulo: 'If it is an estimate',
        texto:
          'What ZIP code is the job in? That lets me confirm we cover your area and offer you times for the visit. [Name] will give you the price in person.',
      },
      {
        rotulo: 'Handoff note to the owner',
        texto:
          'Summary: plumbing · emergency: no · leak under sink · ZIP 76106 · English · prefers tomorrow 9–11 · photos: yes. Call the customer before 5 pm.',
      },
    ],
    etapasH: 'What we build for a contractor',
    etapas: [
      {
        k: '01',
        h: 'Capture on every channel',
        p: 'Missed calls, SMS, WhatsApp, web forms and Google: everything lands in one inbox and gets its first reply in under 60 seconds, day or night.',
      },
      {
        k: '02',
        h: 'One-question-per-turn qualification',
        p: 'Job type, urgency, ZIP code, owner or renter, and photos. What you need to decide whether to roll a truck, without a 12-field form.',
      },
      {
        k: '03',
        h: 'Price guard in code',
        p: 'The agent only mentions prices that are on your authorized list (for example, the diagnostic visit fee). Everything else is booked as an estimate visit.',
      },
      {
        k: '04',
        h: 'Warm handoff to the owner or estimator',
        p: 'Emergencies, upset customers and anyone who asks for a person are passed on immediately with the case summary, so nobody has to repeat themselves.',
      },
    ],
    candadosH: 'What the agent never does',
    candados: [
      'Give a price, discount or completion date that is not on your authorized list.',
      'Troubleshoot a gas leak, sparks or an electrical hazard by text: it alerts a person and gives the safety instruction.',
      'Ask for card or bank account details by text, or send payment account changes.',
      'Text anyone who did not consent: it honors STOP, TCPA prior express consent and your A2P 10DLC registration.',
    ],
    puenteH: 'If you get paid by wire or ACH, your email is part of the funnel too',
    puenteP:
      'In the insurer-style outside-in read of 69 contractors from the same sample, 68.1% do not enforce DMARC on their domain: anyone can send an invoice “from you” with a different bank account. Only 8.7% pass all 6 external signals an insurer checks.',
    puenteLigas: [
      { href: '/blog/wire-fraud-ach-fraud-small-business', label: 'Wire & ACH fraud for small businesses →' },
      { href: '/en/dmarc-spf-checker', label: 'Check your SPF & DMARC free →' },
    ],
    faqH: 'Frequently asked questions',
    faq: [
      {
        q: 'What is a bilingual answering service for contractors?',
        a: 'It is an agent that answers missed calls, SMS, WhatsApp and web forms for your business in English or Spanish in under 60 seconds, asks the estimate questions one at a time and hands you the job with a summary. It does not replace the owner; it takes over the first minute.',
      },
      {
        q: 'Can an AI answering service give quotes to my customers?',
        a: 'Only the prices you authorize in writing, such as the diagnostic visit fee. In our measurement 90.1% of contractors publish no price and 38.0% quote custom work, so by default the agent books the visit and you give the price.',
      },
      {
        q: 'Human answering service or AI answering service for contractors?',
        a: 'For contractors the hybrid works best: AI answers instantly, around the clock, in both languages, and emergencies, upset customers and closing go to a person. A human-only service bills per minute or per call and rarely answers by text.',
      },
      {
        q: 'Does it work over WhatsApp and SMS in the United States?',
        a: 'Yes. For SMS the number must be registered for A2P 10DLC and you only text people who gave consent (TCPA), honoring STOP. For WhatsApp it uses the WhatsApp Business Platform with the customer’s opt-in.',
      },
      {
        q: 'What happens with an emergency at night?',
        a: 'The first question separates emergencies. If water is leaking, there is gas, sparks or a house without heat, the agent alerts the on-call person immediately and gives the customer the safety instruction; it does not try to solve it by text.',
      },
      {
        q: 'How much does it cost?',
        a: 'It is included in the digital employee plans: USD 250, 500 or 1,000 a month, setup included. The USD 250 plan comes with one receptionist and about 1,000 conversations a month.',
      },
      {
        q: 'How do I see where my website stands today?',
        a: 'Use the free speed-to-lead checker: in 2 seconds it reviews 7 checks (instant text, prefilled message, click-to-call, form, booking, Spanish and English) and compares them with 593 US Hispanic businesses.',
      },
    ],
    guiasH: 'Keep reading',
    guias: [
      { href: '/blog/bilingual-answering-service-ai-small-business', label: 'Bilingual answering service guide (593 sites)' },
      { href: '/blog/ai-to-human-handoff-sales-guardrails', label: 'AI-to-human handoff without invented prices' },
      { href: '/blog/hispanic-owned-business-digital-report-2026', label: '2026 report: 534 Hispanic-owned businesses' },
      { href: '/blog/how-contractors-show-up-on-chatgpt', label: 'How to get your contractor business on ChatGPT' },
      { href: '/en/commercial-ai', label: 'Bilingual commercial AI' },
      { href: '/en/roofing-seo-kit', label: 'Roofing SEO kit →' },
      { href: '/en/monthly-bookkeeping-services', label: 'Monthly bookkeeping in Spanish →' },
      { href: '/en/how-to-get-cleaning-contracts', label: 'Cleaning Contracts Agent →' },
    ],
    servicio: 'Bilingual AI answering service for contractors',
    audiencia: 'Hispanic-owned contractors and home service trades in the United States (plumbing, HVAC, electrical, roofing, remodeling)',
  },
};


/*
 * Finanzas y seguros (frente 2, segundo giro). Cifras de la categoría
 * «finance-insurance» de las mismas cámaras (FWHCC TX + SHCCNJ NJ): 88 portadas
 * activas (embudo, 26-nov-2026), 82 con texto (precios, 28-nov-2026) y 91 con
 * correo (medicion_us_hispanos.json, 26-nov-2026). La categoría incluye bancos y
 * cooperativas: se dice en la página. En esta página la IA se llama «recepcionista»
 * o «programa», nunca «agente»: el cliente es agente de seguros.
 */
const MAIL_SEG_ES =
  'mailto:victor@omona.tech?subject=Recepcionista%20biling%C3%BCe%20para%20seguros%20e%20impuestos%20%E2%80%94%20Omona';
const MAIL_SEG_EN =
  'mailto:victor@omona.tech?subject=Answering%20service%20for%20insurance%20and%20tax%20offices%20%E2%80%94%20Omona';

export const SEGUROS: Record<GiroLang, GiroTexto> = {
  es: {
    path: '/comercial-ia/seguros-e-impuestos',
    other: { href: '/en/commercial-ai/insurance-agencies', label: 'English (US)' },
    title: 'Recepcionista bilingüe para agencias de seguros | Omona',
    description:
      'Contesta en español o inglés en menos de un minuto a quien pide una cotización de seguro o una cita de impuestos. Sin inventar precios; el caso pasa a ti.',
    eyebrow: 'Por giro · Seguros, impuestos y contabilidad · EE. UU.',
    tension: 'Si nadie contesta cuando te piden una cotización, el cliente le escribe a la siguiente agencia.',
    h1: 'Recepcionista bilingüe para agencias de seguros y oficinas de impuestos.',
    dato: {
      texto:
        'Revisamos las páginas de 88 negocios hispanos de finanzas y seguros en EE. UU. en noviembre de 2026. Solo el 6.8 % (6 de 88) contesta por mensaje al instante y en los dos idiomas.',
      fuente: { href: '#datos', label: 'Cómo lo medimos ↓' },
    },
    sub: 'Tus clientes escriben antes de llamar y muchos cambian de idioma a media plática. Hoy un programa de IA contesta de día y de noche, pregunta una cosa a la vez y te pasa el caso con un resumen. La venta sigue siendo tuya: precios, pólizas y consejos los das tú.',
    ctaTool: { href: '/verificador-embudo-bilingue', label: 'Mide tu página gratis →' },
    ctaMail: { href: MAIL_SEG_ES, label: 'Escribir a Victor →' },
    dataEyebrow: 'Medición propia · 88 páginas de finanzas y seguros · noviembre de 2026',
    dataSub:
      'Leímos la página principal de los negocios de finanzas y seguros de dos cámaras de comercio hispanas: Fort Worth (Texas) y Nueva Jersey. Hay agencias de seguros, contadores, preparadores de impuestos, bancos y cooperativas. No llenamos ningún formulario.',
    metrics: [
      ['13.6 %', 'contesta por mensaje al instante: chat, mensaje de texto o WhatsApp (12 de 88)'],
      ['35.2 %', 'solo ofrece el teléfono para un contacto rápido (31 de 88)'],
      ['25.0 %', 'no muestra ninguna forma de contacto en su página principal (22 de 88)'],
      ['27.3 %', 'tiene su página en español y en inglés (24 de 88)'],
      ['6.8 %', 'hace las dos cosas: contesta al instante y en los dos idiomas (6 de 88)'],
      ['78.0 %', 'no publica ningún precio ni liga a precios (64 de 82 páginas con texto)'],
    ],
    dataNota:
      'Algunos chats aparecen hasta que la página termina de cargar y esta lectura no los ve. Por eso las cifras de mensaje al instante pueden quedarse cortas. El detalle por negocio es privado; aquí solo hay totales.',
    porqueH: 'Por qué la agencia pierde al cliente en el primer minuto',
    porque: [
      'Quien busca seguro de auto o alguien que le haga sus impuestos pregunta en varios lados a la vez. Si cae en el buzón, le escribe al siguiente. Tú estás con otro cliente y devuelves la llamada una hora después.',
      'En la medición, 2 de cada 3 de estos negocios (65.9 %) no contestan al instante ni ofrecen los dos idiomas. Harvard Business Review revisó 2,241 empresas de EE. UU. y la primera respuesta tardaba 42 horas en promedio. Las que contestaban en menos de una hora tenían casi 7 veces más probabilidad de avanzar con el cliente.',
    ],
    porqueFuente: { href: HBR, label: 'Fuente: Harvard Business Review, marzo de 2011' },
    oficiosH: 'Qué pregunta primero la recepcionista en cada tipo de oficina',
    oficiosSub:
      'Una sola pregunta por mensaje. La primera separa lo urgente de una cotización. Cuándo pasa el caso a una persona lo deciden reglas fijas, no la IA.',
    oficiosCols: ['Tipo de oficina', 'Primera pregunta', 'Pasa a una persona en cuanto…'],
    oficios: [
      ['Seguro de auto', '¿Busca una póliza nueva o ya tiene una con nosotros?', 'hubo un choque (si hay heridos: primero el 911) o el cliente quiere cancelar'],
      ['Seguro de casa o de negocio', '¿Qué quiere asegurar y en qué código postal?', 'quiere reportar un daño o su póliza vence hoy'],
      ['Seguro de vida y de salud', '¿La cobertura es para usted o para su familia?', 'pregunta qué plan le conviene: eso lo contesta una persona con licencia'],
      ['Preparación de impuestos', '¿Es su declaración personal o la de un negocio?', 'recibió una carta del IRS (la oficina de impuestos del gobierno) o tiene una fecha límite esta semana'],
      ['Contabilidad y nómina', '¿Quiere que le llevemos las cuentas cada mes o es algo de una sola vez?', 'es un cliente actual con un problema de nómina o de pagos'],
      ['Préstamos e hipotecas', '¿Es para comprar, para refinanciar o un préstamo para su negocio?', 'pide una tasa o una aprobación: eso lo da la persona autorizada'],
    ],
    guionH: 'Muestra: el mensaje que sale tras una llamada perdida, en los dos idiomas',
    guionSub:
      'Es un texto fijo, escrito por ti, que sale por mensaje de texto o WhatsApp cuando no alcanzas a contestar. El cliente elige idioma con una letra y la plática sigue en ese idioma.',
    guion: [
      {
        rotulo: 'Primer mensaje (en los dos idiomas)',
        texto:
          'Hola, le escribe [Agencia]. Vimos su llamada y estamos con un cliente. ¿Seguimos en español (E) o en inglés (I)?\nHi, this is [Agency]. We saw your call and we are with a client. Reply E for Spanish or I for English.',
      },
      {
        rotulo: 'Si contesta E',
        texto: 'Gracias. ¿Nos busca por un seguro nuevo, por una póliza que ya tiene o por sus impuestos?',
      },
      {
        rotulo: 'Si es un seguro nuevo',
        texto:
          '¿Qué quiere asegurar (auto, casa, negocio o vida) y en qué código postal? Con eso [Nombre] le prepara opciones. El precio se lo da [Nombre].',
      },
      {
        rotulo: 'Lo que te llega a tu WhatsApp',
        texto:
          'Resumen: seguro de auto · nuevo · 2 carros · código postal 77036 · español · su póliza actual vence el día 15 · prefiere llamada después de las 6 pm. No se le dio ningún precio.',
      },
    ],
    etapasH: 'Qué armamos para una agencia de seguros o una oficina de impuestos',
    etapas: [
      {
        k: '01',
        h: 'Contesta en todos lados',
        p: 'Llamada perdida, mensaje de texto, WhatsApp, formulario y Google llegan a un solo lugar. Cada cliente recibe respuesta en menos de 60 segundos, de día o de noche.',
      },
      {
        k: '02',
        h: 'Pregunta una cosa a la vez',
        p: 'Qué quiere asegurar o declarar, para quién, el código postal y cuándo vence lo que ya tiene. Lo que necesitas para cotizar, sin un formulario de 12 casillas.',
      },
      {
        k: '03',
        h: 'Solo dice los precios que tú apruebas',
        p: 'Si un precio no está en tu lista, no lo dice. Esa regla está escrita en el programa, no se la dejamos a la IA. Agenda una llamada contigo y la cotización la das tú.',
      },
      {
        k: '04',
        h: 'Te pasa el caso con un resumen',
        p: 'Un daño, una carta del IRS o un cliente molesto pasan directo a ti, con todo lo que ya contó. El resumen te llega por WhatsApp o mensaje de texto. Nadie le vuelve a preguntar lo mismo.',
      },
    ],
    candadosH: 'Lo que la recepcionista nunca hace',
    candados: [
      'Dar un precio, una cobertura o una tasa que no esté en tu lista aprobada.',
      'Recomendar una póliza o dar un consejo de impuestos: eso lo hace una persona con licencia.',
      'Pedir por mensaje el número de Seguro Social, el número de impuestos, la tarjeta o la cuenta del banco.',
      'Escribirle por mensaje a quien no dio permiso, o seguir escribiendo cuando el cliente pidió que no.',
    ],
    puenteEyebrow: 'También cuida tu correo',
    puenteH: 'Si mandas pólizas y facturas por correo, alguien puede mandarlas a tu nombre',
    puenteP:
      'Revisamos también el correo de 91 de estos negocios. 41 (45.1 %) no tienen activo el candado que evita correos falsos con su nombre (DMARC). Así llega una factura o un cambio de cuenta «de tu parte» que tú nunca mandaste.',
    puenteLigas: [
      { href: '/blog/plan-wisp-irs-ftc-safeguards-preparadores-impuestos', label: 'Plan de seguridad para preparadores de impuestos →' },
      { href: '/verificador-dmarc-spf', label: 'Revisa tu correo gratis →' },
    ],
    faqH: 'Preguntas frecuentes',
    faq: [
      {
        q: '¿Qué es una recepcionista bilingüe con IA para una agencia de seguros?',
        a: 'Es un programa que contesta tus llamadas perdidas, mensajes de texto, WhatsApp y formularios en español o en inglés en menos de un minuto. Hace las preguntas para cotizar y te pasa el caso con un resumen.',
      },
      {
        q: '¿Puede cotizar o recomendar una póliza?',
        a: 'No. Solo repite los precios que tú apruebes por escrito. En la medición, 78 % de estos negocios no publica ningún precio, así que por defecto agenda una llamada contigo. Recomendar una póliza le toca a una persona con licencia.',
      },
      {
        q: '¿Sirve en temporada de impuestos?',
        a: 'Es cuando más ayuda. Contesta a todos al mismo tiempo, separa la declaración personal de la de negocio, manda la lista de papeles y agenda la cita. Las cartas del IRS y las fechas límite pasan a una persona.',
      },
      {
        q: '¿Pide datos personales por mensaje?',
        a: 'No pide número de Seguro Social, número de impuestos, tarjetas ni cuentas por mensaje. Esos datos se piden en tu oficina o en el sistema seguro que ya usas.',
      },
      {
        q: '¿Funciona por WhatsApp y por mensaje de texto en Estados Unidos?',
        a: 'Sí. Para mensajes de texto, tu número se registra con las compañías de teléfono y solo se le escribe a quien dio permiso. En WhatsApp se usa la versión para negocios, con la aceptación del cliente.',
      },
      {
        q: '¿Cuánto cuesta?',
        a: 'Va incluida en los planes de empleados digitales: USD 250, 500 o 1,000 al mes, con la instalación incluida. El de USD 250 trae una recepcionista y unas 1,000 conversaciones al mes.',
      },
      {
        q: '¿Cómo sé cómo está hoy mi página?',
        a: 'Con el verificador gratis: en 2 segundos revisa 7 cosas, como el mensaje al instante, el botón para llamar, las citas y los dos idiomas. Luego te compara con 593 negocios hispanos de EE. UU.',
      },
    ],
    guiasH: 'Para seguir leyendo',
    guias: [
      { href: '/blog/recepcionista-bilingue-ia-negocios-latinos', label: 'Recepcionista bilingüe con IA (593 páginas)' },
      { href: '/blog/traspaso-ia-a-vendedor-humano-candados-precios', label: 'Cómo pasar el cliente de la IA a una persona sin inventar precios' },
      { href: '/comercial-ia/contratistas', label: 'Recepcionista bilingüe para contratistas' },
      { href: '/comercial-ia', label: 'Procesos comerciales + IA' },
    ],
    servicio: 'Recepcionista bilingüe con IA para agencias de seguros y oficinas de impuestos',
    audiencia:
      'Agencias de seguros, preparadores de impuestos, contadores y oficinas de préstamos hispanas en Estados Unidos',
  },
  en: {
    path: '/en/commercial-ai/insurance-agencies',
    other: { href: '/comercial-ia/seguros-e-impuestos', label: 'Español (EE. UU.)' },
    title: 'AI Answering Service for Insurance Agents | Omona',
    description:
      'Answering service for insurance agents and tax offices: replies in English or Spanish in under a minute, never invents a quote, hands you the case.',
    eyebrow: 'By industry · Insurance, tax & accounting · US',
    tension: 'When nobody picks up, the person asking for a quote texts the next agency.',
    h1: 'AI answering service for insurance agents and tax offices, in English and Spanish.',
    dato: {
      texto:
        'We checked the websites of 88 Hispanic-owned finance and insurance businesses in the US in November 2026. Only 6.8% (6 of 88) reply by text right away and in both languages.',
      fuente: { href: '#datos', label: 'How we measured ↓' },
    },
    sub: 'Your clients text before they call, and many switch languages mid-conversation. Today an AI receptionist answers day and night, asks one thing at a time and hands you the case with a summary. The sale stays yours: prices, policies and advice come from you.',
    ctaTool: { href: '/en/speed-to-lead-checker', label: 'Check your website free →' },
    ctaMail: { href: MAIL_SEG_EN, label: 'Email Victor →' },
    dataEyebrow: 'Original data · 88 finance and insurance websites · November 2026',
    dataSub:
      'We read the homepage of every finance and insurance member of two Hispanic chambers of commerce: Fort Worth (Texas) and New Jersey. They include insurance agencies, accountants, tax preparers, banks and credit unions. No forms were submitted.',
    metrics: [
      ['13.6%', 'reply by text right away: chat, SMS or WhatsApp (12 of 88)'],
      ['35.2%', 'offer only the phone as a fast way to reach them (31 of 88)'],
      ['25.0%', 'show no way to contact them on the homepage (22 of 88)'],
      ['27.3%', 'have their website in both Spanish and English (24 of 88)'],
      ['6.8%', 'do both: reply right away and in both languages (6 of 88)'],
      ['78.0%', 'publish no price and no link to prices (64 of 82 sites with text)'],
    ],
    dataNota:
      'Some chat windows only appear after the page finishes loading, and this read cannot see them. So the instant-reply figures may run a little low. Per-business detail stays private; only totals are published.',
    porqueH: 'Why an agency loses the client in the first minute',
    porque: [
      'Someone shopping for car insurance or a tax preparer asks several offices at once. If the call goes to voicemail, they text the next one. You are with another client and call back an hour later.',
      'In our measurement, 2 in 3 of these businesses (65.9%) neither reply right away nor offer both languages. Harvard Business Review audited 2,241 US companies and the first reply took 42 hours on average. Firms that replied within an hour were nearly 7 times as likely to move forward with the customer.',
    ],
    porqueFuente: { href: HBR, label: 'Source: The Short Life of Online Sales Leads, Harvard Business Review, March 2011' },
    oficiosH: 'What the receptionist asks first, by type of office',
    oficiosSub:
      'One question per message. The first one separates what is urgent from a quote. Fixed rules, not the AI, decide when a case goes to a person.',
    oficiosCols: ['Type of office', 'First question', 'Hands off to a person as soon as…'],
    oficios: [
      ['Auto insurance', 'Are you looking for a new policy, or do you already have one with us?', 'there was a crash (if anyone is hurt: 911 first) or the client wants to cancel'],
      ['Home or business insurance', 'What would you like to insure, and in which ZIP code?', 'they want to report damage or their policy expires today'],
      ['Life and health insurance', 'Is the coverage for you or for your family?', 'they ask which plan is right for them: a licensed person answers that'],
      ['Tax preparation', 'Is this a personal return or a business return?', 'they got a letter from the IRS or have a deadline this week'],
      ['Accounting and payroll', 'Do you need monthly bookkeeping or a one-time job?', 'it is a current client with a payroll or payment problem'],
      ['Loans and mortgages', 'Is it to buy, to refinance, or a business loan?', 'they ask for a rate or an approval: the authorized person gives that'],
    ],
    guionH: 'Sample: the text that goes out after a missed call, in both languages',
    guionSub:
      'A fixed message you write once, sent by SMS or WhatsApp when you cannot pick up. The client picks a language with one letter and the conversation continues in it.',
    guion: [
      {
        rotulo: 'First message (both languages)',
        texto:
          'Hi, this is [Agency]. We saw your call and we are with a client. Reply E for Spanish or I for English.\nHola, le escribe [Agencia]. Vimos su llamada y estamos con un cliente. ¿Seguimos en español (E) o en inglés (I)?',
      },
      {
        rotulo: 'If they reply I',
        texto: 'Thanks. Are you reaching out about a new policy, a policy you already have, or your taxes?',
      },
      {
        rotulo: 'If it is a new policy',
        texto:
          'What would you like to insure (car, home, business or life) and in which ZIP code? With that, [Name] will prepare options for you. [Name] will give you the price.',
      },
      {
        rotulo: 'What lands on your WhatsApp or phone',
        texto:
          'Summary: auto insurance · new · 2 cars · ZIP 77036 · English · current policy expires on the 15th · prefers a call after 6 pm. No price was given.',
      },
    ],
    etapasH: 'What we set up for an insurance agency or tax office',
    etapas: [
      {
        k: '01',
        h: 'Answers everywhere',
        p: 'Missed calls, texts, WhatsApp, web forms and Google land in one place. Every client gets a reply in under 60 seconds, day or night.',
      },
      {
        k: '02',
        h: 'Asks one thing at a time',
        p: 'What they want to insure or file, for whom, the ZIP code and when their current policy ends. What you need to quote, without a 12-field form.',
      },
      {
        k: '03',
        h: 'Only says prices you approve',
        p: 'If a price is not on your list, it is never said. That rule is written into the program; it is not left to the AI. It books a call with you and you give the quote.',
      },
      {
        k: '04',
        h: 'Hands you the case with a summary',
        p: 'A damage report, an IRS letter or an upset client goes straight to you, with everything they already said. The summary reaches you by WhatsApp or text. Nobody asks them twice.',
      },
    ],
    candadosH: 'What the receptionist never does',
    candados: [
      'Give a price, coverage or rate that is not on your approved list.',
      'Recommend a policy or give tax advice: a licensed person does that.',
      'Ask by text for a Social Security number, a taxpayer number, a card or a bank account.',
      'Text anyone who did not give permission, or keep texting after the client asked to stop.',
    ],
    puenteEyebrow: 'Protect your email too',
    puenteH: 'If you send policies and invoices by email, someone can send them in your name',
    puenteP:
      'We also checked the email of 91 of these businesses. 41 (45.1%) have not turned on the lock that stops fake emails in their name (DMARC). That is how an invoice or a bank change “from you” arrives that you never sent.',
    puenteLigas: [
      { href: '/blog/irs-wisp-ftc-safeguards-tax-preparers', label: 'Security plan for tax preparers →' },
      { href: '/en/dmarc-spf-checker', label: 'Check your email free →' },
    ],
    faqH: 'Frequently asked questions',
    faq: [
      {
        q: 'What is an AI answering service for insurance agents?',
        a: 'It is a program that answers your missed calls, texts, WhatsApp and web forms in English or Spanish in under a minute. It asks the questions you need to quote and hands you the case with a summary.',
      },
      {
        q: 'Can it quote or recommend a policy?',
        a: 'No. It only repeats prices you approve in writing. In our measurement 78% of these businesses publish no price, so by default it books a call with you. Recommending a policy is for a licensed person.',
      },
      {
        q: 'Does it help during tax season?',
        a: 'That is when it helps most. It answers everyone at the same time, separates personal from business returns, sends the document checklist and books the appointment. IRS letters and deadlines go to a person.',
      },
      {
        q: 'Does it ask for personal data by text?',
        a: 'It never asks for Social Security numbers, taxpayer numbers, cards or bank accounts by text. Those are collected at your office or in the secure system you already use.',
      },
      {
        q: 'Does it work over WhatsApp and SMS in the United States?',
        a: 'Yes. For SMS, your number is registered with the phone carriers and it only texts people who gave permission. On WhatsApp it uses the business version, with the client’s opt-in.',
      },
      {
        q: 'How much does it cost?',
        a: 'It is included in the digital employee plans: USD 250, 500 or 1,000 a month, setup included. The USD 250 plan comes with one receptionist and about 1,000 conversations a month.',
      },
      {
        q: 'How do I see where my website stands today?',
        a: 'Use the free checker: in 2 seconds it reviews 7 things, like instant text, click-to-call, booking and both languages. Then it compares you with 593 Hispanic-owned US businesses.',
      },
    ],
    guiasH: 'Keep reading',
    guias: [
      { href: '/blog/bilingual-answering-service-ai-small-business', label: 'Bilingual answering service guide (593 sites)' },
      { href: '/blog/ai-to-human-handoff-sales-guardrails', label: 'Passing a client from AI to a person without invented prices' },
      { href: '/en/commercial-ai/contractors', label: 'Bilingual answering service for contractors' },
      { href: '/en/commercial-ai', label: 'Bilingual commercial AI' },
    ],
    servicio: 'AI answering service for insurance agents and tax offices',
    audiencia: 'Hispanic-owned insurance agencies, tax preparers, accounting firms and loan offices in the United States',
  },
};
