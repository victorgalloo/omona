// node --experimental-strip-types --test scripts/visita-publica.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { measure, origin, sessionId } from '../src/lib/visitaPublica.ts';

const marker = 'NO_ENVIAR_qa@example.invalid';
let choice, requests;
const root = { scrollHeight: 2000, hasAttribute: () => false };
class FakeLink {
  origin = origin;
  pathname = '/blog';
  textContent = marker;
  title = marker;
  value = marker;
  href = `${origin}/blog?secret=${marker}#${marker}`;
  matches() { return false; }
  closest(selector) { return selector.includes('form') ? null : this; }
  getBoundingClientRect() { return { width: 120, height: 36, top: 32, left: 50 }; }
}
const link = new FakeLink();
const field = new FakeLink();
field.closest = () => field;
field.getBoundingClientRect = () => { throw Error('No leer campos'); };
Object.assign(globalThis, {
  window: new EventTarget(), Element: FakeLink, HTMLAnchorElement: FakeLink,
  innerWidth: 960, innerHeight: 640, scrollY: 1100,
  location: { origin, pathname: '/', search: marker, hash: marker, href: marker },
  document: Object.assign(new EventTarget(), {
    documentElement: root, referrer: marker, title: marker,
    querySelectorAll: () => [link, field],
  }),
  localStorage: { getItem: () => choice },
  fetch: async (url, opts) => requests.push({ url, ...opts }),
});
function click(target) {
  const event = new Event('click');
  Object.defineProperties(event, { target: { value: target }, clientX: { value: 80 }, clientY: { value: 40 } });
  window.dispatchEvent(event);
}
function start(path = '/', mode = 'replay', enable = true) {
  requests = [];
  location.pathname = path;
  return measure(path, 'test', mode, sessionId(), enable);
}
function exercise() {
  click(link);
  window.dispatchEvent(new Event('scroll'));
  window.dispatchEvent(new Event('pagehide'));
}
const events = () => requests.flatMap(r => JSON.parse(r.body));
test('sin permiso, rechazo, valor inválido y origen ajeno: cero envíos', () => {
  for (choice of [null, 'off', 'yes']) {
    const stop = start(); exercise(); stop(); assert.equal(requests.length, 0);
  }
  choice = 'replay'; location.origin = 'https://preview.invalid';
  const stop = start(); exercise(); stop(); assert.equal(requests.length, 0);
  location.origin = origin;
});
test('rutas excluidas incluso con consentimiento', () => {
  choice = 'replay';
  for (const path of ['/login', '/signup', '/auth/callback', '/onboarding', '/leads', '/settings',
    '/checkout', '/pagos', '/inbox', '/datos/buscar/privado', '/seguridad/autorizacion',
    '/verificador-visibilidad-ia', '/privacidad', '/blog/' + marker, '/en/data', '/nueva']) {
    const stop = start(path); exercise(); stop(); assert.equal(requests.length, 0, path);
  }
});
test('solo medición o interruptor apagado: sin snapshots', () => {
  for (choice of ['stats','replay']) {
    const stop = start('/en/security', choice, choice === 'stats'); exercise(); stop();
    assert.deepEqual(events().map(e => e.event), ['$pageview','public_click','public_depth','$pageleave']);
  }
});
test('recorrido enmascarado, sin texto, campos, atributos, cookies ni URL libre', () => {
  choice = 'replay'; const stop = start();
  const n = requests.length; click(field); assert.equal(requests.length, n);
  exercise(); stop();
  assert(!JSON.stringify(requests).includes(marker));
  assert(requests.every(r => r.credentials === 'omit' && r.referrerPolicy === 'no-referrer'));
  assert(events().every(e => !e.properties.$process_person_profile && e.properties.$geoip_disable));
  assert.equal(events().find(e => e.event === 'public_click').properties.target, '/blog');
  const frames = events().flatMap(e => e.properties.$snapshot_data || []);
  assert.deepEqual(frames.map(f => f.type), [4,2,3,3]);
  assert(JSON.stringify(frames).includes('****'));
  assert.equal(frames[0].data.href, origin + '/');
});
test('SPA durante captura, revocación y desmontaje: se descartan incluso buffers', () => {
  choice = 'replay'; const stop = start(); window.dispatchEvent(new Event('scroll'));
  const n = requests.length; location.pathname = '/login'; exercise(); assert.equal(requests.length, n);
  location.pathname = '/'; choice = 'off'; exercise(); stop(); assert.equal(requests.length, n);
  choice = 'replay'; exercise(); assert.equal(requests.length, n);
});
