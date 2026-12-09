/**
 * Autotest del investigador de dominio (lib/investigar/): cada señal con HTML de ejemplo, detectada y NO detectada,
 * y el plan: ningún «Vi en tu sitio» sin señal, sin cifras de resultado ni promesas, Finanzas siempre dice que la
 * contabilidad no se ve desde fuera, y el orden pone primero a los agentes con más que hacer.
 * Uso (desde apps/dashboard): ../../node_modules/.bin/tsx scripts/investigar-selftest.ts
 */
import { detectar } from '../src/lib/investigar/detectar';
import { armarPlan } from '../src/lib/investigar/plan';
import { datosNegocio } from '../src/lib/investigar/negocio';
import type { Senales } from '../src/lib/investigar/senales';

const HOY = '2026-12-07';
const errores: string[] = [];
let n = 0;
const pagina = (cuerpo: string, head = '', url = 'https://ejemplo.com/') => ({ url, html: `<!doctype html><html lang="es"><head><title>Ejemplo</title>${head}</head><body>${cuerpo}</body></html>` });
const s = (cuerpo: string, head = '') => detectar([pagina(cuerpo, head)], HOY);
function ok(cond: boolean, nombre: string) {
  n++;
  if (!cond) errores.push(nombre);
}
/** [nombre, HTML con la señal, HTML parecido SIN la señal, cómo se lee la señal] */
type Caso = [string, string, string, (x: Senales) => unknown];
const vacio = (v: unknown) => v === null || v === false || (Array.isArray(v) && v.length === 0);

