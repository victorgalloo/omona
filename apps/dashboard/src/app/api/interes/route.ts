import { NextResponse } from 'next/server';

/**
 * POST /api/interes · solicitudes y usos de los productos de omona.tech.
 *
 * Valida aquí y reenvía al Worker `omona-interes` (Cloudflare), que vuelve a validar, aplica topes por IP y por
 * día, guarda en KV y le avisa a Victor por correo (Resend). Así el sitio no necesita ninguna variable secreta.
 * Cuerpo: { tipo: 'solicitud' | 'uso', producto: 'p-001' | 'c-001', correo, campos: {…}, mensaje, privacidad: true, sitio: '' }
 * `sitio` es una trampa para bots: si llega con texto se contesta 200 y no se guarda nada.
 */
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const WORKER = 'https://omona-interes.noisy-shape-4fc9.workers.dev/registrar';
// p-0xx = productos; c-0xx = listas de espera de cursos (c-001: /cursos). El Worker acepta los dos.
const PRODUCTO = /^[pc]-\d{3}$/;
const CORREO = /^[^\s@<>"',;]{1,64}@[a-z0-9.-]{1,190}\.[a-z]{2,24}$/i;
const DOMINIO = /^(?=.{4,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/i;

// Tope por instancia (el de verdad vive en el Worker): 6 envíos por IP cada 10 minutos.
const VENTANA = 10 * 60 * 1000;
const vistos = new Map<string, number[]>();
function demasiados(ip: string): boolean {
  const ahora = Date.now();
  const l = (vistos.get(ip) || []).filter((t) => ahora - t < VENTANA);
  l.push(ahora);
  // Basta con los seis intentos más recientes para decidir el siguiente.
  // Renueva el orden y expulsa solo la clave más antigua, no todos los límites.
  vistos.delete(ip);
  vistos.set(ip, l.slice(-6));
  if (vistos.size > 5000) vistos.delete(vistos.keys().next().value!);
  return l.length > 6;
}

const no = (motivo: string, status = 400) => NextResponse.json({ ok: false, motivo }, { status });

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = (await req.json()) as Record<string, unknown>;
  } catch {
    return no('cuerpo');
  }
  if (!b || typeof b !== 'object') return no('cuerpo');
  const tipo = b.tipo === 'uso' ? 'uso' : b.tipo === 'solicitud' ? 'solicitud' : null;
  if (!tipo) return no('tipo');
  if (typeof b.producto !== 'string' || !PRODUCTO.test(b.producto)) return no('producto');
  if (typeof b.sitio === 'string' && b.sitio.trim()) return NextResponse.json({ ok: true });

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || '?';
  if (demasiados(ip)) return no('tope', 429);

  const campos: Record<string, string> = {};
  if (b.campos && typeof b.campos === 'object') {
    for (const [k, v] of Object.entries(b.campos as Record<string, unknown>).slice(0, 20)) {
      if (typeof v === 'string' && v.trim()) campos[k.slice(0, 40)] = v.trim().slice(0, 600);
    }
  }
  const correo = typeof b.correo === 'string' ? b.correo.trim().toLowerCase() : '';
  if (tipo === 'solicitud') {
    if (!CORREO.test(correo)) return no('correo', 422);
    if (b.privacidad !== true) return no('privacidad', 422);
    // Productos de seguridad: solo con autorización del dueño del dominio (la casilla del formulario manda 'sí').
    if ('autorizacion' in campos && campos.autorizacion !== 'sí') return no('autorizacion', 422);
    // p-002 (dominio) y p-006 (administrar la ficha de Google del negocio): siempre con la casilla del dueño.
    // p-020 (Vigilancia de tu tienda): toca el DNS y las cuentas de la tienda, también con la casilla del dueño.
    if ((b.producto === 'p-002' || b.producto === 'p-006' || b.producto === 'p-020') && campos.autorizacion !== 'sí') return no('autorizacion', 422);
    if (campos.dominio) {
      const d = campos.dominio.toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/^www\./, '');
      if (!DOMINIO.test(d)) return no('dominio', 422);
      campos.dominio = d;
    }
  }

  try {
    const r = await fetch(WORKER, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tipo,
        producto: b.producto,
        correo: tipo === 'solicitud' ? correo : undefined,
        campos: tipo === 'solicitud' ? campos : undefined,
        mensaje: tipo === 'solicitud' && typeof b.mensaje === 'string' ? b.mensaje.slice(0, 2000) : undefined,
        ruta: typeof b.ruta === 'string' ? b.ruta.slice(0, 120) : undefined,
        ip,
      }),
      signal: AbortSignal.timeout(15000),
      cache: 'no-store',
    });
    const j = (await r.json().catch(() => ({}))) as { ok?: boolean; motivo?: string };
    if (!r.ok || !j.ok) return no(j.motivo || 'guardar', r.status >= 400 && r.status < 500 ? r.status : 502);
    return NextResponse.json({ ok: true });
  } catch {
    return no('guardar', 502);
  }
}
