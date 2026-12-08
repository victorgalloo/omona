/**
 * Investigador de dominio (portada, mandato de Victor del 7-dic-2026: «coloca tu dominio y te investigo qué podría
 * hacer por ti»). Parte 1: detectar señales en el HTML que ya se leyó. Funciones puras, sin red ni modelo: las prueba
 * `scripts/investigar-selftest.ts` con HTML de ejemplo. Regla de oro: una señal solo existe si su huella está en el
 * HTML leído; lo que no se ve se queda en `null` / `false` / lista vacía, y el texto lo dice como «no vi».
 */

export type Pagina = { url: string; html: string };

export type Senales = {
  titulo: string | null;
  whatsapp: string | null; // «+5214771234567» o «wa.link» si es liga corta
  telefono: string | null; // como viene en la liga tel:
  correo: boolean;
  formulario: string | null; // «propio» o el nombre del proveedor (HubSpot, Typeform…)
  agenda: string | null; // proveedor de citas o reservas
  tienda: string | null; // plataforma de tienda o mercado donde vende
  carrito: boolean;
  pedidosEnLinea: string[]; // Uber Eats, DoorDash…
  blog: boolean;
  ultimaFecha: string | null; // AAAA-MM-DD de la nota más reciente con fecha
  redes: string[];
  anuncios: string[]; // etiquetas de anuncios: Meta, Google Ads, TikTok…
  gtm: boolean;
  analitica: boolean;
  direccion: boolean;
  mapa: boolean;
  calificacion: { valor: number; n: number | null } | null;
  resenas: string[]; // dónde liga o muestra reseñas
  tipoNegocio: string | null; // @type de negocio local en JSON-LD
  idioma: string | null; // «es», «en»…
  otrosIdiomas: string[];
  chat: string | null;
  pagos: string[];
  factura: boolean;
  faq: boolean;
  palabras: number;
};

// ── utilidades de HTML ──────────────────────────────────────────────────────
function decodificar(s: string): string {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => cp(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => cp(parseInt(d, 10)))
    .replace(/&nbsp;/gi, ' ')
    .replace(/&quot;/gi, '"')
    .replace(/&apos;|&#39;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&ndash;/gi, '–')
    .replace(/&mdash;/gi, '—')
    .replace(/&amp;/gi, '&');
}
function cp(n: number): string {
  try {
    return Number.isFinite(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : '';
  } catch {
    return '';
  }
}
export const limpio = (s: string) => decodificar(s).replace(/\s+/g, ' ').trim();

export function atributos(tag: string): Record<string, string> {
  const out: Record<string, string> = {};
  const cuerpo = tag.replace(/^<\s*[a-z0-9]+/i, '').replace(/\/?>$/, '');
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  for (const m of Array.from(cuerpo.matchAll(re))) {
    const k = m[1].toLowerCase();
    if (!(k in out)) out[k] = decodificar(m[2] ?? m[3] ?? m[4] ?? '');
  }
  return out;
}

export type Liga = { href: string; texto: string; attrs: Record<string, string> };

/** Cada <a>: se lee la etiqueta de apertura aunque adentro traiga un ícono SVG enorme (las ligas a redes casi siempre). */
export function ligas(html: string): Liga[] {
  const out: Liga[] = [];
  for (const m of Array.from(html.matchAll(/<a\b[^>]*>/gi))) {
    const attrs = atributos(m[0]);
    const desde = (m.index ?? 0) + m[0].length;
    const cierre = html.slice(desde, desde + 6000).search(/<\/a\s*>/i);
    const dentro = cierre >= 0 ? html.slice(desde, desde + cierre).replace(/<(svg|script|style)\b[\s\S]*?<\/\1\s*>/gi, ' ') : '';
    const texto = limpio(dentro.replace(/<[^>]+>/g, ' ')).slice(0, 200) || attrs['aria-label'] || attrs.title || '';
    out.push({ href: (attrs.href || '').trim(), texto, attrs });
  }
  return out;
}

/** Texto visible del HTML inicial (sin scripts, estilos ni comentarios). */
export function textoVisible(html: string): string {
  return limpio(
    html
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1\s*>/gi, ' ')
      .replace(/<[^>]+>/g, ' '),
  );
}
export const contarPalabras = (t: string) => t.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

export function tituloDe(html: string): string | null {
  const head = html.split(/<\/head>/i)[0];
  const t = limpio((head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) ?? html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i))?.[1] ?? '');
  if (t) return t.slice(0, 120);
  const og = (html.match(/<meta\b[^>]*>/gi) ?? []).map(atributos).find((a) => /^og:(?:site_name|title)$/i.test(a.property || ''));
  return og?.content ? limpio(og.content).slice(0, 120) : null;
}

