// Motor de omona.tech/datos/en-vivo: pide a cada fuente una sola vez y reparte la copia. No guarda historial.
import { DurableObject } from 'cloudflare:workers';
import { aviones, barcos, sismos, incendios, REGIONES } from './fuentes.mjs';
import { escenas, foto } from './satelite.mjs';
import { camara, listaCamaras } from './camaras.mjs';

const BASE = '/datos/en-vivo/api';
export const UA = 'OmonaBot/0.1 (+https://omona.tech/datos/en-vivo; victor@omona.tech)';
const json = (o, s = 200, cc = 'no-store', x = {}) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cc, ...x } });
const num = (v, a, b) => { const n = Number(v); return v !== null && v !== '' && Number.isFinite(n) && n >= a && n <= b ? n : null; };

/** Un solo objeto para todo el sitio: lleva la cuota del día y la última copia de cada capa. La copia también va a la caché de Cloudflare
 * (5 minutos los aviones, una hora lo demás), porque este objeto se apaga a los pocos segundos sin visitas y volvería a preguntar. */
export class Reparto extends DurableObject {
  copias = new Map(); vuelos = new Map();

  async lee(clave) {
    if (this.copias.has(clave)) return this.copias.get(clave);
    const r = await caches.default.match('https://copia.omona.tech/' + clave); if (!r) return undefined;
    const n = await r.json(); if (!this.copias.has(clave)) this.copias.set(clave, n);
    return this.copias.get(clave);
  }
  async guarda(clave, n) {
    this.copias.set(clave, n);
    await caches.default.put('https://copia.omona.tech/' + clave, new Response(JSON.stringify(n), { headers: { 'content-type': 'application/json', 'cache-control': `max-age=${clave[0] === 'a' ? 300 : 3600}` } }));
    return n;
  }

  /** Una petición por capa a la vez; las demás esperan la misma respuesta. */
  async capa(clave, vida, traer) {
    const c = await this.lee(clave), ahora = Date.now();
    if (c && ahora - c.pedido < vida) return c;
    if (!this.vuelos.has(clave)) this.vuelos.set(clave, (async () => {
      try { const d = await traer(); return await this.guarda(clave, { ...d, pedido: Date.now(), error: null }); }
      catch (e) { return this.guarda(clave, { ...(c ?? { datos: [], hora: null }), pedido: Date.now(), error: String(e?.message ?? e).slice(0, 120) }); }
      finally { this.vuelos.delete(clave); }
    })());
    return this.vuelos.get(clave);
  }

  /** Cuota de aviones: ventana fija de 24 h alineada a la época Unix, igual que la de adsb.lol. Se lleva aparte con llave y sin llave. */
  async cuota(gasta = 0) {
    const dia = Math.floor(Date.now() / 864e5), k = this.env.ADSBLOL_LLAVE ? 'cuota-llave' : 'cuota', tope = Number(this.env.TOPE_AVIONES || 450);
    let q = await this.ctx.storage.get(k);
    if (!q || q.dia !== dia) q = { dia, usadas: 0, espera: 0 };
    if (gasta) { q.usadas += gasta; await this.ctx.storage.put(k, q); }
    return { ...q, k, tope, resta: Date.now() < q.espera ? 0 : Math.max(0, tope - q.usadas), abre: (dia + 1) * 864e5 };
  }
  /** La fuente dijo «demasiadas» o «no con esa llave»: no se le insiste durante una hora. */
  async cierra() { const q = await this.cuota(); await this.ctx.storage.put(q.k, { dia: q.dia, usadas: q.usadas, espera: Date.now() + 36e5 }); }

