import { NextResponse } from 'next/server';
import { armarAlarma } from '@/lib/alarma/focos';
import { medirTienda } from '@/lib/alarma/medir';
import { ipsPublicas, limpiarDominio, resolvedor } from '@/lib/alarma/red';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 25;

/**
 * POST /api/alarma · Alarma de tu tienda (producto p-020, gratis). 0 tokens de modelo.
 * Cuerpo: { dominio, lang: 'es' | 'en', autorizo: true }. Solo consultas públicas y pasivas (lib/alarma/medir.ts):
 * DNS, la portada como la abre un navegador, el certificado con un saludo TLS y api.wordpress.org. Nada de puertos,
 * rutas ocultas, formularios ni intentos de entrada. Cada salto de la portada se valida contra IPs privadas.
 * Tope por visitante (por instancia): 6 alarmas cada 10 minutos.
 */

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

export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as { dominio?: string; lang?: string; autorizo?: boolean };
  const lang = b.lang === 'en' ? 'en' : 'es';
  const L = (es: string, en: string) => (lang === 'en' ? en : es);
  const no = (motivo: string, error: string, status = 422) => NextResponse.json({ ok: false, motivo, error }, { status });

  const dominio = limpiarDominio(b.dominio || '');
  if (!dominio) return no('dominio', L('Escribe la dirección de tu tienda, por ejemplo: tutienda.mx', 'Type your store address, for example: yourstore.com'), 400);
  if (b.autorizo !== true) return no('autorizacion', L('Marca la casilla: es tu tienda o tienes permiso de su dueño.', 'Tick the box: it is your store or you have the owner’s permission.'));

  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || '?';
  if (demasiados(ip)) return no('tope', L('Ya corriste varias alarmas seguidas. Espera unos minutos.', 'You have run several checks in a row. Wait a few minutes.'), 429);

  const consultar = resolvedor();
  const [a, w] = await Promise.all([ipsPublicas(consultar, dominio), ipsPublicas(consultar, `www.${dominio}`)]);
  const mx = await consultar(dominio, 'MX');
  if (!a && !w && mx.estado !== 'ok') return no('no_resuelve', L(`${dominio} no existe en el DNS público. Revisa que esté bien escrito.`, `${dominio} does not exist in public DNS. Check the spelling.`));

  try {
    const m = await medirTienda(dominio);
    const alarma = armarAlarma(m, lang);
    return NextResponse.json(
      {
        ok: true,
        ...alarma,
        leido: L(
          `Leí el DNS público de ${dominio}, ${m.parecidos.revisados} nombres parecidos, su portada como la abre un navegador${m.woo ? ' y la lista pública de versiones de wordpress.org' : ''}. No abrí rutas ocultas, puertos ni formularios.`,
          `I read the public DNS of ${dominio}, ${m.parecidos.revisados} look-alike names, its homepage as a browser opens it${m.woo ? ' and the public version list at wordpress.org' : ''}. I did not open hidden paths, ports or forms.`,
        ),
      },
      { headers: { 'cache-control': 'no-store' } },
    );
  } catch {
    return NextResponse.json({ ok: false, motivo: 'error', error: L('No pude terminar la revisión. Intenta otra vez.', 'I could not finish the check. Try again.') }, { status: 500 });
  }
}
