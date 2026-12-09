import type { Campo } from '@/components/site/FormularioInteres';
import reglasJson from '../../../data/alarma-tienda/reglas.json';

/**
 * Producto p-020 · textos ES/EN de /seguridad-tienda-en-linea ↔ /en/ecommerce-security.
 * Nombre, promesa y precio: ~/.hermes/omona/pmf/productos.json (p-020). La cifra de arriba sale de
 * data/alarma-tienda/reglas.json → medicion (34 de 40 tiendas, 8-dic-2026, elegidas a mano): siempre con su muestra.
 * Candados: un parecido nunca se llama fraude ni clon; «atrasado» no es «vulnerable»; sin tono de susto; precio liso.
 */

export type Lang = 'es' | 'en';
export const PRODUCTO = 'p-020';
export const ES_PATH = '/seguridad-tienda-en-linea';
export const EN_PATH = '/en/ecommerce-security';
export const PRECIO = '1,490';
export const CUPO = 5;
const M = reglasJson.medicion;
const F = reglasJson.fuentes;
const pct = Math.round((M.suplantables / M.tiendas) * 100);

export const FUENTES = {
  dmarc_mexico: F.dmarc_mexico.url,
  contracargo: F.contracargo.url,
  hot_sale: F.hot_sale.url,
  codigo_penal: F.codigo_penal.url,
  woocommerce_pago: F.woocommerce_pago.url,
  tiendas_copiadas: F.tiendas_copiadas.url,
  kalnet: 'https://kalnet.tech/servicios/mantenimiento-tiendas/',
  autorys: 'https://autorys.com/services/web-security/es/',
  inspector: 'https://inspectorhacker.com/planes/',
};

type Faq = { q: string; a: string; fuente?: keyof typeof FUENTES };

const CAMPOS_ES: Campo[] = [
  { name: 'tienda', label: 'Nombre de tu tienda', tipo: 'texto', requerido: true },
  { name: 'dominio', label: 'Dirección de tu tienda (ejemplo: tutienda.mx)', tipo: 'texto', requerido: true, mono: true },
  { name: 'plataforma', label: 'Plataforma', tipo: 'opcion', opciones: [{ v: 'shopify', l: 'Shopify' }, { v: 'woocommerce', l: 'WooCommerce' }, { v: 'tiendanube', l: 'Tiendanube' }, { v: 'otra', l: 'Otra' }] },
  { name: 'ventas', label: 'Ventas en línea al mes', tipo: 'opcion', opciones: [{ v: '100k-1m', l: 'De 100 mil a 1 millón de pesos' }, { v: 'menos-100k', l: 'Menos de 100 mil pesos' }, { v: 'mas-1m', l: 'Más de 1 millón de pesos' }] },
  { name: 'meta', label: '¿Anuncias en Facebook o Instagram?', tipo: 'opcion', opciones: [{ v: 'si', l: 'Sí, cada mes' }, { v: 'a-veces', l: 'A veces' }, { v: 'no', l: 'No' }] },
  { name: 'dns', label: '¿Quién maneja la configuración de tu dominio?', tipo: 'opcion', opciones: [{ v: 'no-se', l: 'No sé' }, { v: 'yo', l: 'Yo' }, { v: 'quien-hizo-la-tienda', l: 'Quien me hizo la tienda' }, { v: 'agencia', l: 'Una agencia' }] },
];
const CAMPOS_EN: Campo[] = [
  { name: 'tienda', label: 'Store name', tipo: 'texto', requerido: true },
  { name: 'dominio', label: 'Store address (example: yourstore.mx)', tipo: 'texto', requerido: true, mono: true },
  { name: 'plataforma', label: 'Platform', tipo: 'opcion', opciones: [{ v: 'shopify', l: 'Shopify' }, { v: 'woocommerce', l: 'WooCommerce' }, { v: 'tiendanube', l: 'Tiendanube' }, { v: 'otra', l: 'Other' }] },
  { name: 'ventas', label: 'Online sales per month', tipo: 'opcion', opciones: [{ v: '100k-1m', l: 'MXN 100 thousand to 1 million' }, { v: 'menos-100k', l: 'Under MXN 100 thousand' }, { v: 'mas-1m', l: 'Over MXN 1 million' }] },
  { name: 'meta', label: 'Do you advertise on Facebook or Instagram?', tipo: 'opcion', opciones: [{ v: 'si', l: 'Yes, every month' }, { v: 'a-veces', l: 'Sometimes' }, { v: 'no', l: 'No' }] },
  { name: 'dns', label: 'Who manages your domain settings?', tipo: 'opcion', opciones: [{ v: 'no-se', l: "I don't know" }, { v: 'yo', l: 'Me' }, { v: 'quien-hizo-la-tienda', l: 'Whoever built my store' }, { v: 'agencia', l: 'An agency' }] },
];

