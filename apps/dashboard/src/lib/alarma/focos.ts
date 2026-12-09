import { REGLAS } from './variantes';

/**
 * Producto p-020 · Alarma de tu tienda: de lo medido (Medicion) a los focos que ve el dueño (0 tokens).
 * Lo usan /api/alarma (tienda real) y scripts/alarma-selftest.ts --muestra (tienda ficticia de la página: su salida va a
 * data/alarma-tienda/muestra.json, nunca a mano). Candados de redacción: un dominio parecido nunca se llama fraude ni
 * clon («de otro dueño aparente, puede recibir correo»); «atrasado» no es «vulnerable»; sin tono de susto.
 */

export type Lang = 'es' | 'en';
export type Nivel = 'rojo' | 'amarillo' | 'verde' | 'info';
export type Complemento = { slug: string; version: string; ultima: string | null };

export type Medicion = {
  dominio: string;
  fecha: string;
  marca: string;
  correo: {
    mx: boolean;
    proveedor: string | null;
    spf: 'sin-spf' | 'roto' | 'debil' | 'valido';
    dmarc: null | 'none' | 'quarantine' | 'reject' | 'invalida';
    pct: number | null;
    rua: boolean;
  };
  web: {
    abre: boolean;
    plataforma: string | null;
    letra: 'A' | 'B' | 'C' | 'D' | 'F' | null;
    hsts: boolean;
    csp: boolean;
    certDias: number | null;
    certError: 'invalido' | 'sin_https' | null;
  };
  woo: null | { wp: string | null; wpUltima: string | null; wc: string | null; wcUltima: string | null; complementos: Complemento[] };
  parecidos: {
    revisados: number;
    dedoConCorreo: string[];
    dedoSinCorreo: string[];
    terminacionConCorreo: string[];
    terminacionSinCorreo: string[];
    propios: number;
    estacionados: number;
  };
};

export type Foco = {
  id: 'correo' | 'parecidos' | 'complementos' | 'tienda' | 'anuncios';
  nivel: Nivel;
  titulo: string;
  detalle: string;
  cuesta: string | null;
  fuente: { texto: string; url: string } | null;
  siguiente: string | null;
  lista: string[];
  liga: { texto: string; url: string } | null;
};

export type Alarma = { dominio: string; fecha: string; plataforma: string | null; rojos: number; amarillos: number; focos: Foco[] };

const F = REGLAS.fuentes;
const fuente = (k: keyof typeof F, lang: Lang) => ({ texto: F[k][lang], url: F[k].url });
const pesos = (n: number) => `$${n.toLocaleString('es-MX')}`;

/** Versión como números; «atrasado» = mayor.menor por debajo de la última publicada (misma regla que medir_tiendas.py). */
export function vt(v: string | null): number[] {
  return (String(v || '').match(/\d+/g) || []).slice(0, 3).map(Number);
}
export function atrasado(v: string | null, ultima: string | null): boolean {
  const a = vt(v).slice(0, 2);
  const b = vt(ultima).slice(0, 2);
  if (!a.length || !b.length) return false;
  for (let i = 0; i < 2; i++) {
    const x = a[i] ?? 0;
    const y = b[i] ?? 0;
    if (x !== y) return x < y;
  }
  return false;
}

export function ligaAnuncios(marca: string): string {
  const q = encodeURIComponent(marca);
  return `https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country=MX&q=${q}&search_type=keyword_unordered&media_type=all`;
}

