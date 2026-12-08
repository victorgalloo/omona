/**
 * Investigador de dominio, parte 2: de las señales al plan por agente. Seis agentes, los del showroom y el reel:
 * Ventas, Pedidos, Soporte, Contenido, Anuncios y Finanzas. Cada uno lleva «Vi en tu sitio» (solo hechos que salieron
 * de la lectura, incluidos los «no vi») y «Yo haría» (trabajo, nunca resultados, cifras de venta ni plazos). Lo que no
 * se ve desde fuera va en `fuera` y no lleva «Yo haría»: se pregunta en la llamada, no se rellena.
 */
import type { Senales } from './senales';

export type Lang = 'es' | 'en';
export type IdAgente = 'ventas' | 'pedidos' | 'soporte' | 'contenido' | 'anuncios' | 'finanzas';
export type Legibilidad = { noindex: boolean; googleBloqueado: boolean; iaBloqueados: string[] };
export type PlanAgente = { id: IdAgente; nombre: string; vi: string | null; noVi: string | null; haria: string | null; fuera: string | null; peso: number };
export type Plan = { negocio: string; agentes: PlanAgente[] };

export const NOMBRES: Record<IdAgente, Record<Lang, string>> = {
  ventas: { es: 'Ventas', en: 'Sales' },
  pedidos: { es: 'Pedidos', en: 'Orders' },
  soporte: { es: 'Soporte', en: 'Support' },
  contenido: { es: 'Contenido', en: 'Content' },
  anuncios: { es: 'Anuncios', en: 'Ads' },
  finanzas: { es: 'Finanzas', en: 'Finance' },
};
const ORDEN: IdAgente[] = ['ventas', 'pedidos', 'soporte', 'contenido', 'anuncios', 'finanzas'];