const CASOS: Caso[] = [
  ['whatsapp wa.me', '<a href="https://wa.me/5214771234567">WhatsApp</a>', '<a href="https://wa.me/?text=Mira%20esto">Compartir</a>', (x) => x.whatsapp],
  ['whatsapp api', '<a href="https://api.whatsapp.com/send?phone=5215512345678&text=Hola">Escríbenos</a>', '<a href="https://api.whatsapp.com/send?text=https://ejemplo.com">Compartir</a>', (x) => x.whatsapp],
  ['whatsapp en JSON', '<script>var j={"url":"https:\\/\\/wa.me\\/5213331234567"}</script>', '<script>var j={"url":"https:\\/\\/ejemplo.com"}</script>', (x) => x.whatsapp],
  ['teléfono', '<a href="tel:+1 (713) 555-0100">Llámanos</a>', '<p>Llámanos al 713 555 0100</p>', (x) => x.telefono],
  ['correo', '<a href="mailto:hola@ejemplo.com">hola@ejemplo.com</a>', '<p>hola arroba ejemplo</p>', (x) => x.correo],
  ['formulario propio', '<form action="/enviar"><input name="nombre"><input type="email" name="email"><textarea name="mensaje"></textarea></form>', '<form role="search" action="/buscar"><input type="search" name="q"><button>Buscar</button></form>', (x) => x.formulario],
  ['formulario de boletín no cuenta', '<form><input type="email" name="email" placeholder="Correo"><input type="text" name="nombre"><input type="tel" name="tel"></form>', '<form><input type="email" name="email" placeholder="Tu correo para el boletín"><button>Suscribirme</button></form>', (x) => x.formulario],
  ['formulario HubSpot', '<script src="//js.hsforms.net/forms/embed/v2.js"></script>', '<script src="//js.hs-scripts.com/123.js"></script>', (x) => x.formulario],
  ['agenda Calendly', '<a href="https://calendly.com/clinica/consulta">Agenda</a>', '<a href="/agenda">Agenda</a>', (x) => x.agenda],
  ['agenda Cal.com sin falso positivo', '<a href="https://cal.com/despacho/30min">Cita</a>', '<a href="https://www.medical.com/info">Info</a>', (x) => x.agenda],
  ['agenda Acuity', '<iframe src="https://app.acuityscheduling.com/schedule.php?owner=1"></iframe>', '<iframe src="https://www.youtube.com/embed/x"></iframe>', (x) => x.agenda],
  ['agenda OpenTable', '<a href="https://www.opentable.com/r/mi-restaurante">Reserva</a>', '<a href="/reservaciones">Reserva</a>', (x) => x.agenda],
  ['tienda Shopify', '<script src="https://cdn.shopify.com/s/files/theme.js"></script>', '<script src="https://cdn.ejemplo.com/theme.js"></script>', (x) => x.tienda],
  ['tienda WooCommerce', '<body class="woocommerce-page"><a href="/carrito/">Carrito</a></body>', '<body class="page"><a href="/servicios/">Servicios</a></body>', (x) => x.tienda],
  ['WooCommerce instalado sin productos no es tienda', '<body class="woocommerce-page"><a href="/tienda/">Tienda</a></body>', '<link rel="stylesheet" href="/wp-content/plugins/woocommerce/a.css"><a href="/menu/">Menú</a>', (x) => x.tienda],
  ['blog con liga relativa', '<a href="noticias">Noticias</a>', '<a href="servicios">Servicios</a>', (x) => x.blog],
  ['carrito', '<a href="/cart">Cart (0)</a>', '<a href="/cartas">Cartas</a>', (x) => x.carrito],
  ['pedidos en línea', '<a href="https://www.ubereats.com/store/taqueria">Pide</a>', '<a href="https://www.uber.com/">Uber</a>', (x) => x.pedidosEnLinea],
  ['blog con fecha', '<a href="/blog/">Blog</a><article><time datetime="2025-03-14">14 mar</time></article>', '<a href="/nosotros/">Nosotros</a><p>© 2025</p>', (x) => x.ultimaFecha],
  ['fecha futura no cuenta', '<a href="/blog/">Blog</a><time datetime="2025-01-02"></time><time datetime="2027-05-01"></time>', '<a href="/blog/">Blog</a><time datetime="2027-05-01"></time>', (x) => x.ultimaFecha],
  ['blog liga', '<a href="/noticias">Noticias</a>', '<a href="/precios">Precios</a>', (x) => x.blog],
  ['redes', '<a href="https://www.instagram.com/mitienda/">IG</a><a href="https://www.facebook.com/mitienda">FB</a>', '<a href="https://www.facebook.com/sharer/sharer.php?u=x">Compartir</a><a href="https://twitter.com/intent/tweet?text=x">Tuitear</a>', (x) => x.redes],
  ['píxel de Meta', "<script>fbq('init', '123456789012345');</script>", '<script>console.log("init")</script>', (x) => x.anuncios],
  ['Google Ads', "<script>gtag('config', 'AW-123456789');</script>", "<script>gtag('config', 'G-ABC123DEF4');</script>", (x) => x.anuncios],
  ['TikTok', '<script>!function(){ttq.load("C123")}()</script>', '<a href="https://www.tiktok.com/@marca">TikTok</a>', (x) => x.anuncios],
  ['Tag Manager', '<script src="https://www.googletagmanager.com/gtm.js?id=GTM-ABCD12"></script>', '<script src="https://www.google.com/recaptcha/api.js"></script>', (x) => x.gtm],
  ['mapa', '<iframe src="https://www.google.com/maps/embed?pb=!1m18"></iframe>', '<p>Estamos en el centro</p>', (x) => x.mapa],
  ['calificación JSON-LD', '<script type="application/ld+json">{"@type":"Dentist","aggregateRating":{"ratingValue":"4.8","reviewCount":"120"}}</script>', '<script type="application/ld+json">{"@type":"Dentist","name":"X"}</script>', (x) => x.calificacion],
  ['negocio local', '<script type="application/ld+json">{"@type":"Plumber","address":{"@type":"PostalAddress","streetAddress":"1 Main"}}</script>', '<script type="application/ld+json">{"@type":"WebSite","name":"X"}</script>', (x) => x.tipoNegocio],
  ['reseñas Yelp', '<a href="https://www.yelp.com/biz/mi-taller-houston">Yelp</a>', '<a href="https://www.yelp.com/">Yelp</a>', (x) => x.resenas],
  ['chat Tawk.to', '<script src="https://embed.tawk.to/abc/default"></script>', '<script src="https://cdn.ejemplo.com/chat.js"></script>', (x) => x.chat],
  ['pago PayPal', '<a href="https://www.paypal.me/mitaller">Paga</a>', '<a href="https://www.paypal.com/mx/home">PayPal</a>', (x) => x.pagos],
  ['pago Stripe', '<a href="https://buy.stripe.com/abc123">Paga aquí</a>', '<a href="https://stripe.com/">Stripe</a>', (x) => x.pagos],
  ['pago Mercado Pago', '<a href="https://mpago.la/2AbCdEf">Pagar</a>', '<a href="https://www.mercadolibre.com.mx/">ML</a>', (x) => x.pagos],
  ['facturación', '<a href="/facturacion">Facturación</a>', '<a href="/fachadas">Fachadas</a>', (x) => x.factura],
  ['preguntas frecuentes', '<a href="/preguntas-frecuentes">Preguntas frecuentes</a>', '<a href="/preguntas">Contacto</a>', (x) => x.faq],
  ['preguntas frecuentes como título', '<h2>Preguntas frecuentes</h2><details><summary>¿Cobran la visita?</summary></details>', '<h2>Nuestros servicios</h2>', (x) => x.faq],
  ['red con ícono SVG grande', `<a href="https://www.instagram.com/clinica.dental/"><svg viewBox="0 0 24 24">${'<path d="M1 1"/>'.repeat(400)}</svg></a>`, `<a href="https://www.instagram.com/p/Cx123/"><svg>${'<path/>'.repeat(400)}</svg></a>`, (x) => x.redes],
  ['blog de Shopify (/blogs/)', '<a href="/blogs/noticias">Noticias</a>', '<a href="/collections/todo">Todo</a>', (x) => x.blog],
  ['mapa con output=embed', '<iframe src="https://maps.google.com/maps?q=Leon&output=embed"></iframe>', '<iframe src="https://www.google.com/recaptcha/api2/anchor"></iframe>', (x) => x.mapa],
  ['agenda Dentalink', '<a href="https://x.agenda.softwaredentalink.com/agendas/agendaExpress">Cita online</a>', '<a href="/citas">Citas</a>', (x) => x.agenda],
];
for (const [nombre, con, sin, leer] of CASOS) {
  ok(!vacio(leer(s(con))), `${nombre}: no se detectó con la señal`);
  ok(vacio(leer(s(sin))), `${nombre}: se detectó SIN la señal (${JSON.stringify(leer(s(sin)))})`);
}

