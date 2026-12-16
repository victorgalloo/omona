import { NextRequest, NextResponse } from 'next/server';
import { RFC12 } from './lib/datosMxIdentidad';

// Antes de beforeFiles: las reglas declarativas no distinguen métodos ni
// permiten descartar cookies, retirar noindex del origen o recuperar errores.
// En Next 14 un parámetro final sin patrón puede absorber el sufijo (.json)?.
// El adaptador Edge de Next retira los encabezados Flight antes de llamar
// middleware. Excluir también en el matcher, sobre la solicitud original.
export const config = { matcher: [{
  source: '/datos/empresa/:rfc([^/]+)',
  missing: [
    { type: 'header', key: 'rsc' },
    { type: 'header', key: 'next-router-state-tree' },
    { type: 'header', key: 'next-router-prefetch' },
    { type: 'header', key: 'next-router-segment-prefetch' },
    { type: 'header', key: 'next-url' },
    { type: 'header', key: 'x-middleware-prefetch' },
    { type: 'query', key: '_rsc' },
  ],
}] };
const origin = 'https://omona-fichas-mx.victor-3aa.workers.dev';
export async function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  if (process.env.FICHAS_NEXT === '1' || !['GET','HEAD'].includes(req.method) ||
      !pathname.startsWith('/datos/empresa/') || searchParams.has('_rsc') ||
      [...req.headers.keys()].some(k => /^(rsc$|next-router-|next-url$|next-action$|x-nextjs-|x-middleware-prefetch$|authorization$|range$)/i.test(k)) ||
      /text\/x-component/i.test(req.headers.get('accept') || '') ||
      ['purpose','sec-purpose'].some(k => /prefetch/i.test(req.headers.get(k) || ''))) return NextResponse.next();
  try {
    const raw = decodeURIComponent(pathname.slice('/datos/empresa/'.length));
    if (!/^[a-zA-ZÑñ&0-9]{12}$/.test(raw) || !RFC12.test(raw.toUpperCase())) return NextResponse.next();
    const path = '/datos/empresa/' + encodeURIComponent(raw);
    const res = await fetch(origin + path, { method: req.method, redirect: 'manual', cache: 'no-store',
      headers: { accept: 'text/html' }, signal: AbortSignal.timeout(4500) });
    const marker = res.headers.get('x-omona-html') || '';
    if (!/^cloudflare-worker:omona-fichas-mx:[a-f0-9-]{36}$/.test(marker) ||
        ![200,404,308].includes(res.status) || !res.headers.get('content-type')?.startsWith('text/html')) throw Error();
    const headers = new Headers({ 'Content-Type':'text/html; charset=utf-8', 'Content-Language':'es-MX',
      'Cache-Control':'private, no-store', 'X-Omona-HTML':marker, Vary:'RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Url, Accept' });
    if (res.status === 308) {
      if (raw === raw.toUpperCase()) throw Error();
      headers.set('Location', 'https://omona.tech/datos/empresa/' + encodeURIComponent(raw.toUpperCase()));
    } else if (res.status === 404 || res.headers.get('x-ficha-index') !== 'yes') headers.set('X-Robots-Tag','noindex, follow');
    return new NextResponse(req.method === 'HEAD' ? null : res.body, {status:res.status,headers});
  } catch { return NextResponse.next(); }
}
