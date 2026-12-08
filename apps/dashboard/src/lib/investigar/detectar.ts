import {
  AGENDAS, ANUNCIOS, CHATS, FORMS_EMBED, MERCADOS, PAGOS, PEDIDOS, REDES, RESENAS, TIENDAS,
  atributos, contarPalabras, jsonLd, ligas, nodosLd, primera, textoVisible, tiposLd, tituloDe, todas, unicos,
  type Liga, type Pagina, type Senales,
} from './senales';

/** Tipos de schema.org que son un negocio con local (los más comunes; cualquier `…Business` también cuenta). */
const LOCAL = /^(?:LocalBusiness|Restaurant|FoodEstablishment|CafeOrCoffeeShop|Bakery|BarOrPub|Dentist|Physician|MedicalClinic|MedicalBusiness|Optician|Pharmacy|VeterinaryCare|HomeAndConstructionBusiness|GeneralContractor|RoofingContractor|Plumber|Electrician|HVACBusiness|HousePainter|Locksmith|MovingCompany|AutoRepair|AutoDealer|AutomotiveBusiness|BeautySalon|HairSalon|NailSalon|DaySpa|HealthAndBeautyBusiness|HealthClub|ExerciseGym|LegalService|Attorney|Notary|AccountingService|FinancialService|InsuranceAgency|RealEstateAgent|Store|ClothingStore|Florist|FurnitureStore|HardwareStore|PetStore|ProfessionalService|ChildCare|DryCleaningOrLaundry|EmergencyService|Hotel|LodgingBusiness|TravelAgency|[A-Za-z]+Business)$/;

