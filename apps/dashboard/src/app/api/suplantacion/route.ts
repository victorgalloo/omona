import { NextResponse } from 'next/server';
import { ayudaGet, conOido } from '@/lib/puertaApi';
import { frenar } from '@/lib/freno';
import { resolvedor, limpiarDominio } from '@/lib/alarma/red';
import { evaluarSpf, unirTxt, type Consultar } from '@/lib/spf';

export const runtime = 'nodejs';

/**
 * POST /api/suplantacion · ¿se puede mandar correo falso a nombre de este dominio? (11-dic-2026, puerta
 * para agentes). 0 tokens de modelo. Solo DNS público sobre HTTPS (1.1.1.1): MX, el SPF completo con
 * lib/spf (misma especificación que /api/spf) y el DMARC de `_dmarc.<dominio>`. No toca el servidor de
 * correo ni manda nada. Mismo criterio que la Alarma de tu tienda (p-020) y la medición de 1,349 tiendas
 * (giros/4-seguridad-tiendas/M-correo-grande.md): sin DMARC en quarantine o reject, el dominio es suplantable.
 *
 * Pensado para que un agente decida antes de confiar en un correo o en un remitente: «¿este dominio
 * protege su nombre?». No dice si UN correo concreto es falso (eso pide leer sus cabeceras).
 * Cuerpo: { dominio | domain, lang: 'es' | 'en' }.
 */

type Estado = 'ok' | 'aviso' | 'brecha';
type Fila = { id: string; control: string; estado: Estado; detalle: string; recomendacion: string };

function dmarcDe(txts: string[]) {
  const r = txts.map(unirTxt).find((x) => /^v=dmarc1/i.test(x.trim())) ?? null;
  if (!r) return { registro: null, p: null as string | null, pct: null as number | null, rua: false };
  const p = /(?:^|;)\s*p\s*=\s*([a-z]+)/i.exec(r)?.[1]?.toLowerCase() ?? 'invalida';
  const pct = /(?:^|;)\s*pct\s*=\s*(\d+)/i.exec(r)?.[1];
  return { registro: r, p: ['none', 'quarantine', 'reject'].includes(p) ? p : 'invalida', pct: pct ? Number(pct) : null, rua: /(?:^|;)\s*rua\s*=/i.test(r) };
}