  async aviones(ids) {
    const partes = [], ini = await this.cuota();
    // Si el día se gasta más rápido que el reloj, se pregunta por menos zonas y menos seguido.
    const ritmo = ini.usadas / ini.tope - (1 - (ini.abre - Date.now()) / 864e5), [cuantas, vida] = ritmo < 0.1 ? [9, 9e4] : ritmo < 0.2 ? [3, 12e4] : [1, 24e4];
    for (const [i, id] of ids.entries()) {
      const r = REGIONES.get(id) ?? id.split(',').map(Number), c = await this.lee('a' + id), fresca = c && Date.now() - c.pedido < vida;
      if (!fresca && (i >= cuantas || (await this.cuota()).resta < 1)) { partes.push({ id, hora: c?.hora ?? null, datos: c?.datos ?? [], error: 'cuota' }); continue; }
      partes.push({ id, ...(await this.capa('a' + id, vida, async () => {
        await this.cuota(1);
        try { return await aviones(r, this.env); } catch (e) { if (/^4(01|03|29)$/.test(e.message)) await this.cierra(); throw e; }
      })) });
    }
    // Lo viejo se retira: una posición de más de 5 minutos ya no dice dónde está el avión.
    const ahora = Date.now(), vistos = new Set(), datos = [], vivas = partes.filter((p) => p.hora && ahora - p.hora < 3e5);
    for (const p of vivas) for (const a of p.datos) if (!vistos.has(a[0])) { vistos.add(a[0]); datos.push(a); }
    for (const [k, v] of this.copias) if (k[0] === 'a' && ahora - v.pedido > 36e5) this.copias.delete(k);
    const horas = vivas.map((p) => p.hora), q = await this.cuota();
    return { datos, hora: horas.length ? Math.min(...horas) : null, zonas: partes.length, vivas: vivas.length, error: vivas.length ? null : q.resta < 1 ? 'cuota' : 'fuente', abre: q.espera > ahora ? q.espera : q.abre };
  }

  async fetch(req) {
    const u = new URL(req.url), k = u.pathname.slice(1);
    if (k === 'aviones') return json(await this.aviones(u.searchParams.get('z').split('|')));
    if (k === 'estado') { const q = await this.cuota(); return json({ cuota: q, copias: [...this.copias].map(([c, v]) => [c, v.datos?.length, v.hora, v.error]) }); }
    const [vida, viejo, traer] = { barcos: [6e4, 9e5, barcos], sismos: [6e4, 36e5, sismos], incendios: [6e5, 6 * 36e5, incendios] }[k] ?? [];
    if (!traer) return json({ error: 'no existe' }, 404);
    const c = await this.capa(k, vida, traer), pasado = c.hora && Date.now() - (c.consultado ?? c.hora) > viejo;
    return json({ datos: pasado ? [] : c.datos, hora: c.hora, consultado: c.consultado ?? null, error: c.error && (pasado || !c.hora) ? 'fuente' : null });
  }
}

/** Zonas fijas: las mismas para todos, para que mil visitas compartan una consulta. */
function zonas(q) {
  if (q.get('z') === 'mx') return [...REGIONES.keys()];
  const la = num(q.get('lat'), -80, 84), lo = num(q.get('lon'), -180, 180); if (la === null || lo === null) return null;
  const cerca = [...REGIONES].map(([k, [a, b]]) => [k, Math.hypot(a - la, (b - lo) * Math.cos(la * Math.PI / 180))]).sort((x, y) => x[1] - y[1])[0];
  if (cerca[1] < 2.6) return [cerca[0]];
  const paso = 4; return [`${Math.round(la / paso) * paso},${Math.round(lo / paso) * paso}`];
}

async function desdeCache(ctx, req, s, haz) {
  const k = new Request(new URL(req.url).href), c = caches.default, y = await c.match(k); if (y) return y;
  const r = await haz(); if (r.ok) { const g = new Response(r.clone().body, r); if (s) g.headers.set('cache-control', `public, max-age=${s}`); ctx.waitUntil(c.put(k, g)); }
  return r;
}

