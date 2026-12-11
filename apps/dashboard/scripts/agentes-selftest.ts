/**
 * Prueba de la puerta para agentes (11-dic-2026), sin red: candados y respuesta corta.
 * Correr: ../../node_modules/.bin/tsx scripts/agentes-selftest.ts (desde apps/dashboard).
 */
import assert from 'node:assert/strict';
import { dominioDe, esEducacion } from '../src/lib/candados';
import { decidir, textoDecision } from '../src/lib/decision';
import { familiaDe } from '../src/lib/oido';

let n = 0;
const ok = (c: boolean, m: string) => {
  assert.ok(c, m);
  n++;
};

// Dominio: URL, correo, mayúsculas, punto final.
ok(dominioDe('https://Omona.tech/blog?x=1') === 'omona.tech', 'URL → dominio');
ok(dominioDe('victor@omona.tech') === 'omona.tech', 'correo → dominio');
ok(dominioDe('omona.tech.') === 'omona.tech', 'punto final');
ok(dominioDe('no es dominio') === null, 'texto no es dominio');
ok(dominioDe(42) === null, 'no string');

// Educación fuera de .edu.
for (const d of ['unam.mx', 'www.unam.mx', 'correo.ipn.mx', 'tec.mx', 'ox.ac.uk', 'lausd.k12.ca.us', 'harvard.edu', 'uady.edu.mx']) ok(esEducacion(d), `educación: ${d}`);
for (const d of ['omona.tech', 'liverpool.com.mx', 'example.com', 'tecnologia.mx', 'unamuno.com']) ok(!esEducacion(d), `no educación: ${d}`);

// Respuesta corta: veredicto del verificador de suplantación manda.
const sup = decidir(
  'check_email_spoofing',
  {
    dominio: 'example.com',
    fecha: '2026-12-11',
    veredicto: 'protegido',
    veredictoTexto: 'Protected',
    controles: [
      { id: 'dmarc', control: 'DMARC', estado: 'ok', detalle: 'p=reject', recomendacion: '' },
      { id: 'reportes', control: 'rua', estado: 'aviso', detalle: 'no rua', recomendacion: 'add rua' },
    ],
  },
  'en',
  'https://omona.tech/en/dmarc-spf-checker',
);
ok(sup.verdict === 'pass', 'protegido → pass aunque haya un aviso');
ok(sup.findings.length === 1 && sup.findings[0].status === 'warn', 'el aviso queda en hallazgos');
const sup2 = decidir('check_email_spoofing', { dominio: 'x.com', veredicto: 'suplantable', controles: [] }, 'es', 'h');
ok(sup2.verdict === 'fail', 'suplantable → fail');

// SPF válido con ~all → pass; roto → fail.
ok(decidir('check_spf_record', { veredicto: 'valido', controles: [{ control: 'cierre', estado: 'aviso' }] }, 'en', 'h').verdict === 'pass', 'SPF válido → pass');
ok(decidir('check_spf_record', { veredicto: 'roto', controles: [{ control: 'consultas', estado: 'brecha' }] }, 'en', 'h').verdict === 'fail', 'SPF roto → fail');

// Cabeceras: A → pass, D → fail.
ok(decidir('check_security_headers', { puntaje: 92, letra: 'A', controles: [] }, 'en', 'h').verdict === 'pass', 'A → pass');
ok(decidir('check_security_headers', { puntaje: 40, letra: 'D', controles: [] }, 'en', 'h').verdict === 'fail', 'D → fail');

// Máximo 3 hallazgos, los peores primero.
const muchos = Array.from({ length: 8 }, (_, i) => ({ control: `c${i}`, estado: i % 2 ? 'brecha' : 'aviso', detalle: '', recomendacion: 'r' }));
const d = decidir('check_spf_record', { veredicto: 'roto', controles: muchos }, 'en', 'h');
ok(d.findings.length === 3 && d.findings.every((h) => h.status === 'fail'), '3 hallazgos, fail primero');
ok(textoDecision(d, 'es').split('\n').length <= 8, 'texto corto');

// Familia del cliente.
ok(familiaDe('claude-user/1.0') === 'anthropic', 'claude');
ok(familiaDe('openai-mcp/1.0.0') === 'openai', 'openai');
ok(familiaDe('Cursor/2.1') === 'cursor', 'cursor');
ok(familiaDe('') === 'sin-ua', 'sin ua');

console.log(`agentes-selftest: ${n} comprobaciones OK`);