/** Bloques JSON-LD parseados (los que no parsean se ignoran). */
export function jsonLd(html: string): unknown[] {
  const out: unknown[] = [];
  for (const m of Array.from(html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi))) {
    if (!/application\/ld\+json/i.test(m[1])) continue;
    try {
      out.push(JSON.parse(m[2].trim().replace(/^<!\[CDATA\[|\]\]>$/g, '').replace(/^<!--|-->$/g, '').trim()));
    } catch {
      /* roto: no cuenta */
    }
  }
  return out;
}
export function nodosLd(x: unknown, acc: Record<string, unknown>[] = []): Record<string, unknown>[] {
  if (Array.isArray(x)) x.forEach((y) => nodosLd(y, acc));
  else if (x && typeof x === 'object') {
    const o = x as Record<string, unknown>;
    acc.push(o);
    for (const v of Object.values(o)) if (v && typeof v === 'object') nodosLd(v, acc);
  }
  return acc;
}
export const tiposLd = (o: Record<string, unknown>) => {
  const t = o['@type'];
  return (Array.isArray(t) ? t : [t]).filter((v): v is string => typeof v === 'string');
};

// ── catálogos de huellas (dominio o código que deja cada herramienta en el HTML) ─────────────────────────────
type Huella = [RegExp, string];

