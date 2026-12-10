/**
 * Freno de abuso sencillo (10-dic-2026) para los verificadores que se exponen a agentes
 * (API pública y servidor MCP). Ventana deslizante por IP y por herramienta, en memoria.
 *
 * Límite honesto: la memoria es de cada instancia de la función, así que el tope real es
 * «por IP y por instancia»; frena a un cliente que martilla, no a una red distribuida.
 * La IP sale de `cf-connecting-ip` (Cloudflare está delante del sitio) o de `x-real-ip`.
 */
const cubetas = new Map<string, number[]>();

export function ipDe(req: Request): string {
  const h = req.headers;
  return (h.get('cf-connecting-ip') || h.get('x-real-ip') || (h.get('x-forwarded-for') || '').split(',')[0] || 'desconocida').trim();
}

/** Cabeceras de IP que se pasan a una llamada interna, para que cuente contra el mismo cliente. */
export function cabecerasIp(req: Request): Record<string, string> {
  const out: Record<string, string> = {};
  for (const k of ['cf-connecting-ip', 'x-real-ip', 'x-forwarded-for']) {
    const v = req.headers.get(k);
    if (v) out[k] = v;
  }
  return out;
}

/** `null` = adelante; si no, la respuesta 429 lista para devolver. */
export function frenar(req: Request, nombre: string, max: number, ventanaMs = 60_000): Response | null {
  const ahora = Date.now();
  const clave = `${nombre}|${ipDe(req)}`;
  const marcas = (cubetas.get(clave) ?? []).filter((t) => ahora - t < ventanaMs);
  if (marcas.length >= max) {
    const espera = Math.max(1, Math.ceil((ventanaMs - (ahora - marcas[0])) / 1000));
    cubetas.set(clave, marcas);
    return Response.json(
      { error: `Too many requests: wait ${espera} s. · Demasiadas consultas: espera ${espera} s.` },
      { status: 429, headers: { 'Retry-After': String(espera) } },
    );
  }
  marcas.push(ahora);
  cubetas.set(clave, marcas);
  if (cubetas.size > 5000) {
    for (const [k, v] of Array.from(cubetas)) if (!v.length || ahora - v[v.length - 1] > ventanaMs) cubetas.delete(k);
  }
  return null;
}