// Idiomas: lang + hreflang
{
  const bi = detectar([{ url: 'https://e.com/', html: '<html lang="es-MX"><head><title>T</title><link rel="alternate" hreflang="en" href="https://e.com/en/"></head><body></body></html>' }], HOY);
  ok(bi.idioma === 'es' && bi.otrosIdiomas.includes('en'), 'idiomas: no ve la versión en inglés');
  const mono = detectar([{ url: 'https://e.com/', html: '<html lang="es"><head><title>T</title></head><body><a href="/nosotros">Nosotros</a></body></html>' }], HOY);
  ok(mono.idioma === 'es' && mono.otrosIdiomas.length === 0, 'idiomas: inventa otro idioma');
}

// ── El plan ──
const PROHIBIDO = /garantiz|\d+\s*%|más ventas|duplica|triplica|en \d+ (?:días|semanas|horas)|clientes nuestros|testimonio|guarantee|double your/i;
function revisarPlan(sx: Senales, nombre: string) {
  for (const lang of ['es', 'en'] as const) {
    const p = armarPlan(sx, 'ejemplo.com', { noindex: false, googleBloqueado: false, iaBloqueados: [] }, lang);
    ok(p.agentes.length === 6, `${nombre}/${lang}: no son 6 agentes`);
    for (const a of p.agentes) {
      const textos = [a.vi, a.noVi, a.haria, a.fuera].filter(Boolean).join(' ');
      ok(!PROHIBIDO.test(textos), `${nombre}/${lang}/${a.id}: promesa o cifra de resultado: ${textos}`);
      ok(!/undefined|null|\{|\}|  /.test(textos), `${nombre}/${lang}/${a.id}: texto roto: ${textos}`);
      ok(!!(a.vi || a.noVi || a.fuera), `${nombre}/${lang}/${a.id}: agente sin nada que decir`);
      ok(!a.haria || !!(a.vi || a.noVi), `${nombre}/${lang}/${a.id}: «Yo haría» sin nada visto`);
      for (const f of textos.split(/(?<=[.!?])\s+/)) ok(f.split(/\s+/).length <= 28, `${nombre}/${lang}/${a.id}: frase de más de 28 palabras: ${f}`);
    }
    const fin = p.agentes.find((a) => a.id === 'finanzas')!;
    ok(!!fin.fuera, `${nombre}/${lang}: Finanzas no dice que la contabilidad no se ve`);
    for (let i = 1; i < p.agentes.length; i++) ok(p.agentes[i - 1].peso >= p.agentes[i].peso, `${nombre}/${lang}: orden por peso roto`);
  }
}
const pobre = s('<p>Bienvenidos</p>');
revisarPlan(pobre, 'sitio pobre');
const plan0 = armarPlan(pobre, 'ejemplo.com', null, 'es');
ok(plan0.agentes.find((a) => a.id === 'pedidos')!.vi === null, 'sitio pobre: Pedidos inventa un «Vi»');
ok(plan0.agentes.find((a) => a.id === 'finanzas')!.vi === null, 'sitio pobre: Finanzas inventa un «Vi»');
ok(plan0.agentes.find((a) => a.id === 'ventas')!.vi === null, 'sitio pobre: Ventas inventa un «Vi»');
ok(plan0.negocio === 'Ejemplo', 'el nombre del negocio no sale del título');