export const AGENDAS: Huella[] = [
  [/calendly\.com\//i, 'Calendly'],
  [/(?:\/\/|\bapp\.)cal\.com\//i, 'Cal.com'],
  [/acuityscheduling\.com|\b[a-z0-9-]+\.as\.me\b/i, 'Acuity'],
  [/squareup\.com\/appointments|book\.squareup\.com|app\.squareup\.com\/appointments/i, 'Square Appointments'],
  [/setmore\.com/i, 'Setmore'],
  [/simplybook\.(?:me|it)/i, 'SimplyBook'],
  [/booksy\.com/i, 'Booksy'],
  [/vagaro\.com/i, 'Vagaro'],
  [/fresha\.com/i, 'Fresha'],
  [/zocdoc\.com/i, 'Zocdoc'],
  [/doctoralia\.(?:com|mx|es|co|cl|pe|ar)/i, 'Doctoralia'],
  [/opentable\.(?:com|com\.mx)/i, 'OpenTable'],
  [/resy\.com/i, 'Resy'],
  [/exploretock\.com/i, 'Tock'],
  [/sevenrooms\.com/i, 'SevenRooms'],
  [/covermanager\.com/i, 'CoverManager'],
  [/youcanbook\.me/i, 'YouCanBookMe'],
  [/tidycal\.com/i, 'TidyCal'],
  [/meetings\.hubspot\.com/i, 'HubSpot'],
  [/savvycal\.com/i, 'SavvyCal'],
  [/zcal\.co\//i, 'zcal'],
  [/appointy\.com/i, 'Appointy'],
  [/agendapro\.com/i, 'AgendaPro'],
  [/reservio\.com/i, 'Reservio'],
  [/mindbodyonline\.com|mindbody\.io/i, 'Mindbody'],
  [/schedulicity\.com/i, 'Schedulicity'],
  [/book\.housecallpro\.com|housecallpro\.com\/book/i, 'Housecall Pro'],
  [/clienthub\.getjobber\.com/i, 'Jobber'],
  [/calendar\.app\.google|calendar\.google\.com\/calendar\/appointments/i, 'Google Calendar'],
  [/softwaredentalink\.com/i, 'Dentalink'],
  [/healthatom\.io/i, 'Healthatom'],
  [/\/book-online\b/i, 'reservas en línea'],
];

export const TIENDAS: Huella[] = [
  [/cdn\.shopify\.com|Shopify\.shop\b|myshopify\.com/i, 'Shopify'],
  [/woocommerce/i, 'WooCommerce'],
  [/bigcommerce\.com/i, 'BigCommerce'],
  [/tiendanube|nuvemshop/i, 'Tiendanube'],
  [/app\.ecwid\.com/i, 'Ecwid'],
  [/wixstores|wix-ecommerce|ecom\.wixapps/i, 'Wix'],
  [/squarespace-commerce|sqs-add-to-cart/i, 'Squarespace'],
  [/prestashop/i, 'PrestaShop'],
  [/Magento_|\/static\/version\d+\/frontend\//i, 'Magento'],
  [/vtexassets\.com|vteximg\.com/i, 'VTEX'],
  [/jumpseller/i, 'Jumpseller'],
  [/mercadoshops\./i, 'Mercado Shops'],
];
/** Mercados donde vende (solo si hay liga): cuentan como tienda cuando no hay tienda propia. */
export const MERCADOS: Huella[] = [
  [/mercadolibre\.com(?:\.[a-z]{2})?\/(?:perfil|tienda|pagina)\b|listado\.mercadolibre|tienda\.mercadolibre/i, 'Mercado Libre'],
  [/amazon\.(?:com|com\.mx)\/(?:stores|shops|sp\?)/i, 'Amazon'],
  [/etsy\.com\/(?:shop|[a-z-]+\/shop)\//i, 'Etsy'],
];
export const PEDIDOS: Huella[] = [
  [/toasttab\.com/i, 'Toast'],
  [/ubereats\.com/i, 'Uber Eats'],
  [/doordash\.com|order\.online\//i, 'DoorDash'],
  [/grubhub\.com/i, 'Grubhub'],
  [/rappi\.com/i, 'Rappi'],
  [/didi-food|food\.didi/i, 'DiDi Food'],
  [/chownow\.com/i, 'ChowNow'],
  [/clover\.com\/online-ordering/i, 'Clover'],
  [/slicelife\.com/i, 'Slice'],
  [/pedidosya\./i, 'PedidosYa'],
  [/menufy\.com/i, 'Menufy'],
];
export const CHATS: Huella[] = [
  [/embed\.tawk\.to|tawk\.to\/chat/i, 'Tawk.to'],
  [/widget\.intercom\.io|js\.intercomcdn\.com/i, 'Intercom'],
  [/js\.driftt\.com|js\.drift\.com/i, 'Drift'],
  [/client\.crisp\.chat/i, 'Crisp'],
  [/code\.tidio\.co/i, 'Tidio'],
  [/static\.zdassets\.com\/ekr|zopim/i, 'Zendesk'],
  [/cdn\.livechatinc\.com/i, 'LiveChat'],
  [/js\.usemessages\.com/i, 'HubSpot'],
  [/widget\.manychat\.com/i, 'ManyChat'],
  [/static\.olark\.com/i, 'Olark'],
  [/code\.jivosite\.com|jivochat/i, 'JivoChat'],
  [/wchat\.freshchat\.com|freshchat\.com\/js/i, 'Freshchat'],
  [/smartsupp/i, 'Smartsupp'],
  [/call\.chatra\.io/i, 'Chatra'],
  [/gorgias\.chat|config\.gorgias/i, 'Gorgias'],
  [/xfbml\.customerchat|fb-customerchat/i, 'Messenger'],
  [/userlike/i, 'Userlike'],
  [/connect\.podium\.com|podium-webchat/i, 'Podium'],
  [/widgets\.leadconnectorhq\.com|chat-widget\/loader/i, 'LeadConnector'],
  [/chatbase\.co\/embed|www\.chatbase\.co/i, 'Chatbase'],
  [/cdn\.botpress\.cloud/i, 'Botpress'],
  [/voiceflow\.com\/widget/i, 'Voiceflow'],
];
export const ANUNCIOS: Huella[] = [
  [/connect\.facebook\.net\/[^"']*fbevents\.js|fbq\(\s*['"]init|facebook\.com\/tr\?id=/i, 'Meta'],
  [/\bAW-\d{6,}|googleadservices\.com\/pagead\/conversion|googleads\.g\.doubleclick\.net/i, 'Google Ads'],
  [/analytics\.tiktok\.com|ttq\.load\(/i, 'TikTok'],
  [/snap\.licdn\.com\/li\.lms-analytics|_linkedin_partner_id/i, 'LinkedIn'],
  [/s\.pinimg\.com\/ct\/core\.js|pintrk\(/i, 'Pinterest'],
  [/sc-static\.net\/scevent/i, 'Snapchat'],
  [/bat\.bing\.com\/bat\.js/i, 'Microsoft Ads'],
];
export const PAGOS: Huella[] = [
  [/paypal\.me\/|paypal\.com\/(?:paypalme|donate|cgi-bin\/webscr|ncp\/|webapps\/billing|invoice)|paypalobjects\.com\/[^"']*\/(?:btn|buttons)|paypal\.com\/sdk\/js/i, 'PayPal'],
  [/buy\.stripe\.com|checkout\.stripe\.com|js\.stripe\.com|invoice\.stripe\.com/i, 'Stripe'],
  [/mpago\.la\/|link\.mercadopago|mercadopago\.com(?:\.[a-z]{2})?\/(?:checkout|link|subscriptions|mla|mlm)|sdk\.mercadopago\.com/i, 'Mercado Pago'],
  [/square\.link\/|checkout\.square\.site/i, 'Square'],
  [/venmo\.com\/(?:u\/)?[a-z0-9_-]+/i, 'Venmo'],
  [/cash\.app\/\$/i, 'Cash App'],
  [/conekta\.(?:com|io)\/|pay\.conekta/i, 'Conekta'],
  [/openpay\.mx\/|js\.openpay\.mx/i, 'Openpay'],
  [/pay\.clip\.mx|link\.clip\.mx|clip\.mx\/(?:pago|link)/i, 'Clip'],
];
export const RESENAS: Huella[] = [
  [/yelp\.com\/biz\//i, 'Yelp'],
  [/trustpilot\.com\/review\//i, 'Trustpilot'],
  [/g\.page\/r\/|search\.google\.com\/local\/(?:write)?reviews?|writereview/i, 'Google'],
  [/cdn\.trustindex\.io|trustindex\.io\/loader/i, 'Trustindex'],
  [/judge\.me/i, 'Judge.me'],
  [/staticw2\.yotpo\.com|cdn-widgetsrepository\.yotpo\.com/i, 'Yotpo'],
  [/birdeye\.com\//i, 'Birdeye'],
];
export const FORMS_EMBED: Huella[] = [
  [/js\.hsforms\.net|hbspt\.forms\.create|share\.hsforms\.com/i, 'HubSpot'],
  [/form\.typeform\.com|embed\.typeform\.com/i, 'Typeform'],
  [/form\.jotform\.com|jotfor\.ms\//i, 'Jotform'],
  [/docs\.google\.com\/forms|forms\.gle\//i, 'Google Forms'],
  [/tally\.so\/(?:r|embed)\//i, 'Tally'],
  [/wufoo\.com/i, 'Wufoo'],
  [/cognitoforms\.com/i, 'Cognito Forms'],
  [/formstack\.com/i, 'Formstack'],
];
export const REDES: Huella[] = [
  [/^https?:\/\/(?:[a-z]+\.)?facebook\.com\/(?!sharer|share|dialog|tr\b|tr\?|plugins|login|privacy|policies)[^"'\s]+/i, 'Facebook'],
  [/^https?:\/\/(?:www\.)?instagram\.com\/(?!p\/|reel\/|explore|accounts)[a-z0-9_.]+/i, 'Instagram'],
  [/^https?:\/\/(?:www\.)?tiktok\.com\/@[a-z0-9_.]+/i, 'TikTok'],
  [/^https?:\/\/(?:www\.|m\.)?youtube\.com\/(?:@|channel\/|c\/|user\/)[^"'\s]+/i, 'YouTube'],
  [/^https?:\/\/(?:[a-z]+\.)?linkedin\.com\/(?:company|in|school)\/[^"'\s]+/i, 'LinkedIn'],
  [/^https?:\/\/(?:www\.)?(?:x|twitter)\.com\/(?!intent|share|home|search)[a-z0-9_]{1,15}\/?(?:[?#].*)?$/i, 'X'],
  [/^https?:\/\/(?:[a-z]+\.)?pinterest\.(?:com|com\.mx)\/(?!pin\/create)[a-z0-9_]+\/?/i, 'Pinterest'],
  [/^https?:\/\/(?:www\.)?threads\.net\/@/i, 'Threads'],
];

export const primera = (s: string, cat: Huella[]) => cat.find(([re]) => re.test(s))?.[1] ?? null;
export const todas = (s: string, cat: Huella[]) => cat.filter(([re]) => re.test(s)).map(([, n]) => n);
export const unicos = <T,>(xs: T[]) => Array.from(new Set(xs));