const MESES = {
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
export function fechaLarga(iso: string, lang: Lang): string {
  const [a, m, d] = iso.split('-').map(Number);
  const mes = MESES[lang][m - 1] ?? '';
  return lang === 'en' ? `${mes} ${d}, ${a}` : `${d} de ${mes} de ${a}`;
}
export function lista(xs: string[], lang: Lang): string {
  if (xs.length <= 1) return xs.join('');
  const y = lang === 'en' ? 'and' : 'y';
  return `${xs.slice(0, -1).join(', ')} ${y} ${xs[xs.length - 1]}`;
}

/** Lo visto, en sustantivos, para ir tras el rótulo «Vi en tu sitio:» («a, b y c.»). */
function visto(si: string[], extra: (string | null)[], lang: Lang): string | null {
  const partes = [si.length ? `${lista(si, lang)}.` : null, ...extra].filter(Boolean);
  return partes.length ? partes.join(' ') : null;
}
/** Lo buscado y no encontrado, para ir tras «No vi:» («c ni d.»). */
function noVisto(no: string[], lang: Lang): string | null {
  return no.length ? `${no.join(lang === 'en' ? ' or ' : ' ni ')}.` : null;
}

export function armarPlan(s: Senales, dominio: string, lectura: Legibilidad | null, lang: Lang): Plan {
  const en = lang === 'en';
  const L = (es: string, eng: string) => (en ? eng : es);
  const out: Record<IdAgente, Omit<PlanAgente, 'id' | 'nombre'>> = {} as never;

  // ── Ventas: los canales por donde llega un cliente ──
  {
    const si: string[] = [];
    const no: string[] = [];
    const wa = s.whatsapp ? (s.whatsapp.startsWith('+') ? ` (${s.whatsapp})` : '') : '';
    if (s.whatsapp) si.push(L(`botón de WhatsApp${wa}`, `a WhatsApp button${wa}`));
    if (s.telefono) si.push(L(`tu teléfono ${s.telefono} con liga para llamar`, `your phone ${s.telefono} as a tap-to-call link`));
    if (s.formulario) si.push(s.formulario === 'propio' ? L('un formulario de contacto', 'a contact form') : L(`un formulario de contacto de ${s.formulario}`, `a ${s.formulario} contact form`));
    if (s.agenda) si.push(L(`agenda en línea con ${s.agenda}`, `online booking with ${s.agenda}`));
    if (!s.whatsapp) no.push(L('botón de WhatsApp', 'a WhatsApp button'));
    if (!s.formulario && !s.whatsapp) no.push(L('formulario de contacto', 'a contact form'));
    if (!s.agenda) no.push(L('agenda en línea', 'online booking'));
    const canal = s.whatsapp || s.formulario || s.telefono;
    const cita = s.agenda ? L(`dejar la cita apartada en tu ${s.agenda}`, `book the appointment in your ${s.agenda}`) : L('dejar la cita apartada en tu calendario', 'book the appointment in your calendar');
    out.ventas = {
      vi: visto(si, [], lang),
      noVi: noVisto(no, lang),
      haria: canal
        ? L(`Contestar cada mensaje${s.whatsapp ? ' de WhatsApp' : ''}${s.formulario ? ' y cada formulario' : ''}, de día y de noche. Darle seguimiento a quien deja de contestar y ${cita}.`,
            `Answer every ${s.whatsapp ? 'WhatsApp ' : ''}message${s.formulario ? ' and every form' : ''}, day and night. Follow up with whoever stops replying and ${cita}.`)
        : L(`Ponerte un botón de WhatsApp en tu sitio, contestarle a cada persona que escriba y ${cita}.`, `Add a WhatsApp button to your site, answer everyone who writes and ${cita}.`),
      fuera: null,
      peso: si.length + no.length,
    };
  }

  // ── Pedidos: tienda, carrito y pedidos por apps ──
  {
    const si: string[] = [];
    if (s.tienda) si.push(['Mercado Libre', 'Amazon', 'Etsy'].includes(s.tienda) ? L(`liga a tu tienda en ${s.tienda}`, `a link to your ${s.tienda} store`) : L(`tu tienda en línea, hecha con ${s.tienda}`, `your online store, built on ${s.tienda}`));
    if (s.carrito) si.push(L('carrito de compra', 'a shopping cart'));
    if (s.pedidosEnLinea.length) si.push(L(`ligas para pedir por ${lista(s.pedidosEnLinea, lang)}`, `links to order through ${lista(s.pedidosEnLinea, lang)}`));
    const hay = si.length > 0;
    out.pedidos = {
      vi: visto(si, [], lang),
      noVi: null,
      haria: !hay
        ? null
        : s.tienda || s.carrito
          ? L('Avisarle a cada cliente en qué va su pedido, escribirle a quien dejó el carrito a medias y revisar cada mañana qué producto se está acabando.',
              'Tell each customer where their order is, write to whoever left a cart half-done and check every morning which product is running low.')
          : L(`Juntar en una sola lista los pedidos que te llegan por ${lista(s.pedidosEnLinea, lang)}, avisarte cuál va tarde y contestar a quien pregunta por el suyo.`,
              `Put the orders from ${lista(s.pedidosEnLinea, lang)} in one list, warn you which one is late and answer whoever asks about theirs.`),
      fuera: hay ? null : L('No vi tienda ni pedidos en línea en tu sitio. Si vendes por mensaje o en tu local, eso te lo pregunto cuando me escribas.',
                            "I didn't see a store or online orders on your site. If you sell by message or in person, I'll ask you when you write to me."),
      peso: si.length,
    };
  }

  // ── Soporte: chat, preguntas frecuentes, correo y reseñas ──
  {
    const si: string[] = [];
    const no: string[] = [];
    if (s.chat) si.push(L(`chat de ${s.chat}`, `a ${s.chat} chat`));
    if (s.faq) si.push(L('preguntas frecuentes', 'an FAQ section'));
    if (s.correo) si.push(L('un correo para escribirte', 'an email address to write to you'));
    const local: string[] = [];
    if (s.calificacion) local.push(L(`tu calificación de ${s.calificacion.valor} de 5${s.calificacion.n ? ` con ${s.calificacion.n} reseñas` : ''}`, `your ${s.calificacion.valor} out of 5 rating${s.calificacion.n ? ` from ${s.calificacion.n} reviews` : ''}`));
    if (s.resenas.length) local.push(L(`reseñas de ${lista(s.resenas, lang)} (liga o recuadro)`, `${lista(s.resenas, lang)} reviews (link or box)`));
    if (s.mapa) local.push(L('un mapa para llegar', 'a map to find you'));
    const fraseLocal = local.length ? L(`De tu negocio: ${lista(local, lang)}.`, `About your business: ${lista(local, lang)}.`) : null;
    if (!s.chat) no.push(L('chat en tu sitio', 'a chat on your site'));
    if (!s.faq) no.push(L('preguntas frecuentes', 'an FAQ'));
    const resenas = s.calificacion || s.resenas.length;
    out.soporte = {
      vi: visto(si, [fraseLocal], lang),
      noVi: noVisto(no, lang),
      haria: L(`Contestar las preguntas de siempre (horario, precios, dónde estás) ${s.chat ? `en tu chat de ${s.chat} y` : 'en un chat de tu sitio y'} por WhatsApp, y pasarte solo las que necesitan de ti${resenas ? '. También contestar cada reseña, lista para tu visto bueno' : ''}.`,
                `Answer the usual questions (hours, prices, where you are) ${s.chat ? `in your ${s.chat} chat and` : 'in a chat on your site and'} on WhatsApp. Pass you only the ones that need you${resenas ? '. Also reply to every review, ready for your OK' : ''}.`),
      fuera: null,
      peso: si.length + local.length + no.length,
    };
  }

  // ── Contenido: blog, redes, idiomas y si Google y las apps de IA pueden leer el sitio ──
  {
    const si: string[] = [];
    const no: string[] = [];
    if (s.blog && s.ultimaFecha) si.push(L(`notas, la más reciente con fecha del ${fechaLarga(s.ultimaFecha, lang)}`, `posts, the most recent dated ${fechaLarga(s.ultimaFecha, lang)}`));
    else if (s.blog) si.push(L('una sección de blog o notas', 'a blog or news section'));
    if (s.redes.length) si.push(L(`ligas a ${lista(s.redes, lang)}`, `links to ${lista(s.redes, lang)}`));
    if (s.idioma === 'es' || s.idioma === 'en') {
      const otro = s.idioma === 'es' ? 'en' : 'es';
      const nom = { es: L('español', 'Spanish'), en: L('inglés', 'English') };
      if (s.otrosIdiomas.includes(otro)) si.push(L(`tu sitio en ${nom[s.idioma]} y en ${nom[otro]}`, `your site in ${nom[s.idioma]} and ${nom[otro]}`));
      else no.push(L(`versión en ${nom[otro]}`, `${otro === 'en' ? 'an' : 'a'} ${nom[otro]} version`));
    }
    if (!s.blog) no.unshift(L('blog', 'a blog'));
    if (!s.redes.length) no.push(L('ligas a tus redes', 'links to your social media'));
    let lee: string | null = null;
    let arreglo = false;
    if (lectura) {
      if (lectura.noindex) { lee = L('Tu portada le pide a Google que no la muestre (dice «noindex»).', 'Your homepage asks Google not to show it (it says "noindex").'); arreglo = true; }
      else if (lectura.googleBloqueado) { lee = L('Tu archivo robots.txt no deja entrar a Google.', 'Your robots.txt file keeps Google out.'); arreglo = true; }
      else if (lectura.iaBloqueados.length) { lee = L(`Tu archivo robots.txt no deja entrar a ${lista(lectura.iaBloqueados.slice(0, 3), lang)}, que leen para ChatGPT, Claude y otras apps de IA.`, `Your robots.txt file blocks ${lista(lectura.iaBloqueados.slice(0, 3), lang)}, which read for ChatGPT, Claude and other AI apps.`); arreglo = true; }
      else if (s.palabras < 150) { lee = L(`Tu portada trae ${s.palabras} palabras que Google pueda leer sin esperar a que cargue.`, `Your homepage has ${s.palabras} words Google can read without waiting for it to load.`); arreglo = true; }
      else lee = L('Google y las apps de IA sí pueden leer tu portada.', 'Google and AI apps can read your homepage.');
    }
    const redes = s.redes.length ? lista(s.redes.slice(0, 3), lang) : L('tus redes', 'your social media');
    out.contenido = {
      vi: visto(si, [lee], lang),
      noVi: noVisto(no, lang),
      haria: L(`Escribir notas para tu sitio y publicaciones para ${redes} cada semana, con imágenes y video, listas para tu visto bueno.${arreglo ? ' También arreglaría lo que no deja que Google y las apps de IA te lean.' : ''}`,
               `Write posts for your site and for ${redes} every week, with images and video, ready for your OK.${arreglo ? " I'd also fix what keeps Google and AI apps from reading you." : ''}`),
      fuera: null,
      peso: si.length + no.length + (arreglo ? 2 : 0),
    };
  }

  // ── Anuncios: las etiquetas que miden anuncios ──
  {
    const si: string[] = [];
    const no: string[] = [];
    if (s.anuncios.length) si.push(L(`la etiqueta que mide tus anuncios de ${lista(s.anuncios, lang)} (el «píxel»)`, `the tag that tracks your ${lista(s.anuncios, lang)} ads (the "pixel")`));
    if (s.analitica) si.push(L('Google Analytics para contar visitas', 'Google Analytics to count visits'));
    if (!s.anuncios.length) no.push(L('etiqueta que mida anuncios de Meta, Google o TikTok (el «píxel»)', 'a tag that tracks ads from Meta, Google or TikTok (the "pixel")'));
    out.anuncios = {
      vi: visto(si, [s.gtm ? L('También Google Tag Manager: lo que lleva dentro no se ve desde fuera.', "Also Google Tag Manager: what's inside it can't be seen from outside.") : null], lang),
      noVi: noVisto(no, lang),
      haria: s.anuncios.length
        ? L('Revisar cada semana qué anuncio te trae mensajes y cuál solo gasta, y darte un informe corto con qué cambiar.', 'Check every week which ad brings you messages and which one only spends, and give you a short report on what to change.')
        : L('Poner esas etiquetas antes de que gastes en anuncios, para saber cuál te trae clientes, y revisar cada semana qué cambiar.', 'Set up those tags before you spend on ads, so you know which one brings customers, and check every week what to change.'),
      fuera: null,
      peso: si.length + no.length,
    };
  }

  // ── Finanzas: cobros y facturación visibles; la contabilidad no se ve desde fuera ──
  {
    const si: string[] = [];
    if (s.pagos.length) si.push(L(`cobro en línea con ${lista(s.pagos, lang)}`, `online payments with ${lista(s.pagos, lang)}`));
    if (s.factura) si.push(L('una liga para facturar o pagar facturas', 'a billing or invoice link'));
    const hay = si.length > 0;
    out.finanzas = {
      vi: visto(si, [], lang),
      noVi: null,
      haria: hay
        ? L('Cruzar cada pago con su factura, decirte qué pago falta y recordarle a quien te debe. Nada se presenta sin tu visto bueno.', "Match every payment with its invoice, tell you which payment is missing and remind whoever owes you. Nothing is filed without your OK.")
        : null,
      fuera: L('Tu contabilidad no se ve desde tu sitio: eso te lo pregunto cuando me escribas.', "Your bookkeeping can't be seen from your site: I'll ask you about it when you write to me."),
      peso: si.length,
    };
  }

  const agentes = ORDEN.map((id, i) => ({ id, nombre: NOMBRES[id][lang], ...out[id], i }))
    .sort((a, b) => b.peso - a.peso || a.i - b.i)
    .map(({ i: _i, ...a }) => a);
  return { negocio: s.titulo || dominio, agentes };
}