function focoCorreo(m: Medicion, lang: Lang): Foco {
  const en = lang === 'en';
  const c = m.correo;
  const d = m.dominio;
  let nivel: Nivel = 'rojo';
  let titulo: string;
  let detalle: string;
  if (c.dmarc === 'reject' && (c.pct ?? 100) >= 100) {
    nivel = 'verde';
    titulo = en ? 'Fake emails using your store name get rejected' : 'Los correos falsos con el nombre de tu tienda se rechazan';
    detalle = en
      ? `${d} tells inboxes to reject email that is not really yours (DMARC set to “reject”).`
      : `${d} les pide a los buzones que rechacen el correo que no es tuyo (tu candado de correo, DMARC, está en «rechazar»).`;
  } else if (c.dmarc === 'quarantine' || c.dmarc === 'reject') {
    nivel = 'amarillo';
    titulo = en ? 'Fake emails using your name go to spam, but they still arrive' : 'Los correos falsos con tu nombre se van a spam, pero sí llegan';
    detalle = en
      ? `Your email lock (DMARC) is on “quarantine”${c.pct !== null && c.pct < 100 ? ` and covers only ${c.pct}% of the mail` : ''}: a customer can still find them in their spam folder.`
      : `Tu candado de correo (DMARC) está en «cuarentena»${c.pct !== null && c.pct < 100 ? ` y solo cubre el ${c.pct}% del correo` : ''}: tu cliente todavía puede encontrarlos en su carpeta de spam.`;
  } else if (c.dmarc === 'none') {
    titulo = en ? 'Anyone can send emails with your store name' : 'Cualquiera puede mandar correos con el nombre de tu tienda';
    detalle = en
      ? `Today Gmail, Outlook and the rest deliver fake emails “from ${d}” to your customers as if they were yours. Your email lock (DMARC) is on “just watch” (p=none).`
      : `Hoy Gmail, Outlook y los demás les entregan a tus clientes los correos falsos «de ${d}» como si fueran tuyos. Tu candado de correo (DMARC) está en «solo mirar» (p=none).`;
  } else if (c.dmarc === 'invalida') {
    titulo = en ? 'Anyone can send emails with your store name' : 'Cualquiera puede mandar correos con el nombre de tu tienda';
    detalle = en ? 'Your email lock (DMARC) is badly written, so inboxes ignore it.' : 'Tu candado de correo (DMARC) está mal escrito y los buzones lo ignoran.';
  } else {
    titulo = en ? 'Anyone can send emails with your store name' : 'Cualquiera puede mandar correos con el nombre de tu tienda';
    detalle = en
      ? `Today Gmail, Outlook and the rest have no way to tell that an email “from ${d}” is not yours: your domain has no email lock (DMARC).`
      : `Hoy Gmail, Outlook y los demás no tienen cómo saber que un correo «de ${d}» no es tuyo: tu dominio no tiene candado de correo (DMARC).`;
  }
  const spf = {
    'sin-spf': en ? ' You also have no list of who may send email for you (SPF).' : ' Además, no tienes la lista de quién puede mandar correo por ti (SPF).',
    roto: en ? ' Your list of allowed senders (SPF) has an error and may not count.' : ' Tu lista de quién puede mandar correo por ti (SPF) tiene un error y puede no contar.',
    debil: en ? ' Your list of allowed senders (SPF) lets too much through.' : ' Tu lista de quién puede mandar correo por ti (SPF) deja pasar de más.',
    valido: '',
  }[c.spf];
  const sinMx = !c.mx && nivel !== 'verde' ? (en ? ' Even if you never receive email here, the name can be used to send it.' : ' Aunque no recibas correo en este dominio, su nombre sí se puede usar para mandar correos.') : '';
  const pedido = pesos(REGLAS.compra_promedio_mxn);
  return {
    id: 'correo',
    nivel,
    titulo,
    detalle: detalle + spf + sinMx,
    cuesta:
      nivel === 'verde'
        ? null
        : en
          ? `If a customer pays someone else because of a fake email in your name, you lose the sale. And the complaint lands on you. An approved online card purchase in Mexico averaged MXN ${REGLAS.compra_promedio_mxn.toLocaleString('en-US')}.`
          : `Si un cliente le paga a otra cuenta por un correo falso con tu nombre, pierdes la venta. Y el reclamo te llega a ti. Una compra con tarjeta en línea promedió ${pedido} en México.`,
    fuente: nivel === 'verde' ? null : fuente('contracargo', lang),
    siguiente:
      nivel === 'verde'
        ? null
        : en
          ? 'It is closed in your DNS in three steps: “just watch” with reports, “quarantine” and “reject”. At each step we check that your real email still arrives.'
          : 'Se cierra en tu DNS en tres pasos: «solo mirar» con reportes, «cuarentena» y «rechazar». En cada paso se cuida que tu correo de verdad siga llegando.',
    lista: [],
    liga: { texto: en ? 'See your email record in detail' : 'Ver tu registro de correo a detalle', url: en ? '/en/dmarc-spf-checker' : '/verificador-dmarc-spf' },
  };
}

