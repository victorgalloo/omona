import tls from 'node:tls';

/**
 * Producto p-020 · lectura pública y pasiva para la Alarma de tu tienda (solo servidor). Lo mismo que ya hacen
 * /api/cabeceras e /api/investigar, juntado aquí para no copiarlo otra vez:
 * - DNS por DNS sobre HTTPS de Cloudflare (1.1.1.1).
 * - GET a la portada como la abre un navegador: redirecciones seguidas a mano (máx. 5), cada salto a un host que
 *   resuelve solo a IPs públicas, puertos 80/443, sin usuario en la URL, con tope de bytes y de tiempo.
 * - Certificado: saludo TLS a la IP pública ya validada (sin pedir nada más).
 * Nada de puertos aparte de 443, rutas ocultas, formularios ni intentos de entrada.
 */

const DOMINIO_RE = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/i;
const BLOQUEADOS = /\.(?:local|internal|localhost|arpa|onion|gov|mil|edu|gob\.[a-z]{2,3}|edu\.[a-z]{2,3})$/i;
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36 OmonaAlarma/1.0 (+https://omona.tech/seguridad-tienda-en-linea)';
const TIPOS = { A: 1, NS: 2, CNAME: 5, MX: 15, TXT: 16, AAAA: 28 } as const;
export type TipoDns = keyof typeof TIPOS;
export type Dns = { estado: 'ok' | 'nx' | 'vacio' | 'error'; datos: string[] };

export function limpiarDominio(raw: string): string | null {
  let d = String(raw || '').trim().toLowerCase();
  d = d.replace(/^https?:\/\//, '').replace(/^[^@/]*@/, '').split('/')[0].split('?')[0].split('#')[0].split(':')[0].replace(/^www\./, '');
  if (!d || d.length > 190 || !DOMINIO_RE.test(d) || BLOQUEADOS.test(d)) return null;
  if (/^\d+\.\d+\.\d+\.\d+$/.test(d)) return null;
  return d;
}

export function ipPrivada(ip: string): boolean {
  const p = ip.split('.').map(Number);
  if (p.length !== 4 || p.some((n) => Number.isNaN(n) || n < 0 || n > 255)) return true;
  const [a, b] = p;
  return (
    a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 192 && b === 0) ||
    (a === 198 && (b === 18 || b === 19))
  );
}

/** Resolvedor DNS sobre HTTPS con caché por consulta (una por corrida de la Alarma). */
export function resolvedor() {
  const cache = new Map<string, Promise<Dns>>();
  return (nombre: string, tipo: TipoDns): Promise<Dns> => {
    const k = `${nombre.toLowerCase()}|${tipo}`;
    const hit = cache.get(k);
    if (hit) return hit;
    const p = (async (): Promise<Dns> => {
      for (let intento = 0; intento < 2; intento++) {
        try {
          const u = `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(nombre)}&type=${tipo}`;
          const r = await fetch(u, { headers: { accept: 'application/dns-json' }, signal: AbortSignal.timeout(4000), cache: 'no-store' });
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
export type Resolvedor = ReturnType<typeof resolvedor>;

/** IPs públicas del host, o null si no resuelve o si alguna es privada (no se abre). */
export async function ipsPublicas(consultar: Resolvedor, host: string): Promise<string[] | null> {
  const r = await consultar(host, 'A');
  const ips = r.datos.filter((x) => /^\d+\.\d+\.\d+\.\d+$/.test(x));
  if (!ips.length || ips.some(ipPrivada)) return null;
  return ips;
}

export type Lectura = { status: number; url: string; headers: Record<string, string>; cuerpo: string };

/** GET de solo lectura con las reglas de arriba. `seguir: false` = devuelve la primera respuesta (para ver si http manda a https). */
export async function leer(consultar: Resolvedor, url: string, o: { seguir: boolean; maxBytes: number; ms: number }): Promise<Lectura | null> {
  const limite = Date.now() + o.ms;
  let actual = url;
  for (let salto = 0; salto < 6; salto++) {
    let u: URL;
    try {
      u = new URL(actual);
    } catch {
      return null;
    }
    if ((u.protocol !== 'https:' && u.protocol !== 'http:') || (u.port && u.port !== '80' && u.port !== '443') || u.username || u.password) return null;
    if (!(await ipsPublicas(consultar, u.hostname))) return null;
    const resta = limite - Date.now();
    if (resta < 300) return null;
    let r: Response;
    try {
      r = await fetch(actual, {
        redirect: 'manual',
        headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml', 'accept-language': 'es-MX,es;q=0.9,en;q=0.8' },
        signal: AbortSignal.timeout(resta),
        cache: 'no-store',
      });
    } catch {
      return null;
    }
    const headers: Record<string, string> = {};
    r.headers.forEach((v, k) => {
      headers[k.toLowerCase()] = v;
    });
    const loc = r.headers.get('location');
    if (o.seguir && r.status >= 300 && r.status < 400 && loc) {
      await r.body?.cancel().catch(() => {});
      actual = new URL(loc, actual).toString();
      continue;
    }
    const partes: Uint8Array[] = [];
    let total = 0;
    try {
      const reader = r.body?.getReader();
      if (reader) {
        while (total < o.maxBytes) {
          const { value, done } = await reader.read();
          if (done || !value) break;
          partes.push(value);
          total += value.length;
        }
        await reader.cancel().catch(() => {});
      }
    } catch {
      /* lo leído basta */
    }
    const cuerpo = new TextDecoder().decode(Buffer.concat(partes.map((p) => Buffer.from(p))).subarray(0, o.maxBytes));
    return { status: r.status, url: actual, headers, cuerpo };
  }
  return null;
}

/** Días que le quedan al certificado de `host` (saludo TLS a una IP pública ya validada). */
export function certificado(ip: string, host: string, ms = 5000): Promise<{ dias: number | null; error: 'invalido' | 'sin_https' | null }> {
  return new Promise((resolve) => {
    let listo = false;
    const fin = (v: { dias: number | null; error: 'invalido' | 'sin_https' | null }) => {
      if (listo) return;
      listo = true;
      try {
        s.destroy();
      } catch {
        /* nada */
      }
      resolve(v);
    };
    const s = tls.connect({ host: ip, port: 443, servername: host, rejectUnauthorized: true, timeout: ms }, () => {
      const c = s.getPeerCertificate();
      const fecha = c?.valid_to ? Date.parse(c.valid_to) : NaN;
      fin({ dias: Number.isNaN(fecha) ? null : Math.floor((fecha - Date.now()) / 86_400_000), error: null });
    });
    s.on('timeout', () => fin({ dias: null, error: 'sin_https' }));
    s.on('error', (e: NodeJS.ErrnoException) => {
      const cod = String(e?.code || '');
      fin({ dias: null, error: /CERT|SELF_SIGNED|UNABLE_TO|HOSTNAME|ALTNAME|EXPIRED/i.test(cod) || /certificate/i.test(String(e?.message)) ? 'invalido' : 'sin_https' });
    });
  });
}

/** Corre `fn` sobre `xs` con a lo más `n` a la vez (para no soltar 70 consultas de golpe). */
export async function enTandas<T, R>(xs: T[], n: number, fn: (x: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(xs.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: Math.min(n, xs.length) }, async () => {
      while (i < xs.length) {
        const k = i++;
        out[k] = await fn(xs[k]);
      }
    }),
  );
  return out;
}
