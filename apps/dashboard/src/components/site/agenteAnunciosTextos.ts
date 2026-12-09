/**
 * Textos ES/EN de p-022 «Agente de anuncios» / «AI Ads Agent» (/agente-de-anuncios ↔ /en/ai-marketing-agent).
 * Sin precio propio: incluido en los planes de empleados digitales (`INCLUIDO_PLANES`, liga a /#planes).
 * Orden del pitch: tensión → emoción → cifra → por qué ahora → verlo → contexto → precio y un botón.
 * La cifra propia es la de p-021 (`DATO`, medición del 8-dic-2026): no se copian números aquí.
 * Las dos frases de Victor («Un chatbot te contesta y ya.» / «Un agente tiene manos.») van tal cual. Encargo: .encargo/p-022.md.
 */
import { DATO, FUENTES } from '@/components/site/informeAnunciosTextos';

export type Lang = 'es' | 'en';
export const PRODUCTO = 'p-022';
export const ES_PATH = '/agente-de-anuncios';
export const EN_PATH = '/en/ai-marketing-agent';

export const LIGAS = {
  google_acceso: FUENTES.google_acceso,
  meta_programar: FUENTES.meta_exportar,
  hibu: 'https://hibu.com/digital-marketing/pricing',
  revision: FUENTES.revision_escrita,
  google_comunidad: 'https://support.google.com/google-ads/thread/100204450',
};