export const T = {
  es: {
    path: ES_PATH,
    title: 'Seguridad en el comercio electrónico: Alarma gratis',
    desc: `Revisa gratis en 1 minuto si alguien puede mandar correos con el nombre de tu tienda en línea, qué dominios se parecen al tuyo y qué está atrasado. Vigilancia: MXN ${PRECIO} + IVA al mes.`,
    rotulo: 'Alarma de tu tienda · gratis',
    h1: '¿Alguien puede mandar correos con el nombre de tu tienda? Revisa la seguridad de tu tienda en línea en 1 minuto',
    dato: `${M.suplantables} de las ${M.tiendas} tiendas mexicanas que revisamos el 8 de diciembre de 2026 (el ${pct} % de esa muestra) pueden ser suplantadas por correo. Las elegimos a mano: ${M.shopify} en Shopify, ${M.tiendanube} en Tiendanube y ${M.woocommerce} en WooCommerce. No es un porcentaje de México.`,
    ahora: 'Hot Sale 2027 es del 24 de mayo al 1 de junio. Cerrar el correo toma unas 4 semanas, para que tus correos de verdad sigan llegando: lo que empiezas hoy ya está listo ese día.',
    ahoraFuente: 'Fechas: AMVO',
    alarmaH: 'Corre la alarma de tu tienda',
    alarmaSub: 'Escribe la dirección de tu tienda (por ejemplo: tutienda.mx). En un minuto ves qué revisar, qué te puede costar en pesos y qué sigue.',
    legal: 'No toca tu tienda: solo lee lo que cualquiera ve en público. Lee el DNS (la configuración pública de tu dominio), tu portada como la abre un navegador, el candado (https) y la lista pública de versiones de wordpress.org. No prueba puertos, rutas ocultas ni formularios, ni intenta entrar: eso lo castiga la ley (Código Penal Federal, art. 211 bis 1).',
    legalLiga: 'Ver la ley',
    muestraH: 'Así se ve el resultado',
    muestraSub: 'Tienda de ejemplo: botasdemuestra.mx no existe. Lo medido es inventado; lo que ves abajo lo escribió el mismo programa que corre tu alarma.',
    muestraCap: 'EJEMPLO · botasdemuestra.mx · tienda ficticia en WooCommerce',
    escalaH: 'Cómo salieron las 40 tiendas',
    escalaSub: 'Tiendas mexicanas revisadas el 8 de diciembre de 2026, elegidas a mano. Son conteos de esa muestra, no un porcentaje de México.',
    escala: [
      [`${M.suplantables} de ${M.tiendas}`, 'pueden ser suplantadas por correo (sin candado o en «solo mirar»)'],
      [`${M.parecido_con_correo} de ${M.tiendas}`, 'tienen un dominio parecido de otro dueño aparente que puede recibir correo'],
      [`${M.woo_atrasados} de ${M.woocommerce}`, 'tiendas WooCommerce enseñan complementos atrasados'],
      [`${M.bloquean} de ${M.tiendas}`, 'tienen el correo en «cuarentena» o «rechazar»'],
    ] as [string, string][],
    escalaMx: 'Fuera de la muestra: el 72 % de 825 dominios de México no tiene el candado de correo activo (DmarcDkim.com, octubre de 2025).',
    vigH: `Vigilancia de tu tienda: MXN ${PRECIO} + IVA al mes`,
    vigNombre: 'Vigilancia de tu tienda',
    vigPara: 'Es para marcas propias en Shopify o WooCommerce que venden de 100 mil a 1 millón de pesos al mes. Anuncian en Facebook o Instagram y tienen correo con su dominio.',
    vigResultado: 'En 30 días tu correo queda en «rechazar»: los buzones que respetan esa regla tiran los correos falsos con tu nombre. Y cada día alguien mira por ti lo que cambia alrededor de tu tienda.',
    precioLbl: '+ IVA al mes · mes a mes',
    cupo: `Esta primera tanda es para ${CUPO} tiendas.`,
    incluyeH: 'Qué incluye',
    incluye: [
      'Mes 1: tu candado de correo (DMARC) pasa de «solo mirar» a «cuarentena» y a «rechazar», cuidando que tu correo de verdad siga llegando.',
      'Cada día: dominios parecidos nuevos, certificados nuevos con tu nombre en el registro público, días que le quedan a tu candado (https) y si tu tienda abre.',
      'En WooCommerce: complementos con una falla conocida, con el paso para actualizarlos.',
      'Cada semana: anuncios con tu nombre en Facebook e Instagram, revisados por una persona antes de avisarte.',
      'Cada mes: la lista de quién tiene acceso a tu tienda, tus anuncios, tu correo y tu cobro, para sacar a quien ya no está.',
      'Si una persona confirma que un sitio copia tu tienda: los reportes para darlo de baja, listos para que tú los apruebes.',
    ],
    agentes: 'Lo vigilan empleados digitales: programas que trabajan solos, cada uno con una sola meta, no un programa que solo contesta mensajes. Un chatbot te contesta y ya. Un agente tiene manos. Te lo dejamos funcionando y tú no configuras nada; lo vigilamos todos los días.',
    contexto: 'Para que lo compares: una iguala de mantenimiento para WooCommerce con vigilancia cuesta $3,400 + IVA al mes, con 12 meses mínimo. Un escudo web con protección de correo cuesta USD 199 al mes. Una vigilancia técnica para empresa, USD 900 al mes.',
    comoH: 'Cómo empieza',
    como: [
      ['01', 'Lo pides', 'Llenas el formulario de abajo. Tu alarma viaja con tu solicitud.'],
      ['02', 'Te escribimos', 'Desde victor@omona.tech, con una llamada corta para ver tu caso y el pago.'],
      ['03', 'Firmas la autorización', 'Una hoja que dice qué se toca y qué no. Sin firma no se toca nada.'],
      ['04', 'Día 0', 'Recibes tu primer reporte y empieza el mes del correo.'],
    ] as [string, string, string][],
    noH: 'Lo que no hace',
    no: [
      'No entra a tus buzones, no toca pagos ni contraseñas.',
      'No llama fraude a nadie ni le escribe al dueño de un dominio parecido.',
      'No hace pruebas de entrada ni revisa sitios de otros.',
      'No promete que nadie te va a copiar: vigila y te avisa.',
      'Los avisos te llegan por correo.',
    ],
    pedirH: 'Pide tu vigilancia',
    pedir: 'Pedir mi vigilancia',
    pedirSub: `Cupo: ${CUPO} tiendas. Te escribimos desde victor@omona.tech.`,
    casilla: { name: 'autorizacion', label: 'Soy dueño o administrador de esta tienda y de su dominio. Entiendo que nada se toca sin firmar la hoja de autorización.' },
    campos: CAMPOS_ES,
    faqH: 'Preguntas',
    faqLiga: 'Fuente',
    faq: [
      { q: '¿Qué es el candado de correo (DMARC)?', a: 'Es un registro en la configuración de tu dominio. Les dice a Gmail, Outlook y los demás qué hacer con un correo que dice venir de tu tienda y no salió de tus servidores: entregarlo, mandarlo a spam o rechazarlo.' },
      { q: '¿Qué es el spoofing de correo?', a: 'Es cuando alguien manda un correo que dice venir de tu tienda sin serlo: pone tu dirección como remitente. Se frena con el candado de correo (DMARC) en «rechazar». La alarma te dice si hoy se puede.' },
      { q: '¿Un dominio parecido al mío es un fraude?', a: 'No necesariamente. Muchas veces es otro negocio con una palabra parecida. Por eso decimos «de otro dueño aparente, puede recibir correo» y una persona lo revisa antes de decir nada más.' },
      { q: 'Mi tienda está en Shopify, ¿no me cuida Shopify?', a: 'Shopify cuida la página y el certificado. Tu correo, tu nombre y tus anuncios están fuera de Shopify: ahí es donde salieron casi todas las fallas de la muestra.' },
      { q: '¿Es legal correr la alarma?', a: 'Sí: solo lee lo que cualquiera ve en público, como lo haría un navegador. No abre rutas ocultas, no prueba puertos ni manda formularios. Aun así, córrela sobre tu tienda o con permiso de su dueño.', fuente: 'codigo_penal' },
      { q: '¿Por qué solo 5 tiendas?', a: 'Porque el primer mes incluye una llamada y la hoja de autorización firmada de cada tienda.' },
    ] as Faq[],
    otros: [
      { href: '/verificador-dmarc-spf', label: 'Revisa tu correo a detalle' },
      { href: '/verificador-cabeceras-seguridad', label: 'Cabeceras de seguridad' },
      { href: '/kit-anti-desvio-pagos', label: 'Kit anti-desvío de pagos' },
    ],
    otro: { href: EN_PATH, label: 'English' },
  },
  en: {
    path: EN_PATH,
    title: 'Ecommerce security check for your online store',
    desc: `Check in 1 minute, free, whether anyone can send emails with your store's name, which domains look like yours and what is out of date. Store Watch: MXN ${PRECIO} + VAT a month.`,
    rotulo: 'Store alarm · free',
    h1: "Can anyone send emails with your store's name? A 1-minute ecommerce security check for your online store",
    dato: `${M.suplantables} of the ${M.tiendas} Mexican online stores we checked on December 8, 2026 (${pct}% of that sample) can be impersonated by email. We picked them by hand: ${M.shopify} on Shopify, ${M.tiendanube} on Tiendanube and ${M.woocommerce} on WooCommerce. It is not a rate for Mexico.`,
    ahora: 'Hot Sale 2027 runs May 24 to June 1. Locking your email takes about 4 weeks, so your real emails keep arriving: what you start today is ready by then.',
    ahoraFuente: 'Dates: AMVO',
    alarmaH: 'Run your store alarm',
    alarmaSub: 'Type your store address (for example: yourstore.mx). In a minute you see what to check, what it can cost you in pesos and what comes next.',
    legal: "It does not touch your store: it only reads what anyone can see in public. It reads DNS (your domain's public settings), your homepage as a browser opens it, the padlock (https) and the public version list at wordpress.org. It does not probe ports, hidden paths or forms, or try to get in: Mexican law punishes that (Federal Criminal Code, art. 211 bis 1).",
    legalLiga: 'Read the law (Spanish)',
    muestraH: 'What the result looks like',
    muestraSub: 'Example store: botasdemuestra.mx does not exist. The measurements are made up; what you see below was written by the same program that runs your alarm.',
    muestraCap: 'EXAMPLE · botasdemuestra.mx · fictional WooCommerce store',
    escalaH: 'How the 40 stores came out',
    escalaSub: 'Mexican online stores checked on December 8, 2026, picked by hand. These are counts from that sample, not a rate for Mexico.',
    escala: [
      [`${M.suplantables} of ${M.tiendas}`, 'can be impersonated by email (no lock, or “just watch”)'],
      [`${M.parecido_con_correo} of ${M.tiendas}`, 'have a look-alike domain from another apparent owner that can receive email'],
      [`${M.woo_atrasados} of ${M.woocommerce}`, 'WooCommerce stores show out-of-date plugins'],
      [`${M.bloquean} of ${M.tiendas}`, 'have email on “quarantine” or “reject”'],
    ] as [string, string][],
    escalaMx: 'Outside the sample: 72% of 825 Mexican domains have no working email lock (DmarcDkim.com, October 2025).',
    vigH: `Store Watch: MXN ${PRECIO} + VAT a month`,
    vigNombre: 'Store Watch',
    vigPara: 'It is for own-brand stores on Shopify or WooCommerce selling MXN 100 thousand to 1 million a month. They advertise on Facebook or Instagram and use email on their own domain.',
    vigResultado: 'In 30 days your email is set to “reject”: inboxes that follow that rule throw away fake emails in your name. And every day someone watches what changes around your store for you.',
    precioLbl: '+ VAT a month · month to month',
    cupo: `This first round is for ${CUPO} stores.`,
    incluyeH: "What's included",
    incluye: [
      'Month 1: your email lock (DMARC) goes from “just watch” to “quarantine” to “reject”, making sure your real email keeps arriving.',
      'Every day: new look-alike domains, new certificates with your name in the public log, days left on your padlock (https) and whether your store opens.',
      'On WooCommerce: plugins with a known flaw, with the step to update them.',
      'Every week: ads using your name on Facebook and Instagram, checked by a person before you hear about it.',
      'Every month: the list of who has access to your store, ads, email and payments, so you can remove whoever left.',
      'If a person confirms a site copies your store: the takedown reports, ready for you to approve.',
    ],
    agentes: 'Digital employees do the watching: programs that work on their own, each with a single goal. A chatbot just answers you. An agent has hands. We leave it running and you set up nothing; we watch it every day.',
    contexto: 'To compare: a WooCommerce maintenance plan with monitoring costs MXN 3,400 + VAT a month, with a 12-month minimum. A website shield with email protection costs USD 199 a month. Technical monitoring for a company, USD 900 a month.',
    comoH: 'How it starts',
    como: [
      ['01', 'You ask', 'Fill in the form below. Your alarm travels with your request.'],
      ['02', 'We write to you', 'From victor@omona.tech, with a short call about your case and payment.'],
      ['03', 'You sign the authorization', 'One page that says what is touched and what is not. No signature, nothing is touched.'],
      ['04', 'Day 0', 'You get your first report and the email month begins.'],
    ] as [string, string, string][],
    noH: 'What it does not do',
    no: [
      'It does not open your inboxes or touch payments or passwords.',
      'It does not call anyone a fraud or write to the owner of a look-alike domain.',
      'It does not try to break in or check other people’s sites.',
      'It does not promise nobody will copy you: it watches and tells you.',
      'Alerts reach you by email.',
    ],
    pedirH: 'Ask for your Store Watch',
    pedir: 'Get my Store Watch',
    pedirSub: `Spots: ${CUPO} stores. We write to you from victor@omona.tech.`,
    casilla: { name: 'autorizacion', label: 'I own or administer this store and its domain. I understand nothing is touched until the authorization page is signed.' },
    campos: CAMPOS_EN,
    faqH: 'Questions',
    faqLiga: 'Source',
    faq: [
      { q: 'What is the email lock (DMARC)?', a: 'A record in your domain settings that tells Gmail, Outlook and the rest what to do with an email that claims to come from your store but did not leave your servers: deliver it, send it to spam or reject it.' },
      { q: 'What is email spoofing?', a: 'It is when someone sends an email that claims to come from your store without being you: they put your address as the sender. It is stopped with the email lock (DMARC) on “reject”. The alarm tells you whether it can happen today.' },
      { q: 'Is a domain that looks like mine a fraud?', a: 'Not necessarily. Often it is another business with a similar word. That is why we say “another apparent owner, can receive email” and a person checks it before saying anything else.' },
      { q: 'My store is on Shopify. Doesn’t Shopify protect me?', a: 'Shopify takes care of the page and the certificate. Your email, your name and your ads live outside Shopify: that is where almost every issue in the sample showed up.' },
      { q: 'Is it legal to run the alarm?', a: 'Yes: it only reads what anyone can see in public, as a browser would. It does not open hidden paths, probe ports or submit forms. Even so, run it on your own store or with the owner’s permission.', fuente: 'codigo_penal' },
      { q: 'Why only 5 stores?', a: 'Because the first month includes a call and a signed authorization page for each store.' },
    ] as Faq[],
    otros: [
      { href: '/en/dmarc-spf-checker', label: 'Check your email in detail' },
      { href: '/en/security-headers-checker', label: 'Security headers' },
      { href: '/en/wire-fraud-protection-kit', label: 'Wire Fraud Protection Kit' },
    ],
    otro: { href: ES_PATH, label: 'Español' },
  },
};
