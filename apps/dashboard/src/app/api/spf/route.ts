import { NextResponse } from 'next/server';
import { ayudaGet, conOido } from '@/lib/puertaApi';
import { frenar } from '@/lib/freno';
import {
  BASE_SPF,
  INCLUDE_PROVEEDOR,
  TOPE_CONSULTAS,
  TOPE_VACIAS,
  evaluarSpf,
  type Consultar,
  type Estado,
  type IdSpf,
  type Nodo,
  type RespuestaDns,
  type ResultadoSpf,
} from '@/lib/spf';

export const runtime = 'nodejs';

/**
 * Verificador público de registro SPF (Área 02 · Ciro, frente 1). 0 tokens de LLM.
 * Solo DNS-over-HTTPS (1.1.1.1): TXT del dominio y de cada include/redirect, A/AAAA de a/exists,
 * MX de mx y del dominio. No toca el servidor del dominio. La especificación vive en lib/spf.ts
 * (misma que ~/.hermes/omona/seguridad/medir_spf_us.py).
 */

const DOMINIO_RE = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/i;
const BLOQUEADOS = /\.(?:local|internal|localhost|arpa|onion|gov|mil|edu|gob\.[a-z]{2,3}|edu\.[a-z]{2,3})$/i;
const TIPOS = { TXT: 16, MX: 15, A: 1, AAAA: 28 } as const;