function focoParecidos(m: Medicion, lang: Lang): Foco {
  const en = lang === 'en';
  const p = m.parecidos;
  const dedo = p.dedoConCorreo.length;
  const term = p.terminacionConCorreo.length;
  const nivel: Nivel = dedo ? 'rojo' : term ? 'amarillo' : 'verde';
  const titulo = dedo
    ? en
      ? `${dedo} ${dedo === 1 ? 'domain' : 'domains'} almost like yours ${dedo === 1 ? 'belongs' : 'belong'} to another apparent owner and can receive email`
      : `${dedo} ${dedo === 1 ? 'dominio casi igual al tuyo es' : 'dominios casi iguales al tuyo son'} de otro dueño aparente y ${dedo === 1 ? 'puede' : 'pueden'} recibir correo`
    : term
      ? en
        ? `${term} with your same name in another ending ${term === 1 ? 'belongs' : 'belong'} to another apparent owner and can receive email`
        : `${term} con tu mismo nombre en otra terminación ${term === 1 ? 'es' : 'son'} de otro dueño aparente y ${term === 1 ? 'puede' : 'pueden'} recibir correo`
      : en
        ? 'No look-alike domain from another owner receives email today'
        : 'Ningún dominio parecido de otro dueño recibe correo hoy';
  const detalle = en
    ? `I checked ${p.revisados} names one keystroke away from yours in public DNS, without opening them. They are a missing, doubled or swapped letter, letters that look alike and other endings like .mx, .com.mx and .shop. ` +
      (dedo || term ? 'I do not know who owns them or why: it can be a legitimate business. What is true: they can send and receive email with a name your customers can confuse with yours.' : 'If one shows up tomorrow, nobody tells you: that is what the watch is for.')
    : `Revisé ${p.revisados} nombres a un paso del tuyo en el DNS público, sin abrirlos. Son una letra de menos, doble o volteada, letras que se confunden y otras terminaciones como .mx, .com.mx y .shop. ` +
      (dedo || term ? 'No sé quién los tiene ni para qué: puede ser un negocio legítimo. Lo que sí: pueden mandar y recibir correo con un nombre que tus clientes confunden con el tuyo.' : 'Si mañana aparece uno, nadie te avisa: para eso es la vigilancia.');
  const lista = [...p.dedoConCorreo.map((x) => `${x} · ${en ? 'typo, receives email' : 'error de dedo, recibe correo'}`), ...p.terminacionConCorreo.map((x) => `${x} · ${en ? 'another ending, receives email' : 'otra terminación, recibe correo'}`)].slice(0, 12);
  return {
    id: 'parecidos',
    nivel,
    titulo,
    detalle,
    cuesta:
      nivel === 'verde'
        ? null
        : en
          ? `An order paid under a name like yours is lost twice: the sale and the customer's trust. An approved online card purchase in Mexico averaged MXN ${REGLAS.compra_promedio_mxn.toLocaleString('en-US')}.`
          : `Un pedido que se cobra con un nombre parecido al tuyo lo pierdes dos veces: la venta y la confianza del cliente. Una compra con tarjeta en línea promedió ${pesos(REGLAS.compra_promedio_mxn)} en México.`,
    fuente: nivel === 'verde' ? null : fuente('contracargo', lang),
    siguiente:
      nivel === 'verde'
        ? null
        : en
          ? 'A person looks at each one before saying anything. If one copies your store, the takedown reports are prepared for you to approve.'
          : 'Una persona mira cada uno antes de decir nada. Si alguno copia tu tienda, los reportes para darlo de baja se preparan para que tú los apruebes.',
    lista,
    liga: null,
  };
}