const rico = s(
  CASOS.map((c) => c[1]).join('\n'),
  '<script type="application/ld+json">{"@type":"BlogPosting","datePublished":"2025-06-01"}</script>',
);
revisarPlan(rico, 'sitio completo');
const p1 = armarPlan(rico, 'ejemplo.com', { noindex: false, googleBloqueado: false, iaBloqueados: ['GPTBot'] }, 'es');
const v = p1.agentes.find((a) => a.id === 'ventas')!;
ok(/WhatsApp/.test(v.vi || '') && /Calendly/.test(v.vi || '') && /Calendly/.test(v.haria || ''), 'sitio completo: Ventas no usa WhatsApp y Calendly');
ok(/GPTBot/.test(p1.agentes.find((a) => a.id === 'contenido')!.vi || ''), 'sitio completo: Contenido no dice que bloquea a GPTBot');
ok(/1 de junio de 2025/.test(p1.agentes.find((a) => a.id === 'contenido')!.vi || ''), 'sitio completo: no da la fecha de la nota más reciente');
ok(/PayPal/.test(p1.agentes.find((a) => a.id === 'finanzas')!.vi || ''), 'sitio completo: Finanzas no ve PayPal');

// ── p-023: datosNegocio (nombre, servicios, ciudad, país) sobre el mismo HTML ──
{
  const ld = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    name: 'Estética Lupita',
    address: { '@type': 'PostalAddress', addressLocality: 'Querétaro', addressCountry: 'MX' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Corte y peinado' } },
        { '@type': 'OfferCatalog', name: 'Color', itemListElement: [{ '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Tinte y mechas' } }] },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Uñas de gel' } },
      ],
    },
  });
  const p1 = pagina('<h1>Bienvenidas</h1><a href="https://wa.me/524420000000">WhatsApp</a>', `<script type="application/ld+json">${ld}</script>`, 'https://esteticalupita.mx/');
  const d1 = datosNegocio([p1], detectar([p1], HOY));
  ok(d1.nombre === 'Estética Lupita', `datosNegocio JSON-LD: nombre ${d1.nombre}`);
  ok(JSON.stringify(d1.servicios) === JSON.stringify(['Corte y peinado', 'Tinte y mechas', 'Uñas de gel']), `datosNegocio JSON-LD: servicios ${JSON.stringify(d1.servicios)}`);
  ok(d1.ciudad === 'Querétaro' && d1.pais === 'MX', `datosNegocio JSON-LD: ciudad ${d1.ciudad} / ${d1.pais}`);
  ok(d1.tipos.includes('BeautySalon') && d1.whatsapp === '+524420000000', 'datosNegocio JSON-LD: tipos o WhatsApp');

  const p2 = {
    url: 'https://tallerramos.com/',
    html:
      '<!doctype html><html lang="es"><head><title>Inicio | Taller Ramos</title></head><body>' +
      '<nav><a href="/">Inicio</a><a href="/contacto">Contacto</a></nav>' +
      '<h1>Taller mecánico en Monterrey</h1><h2>Nuestros servicios</h2><h3>Afinación mayor</h3><h3>Frenos</h3><h3>Ver más</h3>' +
      '<h2>Contacto</h2><h3>Horario</h3><p>Estamos en Monterrey, Nuevo León.</p></body></html>',
  };
  const d2 = datosNegocio([p2], detectar([p2], HOY));
  ok(d2.nombre === 'Taller Ramos', `datosNegocio encabezados: nombre ${d2.nombre}`);
  ok(JSON.stringify(d2.servicios) === JSON.stringify(['Afinación mayor', 'Frenos']), `datosNegocio encabezados: servicios ${JSON.stringify(d2.servicios)}`);
  ok(d2.ciudad === 'Monterrey' && d2.pais === 'MX', `datosNegocio encabezados: ciudad ${d2.ciudad} / ${d2.pais}`);

  const p3 = pagina('<h1>Hola</h1><p>Somos un negocio familiar.</p><a href="/contacto">Contacto</a><a href="/blog">Blog</a>');
  const d3 = datosNegocio([p3], detectar([p3], HOY));
  ok(Array.isArray(d3.servicios) && d3.servicios.length === 0, `datosNegocio sin servicios: ${JSON.stringify(d3.servicios)}`);
  ok(d3.ciudad === null, `datosNegocio sin ciudad: ${d3.ciudad}`);
  ok(d3.nombre === 'Ejemplo', `datosNegocio sin servicios: nombre ${d3.nombre}`);
}

console.log(errores.length ? `FALLA ${errores.length} de ${n}:\n- ${errores.join('\n- ')}` : `OK: ${n} comprobaciones (${CASOS.length} señales con y sin, más el plan en ES y EN y datosNegocio)`);
process.exit(errores.length ? 1 : 0);