function limpiarDominio(raw: string): string | null {
  let d = String(raw || '').trim().toLowerCase();
  d = d.replace(/^https?:\/\//, '').replace(/^[^@]*@/, '').split('/')[0].split('?')[0].split('#')[0].split(':')[0];
  if (!d || d.length > 190 || !DOMINIO_RE.test(d) || BLOQUEADOS.test(d)) return null;
  return d;
}

function resolvedor(): Consultar {
  const cache = new Map<string, Promise<RespuestaDns>>();
  return (nombre, tipo) => {
    const k = `${nombre.toLowerCase()}|${tipo}`;
    const hit = cache.get(k);
    if (hit) return hit;
    const p = (async (): Promise<RespuestaDns> => {
      for (let intento = 0; intento < 2; intento++) {
        try {
          const u = `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(nombre)}&type=${tipo}`;
          const r = await fetch(u, { headers: { accept: 'application/dns-json' }, signal: AbortSignal.timeout(4000) });
          if (!r.ok) continue;
          const j = (await r.json()) as { Status?: number; Answer?: { type?: number; data?: string }[] };
          if (j.Status === 3) return { estado: 'nx', datos: [] };
          if (j.Status !== 0) return { estado: 'error', datos: [] };
          const datos = (j.Answer ?? []).filter((a) => a.type === TIPOS[tipo]).map((a) => String(a.data ?? ''));
          return { estado: datos.length ? 'ok' : 'vacio', datos };
        } catch {
          /* reintento */
        }
      }
      return { estado: 'error', datos: [] };
    })();
    cache.set(k, p);
    return p;
  };
}

type L = (es: string, en: string) => string;

const NOMBRE: Record<IdSpf, [string, string]> = {
  registro: ['Un solo registro SPF', 'Exactly one SPF record'],
  sintaxis: ['Sintaxis válida (RFC 7208)', 'Valid syntax (RFC 7208)'],
  consultas: ['Consultas DNS (tope de 10)', 'DNS lookups (10 limit)'],
  vacias: ['Includes rotos y consultas vacías', 'Broken includes and void lookups'],
  cierre: ['Cierre del registro (all)', 'Record ending (all)'],
  permisivo: ['Sin mecanismos permisivos u obsoletos', 'No permissive or deprecated mechanisms'],
  proveedor: ['Tu proveedor de correo está autorizado', 'Your email provider is authorized'],
};

const PROV: Record<string, [string, string]> = {
  google: ['Google Workspace', 'Google Workspace'],
  microsoft365: ['Microsoft 365', 'Microsoft 365'],
  zoho: ['Zoho Mail', 'Zoho Mail'],
  godaddy: ['GoDaddy (correo de GoDaddy)', 'GoDaddy email'],
  otro: ['otro proveedor', 'another provider'],
  'sin-mx': ['sin MX', 'no MX'],
};

const PROBLEMA: Record<string, [string, string]> = {
  nx: ['el dominio no existe (NXDOMAIN)', 'domain does not exist (NXDOMAIN)'],
  'sin-spf': ['no publica registro SPF', 'publishes no SPF record'],
  multiple: ['publica más de un registro SPF', 'publishes more than one SPF record'],
  bucle: ['bucle: se incluye a sí mismo', 'loop: includes itself'],
  sintaxis: ['registro con errores de sintaxis', 'record has syntax errors'],
  tope: ['no se expandió (tope de la herramienta)', 'not expanded (tool limit)'],
  'error-dns': ['el DNS no respondió', 'DNS did not answer'],
};

function filas(r: ResultadoSpf, L: L, en: boolean) {
  const c = r.controles;
  const an = r.analisis;
  const prov = PROV[r.proveedor][en ? 1 : 0];
  const rotos = (r.arbol ? aplanar(r.arbol) : []).filter((n) => n.problema && n.problema !== 'tope' && n.via !== 'raíz');
  const det: Record<IdSpf, { detalle: string; recomendacion: string }> = {
    registro: {
      detalle: r.registros.length === 0 ? L('No hay ningún registro TXT que empiece con v=spf1', 'No TXT record starting with v=spf1') : r.registros.length === 1 ? L('1 registro v=spf1', '1 v=spf1 record') : L(`${r.registros.length} registros v=spf1: los receptores devuelven permerror`, `${r.registros.length} v=spf1 records: receivers return permerror`),
      recomendacion: r.registros.length === 0
        ? L('Publica un registro TXT en la raíz del dominio con los servicios que envían correo por ti (abajo va uno propuesto) y termina en ~all mientras revisas reportes DMARC.', 'Publish one TXT record at the domain root listing the services that send email for you (a proposed one is below) and end it with ~all while you review DMARC reports.')
        : L('Une todos en un solo registro: un v=spf1, todos los include: y un solo «all» al final. El registro unificado propuesto va en el entregable.', 'Merge them into one record: one v=spf1, every include:, and a single "all" at the end. The merged record is in the deliverable.'),
    },
    sintaxis: {
      detalle: c.sintaxis === 'na' ? '—' : an && an.errores.length ? L(`Términos inválidos: ${an.errores.join(' · ')}`, `Invalid terms: ${an.errores.join(' · ')}`) : L('Sin errores', 'No errors'),
      recomendacion: L('Corrige cada término: es include:dominio (con dos puntos), ip4:1.2.3.4 (no ipv4: ni ip:), y cada término va separado por un espacio. Un solo término inválido invalida todo el registro.', 'Fix each term: it is include:domain (colon), ip4:1.2.3.4 (not ipv4: or ip:), and terms are separated by spaces. A single invalid term voids the whole record.'),
    },
    consultas: {
      detalle: c.consultas === 'na' ? '—' : L(`${r.consultas} de ${TOPE_CONSULTAS} consultas DNS`, `${r.consultas} of ${TOPE_CONSULTAS} DNS lookups`),
      recomendacion: c.consultas === 'aviso'
        ? L('Estás a una herramienta de romperlo: antes de agregar otro include, quita los de servicios que ya no usas.', 'You are one tool away from breaking it: before adding another include, remove services you no longer use.')
        : L(`Pasaste el tope de ${TOPE_CONSULTAS}: quita includes de servicios que ya no usas, manda el correo masivo (boletines, CRM) desde un subdominio con su propio SPF, o aplana el registro solo con un servicio que lo actualice solo. El árbol de consultas muestra cuánto cuesta cada include.`, `You exceeded the ${TOPE_CONSULTAS} limit: remove includes for services you no longer use, send bulk mail (newsletters, CRM) from a subdomain with its own SPF, or flatten only with a service that keeps it updated. The lookup tree shows what each include costs.`),
    },
    vacias: {
      detalle: c.vacias === 'na' ? '—' : rotos.length ? rotos.map((n) => `${n.dominio}: ${PROBLEMA[n.problema!][en ? 1 : 0]}`).join(' · ') : L(`${r.vacias} consultas vacías (tope ${TOPE_VACIAS})`, `${r.vacias} void lookups (limit ${TOPE_VACIAS})`),
      recomendacion: L('Quita o corrige los include que apuntan a dominios sin SPF o inexistentes (suelen quedar de un proveedor o una plantilla anterior) y los a/mx que no resuelven.', 'Remove or fix includes that point to domains with no SPF or that do not exist (usually left over from a former provider or template) and a/mx terms that do not resolve.'),
    },
    cierre: {
      detalle: c.cierre === 'na' ? '—' : r.cierre === '-' ? '-all' : r.cierre === '~' ? L('~all (softfail: marca, no rechaza)', '~all (softfail: flags, does not reject)') : r.cierre === '?' ? L('?all (neutral: no protege)', '?all (neutral: no protection)') : r.cierre === '+' ? L('+all: cualquier servidor del mundo puede enviar a tu nombre', '+all: any server in the world may send as you') : L('Sin «all»: el resultado por defecto es neutral', 'No "all": the default result is neutral'),
      recomendacion: r.cierre === '~'
        ? L('~all es correcto mientras DMARC esté en p=quarantine o p=reject (DMARC es quien bloquea). Si ya revisaste los reportes y no falta ningún servicio, puedes pasar a -all.', '~all is fine while DMARC is at p=quarantine or p=reject (DMARC does the blocking). Once reports show no missing sender, you can move to -all.')
        : L('Termina el registro en ~all (o -all cuando confirmes todos tus remitentes) y aplica DMARC: con ?all, +all o sin all, el SPF no frena correos falsos con tu dominio.', 'End the record with ~all (or -all once every sender is confirmed) and enforce DMARC: with ?all, +all or no all, SPF does not stop forged mail from your domain.'),
    },
    permisivo: {
      detalle: c.permisivo === 'na' ? '—' : r.cierre === '+' ? '+all' : an?.amplio ? L('Rango de IP demasiado amplio (ip4 /8 o mayor)', 'IP range too broad (ip4 /8 or wider)') : an?.ptr ? L('Usa ptr (obsoleto según RFC 7208, lento y poco confiable)', 'Uses ptr (deprecated by RFC 7208, slow and unreliable)') : L('Sin hallazgos', 'No findings'),
      recomendacion: L('Quita ptr, +all y rangos /8: autoriza solo IPs y servicios concretos.', 'Remove ptr, +all and /8 ranges: authorize only specific IPs and services.'),
    },
    proveedor: {
      detalle: r.proveedorAutorizado === null ? L(`Tu MX es de ${prov}: no lo comprobamos`, `Your MX is ${prov}: not checked`) : r.proveedorAutorizado ? L(`MX de ${prov} · su include está en el registro`, `${prov} MX · its include is in the record`) : c.proveedor === 'aviso' ? L(`MX de ${prov} · no vemos su include, pero el registro usa IPs, redirect o un servicio de SPF alojado: confírmalo con tu proveedor`, `${prov} MX · its include is not visible, but the record uses IPs, redirect or a hosted SPF service: confirm with your provider`) : L(`MX de ${prov} · su include NO está: tu propio correo puede fallar SPF`, `${prov} MX · its include is MISSING: your own email may fail SPF`),
      recomendacion: r.proveedor in INCLUDE_PROVEEDOR ? L(`Agrega «${INCLUDE_PROVEEDOR[r.proveedor as keyof typeof INCLUDE_PROVEEDOR].poner}» al registro.`, `Add "${INCLUDE_PROVEEDOR[r.proveedor as keyof typeof INCLUDE_PROVEEDOR].poner}" to the record.`) : '',
    },
  };
  return (Object.keys(NOMBRE) as IdSpf[]).map((id) => ({ id, control: NOMBRE[id][en ? 1 : 0], estado: c[id] as Estado, base: BASE_SPF.pasa[id], ...det[id] }));
}

function aplanar(n: Nodo): Nodo[] {
  return [n, ...n.hijos.flatMap(aplanar)];
}

type Rama = { nivel: number; dominio: string; via: string; consultas: number; propias: number; problema: string | null };
function ramas(n: Nodo, nivel = 0): Rama[] {
  // Una rama hija cuesta 1 (su include/redirect en el registro padre) + lo que trae dentro.
  return [{ nivel, dominio: n.dominio, via: n.via, consultas: nivel ? n.consultas + 1 : n.consultas, propias: n.propias, problema: n.problema }, ...n.hijos.flatMap((h) => ramas(h, nivel + 1))];
}

function veredictoTexto(r: ResultadoSpf, L: L): string {
  switch (r.veredicto) {
    case 'sin-spf':
      return L('Sin SPF: cualquiera puede enviar correo a tu nombre y tus correos reales llegan a spam', 'No SPF: anyone can send email as you and your real email lands in spam');
    case 'roto':
      return L('SPF roto (permerror): para Gmail y Outlook es como no tener SPF', 'Broken SPF (permerror): to Gmail and Outlook it is as if you had none');
    case 'debil':
      return L('SPF válido pero débil: no frena la suplantación', 'Valid but weak SPF: it does not stop spoofing');
    default:
      return L('SPF válido', 'Valid SPF');
  }
}

function markdown(r: ResultadoSpf, fecha: string, fs: ReturnType<typeof filas>, arbol: Rama[], en: boolean): string {
  const L: L = (es, eng) => (en ? eng : es);
  const b = BASE_SPF;
  const out = [
    L(`# Registro SPF — ${r.dominio}`, `# SPF record — ${r.dominio}`),
    L(`Fecha: ${fecha} · Generado por Omona (https://omona.tech/verificador-registro-spf)`, `Date: ${fecha} · Generated by Omona (https://omona.tech/en/spf-record-checker)`),
    '',
    `**${veredictoTexto(r, L)}** · ${L(`${r.consultas} de ${TOPE_CONSULTAS} consultas DNS`, `${r.consultas} of ${TOPE_CONSULTAS} DNS lookups`)}`,
    L(
      `Comparación: de ${b.n} negocios hispanos de EE. UU. con correo, ${b.sinFuncional} % no tiene un SPF que funcione (${b.sinSpf} % sin SPF, ${b.rotos} % roto) y la mediana usa ${b.medianaConsultas} consultas.`,
      `Benchmark: of ${b.n} US Hispanic-owned businesses with email, ${b.sinFuncional}% have no working SPF (${b.sinSpf}% none, ${b.rotos}% broken) and the median uses ${b.medianaConsultas} lookups.`,
    ),
    '',
    L('> Lectura pasiva por DNS público (1.1.1.1). No toca tu servidor ni envía correos.', '> Passive read over public DNS (1.1.1.1). It does not touch your server or send email.'),
    '',
  ];
  if (r.registros.length) {
    out.push(L('## Registro publicado', '## Published record'), '```', ...r.registros, '```', '');
  }
  out.push(
    L('| Control | Estado | Hallazgo | Lo pasan (EE. UU.) |', '| Check | Status | Finding | Pass rate (US) |'),
    '|---|---|---|---|',
    ...fs.map((f) => `| ${f.control} | ${f.estado === 'na' ? '—' : f.estado.toUpperCase()} | ${f.detalle.replace(/\|/g, '/')} | ${f.base}% |`),
    '',
  );
  if (arbol.length > 1) {
    out.push(L('## Árbol de consultas (cuánto cuesta cada include)', '## Lookup tree (cost of each include)'), '```');
    for (const a of arbol) {
      const pb = a.problema ? `  ← ${PROBLEMA[a.problema][en ? 1 : 0]}` : '';
      out.push(`${'  '.repeat(a.nivel)}${a.nivel ? (a.via === 'redirect' ? 'redirect=' : 'include:') : ''}${a.dominio}  [${a.consultas}]${pb}`);
    }
    out.push('```', L('Entre corchetes: consultas que cuesta esa rama (su propio include más todo lo que trae dentro). El total de la raíz es el que se compara con el tope de 10.', 'In brackets: lookups that branch costs (its own include plus everything inside it). The root total is what counts against the 10-lookup limit.'), '');
  }
  const pend = fs.filter((f) => f.estado === 'brecha' || f.estado === 'aviso');
  if (pend.length) {
    out.push(L('## Qué corregir, en orden', '## What to fix, in order'), ...pend.sort((x, y) => (x.estado === 'brecha' ? 0 : 1) - (y.estado === 'brecha' ? 0 : 1)).map((f, i) => `${i + 1}. **${f.control}** — ${f.recomendacion}`), '');
  }
  if (r.propuesto) {
    out.push(
      L('## Registro propuesto', '## Proposed record'),
      L('Un solo TXT en la raíz del dominio (borra los demás v=spf1). Revisa que estén todos los servicios que envían correo por ti antes de publicarlo.', 'One TXT at the domain root (delete any other v=spf1). Check that every service that sends email for you is listed before publishing.'),
      '```',
      r.propuesto,
      '```',
      '',
    );
  }
  out.push(
    L('## SPF no basta: revisa DMARC', '## SPF is not enough: check DMARC'),
    L(
      'SPF dice qué servidores pueden enviar por ti; DMARC le dice al banco o al cliente qué hacer con lo que no pase. Revisa SPF, DMARC y cabeceras juntos: https://omona.tech/verificador-dmarc-spf · Desvío de pagos con facturas falsas: https://omona.tech/blog/fraude-ach-wire-facturas-falsas-contratistas',
      'SPF says which servers may send for you; DMARC tells the bank or client what to do with mail that fails. Check SPF, DMARC and headers together: https://omona.tech/en/dmarc-spf-checker · Invoice and wire fraud playbook: https://omona.tech/blog/wire-fraud-ach-fraud-small-business',
    ),
    '',
    L('## Siguiente paso', '## Next step'),
    L(
      `Revisión con alcance firmado: mailto:victor@omona.tech?subject=${encodeURIComponent(`SPF — ${r.dominio}`)}`,
      `Review under a signed scope: mailto:victor@omona.tech?subject=${encodeURIComponent(`SPF — ${r.dominio}`)}`,
    ),
  );
  return out.join('\n');
}

async function atender(req: Request) {
  const frenado = frenar(req, 'spf', 20);
  if (frenado) return frenado;
  const body = (await req.json().catch(() => ({}))) as { dominio?: string; lang?: 'es' | 'en' };
  const en = body.lang === 'en';
  const L: L = (es, eng) => (en ? eng : es);
  const dominio = limpiarDominio(body.dominio || '');
  if (!dominio) {
    return NextResponse.json(
      { error: L('Escribe un dominio de negocio válido (ej. empresa.com). Se excluyen dominios de gobierno, educación e internos.', 'Enter a valid business domain (e.g. company.com). Government, education and internal domains are excluded.') },
      { status: 400 },
    );
  }
  try {
    const consultar = resolvedor();
    const mx = await consultar(dominio, 'MX');
    if (mx.estado === 'nx') {
      return NextResponse.json({ error: L(`${dominio} no existe en DNS (NXDOMAIN).`, `${dominio} does not exist in DNS (NXDOMAIN).`) }, { status: 422 });
    }
    const hosts = mx.datos.map((x) => x.split(/\s+/).pop()!.replace(/\.$/, '').toLowerCase());
    const r = await evaluarSpf(dominio, consultar, hosts);
    const fs = filas(r, L, en);
    const arbol = r.arbol ? ramas(r.arbol) : [];
    const fecha = new Date().toISOString().slice(0, 10);
    const conteos = {
      ok: fs.filter((f) => f.estado === 'ok').length,
      aviso: fs.filter((f) => f.estado === 'aviso').length,
      brecha: fs.filter((f) => f.estado === 'brecha').length,
    };
    return NextResponse.json({
      ok: true,
      dominio,
      fecha,
      veredicto: r.veredicto,
      veredictoTexto: veredictoTexto(r, L),
      consultas: r.consultas,
      vacias: r.vacias,
      registros: r.registros,
      proveedor: PROV[r.proveedor][en ? 1 : 0],
      conteos,
      controles: fs,
      arbol,
      propuesto: r.propuesto,
      markdown: markdown(r, fecha, fs, arbol, en),
    });
  } catch (e) {
    return NextResponse.json({ error: String((e as Error)?.message || e) }, { status: 500 });
  }
}

/** Puerta para agentes: acepta `domain` o `dominio`, candado de educación y oído (lib/puertaApi.ts). */
export const POST = conOido('/api/spf', atender);
export const GET = ayudaGet('/api/spf');