/** Teléfono de WhatsApp en ligas wa.me / api.whatsapp.com (también dentro de JSON con «\/»). Sin número = botón de compartir. */
function whatsappDe(htmlCrudo: string): string | null {
  const html = htmlCrudo.replace(/\\\//g, '/').replace(/&amp;/g, '&');
  const m =
    html.match(/wa\.me\/\+?(\d{8,15})/i) ??
    html.match(/(?:api|web)\.whatsapp\.com\/send\/?\?(?:[^"'<>\s]*?&)?phone=\+?(\d{8,15})/i) ??
    html.match(/whatsapp:\/\/send\/?\?(?:[^"'<>\s]*?&)?phone=\+?(\d{8,15})/i);
  if (m) return `+${m[1]}`;
  if (/(?:\/\/|\b)wa\.link\/[a-z0-9]+/i.test(html)) return 'wa.link';
  return null;
}

function telefonoDe(ls: Liga[]): string | null {
  for (const l of ls) {
    const m = l.href.match(/^tel:\s*([+\d().\s-]{7,24})/i);
    if (m && m[1].replace(/\D/g, '').length >= 7) return m[1].replace(/\s+/g, ' ').trim();
  }
  return null;
}

/** Formulario de contacto propio: un <form> con caja de mensaje, o con correo/teléfono y al menos 3 campos visibles. */
function formularioPropio(html: string): boolean {
  if (/\b(?:wpcf7-form|gform_wrapper|wpforms-form|elementor-form|nf-form-cont|frm_forms|fluentform|ff-el-form|hs-form)\b/i.test(html)) return true;
  for (const m of Array.from(html.matchAll(/<form\b([^>]*)>([\s\S]{0,40000}?)<\/form\s*>/gi))) {
    const a = atributos(`<form ${m[1]}>`);
    if ((a.role || '').toLowerCase() === 'search' || /search|busca/i.test(`${a.action || ''} ${a.id || ''} ${a.class || ''}`)) continue;
    const cuerpo = m[2];
    if (/<textarea\b/i.test(cuerpo)) return true;
    const inputs = (cuerpo.match(/<input\b[^>]*>/gi) ?? []).map(atributos).filter((i) => !/^(?:hidden|submit|button|search|checkbox|radio|image|reset)$/i.test(i.type || 'text'));
    const contacto = inputs.some((i) => /^(?:email|tel)$/i.test(i.type || '') || /mail|phone|tel[eé]fono|celular/i.test(`${i.name || ''} ${i.placeholder || ''}`));
    if (contacto && inputs.length >= 3) return true;
  }
  return false;
}

/** Fecha AAAA-MM-DD más reciente de una nota: <time datetime>, article:published_time o datePublished de un Article. */
function ultimaFechaDe(html: string, ld: unknown[], hoy: string): string | null {
  const fechas: string[] = [];
  for (const m of Array.from(html.matchAll(/<time\b[^>]*\bdatetime\s*=\s*["']?(\d{4}-\d{2}-\d{2})/gi))) fechas.push(m[1]);
  for (const m of Array.from(html.matchAll(/<meta\b[^>]*>/gi))) {
    const a = atributos(m[0]);
    if (/^article:published_time$/i.test(a.property || '') && /^\d{4}-\d{2}-\d{2}/.test(a.content || '')) fechas.push(a.content.slice(0, 10));
  }
  for (const o of nodosLd(ld)) {
    if (!tiposLd(o).some((t) => /^(?:Article|BlogPosting|NewsArticle|Blog)$/.test(t))) continue;
    const d = o.datePublished;
    if (typeof d === 'string' && /^\d{4}-\d{2}-\d{2}/.test(d)) fechas.push(d.slice(0, 10));
  }
  const validas = fechas.filter((f) => f >= '2000-01-01' && f <= hoy).sort();
  return validas.length ? validas[validas.length - 1] : null;
}

/** Junta las señales de todas las páginas leídas. `hoy` (AAAA-MM-DD) deja fuera fechas futuras. */
export function detectar(paginas: Pagina[], hoy: string = new Date().toISOString().slice(0, 10)): Senales {
  const portada = paginas[0];
  const html = paginas.map((p) => p.html).join('\n');
  const ls = paginas.flatMap((p) => ligas(p.html));
  const hrefs = ls.map((l) => l.href);
  const srcs = Array.from(html.matchAll(/<(?:script|iframe|img|link)\b[^>]*\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)).map((m) => m[1]);
  const recursos = [...hrefs, ...srcs].join('\n');
  const ld = paginas.flatMap((p) => jsonLd(p.html));
  const nodos = nodosLd(ld);

  const rutas = paginas.flatMap((p) =>
    ligas(p.html).map((l) => {
      try {
        return new URL(l.href, p.url).pathname;
      } catch {
        return '';
      }
    }),
  );
  // Plataformas que solo son tienda: basta su huella. WooCommerce, Wix y Squarespace se instalan también en sitios
  // que no venden: ahí además tiene que haber carrito, producto o liga a la tienda.
  const plataforma = primera(html, TIENDAS);
  const conProductos =
    rutas.some((r) => /^\/(?:[a-z]{2}\/)?(?:cart|carrito|checkout|tienda|shop|store|product|products|producto|productos|collections)(?:\/|$)/i.test(r)) ||
    /add[_-]to[_-]cart|agregar al carrito|añadir al carrito/i.test(html);
  const tiendaPropia = plataforma && (!['WooCommerce', 'Wix', 'Squarespace'].includes(plataforma) || conProductos) ? plataforma : null;
  const mercado = primera(hrefs.join('\n'), MERCADOS);
  const carrito =
    hrefs.some((h) => /\/(?:cart|carrito|checkout|basket|bag)(?:[/?#.]|$)/i.test(h)) ||
    /add[_-]to[_-]cart|agregar al carrito|añadir al carrito|anadir-al-carrito/i.test(html);

  const tipoLocal = nodos.flatMap(tiposLd).find((t) => LOCAL.test(t) && t !== 'WebSite') ?? null;
  const direccion = nodos.some((o) => tiposLd(o).includes('PostalAddress') || (typeof o.address === 'string' && o.address.length > 8));
  const rating = nodos.find((o) => o.aggregateRating && typeof o.aggregateRating === 'object')?.aggregateRating as Record<string, unknown> | undefined;
  const valor = rating ? Number(rating.ratingValue) : NaN;
  const nRes = rating ? Number(rating.reviewCount ?? rating.ratingCount) : NaN;

  const htmlTag = atributos((portada.html.match(/<html\b[^>]*>/i) ?? ['<html>'])[0]);
  const idioma = (htmlTag.lang || '').toLowerCase().split(/[-_]/)[0] || null;
  const alternos = (portada.html.match(/<link\b[^>]*>/gi) ?? [])
    .map(atributos)
    .filter((l) => (l.rel || '').toLowerCase().split(/\s+/).includes('alternate') && l.hreflang && l.hreflang !== 'x-default')
    .map((l) => l.hreflang.toLowerCase().split(/[-_]/)[0]);
  const conmutador = ls
    .filter((l) => /^(?:english|en|ingl[eé]s|español|espanol|es)$/i.test(l.texto.trim()) || (l.attrs.hreflang && l.attrs.hreflang !== 'x-default'))
    .map((l) => (l.attrs.hreflang ? l.attrs.hreflang.toLowerCase().split(/[-_]/)[0] : /^(?:english|en|ingl)/i.test(l.texto.trim()) ? 'en' : 'es'));
  const otrosIdiomas = unicos([...alternos, ...conmutador]).filter((x) => x && x !== idioma).sort();

  const redes = unicos(hrefs.flatMap((h) => todas(h, REDES)));
  const blog =
    rutas.some((r) => /^\/(?:[a-z]{2}\/)?(?:blogs?|noticias|news|articulos|art%C3%ADculos|notas|novedades|insights)(?:\/|$)/i.test(r)) ||
    paginas.some((p) => /\/(?:blogs?|noticias|news)(?:\/|$)/i.test(new URL(p.url).pathname));

  return {
    titulo: tituloDe(portada.html),
    whatsapp: whatsappDe(html),
    telefono: telefonoDe(ls),
    correo: hrefs.some((h) => /^mailto:[^@\s]+@/i.test(h) || h.includes('/cdn-cgi/l/email-protection')),
    formulario: formularioPropio(html) ? 'propio' : primera(html, FORMS_EMBED),
    agenda: primera(recursos, AGENDAS) ?? (/assets\.calendly\.com|Calendly\.initInlineWidget/i.test(html) ? 'Calendly' : null),
    tienda: tiendaPropia ?? mercado,
    carrito,
    pedidosEnLinea: unicos(todas(recursos, PEDIDOS)),
    blog,
    ultimaFecha: ultimaFechaDe(html, ld, hoy),
    redes,
    anuncios: unicos(todas(html, ANUNCIOS)),
    gtm: /googletagmanager\.com\/gtm\.js|\bGTM-[A-Z0-9]{4,}\b/.test(html),
    analitica: /googletagmanager\.com\/gtag\/js\?id=G-|\bG-[A-Z0-9]{8,12}\b|google-analytics\.com\/(?:analytics|ga)\.js/.test(html),
    direccion,
    mapa: /google\.[a-z.]+\/maps(?:\/embed|\?[^"'<>]*output=embed)|maps\.google\.[a-z.]+\/maps\?[^"'<>]*output=embed/i.test(html) || hrefs.some((h) => /maps\.app\.goo\.gl|goo\.gl\/maps|google\.[a-z.]+\/maps|\bg\.page\//i.test(h)),
    calificacion: Number.isFinite(valor) && valor > 0 && valor <= 5 ? { valor, n: Number.isFinite(nRes) && nRes > 0 ? nRes : null } : null,
    resenas: unicos(todas(recursos, RESENAS)),
    tipoNegocio: tipoLocal,
    idioma,
    otrosIdiomas,
    chat: primera(html, CHATS),
    pagos: unicos(todas(recursos, PAGOS)),
    factura: ls.some((l) => /factura(?:ci[oó]n|r)?\b|facturaci|\binvoices?\b|pay (?:your |my )?(?:bill|invoice)|billing portal|portal de pagos/i.test(`${l.texto} ${l.href}`)),
    faq:
      ls.some((l) => /preguntas[- ]frecuentes|\bfaqs?\b/i.test(`${l.texto} ${l.href}`)) ||
      nodos.some((o) => tiposLd(o).includes('FAQPage')) ||
      paginas.some((p) => Array.from(p.html.matchAll(/<(h[1-6]|summary|button|strong)\b[^>]*>([\s\S]{0,300}?)<\/\1>/gi)).some((m) => /preguntas frecuentes|\bfaqs?\b|frequently asked/i.test(m[2].replace(/<[^>]+>/g, ' ')))),
    palabras: contarPalabras(textoVisible(portada.html)),
  };
}
