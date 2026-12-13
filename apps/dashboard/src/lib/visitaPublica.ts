// PostHog US. No inicializar el SDK global ni serializar el DOM: ni siquiera
// una configuración remota más permisiva debe poder incluir datos del sitio.
const pages = new Set([
  '/', '/blog', '/about', '/now', '/open-source', '/en/open-source',
  '/casos', '/en/case-studies', '/conocimiento', '/en/knowledge',
  '/comercial-ia', '/en/commercial-ai', '/seguridad', '/en/security',
  '/posicionamiento-en-ia', '/en/ai-seo-agency',
  '/implementar-inteligencia-artificial-en-tu-negocio', '/en/ai-implementation-services',
]);
export const origin = 'https://omona.tech';
export const allowed = (path: string) => pages.has(path);
export const key = 'omona:privacy:v1';
export type Choice = 'off' | 'stats' | 'replay';
export function preference(): Choice | null {
  try {
    const v = localStorage.getItem(key);
    return v === 'stats' || v === 'replay' || v === 'off' ? v : null;
  } catch { return null; }
}

const blocked = 'form,input,textarea,select,option,label,[contenteditable],[role="textbox"],dialog,[role="dialog"],iframe,video,canvas,[data-private],.ph-no-capture,#verificador,#diagnostico,#investigar,#empieza';
const targets = 'nav a,nav button,footer a,main a,main summary';
const snap = (n: number) => Math.min(100000, Math.max(0, Math.round(n / 8) * 8));
const frame = (type: number, data: object) => ({ type, data, timestamp: Date.now() });

// Formato rrweb: documento nuevo con rectángulos aproximados y rótulos
// constantes. Nunca se leen texto, atributos de usuario, píxeles ni estilos.
function skeleton(href: string) {
  const width = snap(innerWidth), height = snap(innerHeight);
  const boxes: object[] = [];
  function node(id: number, tagName: string, style: string, childNodes: object[] = []) {
    return { id, type: 2, tagName, attributes: { style }, childNodes };
  }
  for (const el of document.querySelectorAll(`main h1,main h2,${targets}`)) {
    if (boxes.length >= 100) break;
    if (el.closest(blocked)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 8) continue;
    const id = 10 + 2 * boxes.length;
    const bg = el.matches('h1,h2') ? '#333' : '#1414e6';
    const pos = el.closest('nav') ? 'fixed' : 'absolute';
    const y = snap(r.top + (pos === 'fixed' ? 0 : scrollY));
    boxes.push(node(id, 'div', `position:${pos};top:${y}px;left:${snap(r.left)}px;width:${snap(r.width)}px;height:${snap(r.height)}px;overflow:hidden;background:${bg};color:white`,
      [{ type: 3, id: id + 1, textContent: '****' }]));
  }
  const body = node(5, 'body', `margin:0;background:white;height:${snap(document.documentElement.scrollHeight)}px`, boxes);
  return [frame(4, { href, width, height }), frame(2, {
    node: { id: 1, type: 0, childNodes: [
      { id: 2, type: 1, name: 'html', publicId: '', systemId: '' },
      node(3, 'html', '', [node(4, 'head', ''), body]),
    ] }, initialOffset: { left: 0, top: snap(scrollY) },
  })];
}

// UUIDv7 (PostHog usa el tiempo del identificador de sesión). Sólo en RAM.
export function sessionId() {
  const time = Date.now().toString(16).padStart(12, '0');
  const random = crypto.randomUUID();
  return `${time.slice(0, 8)}-${time.slice(8)}-7${random.slice(15)}`;
}

export function measure(path: string, token: string, choice: Choice, session: string, replayEnabled: boolean) {
  const active = () => choice !== 'off' && preference() === choice && location.origin === origin &&
    location.pathname === path && allowed(path) && !stopped;
  let stopped = false;
  if (!active()) return () => {};
  const replay = choice === 'replay' && replayEnabled;
  const href = origin + path;
  const qa = document.documentElement.hasAttribute('data-omona-qa');
  const props = {
    token, distinct_id: session, $session_id: session, $window_id: session,
    $process_person_profile: false, $geoip_disable: true, $ip: '127.0.0.1',
    $lib: 'web', $lib_version: '1.0.0', ...(qa ? { omona_qa: true } : {}),
  };
  const born = Date.now();
  let depth = 0;
  function send(event: string, data: object) {
    if (!active()) return;
    const recording = event === '$snapshot';
    const name = qa && !recording ? 'qa_' + event.replace('$', '') : event;
    const properties = recording ? { ...props, ...data } : {
      ...props, $current_url: href, $host: 'omona.tech', $pathname: path, ...data,
    };
    void fetch(recording ? '/ingest/s' : '/ingest/i/v0/e', {
      method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: JSON.stringify([{ event: name, properties, timestamp: new Date().toISOString() }]),
    }).catch(() => {});
  }
  let buffer: ReturnType<typeof frame>[] = [];
  function flush() {
    if (replay && buffer.length && active()) {
      send('$snapshot', { $snapshot_data: buffer, $snapshot_bytes: JSON.stringify(buffer).length });
    }
    buffer = [];
  }
  function click(e: MouseEvent) {
    if (!active() || !(e.target instanceof Element) || e.target.closest(blocked)) return;
    const link = e.target.closest(targets);
    if (!link || link.closest(blocked)) return;
    const zone = link.closest('nav') ? 'menu' : link.closest('footer') ? 'footer' : 'content';
    let target = link.matches('summary') ? 'expand' : 'control';
    if (link instanceof HTMLAnchorElement) {
      target = link.origin === origin && allowed(link.pathname) ? link.pathname : 'other';
    }
    send('public_click', { zone, target });
    if (replay) {
      buffer.push(frame(3, { source: 2, type: 2, id: 5, x: snap(e.clientX), y: snap(e.clientY) }));
      flush();
    }
  }
  let last = 0;
  function scroll() {
    if (!active()) return;
    const total = document.documentElement.scrollHeight;
    const pct = Math.min(100, 25 * Math.floor(4 * (scrollY + innerHeight + 1) / total));
    if (pct > depth) {
      depth = pct;
      send('public_depth', { depth });
    }
    if (replay && Date.now() - last > 180) {
      last = Date.now();
      buffer.push(frame(3, { source: 3, id: 1, x: 0, y: snap(scrollY) }));
      if (buffer.length >= 25) flush();
    }
  }
  function leave() {
    if (!active()) return;
    flush();
    send('$pageleave', { depth, seconds: Math.floor((Date.now() - born) / 1000) });
  }
  function visibility() { if (document.hidden) flush(); }
  send('$pageview', {});
  if (replay) { buffer = skeleton(href); flush(); }
  const timer = replay ? setInterval(flush, 3000) : undefined;
  window.addEventListener('click', click, true);
  window.addEventListener('scroll', scroll, { passive: true });
  window.addEventListener('pagehide', leave);
  document.addEventListener('visibilitychange', visibility);
  return () => {
    stopped = true;
    buffer = [];
    clearInterval(timer);
    window.removeEventListener('click', click, true);
    window.removeEventListener('scroll', scroll);
    window.removeEventListener('pagehide', leave);
    document.removeEventListener('visibilitychange', visibility);
  };
}