async function ruta(req, env, ctx) {
  const u = new URL(req.url), p = u.pathname.startsWith(BASE + '/') ? u.pathname.slice(BASE.length + 1) : null, q = u.searchParams;
  if (p === null) return json({ error: 'no existe' }, 404);
  if (req.method !== 'GET' && req.method !== 'HEAD') return json({ error: 'solo lectura' }, 405, 'no-store', { allow: 'GET, HEAD' });
  const ip = req.headers.get('cf-connecting-ip') ?? 'local';
  if (env.CUPO && !(await env.CUPO.limit({ key: ip })).success) return json({ error: 'limite' }, 429, 'no-store', { 'retry-after': '60' });
  if (env.APAGADO?.split(',').includes(p.split('/')[0])) return json({ error: 'apagado', datos: [], hora: null });
  const reparto = () => env.REPARTO.get(env.REPARTO.idFromName('unico'));

  if (p === 'aviones') {
    const z = zonas(q); if (!z) return json({ error: 'lugar' }, 400);
    const llave = new Request(`https://omona.tech${BASE}/aviones?k=${encodeURIComponent(z.join('|'))}`);
    return desdeCache(ctx, llave, 0, async () => { const r = await reparto().fetch('https://r/aviones?z=' + encodeURIComponent(z.join('|'))); return new Response(r.body, { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=20' } }); });
  }
  if (['barcos', 'sismos', 'incendios'].includes(p)) {
    const llave = new Request(`https://omona.tech${BASE}/${p}`);
    return desdeCache(ctx, llave, 0, async () => { const r = await reparto().fetch('https://r/' + p); return new Response(r.body, { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': `public, max-age=${p === 'incendios' ? 300 : 30}` } }); });
  }
  if (p === 'camaras') return desdeCache(ctx, new Request(`https://omona.tech${BASE}/camaras`), 0, async () => json(await listaCamaras(), 200, 'public, max-age=600'));
  if (p.startsWith('camara/')) return desdeCache(ctx, new Request(`https://omona.tech${BASE}/${p}`), 0, () => camara(p.slice(7)));
  if (p === 'satelite') {
    const la = num(q.get('lat'), -60, 75), lo = num(q.get('lon'), -180, 180), a = num(q.get('anio'), 2017, new Date().getUTCFullYear()); if (la === null || lo === null || a === null || a % 1) return json({ error: 'lugar o año' }, 400);
    const red = (x) => (Math.round(x * 500) / 500).toFixed(3), clave = `lat=${red(la)}&lon=${red(lo)}&anio=${a}`;
    return desdeCache(ctx, new Request(`https://omona.tech${BASE}/satelite?${clave}&v=2`), 0, async () => json(await escenas(Number(red(la)), Number(red(lo)), a), 200, `public, max-age=${a === new Date().getUTCFullYear() ? 86400 : 2592000}`));
  }
  if (p.startsWith('foto/')) return desdeCache(ctx, new Request(`https://omona.tech${BASE}/${p}`), 0, () => foto(p.slice(5)));
  if (p === 'estado') { const r = await reparto().fetch('https://r/estado'); return json(await r.json()); }
  return json({ error: 'no existe' }, 404);
}

export default {
  async fetch(req, env, ctx) {
    let r; try { r = await ruta(req, env, ctx); } catch (e) { console.log('falla', new URL(req.url).pathname, e?.message); r = json({ error: 'fuente', datos: [], hora: null }, 502, 'no-store'); }
    const h = new Headers(r.headers); h.set('x-content-type-options', 'nosniff'); h.set('x-robots-tag', 'noindex'); h.set('strict-transport-security', 'max-age=63072000'); h.set('referrer-policy', 'no-referrer'); h.set('content-security-policy', "default-src 'none'; frame-ancestors 'none'");
    // Al navegador no se le deja guardar lo vivo: la copia compartida es la de Omona.
    if (/^public, max-age=(20|30|300|600)$/.test(h.get('cache-control') ?? '')) h.set('cache-control', 'no-store');
    return new Response(req.method === 'HEAD' ? null : r.body, { status: r.status, headers: h });
  },
};