async function atender(req: Request) {
  const frenado = frenar(req, 'suplantacion', 20);
  if (frenado) return frenado;
  const body = (await req.json().catch(() => ({}))) as { dominio?: string; domain?: string; lang?: string };
  const en = body.lang === 'en';
  const L = (es: string, eng: string) => (en ? eng : es);
  const dominio = limpiarDominio(body.dominio || body.domain || '');
  if (!dominio) {
    return NextResponse.json(
      { error: L('Escribe un dominio de negocio válido (ej. empresa.com). Se excluyen dominios de gobierno, educación e internos.', 'Enter a valid business domain (e.g. company.com). Government, education and internal domains are excluded.') },
      { status: 400 },
    );
  }
  try {
    const consultar = resolvedor();
    const [mx, dm] = await Promise.all([consultar(dominio, 'MX'), consultar(`_dmarc.${dominio}`, 'TXT')]);
    if (mx.estado === 'nx') return NextResponse.json({ error: L(`${dominio} no existe en DNS (NXDOMAIN).`, `${dominio} does not exist in DNS (NXDOMAIN).`) }, { status: 422 });
    const mxHosts = mx.datos.map((x) => (x.split(/\s+/).pop() || '').replace(/\.$/, '').toLowerCase()).filter((h) => h && h !== '.');
    const recibe = mx.datos.some((x) => !/^\s*0\s+\.?\s*$/.test(x));
    const spf = await evaluarSpf(dominio, ((n, t) => consultar(n, t)) as Consultar, mxHosts).catch(() => null);
    const d = dmarcDe(dm.datos);
    const fecha = new Date().toISOString().slice(0, 10);

    const filas: Fila[] = [];
    const dmarcEstado: Estado = d.p === 'reject' && (d.pct === null || d.pct === 100) ? 'ok' : d.p === 'quarantine' || d.p === 'reject' ? 'aviso' : 'brecha';
    filas.push({
      id: 'dmarc',
      control: L('DMARC con política que frena (quarantine o reject)', 'DMARC with an enforcing policy (quarantine or reject)'),
      estado: dmarcEstado,
      detalle: d.registro ? `p=${d.p}${d.pct !== null ? `; pct=${d.pct}` : ''}` : L('Sin registro DMARC', 'No DMARC record'),
      recomendacion:
        dmarcEstado === 'aviso'
          ? L(
              'Ya frena en parte: cuando los reportes muestren que todos tus remitentes pasan, sube a p=reject con pct=100 (o sin pct).',
              'It already filters in part: once reports show every sender passing, move to p=reject with pct=100 (or no pct).',
            )
          : L(
              'Publica en _dmarc un TXT «v=DMARC1; p=none; rua=mailto:…» para ver quién manda a tu nombre, y en 2–4 semanas sube a p=quarantine y luego a p=reject.',
              'Publish a TXT at _dmarc "v=DMARC1; p=none; rua=mailto:…" to see who sends as you, then move to p=quarantine and p=reject within 2–4 weeks.',
            ),
    });
    const sv = spf?.veredicto ?? 'sin-spf';
    filas.push({
      id: 'spf',
      control: L('SPF válido', 'Valid SPF'),
      estado: sv === 'valido' ? 'ok' : sv === 'debil' ? 'aviso' : 'brecha',
      detalle: sv === 'sin-spf' ? L('Sin registro SPF', 'No SPF record') : `${sv} · ${spf?.consultas ?? 0}/10 DNS`,
      recomendacion: L('Revisa el detalle con check_spf_record (o /api/spf): un solo v=spf1, máximo 10 consultas, termina en ~all o -all.', 'See the detail with check_spf_record (or /api/spf): one v=spf1, at most 10 lookups, end with ~all or -all.'),
    });
    filas.push({
      id: 'reportes',
      control: L('Recibe reportes DMARC (rua)', 'Receives DMARC reports (rua)'),
      estado: d.rua ? 'ok' : 'aviso',
      detalle: d.rua ? 'rua=…' : L('Sin rua: nadie ve los intentos de suplantación', 'No rua: nobody sees spoofing attempts'),
      recomendacion: L('Agrega rua=mailto:<buzón> al DMARC para recibir quién manda correo con tu dominio.', 'Add rua=mailto:<mailbox> to DMARC to receive who sends mail with your domain.'),
    });
    if (!recibe && !spf?.registros?.length) {
      filas.push({
        id: 'sin-correo',
        control: L('Dominio sin correo, protegido', 'Non-mail domain, locked down'),
        estado: 'brecha',
        detalle: L('No recibe correo y no publica SPF: cualquiera puede usarlo como remitente', 'Receives no mail and publishes no SPF: anyone can use it as a sender'),
        recomendacion: L('Publica «v=spf1 -all» y «v=DMARC1; p=reject» para cerrarlo.', 'Publish "v=spf1 -all" and "v=DMARC1; p=reject" to lock it.'),
      });
    }
    const suplantable = dmarcEstado === 'brecha';
    const veredicto = suplantable ? 'suplantable' : dmarcEstado === 'aviso' || sv !== 'valido' ? 'parcial' : 'protegido';
    const veredictoTexto = suplantable
      ? L('Suplantable: un correo falso a nombre de este dominio puede llegar a la bandeja', 'Spoofable: forged mail in this domain’s name can reach the inbox')
      : veredicto === 'parcial'
        ? L('Protección parcial: los receptores pueden mandar a spam, no rechazar', 'Partial protection: receivers may send forged mail to spam, not reject it')
        : L('Protegido: los receptores rechazan correo falso con este dominio', 'Protected: receivers reject forged mail using this domain');
    const conteos = { ok: filas.filter((f) => f.estado === 'ok').length, aviso: filas.filter((f) => f.estado === 'aviso').length, brecha: filas.filter((f) => f.estado === 'brecha').length };
    const markdown = [
      L(`# ¿Se puede suplantar el correo de ${dominio}?`, `# Can ${dominio} email be spoofed?`),
      L(`Fecha: ${fecha} · Generado por Omona (https://omona.tech/verificador-dmarc-spf)`, `Date: ${fecha} · Generated by Omona (https://omona.tech/en/dmarc-spf-checker)`),
      '',
      `**${veredictoTexto}**`,
      '',
      L('> Lectura pasiva por DNS público (1.1.1.1). No toca el servidor de correo ni envía nada.', '> Passive read over public DNS (1.1.1.1). It never touches the mail server or sends anything.'),
      '',
      L('| Control | Estado | Hallazgo |', '| Check | Status | Finding |'),
      '|---|---|---|',
      ...filas.map((f) => `| ${f.control} | ${f.estado === 'ok' ? 'OK' : f.estado === 'aviso' ? L('Aviso', 'Warning') : L('Brecha', 'Gap')} | ${f.detalle} |`),
      '',
      L('## Qué hacer', '## What to do'),
      ...filas.filter((f) => f.estado !== 'ok').map((f) => `- ${f.recomendacion}`),
    ].join('\n');
    return NextResponse.json({
      ok: true,
      dominio,
      fecha,
      veredicto,
      veredictoTexto,
      recibeCorreo: recibe,
      registros: { spf: spf?.registros ?? [], dmarc: d.registro },
      conteos,
      controles: filas,
      markdown,
    });
  } catch (e) {
    return NextResponse.json({ error: String((e as Error)?.message || e) }, { status: 500 });
  }
}

/** Puerta para agentes: acepta `domain` o `dominio`, candado de educación y oído (lib/puertaApi.ts). */
export const POST = conOido('/api/suplantacion', atender);
export const GET = ayudaGet('/api/suplantacion');