function focoComplementos(m: Medicion, lang: Lang): Foco | null {
  if (!m.woo) return null;
  const en = lang === 'en';
  const w = m.woo;
  const viejos = w.complementos.filter((c) => atrasado(c.version, c.ultima));
  const nucleo = [
    atrasado(w.wp, w.wpUltima) ? `WordPress ${w.wp} → ${w.wpUltima}` : null,
    atrasado(w.wc, w.wcUltima) ? `WooCommerce ${w.wc} → ${w.wcUltima}` : null,
  ].filter(Boolean) as string[];
  const lista = [...nucleo, ...viejos.map((c) => `${c.slug} ${c.version} → ${c.ultima}`)].slice(0, 12);
  const n = lista.length;
  const visibles = w.complementos.length;
  const nivel: Nivel = n ? 'rojo' : 'verde';
  return {
    id: 'complementos',
    nivel,
    titulo: n
      ? en
        ? `Your store shows ${n} out-of-date ${n === 1 ? 'piece' : 'pieces'} (WordPress, WooCommerce or plugins)`
        : `Tu tienda enseña ${n} ${n === 1 ? 'pieza atrasada' : 'piezas atrasadas'} (WordPress, WooCommerce o complementos)`
      : en
        ? 'Your homepage shows no out-of-date plugin'
        : 'Tu portada no enseña complementos atrasados',
    detalle: en
      ? `Your homepage shows the version of ${visibles} ${visibles === 1 ? 'plugin' : 'plugins'}; I compared each one with the latest on wordpress.org. Out of date does not mean it has a known flaw: it means a newer version exists that you have not installed. The version read from the page may not be the real one.`
      : `Tu portada enseña la versión de ${visibles} ${visibles === 1 ? 'complemento' : 'complementos'}; comparé cada uno con la última de wordpress.org. Atrasado no quiere decir que tenga una falla conocida: quiere decir que hay una versión más nueva que no has instalado. La versión que se lee en la página puede no ser la real.`,
    cuesta: n
      ? en
        ? `If a flaw lets someone put code on your checkout page, each stolen card can come back as a chargeback. In Mexico they averaged MXN ${REGLAS.contracargo_promedio_mxn}. In May 2026 one such flaw hit more than 40,000 WooCommerce stores.`
        : `Si una falla deja meter código en tu página de pago, cada tarjeta robada puede regresar como contracargo. En México promediaron ${pesos(REGLAS.contracargo_promedio_mxn)}. En mayo de 2026 una falla así alcanzó a más de 40,000 tiendas WooCommerce.`
      : null,
    fuente: n ? fuente('woocommerce_pago', lang) : null,
    siguiente: n
      ? en
        ? 'Update one at a time, after a backup, and check that checkout still works.'
        : 'Se actualiza de uno en uno, con respaldo antes, y se revisa que el pago siga funcionando.'
      : null,
    lista,
    liga: null,
  };
}

