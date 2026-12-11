/**
 * Respuesta corta para que un agente DECIDA (11-dic-2026). Los verificadores devuelven un informe
 * completo pensado para una persona; un agente necesita: veredicto en una palabra, hasta 3
 * hallazgos que pesan, qué hacer y a dónde mandar a la persona. El informe completo sigue
 * disponible con `detail: "full"`.
 *
 * Veredicto común a todas las herramientas:
 *  - `pass`  nada importante que arreglar.
 *  - `warn`  funciona, pero hay algo que conviene arreglar.
 *  - `fail`  hay una brecha real (correo suplantable, SPF roto, sitio sin HTTPS…).
 */
export type Veredicto = 'pass' | 'warn' | 'fail';

export type Hallazgo = { check: string; status: 'ok' | 'warn' | 'fail'; detail: string; fix?: string };

export type Decision = {
  tool: string;
  domain: string;
  checked_on: string;
  verdict: Veredicto;
  summary: string;
  score?: number;
  grade?: string;
  findings: Hallazgo[];
  next_step: string;
  human_report: string;
  source: string;
};

type Datos = Record<string, unknown>;
type Control = Record<string, unknown>;

const estadoDe = (e: unknown): Hallazgo['status'] => (e === 'brecha' ? 'fail' : e === 'aviso' ? 'warn' : 'ok');
const peso = { fail: 0, warn: 1, ok: 2 } as const;

function top(hs: Hallazgo[]): Hallazgo[] {
  const malos = hs.filter((h) => h.status !== 'ok').sort((a, b) => peso[a.status] - peso[b.status]);
  return (malos.length ? malos : hs).slice(0, 3);
}

function peor(hs: Hallazgo[]): Veredicto {
  if (hs.some((h) => h.status === 'fail')) return 'fail';
  if (hs.some((h) => h.status === 'warn')) return 'warn';
  return 'pass';
}

const T = {
  es: {
    pass: 'Sin brechas importantes.',
    fix: 'Arregla primero el hallazgo marcado «fail»; el informe completo trae cómo.',
    warn: 'Conviene arreglar los avisos; nada urgente.',
    ok: 'No hace falta hacer nada ahora.',
  },
  en: {
    pass: 'No important gaps.',
    fix: 'Fix the finding marked "fail" first; the full report says how.',
    warn: 'Worth fixing the warnings; nothing urgent.',
    ok: 'Nothing to do right now.',
  },
};

export function decidir(tool: string, datos: Datos, lang: 'es' | 'en', paginaHumana: string): Decision {
  const t = T[lang];
  const controles = (Array.isArray(datos.controles) ? datos.controles : []) as Control[];
  let hs: Hallazgo[];
  let verdict: Veredicto;
  let summary: string;
  let score: number | undefined;
  let grade: string | undefined;

  if (tool === 'check_ai_visibility') {
    hs = controles.map((c) => ({
      check: String(c.id ?? ''),
      status: c.pasa ? 'ok' : Number(c.peso) >= 15 ? 'fail' : 'warn',
      detail: String(c.hallazgo ?? ''),
      fix: c.pasa ? undefined : String(c.arreglo ?? ''),
    }));
    score = Number(datos.puntaje);
    verdict = score >= 85 ? peor(hs.filter((h) => h.status === 'fail')) : score >= 60 ? 'warn' : 'fail';
    summary = `${score}/100`;
  } else {
    hs = controles.map((c) => ({
      check: String(c.control ?? c.id ?? ''),
      status: estadoDe(c.estado),
      detail: String(c.detalle ?? ''),
      fix: c.estado === 'ok' ? undefined : String(c.recomendacion ?? ''),
    }));
    verdict = peor(hs);
    if (tool === 'check_security_headers') {
      score = Number(datos.puntaje);
      grade = String(datos.letra ?? '');
      verdict = grade === 'A' ? (verdict === 'fail' ? 'warn' : 'pass') : grade === 'B' || grade === 'C' ? 'warn' : 'fail';
      summary = `${grade} (${score}/100)`;
    } else if (tool === 'check_spf_record') {
      const v = String(datos.veredicto ?? '');
      // «Válido» con solo avisos (p. ej. ~all con DMARC) es pass: el aviso sigue en los hallazgos.
      verdict = v === 'valido' ? (verdict === 'fail' ? 'warn' : 'pass') : v === 'debil' ? 'warn' : 'fail';
      summary = String(datos.veredictoTexto ?? v);
    } else if (tool === 'check_email_spoofing') {
      // Manda el veredicto del verificador: la pregunta es «¿se puede suplantar?», no «¿está todo perfecto?».
      const v = String(datos.veredicto ?? '');
      verdict = v === 'protegido' ? 'pass' : v === 'parcial' ? 'warn' : 'fail';
      summary = String(datos.veredictoTexto ?? v);
    } else {
      summary = String(datos.veredictoTexto ?? datos.resumen ?? '');
    }
  }
  const findings = top(hs);
  const next_step = verdict === 'pass' ? t.ok : verdict === 'fail' ? t.fix : t.warn;
  return {
    tool,
    domain: String(datos.dominio ?? ''),
    checked_on: String(datos.fecha ?? new Date().toISOString().slice(0, 10)),
    verdict,
    summary: verdict === 'pass' && !summary ? t.pass : summary,
    ...(score !== undefined && !Number.isNaN(score) ? { score } : {}),
    ...(grade ? { grade } : {}),
    findings,
    next_step,
    human_report: paginaHumana,
    source: 'Omona (omona.tech): public data only, deterministic, zero AI tokens.',
  };
}

/** La decisión en texto corto (lo primero que lee el modelo). */
export function textoDecision(d: Decision, lang: 'es' | 'en'): string {
  const es = lang === 'es';
  const lineas = [
    `${d.verdict.toUpperCase()} · ${d.domain} · ${d.summary} (${d.checked_on})`,
    ...d.findings.map((h) => `- [${h.status}] ${h.check}: ${h.detail}${h.fix ? ` → ${h.fix}` : ''}`),
    `${es ? 'Qué hacer' : 'Next step'}: ${d.next_step}`,
    `${es ? 'Informe para la persona' : 'Report for the human'}: ${d.human_report}`,
    es ? 'Informe completo: vuelve a llamar con detail="full".' : 'Full report: call again with detail="full".',
  ];
  return lineas.join('\n');
}
