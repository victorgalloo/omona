import assert from 'node:assert/strict';
import * as readme from '../src/app/wordpress/readme.html/route';
import * as manifest from '../src/app/administrator/manifests/files/joomla.xml/route';
import { POST } from '../src/app/api/interes/route';

async function main() {
  const eventos: unknown[][] = [];
  const inicio = Date.now();
  let ahora = inicio;
  Date.now = () => ahora;
  console.info = (...args) => { eventos.push(args); };
  let salidas = 0;
  // Proceso independiente: ninguna solicitud sale a la red.
  globalThis.fetch = async () => { salidas++; return Response.json({ ok: true }); };
  for (const ruta of [readme, manifest]) {
    assert.equal(ruta.dynamic, 'force-dynamic');
    for (const metodo of ['GET', 'HEAD', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'] as const) {
      const handler: (req: Request) => Promise<Response> = ruta[metodo];
      const req = new Request('https://example.invalid/?q=marca', {
        method: metodo, headers: [['Cookie', 'prueba=marca']], body: metodo === 'POST' ? 'marca' : undefined,
      });
      const res = await handler(req);
      assert.equal(req.bodyUsed, false);
      assert.equal(res.status, 404);
      assert.equal(res.body, null);
      assert.match(res.headers.get('cache-control')!, /no-store/);
      assert.match(res.headers.get('x-robots-tag')!, /noindex/);
      assert.equal(res.headers.has('set-cookie'), false);
      res.headers.forEach(value => assert.ok(!value.includes('marca')));
    }
  }
  ahora += 59999;
  await readme.GET(new Request('https://example.invalid/'));
  assert.deepEqual(eventos, [[JSON.stringify({ categoria: 'sondeo_cms', hora: new Date(inicio).toISOString() })]]);
  ahora++;
  await manifest.GET(new Request('https://example.invalid/'));
  assert.equal(eventos.length, 2);
  const enviar = (sitio: string, correo = '', clave = 'local') => POST(new Request('https://example.invalid/api/interes', {
    method: 'POST', headers: { 'x-real-ip': clave },
    body: JSON.stringify({ tipo: 'solicitud', producto: 'p-001', privacidad: true, sitio, correo }),
  }));
  for (let i = 0; i < 10; i++) assert.equal((await enviar('marca')).status, 200);
  assert.equal((await enviar(' ')).status, 422);
  assert.equal(salidas, 0);
  const valido = () => enviar('', 'qa@example.invalid');
  for (let i = 0; i < 5; i++) assert.equal((await valido()).status, 200);
  assert.equal((await valido()).status, 429);
  for (let i = 0; i < 4999; i++) await enviar('', '', `local-${i}`);
  assert.equal((await valido()).status, 429);
  await enviar('', '', 'nueva');
  assert.equal((await valido()).status, 429);
  assert.equal(salidas, 5);
  ahora += 600000;
  assert.equal((await valido()).status, 200);
  assert.equal(salidas, 6);
  assert.equal(eventos.length, 2);
  console.log('OK: 2 rutas × 7 métodos, privacidad, intervalo, formulario, saturación y caducidad');
}
void main();