function focoTienda(m: Medicion, lang: Lang): Foco {
  const en = lang === 'en';
  const w = m.web;
  const cuida = w.plataforma === 'Shopify' || w.plataforma === 'Tiendanube';
  const partesTxt: string[] = [];
  let nivel: Nivel = 'verde';
  if (w.certError === 'invalido') {
    nivel = 'rojo';
    partesTxt.push(en ? 'The browser does not trust your security certificate: some customers will see a warning.' : 'El navegador no confía en tu certificado de seguridad: algunos clientes verán un aviso.');
  } else if (w.certError === 'sin_https') {
    nivel = 'rojo';
    partesTxt.push(en ? 'Your store does not open with the padlock (https).' : 'Tu tienda no abre con candado (https).');
  } else if (w.certDias !== null) {
    if (w.certDias < REGLAS.cert_dias_aviso) nivel = 'amarillo';
    partesTxt.push(en ? `Your security certificate is valid for ${w.certDias} more days.` : `Tu certificado de seguridad vale ${w.certDias} días más.`);
  }
  if (w.letra) {
    const flojo = w.letra === 'D' || w.letra === 'F';
    if (flojo && !cuida && nivel === 'verde') nivel = 'amarillo';
    const falta = [!w.hsts ? (en ? 'always-padlock (HSTS)' : 'candado siempre (HSTS)') : null, !w.csp ? (en ? 'script allow-list (CSP)' : 'lista de scripts permitidos (CSP)') : null].filter(Boolean);
    partesTxt.push(
      en
        ? `The safety instructions your homepage gives the browser (security headers): grade ${w.letra}${falta.length ? `, missing ${falta.join(' and ')}` : ''}.`
        : `Las instrucciones de seguridad que tu portada le da al navegador (cabeceras): letra ${w.letra}${falta.length ? `; falta ${falta.join(' y ')}` : ''}.`,
    );
  }
  const plat = w.plataforma
    ? cuida
      ? en
        ? `Your store runs on ${w.plataforma}: the platform takes care of the page and the certificate. What usually fails is around it: email, name and ads.`
        : `Tu tienda está en ${w.plataforma}: la plataforma cuida la página y el certificado. Lo que suele fallar está alrededor: correo, nombre y anuncios.`
      : en
        ? `Your store runs on ${w.plataforma}: the page and its updates are on you or whoever built it.`
        : `Tu tienda está en ${w.plataforma}: la página y sus actualizaciones te tocan a ti o a quien te la hizo.`
    : en
      ? 'I could not tell which platform your store uses.'
      : 'No pude saber en qué plataforma está tu tienda.';
  return {
    id: 'tienda',
    nivel,
    titulo: en ? 'Your store: platform, padlock and security headers' : 'Tu tienda: plataforma, candado y cabeceras',
    detalle: [plat, ...partesTxt].join(' '),
    cuesta: null,
    fuente: null,
    siguiente: null,
    lista: [],
    liga: w.letra ? { texto: en ? 'See your headers in detail' : 'Ver tus cabeceras a detalle', url: en ? '/en/security-headers-checker' : '/verificador-cabeceras-seguridad' } : null,
  };
}

function focoAnuncios(m: Medicion, lang: Lang): Foco {
  const en = lang === 'en';
  return {
    id: 'anuncios',
    nivel: 'info',
    titulo: en ? `Who is advertising today with “${m.marca}”` : `Quién anuncia hoy con «${m.marca}»`,
    detalle: en
      ? 'This one is for you to look at: I did not check it. The link opens the Meta Ad Library with your name already typed in. Look for pages that are not yours.'
      : 'Esto es para que lo veas tú: no lo revisé yo. La liga abre la Biblioteca de anuncios de Meta con tu nombre ya escrito. Fíjate si hay páginas que no son tuyas.',
    cuesta: null,
    fuente: null,
    siguiente: null,
    lista: [],
    liga: { texto: en ? 'Open the Meta Ad Library' : 'Abrir la Biblioteca de anuncios de Meta', url: ligaAnuncios(m.marca) },
  };
}

export function armarAlarma(m: Medicion, lang: Lang): Alarma {
  const focos = [focoCorreo(m, lang), focoParecidos(m, lang), focoComplementos(m, lang), m.web.abre ? focoTienda(m, lang) : null, focoAnuncios(m, lang)].filter(Boolean) as Foco[];
  return {
    dominio: m.dominio,
    fecha: m.fecha,
    plataforma: m.web.plataforma,
    rojos: focos.filter((f) => f.nivel === 'rojo').length,
    amarillos: focos.filter((f) => f.nivel === 'amarillo').length,
    focos,
  };
}