export const T = {
  es: {
    path: ES_PATH,
    otra: EN_PATH,
    otraLabel: 'English',
    title: '¿Pagas agencia de Google Ads? Agente de anuncios',
    desc: 'Un empleado digital revisa tus anuncios de Google, Facebook, Instagram y TikTok cada semana y te deja cada cambio listo para tu visto bueno. Prueba gratis.',
    rotulo: 'Agente de anuncios',
    nombre: 'Agente de anuncios',
    h1: '¿Pagas agencia de Google Ads y no sabes en qué se fue el dinero? Un agente que lleva tus anuncios',
    para: 'Para dueños de negocio que ya anuncian en Google, Facebook, Instagram o TikTok.',
    llega: 'Cada lunes te llega en qué se fue el dinero y cada cambio ya preparado, listo para tu visto bueno.',
    dato: `De ${DATO.con_rastreo} negocios hispanos que se anuncian, solo 1 de cada 10 cuenta las llamadas que le llegan de su página (${DATO.muestra} páginas, ${DATO.fecha.es}).`,
    datoLiga: { href: '/informe-de-anuncios', label: 'Cómo lo medimos' },
    vistaH: 'EJEMPLO',
    duenoH: 'Tú',
    agenteH: 'Tu agente',
    sinPorcentaje: 'No cobramos porcentaje de lo que inviertes.',
    boton: 'Pedir mi agente',
    probarLiga: 'Probar gratis con mi archivo',
    // 1 · herramienta
    herrTitulo: 'Mira lo que tu agente te prepararía esta semana',
    herrIntro:
      'Sube el archivo que te deja bajar tu plataforma de anuncios (un archivo .csv: una tabla que se abre en Excel). Se lee aquí, en tu navegador: el archivo no sale de tu computadora y no pedimos tu contraseña. Elige tu giro y te armamos la lista de cambios, cada uno con su monto.',
    herrNota: 'Nada de esto se aplica solo: es un borrador para tu visto bueno.',
    elegir: 'Elegir archivos (.csv)',
    giro: 'Tu giro',
    probar: 'Probar con el archivo de ejemplo',
    otraVez: 'Subir otros archivos',
    leyendo: 'Leyendo…',
    resTitulo: 'Lo que tu agente te prepararía',
    gastaste: (m: string) => `Gastaste ${m}.`,
    sinResultado: (m: string) => `De eso, ${m} no trajo ni un resultado.`,
    sinMedir: 'Tu archivo no dice cuántas llamadas, mensajes o ventas trajo.',
    bajarCambios: 'Bajar los cambios (.csv)',
    bajarNegativas: 'Bajar las búsquedas para bloquear (.txt)',
    comoBajarH: 'Cómo bajar el archivo',
    comoBajar: [
      { plataforma: 'Google Ads', paso: 'Informes → Términos de búsqueda → Descargar.', liga: FUENTES.google_terminos, ligaTexto: 'Ayuda de Google' },
      { plataforma: 'Facebook e Instagram', paso: 'Administrador de anuncios → Exportar.', liga: FUENTES.meta_exportar, ligaTexto: 'Ayuda de Meta' },
      { plataforma: 'TikTok', paso: 'Reportes → Exportar.', liga: FUENTES.tiktok_exportar, ligaTexto: 'Ayuda de TikTok' },
    ],
    soloInforme: { antes: '¿Solo quieres el informe de una vez?', href: '/informe-de-anuncios', label: 'Informe de tus anuncios' },
    // borrador
    borrador: {
      titulosEs: 'Títulos (español)',
      descripcionesEs: 'Descripciones (español)',
      titulosEn: 'Títulos (inglés)',
      descripcionesEn: 'Descripciones (inglés)',
    },
    // 2 · cada semana
    semanaH: 'Qué hace cada semana',
    semana: [
      'Le preguntas por WhatsApp o por correo, por ejemplo «¿en qué se me fue el dinero esta semana?», y te contesta con el dato.',
      'El lunes te llega el informe con los cambios preparados. Qué pausar, a dónde pasar el dinero, qué búsquedas bloquear y un anuncio nuevo en español y en inglés.',
      'Te avisa si tu presupuesto se acaba antes de que termine el día o si algo gasta sin traer clientes. Una vez al mes revisa contigo quién tiene acceso a tu cuenta y si tus anuncios le salen a gente que no está en tu ciudad.',
    ],
    // 3 · por qué un agente
    porQueH: 'Por qué un agente',
    frases: ['Un chatbot te contesta y ya.', 'Un agente tiene manos.'],
    porQue:
      'Un chatbot nada más contesta. Este agente es un empleado digital: un programa que trabaja solo, con una sola meta. Revisa tus anuncios cada semana, prepara cada cambio y te dice dónde dar clic.',
    ahoraH: 'Por qué ahora',
    ahora:
      'Google Ads y Facebook ya te dejan programar el informe para que llegue solo por correo. Con eso alguien puede revisarlo cada semana sin entrar a tu cuenta.',
    seguridad:
      'Un agente con manos toca dinero y cuentas. Por eso no pedimos tu contraseña y nada se aplica sin tu visto bueno.',
    seguridadLiga: { href: '/seguridad', label: 'Así cuidamos lo que tocan nuestros agentes' },
    // 4 · muestra
    muestraRotulo: 'EJEMPLO · negocio inventado',
    muestraH: (n: string, c: string) => `Así se ve una semana de ${n}, ${c}`,
    informeH: 'El informe del lunes',
    gastoMuestra: (g: string, s: string) => `Se gastaron ${g}. De eso, ${s} no trajo ni un resultado.`,
    avisosH: 'Avisos',
    cambiosH: 'Cambios preparados',
    revisionH: 'Revisión del mes',
    muestraNota: 'Salida del mismo código que usa tu agente, sobre un negocio inventado.',
    // 5 · cómo se entrega
    entregaH: 'Cómo se entrega',
    entrega:
      'Tú programas el informe de tu plataforma para que le llegue al agente, o se lo mandas por WhatsApp. Si quieres, lo invitas como usuario de solo lectura. Él prepara cada cambio como archivo listo para importar y te dice dónde dar clic; tú lo aplicas.',
    entregaLigas: [
      { href: LIGAS.google_acceso, label: 'Google Ads: niveles de acceso «Solo lectura» y «Solo correo electrónico»' },
      { href: LIGAS.meta_programar, label: 'Facebook e Instagram: «Programar exportación»' },
    ],
    // 6 · contexto
    contextoH: 'Lo que hoy se paga por esto:',
    contexto: [
      { texto: 'Una agencia que lleva tus anuncios puede amarrarte: en Hibu, los contratos van de 6 a 12 meses.', href: LIGAS.hibu, fuente: 'hibu.com' },
      { texto: 'Una revisión de una sola vez se cobra de USD 97 por plataforma a USD 747.', href: LIGAS.revision, fuente: 'theadstutor.com' },
      {
        texto: 'Y hay agencias que se van y no te devuelven tus cuentas: en la comunidad de ayuda de Google Ads, 15 personas marcaron que les pasa lo mismo.',
        href: LIGAS.google_comunidad,
        fuente: 'Comunidad de Google Ads',
      },
    ],
    contextoCierre: 'Aquí va dentro de tu plan de empleados digitales, y la cuenta siempre es tuya.',
    // 7 · funcionando
    funcionaH: 'Te lo dejamos funcionando',
    funciona: ['Te lo dejamos funcionando y tú no configuras nada.', 'Lo vigilamos todos los días y cuidamos que te dé el dato a tiempo.'],
    candados: [
      'No pedimos tu contraseña.',
      'El agente no gasta, no pausa y no publica nada sin tu visto bueno.',
      'No cobramos porcentaje de lo que inviertes.',
      'No prometemos ventas ni costo por cliente.',
      'No abre cuentas a tu nombre.',
    ],
    // 8 · pedir
    pedirH: 'Pide tu agente de anuncios',
    comoH: 'Cómo empieza',
    como: [
      ['Tú lo pides', 'Con el formulario de abajo.'],
      ['Te escribimos', 'De victor@omona.tech, para elegir tu plan.'],
      ['Programas el informe', 'O nos lo mandas por WhatsApp o por correo.'],
      ['El lunes siguiente', 'Te llega el primero.'],
    ] as [string, string][],
    casilla: 'Soy el dueño de la cuenta de anuncios o tengo su permiso.',
    casillaError: 'Solo atendemos al dueño de la cuenta de anuncios o a quien tiene su permiso: marca la casilla.',
    campos: {
      negocio: 'Nombre de tu negocio',
      giro: 'Tu giro',
      plataformas: '¿Dónde te anuncias?',
      plataformasOp: ['Google', 'Facebook e Instagram', 'TikTok', 'Google y Facebook', 'Las tres'],
      gasto: '¿Cuánto gastas al mes en anuncios?',
      gastoOp: ['Menos de USD 500', 'USD 500 a 2,000', 'USD 2,000 a 10,000', 'Más de USD 10,000', 'En pesos (lo platicamos)'],
      quien: '¿Quién lleva tus anuncios hoy?',
      quienOp: ['Yo', 'Una agencia', 'Alguien de mi equipo', 'Nadie ahorita'],
      idioma: '¿En qué idioma quieres tus informes?',
      idiomaOp: ['Español', 'Inglés', 'Los dos'],
      web: 'Tu página web (opcional)',
    },
  },
  en: {
    path: EN_PATH,
    otra: ES_PATH,
    otraLabel: 'Español',
    title: 'AI Marketing Agent for Your Ads | Omona',
    desc: 'A digital employee reviews your Google, Facebook, Instagram and TikTok ads every week and prepares every change for your OK. Try it free with your file.',
    rotulo: 'AI Ads Agent',
    nombre: 'AI Ads Agent',
    h1: 'Ads eating your budget? An AI marketing agent that prepares every change for your OK',
    para: 'For business owners who already advertise on Google, Facebook, Instagram or TikTok.',
    llega: 'Every Monday you get where the money went and every change already prepared, ready for your OK.',
    dato: `Of ${DATO.con_rastreo} Hispanic-owned businesses that advertise, only 1 in 10 counts the calls coming from its website (${DATO.muestra} websites, ${DATO.fecha.en}).`,
    datoLiga: { href: '/en/google-ads-audit', label: 'How we measured it' },
    vistaH: 'Sample',
    duenoH: 'You',
    agenteH: 'Your agent',
    sinPorcentaje: "We don't charge a percentage of your ad spend.",
    boton: 'Get my agent',
    probarLiga: 'Try it free with my file',
    herrTitulo: 'See what your agent would prepare this week',
    herrIntro:
      'Upload the file your ad platform lets you download (a .csv file: a table that opens in Excel). It is read here, in your browser: the file never leaves your computer and we never ask for your password. Pick your type of business and we build the list of changes, each with its amount.',
    herrNota: "None of this is applied on its own: it's a draft for your OK.",
    elegir: 'Choose files (.csv)',
    giro: 'Your type of business',
    probar: 'Try the sample file',
    otraVez: 'Upload other files',
    leyendo: 'Reading…',
    resTitulo: 'What your agent would prepare',
    gastaste: (m: string) => `You spent ${m}.`,
    sinResultado: (m: string) => `Of that, ${m} brought zero results.`,
    sinMedir: "Your file doesn't say how many calls, messages or sales it brought.",
    bajarCambios: 'Download the changes (.csv)',
    bajarNegativas: 'Download the searches to block (.txt)',
    comoBajarH: 'How to download the file',
    comoBajar: [
      { plataforma: 'Google Ads', paso: 'Reports → Search terms → Download.', liga: FUENTES.google_terminos, ligaTexto: 'Google help' },
      { plataforma: 'Facebook and Instagram', paso: 'Ads Manager → Export.', liga: FUENTES.meta_exportar, ligaTexto: 'Meta help' },
      { plataforma: 'TikTok', paso: 'Reporting → Export.', liga: FUENTES.tiktok_exportar, ligaTexto: 'TikTok help' },
    ],
    soloInforme: { antes: 'Just want a one-time report?', href: '/en/google-ads-audit', label: 'Ad Spend Report' },
    borrador: {
      titulosEs: 'Headlines (Spanish)',
      descripcionesEs: 'Descriptions (Spanish)',
      titulosEn: 'Headlines (English)',
      descripcionesEn: 'Descriptions (English)',
    },
    semanaH: 'What it does every week',
    semana: [
      'You ask it by WhatsApp or email, for example «where did my money go this week?», and it answers with the number.',
      'On Monday you get the report with the changes prepared. What to pause, where to move the money, which searches to block and a new ad in English and Spanish.',
      "It warns you if your budget runs out before the day ends or if something spends without bringing customers. Once a month it checks with you who has access to your account and whether your ads reach people who aren't in your city.",
    ],
    porQueH: 'Why an agent',
    frases: ['A chatbot just answers you.', 'An agent has hands.'],
    porQue:
      'This agent is a digital employee: a program that works on its own, with one single goal. It reviews your ads every week, prepares every change and tells you where to click.',
    ahoraH: 'Why now',
    ahora:
      "Google Ads and Facebook already let you schedule your report so it arrives by email on its own. That's enough for someone to review it every week without logging into your account.",
    seguridad: "An agent with hands touches money and accounts. That's why we never ask for your password and nothing is applied without your OK.",
    seguridadLiga: { href: '/en/security', label: 'How we protect what our agents touch' },
    muestraRotulo: 'Sample · made-up business',
    muestraH: (n: string, c: string) => `This is one week at ${n}, ${c}`,
    informeH: "Monday's report",
    gastoMuestra: (g: string, s: string) => `${g} was spent. Of that, ${s} brought zero results.`,
    avisosH: 'Alerts',
    cambiosH: 'Prepared changes',
    revisionH: 'Monthly check',
    muestraNota: 'Output of the same code your agent uses, on a made-up business.',
    entregaH: 'How it works',
    entrega:
      "You schedule your platform's report to reach the agent, or send it by WhatsApp. If you want, you invite it as a read-only user. It prepares every change as a file ready to import and tells you where to click; you apply it.",
    entregaLigas: [
      { href: LIGAS.google_acceso, label: 'Google Ads: «Read only» and «Email only» access levels' },
      { href: LIGAS.meta_programar, label: 'Facebook and Instagram: «Schedule export»' },
    ],
    contextoH: 'What people pay for this today:',
    contexto: [
      { texto: 'An agency that runs your ads can lock you in: at Hibu, contract terms range from 6 to 12 months.', href: LIGAS.hibu, fuente: 'hibu.com' },
      { texto: 'A one-time audit costs from USD 97 per platform up to USD 747.', href: LIGAS.revision, fuente: 'theadstutor.com' },
      {
        texto: 'And some agencies leave and keep your accounts: in the Google Ads help community, 15 people marked that it happened to them too.',
        href: LIGAS.google_comunidad,
        fuente: 'Google Ads Community',
      },
    ],
    contextoCierre: 'Here it comes inside your digital employee plan, and the account is always yours.',
    funcionaH: 'We set it up for you',
    funciona: ['We set it up for you and you configure nothing.', 'We watch it every day and make sure you get the numbers on time.'],
    candados: [
      'We never ask for your password.',
      "The agent doesn't spend, pause or publish anything without your OK.",
      "We don't charge a percentage of your ad spend.",
      "We don't promise sales or a cost per customer.",
      "It doesn't open accounts in your name.",
    ],
    pedirH: 'Get your AI Ads Agent',
    comoH: 'How it starts',
    como: [
      ['You ask for it', 'With the form below.'],
      ['We write to you', 'From victor@omona.tech, to choose your plan.'],
      ['You schedule the report', 'Or send it to us by WhatsApp or email.'],
      ['The next Monday', 'Your first one arrives.'],
    ] as [string, string][],
    casilla: "I own the ad account or have the owner's permission.",
    casillaError: "We only work with the ad account owner or someone with the owner's permission: tick the box.",
    campos: {
      negocio: 'Business name',
      giro: 'Type of business',
      plataformas: 'Where do you advertise?',
      plataformasOp: ['Google', 'Facebook and Instagram', 'TikTok', 'Google and Facebook', 'All three'],
      gasto: 'How much do you spend on ads a month?',
      gastoOp: ['Under USD 500', 'USD 500 to 2,000', 'USD 2,000 to 10,000', 'Over USD 10,000', 'In pesos (we can talk)'],
      quien: 'Who runs your ads today?',
      quienOp: ['Me', 'An agency', 'Someone on my team', 'Nobody right now'],
      idioma: 'What language do you want your reports in?',
      idiomaOp: ['English', 'Spanish', 'Both'],
      web: 'Your website (optional)',
    },
  },
};
