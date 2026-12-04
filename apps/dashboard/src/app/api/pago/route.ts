import { NextResponse } from 'next/server';

/**
 * /api/pago · cobro con tarjeta (Stripe Checkout) de los kits de pago único.
 *
 * Igual que /api/interes: valida aquí y reenvía al Worker `omona-interes`, que vuelve a validar, pone nombre y
 * precio desde su propio catálogo (nunca un monto del navegador), crea la sesión de Stripe y, cuando Stripe confirma
 * el pago por webhook, guarda la solicitud y le avisa a Victor. El sitio no necesita ninguna variable secreta.
 *
 * GET  → { activo: boolean }  El botón de pago solo se enseña con activo: true (el Worker tiene las llaves).
 * POST { producto: 'p-001', idioma: 'es' | 'en', correo, campos: {…}, mensaje, privacidad: true, sitio: '' }
 *      → { ok: true, url }  (url de checkout.stripe.com)
 * `sitio` es la misma trampa para bots que en /api/interes: con texto se contesta sin crear nada.
 */
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const WORKER = 'https://omona-interes.noisy-shape-4fc9.workers.dev';
const PRODUCTO = /^p-\d{3}$/;
const CORREO = /^[^\s@<>"',;]{1,64}@[a-z0-9.-]{1,190}\.[a-z]{2,24}$/i;
const DOMINIO = /^(?=.{4,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/i;

// Tope por instancia (el de verdad vive en el Worker): 6 intentos por IP cada 10 minutos.
const VENTANA = 10 * 60 * 1000;
const vistos = new Map<string, number[]>();
function demasiados(ip: string): boolean {
  const ahora = Date.now();
  const l = (vistos.get(ip) || []).filter((t) => ahora - t < VENTANA);
  l.push(ahora);
  vistos.set(ip, l);
  if (vistos.size > 5000) vistos.clear();
  return l.length > 6;
}

const no = (motivo: string, status = 400) => NextResponse.json({ ok: false, motivo }, { status });

export async function GET() {
  let activo = false;
  try {
    const r = await fetch(`${WORKER}/pago/estado`, { signal: AbortSignal.timeout(5000), next: { revalidate: 60 } });
    const j = (await r.json().catch(() => ({}))) as { activo?: unknown };
    activo = r.ok && j.activo === true;
  } catch {
    activo = false;
  }
  return NextResponse.json({ activo }, { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=60' } });
}

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {
    return no('cuerpo');
  }
  if (!b || typeof b !== 'object') return no('cuerpo');
  if (typeof b.producto !== 'string' || !PRODUCTO.test(b.producto)) return no('producto');
  if (typeof b.sitio === 'string' && b.sitio.trim()) return no('otro', 400);

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || '?';
  if (demasiados(ip)) return no('tope', 429);

  // Mismas reglas que una solicitud en /api/interes: el pago lleva los datos que el kit necesita para entregarse.
  const campos: Record<string, string> = {};
  if (b.campos && typeof b.campos === 'object') {
    for (const [k, v] of Object.entries(b.campos as Record<string, unknown>).slice(0, 20)) {
      if (typeof v === 'string' && v.trim()) campos[k.slice(0, 40)] = v.trim().slice(0, 600);
    }
  }
  const correo = typeof b.correo === 'string' ? b.correo.trim().toLowerCase() : '';
  if (!CORREO.test(correo)) return no('correo', 422);
  if (b.privacidad !== true) return no('privacidad', 422);
  if ('autorizacion' in campos && campos.autorizacion !== 'sí') return no('autorizacion', 422);
  if (b.producto === 'p-002' && campos.autorizacion !== 'sí') return no('autorizacion', 422);
  if (campos.dominio) {
    const d = campos.dominio.toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/^www\./, '');
    if (!DOMINIO.test(d)) return no('dominio', 422);
    campos.dominio = d;
  }

  try {
    const r = await fetch(`${WORKER}/pago/sesion`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        producto: b.producto,
        idioma: b.idioma === 'en' ? 'en' : 'es',
        correo,
        campos,
        mensaje: typeof b.mensaje === 'string' ? b.mensaje.slice(0, 2000) : undefined,
        ip,
      }),
      signal: AbortSignal.timeout(15000),
      cache: 'no-store',
    });
    const j = (await r.json().catch(() => ({}))) as { ok?: boolean; motivo?: string; url?: string };
    if (!r.ok || !j.ok || typeof j.url !== 'string' || !j.url.startsWith('https://checkout.stripe.com/')) {
      return no(j.motivo || 'pago', r.status >= 400 && r.status !== 500 ? r.status : 502);
    }
    return NextResponse.json({ ok: true, url: j.url });
  } catch {
    return no('pago', 502);
  }
}
