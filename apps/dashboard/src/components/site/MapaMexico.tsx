'use client';
import { useEffect, useRef } from 'react';
import rings from './mexico50m.json';
import s from './ConsultaMexico.module.css';

// Made with Natural Earth (public domain), ne_50m_admin_0_countries, MEX.
// https://www.naturalearthdata.com/about/terms-of-use/ · lon/lat → centésimas, paralelo 23°.
// Capitales en orden de clave INEGI. El relieve es expresivo, no altimetría.
const capitals = [
  [-102.3, 21.88],
  [-115.47, 32.62],
  [-110.31, 24.14],
  [-90.53, 19.84],
  [-101, 25.42],
  [-103.72, 19.24],
  [-93.12, 16.75],
  [-106.07, 28.63],
  [-99.13, 19.43],
  [-104.65, 24.03],
  [-101.26, 21.02],
  [-99.5, 17.55],
  [-98.73, 20.1],
  [-103.35, 20.67],
  [-99.66, 19.28],
  [-101.19, 19.7],
  [-99.23, 18.92],
  [-104.89, 21.5],
  [-100.32, 25.69],
  [-96.72, 17.07],
  [-98.2, 19.04],
  [-100.39, 20.59],
  [-88.3, 18.5],
  [-100.98, 22.16],
  [-107.39, 24.81],
  [-110.96, 29.07],
  [-92.93, 17.99],
  [-99.14, 23.74],
  [-98.24, 19.32],
  [-96.92, 19.54],
  [-89.62, 20.97],
  [-102.58, 22.77],
].map(([x, y]) => [(x + 118) * 92, (33 - y) * 100]);
const { sin, cos, min, max } = Math;
function cloud(step: number) {
  const dots = [];
  for (let y = 0; y < 1860; y += step) {
    const xs: number[] = [];
    for (const ring of rings)
      for (let i = 1; i < ring.length; i++) {
        const [a, b] = ring[i - 1],
          [c, d] = ring[i];
        if (b > y !== d > y) xs.push(a + ((y - b) * (c - a)) / (d - b));
      }
    xs.sort((a, b) => a - b);
    for (let j = 0; j < xs.length; j += 2)
      for (let x = xs[j] + step * 0.35; x < xs[j + 1]; x += step) {
        const phase = x * 0.013 + y * 0.007 + sin(y * 0.021) * 1.2;
        const z = sin(phase) * 0.55 + cos(x * 0.006 - y * 0.009) * 0.45;
        dots.push({
          x: x + sin(x * y) * step * 0.18,
          y: y + cos(x * y) * step * 0.17,
          z,
          phase,
          r: step * (0.28 + 0.11 * cos(phase) + 0.065 * sin(x + y)),
        });
      }
  }
  return dots;
}
// Natural Earth 1:10m admin-1, dominio público. Anillos simplificados en la misma proyección.
import regiones from './entidadesMX.json';
export function MapaMexico({
  target,
  answered,
  names,
  request,
}: {
  target: number[];
  answered: boolean;
  names: string[];
  request: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null),
    slot = useRef<HTMLDivElement>(null);
  const trip = useRef({ selected: [] as number[], start: 0, back: Infinity });
  const refresh = useRef(() => {});
  const key = target.join(',');
  useEffect(() => {
    const now = performance.now();
    const selected = key ? key.split(',').map(Number) : [];
    const start =
      trip.current.selected.join(',') === key && trip.current.back === Infinity && answered
        ? trip.current.start
        : now;
    trip.current = { selected, start, back: answered ? max(now, start + 760) : Infinity };
    refresh.current();
  }, [key, answered, request]);
  useEffect(() => {
    const el = canvas.current!,
      box = slot.current!,
      host = el.parentElement!,
      form = host.querySelector('form')!;
    const ctx = el.getContext('2d');
    if (!ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0,
      visible = false,
      last = 0,
      w = 0,
      h = 0,
      k = 1,
      left = 0,
      top = 0,
      ax = 0,
      ay = 0,
      stack = false;
    let px = -999,
      py = -999,
      force = 0,
      tx = 0,
      tilt = 0,
      step = 0,
      dots: ReturnType<typeof cloud> = [],
      [tinta, tenue, papel] = ['', '', ''];
    function draw(now: number) {
      if (!ctx || !k) return;
      const still = motion.matches,
        t = still ? 0 : now * 0.001;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = tenue;
      tilt += (tx - tilt) * 0.12;
      force *= 0.94;
      const swing = still ? 0 : sin(t * 0.77) * 10 + tilt * 23;
      for (const p of dots) {
        let x = left + k * (p.x + swing * p.z),
          y = top + k * (p.y - 34 * p.z + sin(t * 1.6 + p.phase) * 10);
        const dx = x - px,
          dy = y - py,
          push = still ? 0 : force * max(0, 1 - (dx * dx + dy * dy) / 4200);
        x += dx * push;
        y += dy * push;
        ctx.globalAlpha = 0.74 + 0.21 * p.z;
        const r = p.r * k;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, 6.284);
        ctx.fill();
      }
      const { selected, start, back } = trip.current;
      const ids = [2, 26, 8, 19, 14, 11, 9, 20, 31];
      for (const id of selected) if (id > 0 && !ids.includes(id)) ids.push(id);
      ids.sort((a, b) => Number(selected.includes(a)) - Number(selected.includes(b)));
      const national = selected.includes(0);
      const phase =
        still || !selected.length || now >= back + 850 ? 'quieto' : now < back ? 'ida' : 'regreso';
      if (el.dataset.fase !== phase) el.dataset.fase = phase;
      // Sin pulsos en reposo: la fibra conserva la selección.
      for (const id of selected) {
        if (!id) continue;
        ctx.beginPath();
        for (const ring of regiones[id - 1]) {
          ring.forEach(([u, v], j) => {
            if (j) ctx.lineTo(left + k * u, top + k * v);
            else ctx.moveTo(left + k * u, top + k * v);
          });
          ctx.closePath();
        }
        ctx.globalAlpha = 0.72;
        ctx.fillStyle = tinta;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = tinta;
        ctx.stroke();
      }
      ids.forEach((n, i) => {
        const [u, v] = capitals[n - 1],
          x = left + k * u,
          y = top + k * v;
        const active = selected.includes(n) || national;
        const f =
          (i - 4) * k * 42 +
          (active && selected.length > 1 ? (selected.indexOf(n) ? 1 : -1) * (stack ? 175 : 100) : 0);
        const bx = stack ? ax + f : ax + 75 * k,
          cx = stack ? x : x - 320 * k,
          by = stack ? ay - 135 * k : ay + f,
          cy = stack ? y + 230 * k : y + f;
        ctx.globalAlpha = active ? 1 : selected.length ? 0.14 : 0.49;
        ctx.lineWidth = active ? 2.3 : 0.8;
        ctx.strokeStyle = tinta;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.bezierCurveTo(bx, by, cx, cy, x, y);
        ctx.stroke();
        function light(X: number, Y: number, r: number) {
          ctx!.globalAlpha = 1;
          ctx!.fillStyle = tinta;
          ctx!.beginPath();
          ctx!.arc(X, Y, r, 0, 6.284);
          ctx!.fill();
          ctx!.fillStyle = papel;
          ctx!.beginPath();
          ctx!.arc(X, Y, r * 0.46, 0, 6.284);
          ctx!.fill();
        }
        light(x, y, active ? (stack ? 4 : 6) : 2.4);
        if (!active || phase === 'quieto') return;
        const progress = now < back ? min(1, max(0, (now - start) / 760)) : max(0, 1 - (now - back) / 850);
        ctx.shadowColor = '#1414e6';
        ctx.shadowBlur = active ? 12 : 5;
        for (let j = 12; j >= 0; j--) {
          const b = progress + (now < back ? -1 : 1) * j * 0.009;
          if (b < 0 || b > 1) continue;
          const m = 1 - b;
          const curve = (A: number, B: number, C: number, D: number) =>
            m * m * m * A + 3 * m * m * b * B + 3 * m * b * b * C + b * b * b * D;
          light(curve(ax, bx, cx, x), curve(ay, by, cy, y), (stack ? 6 : 8) * (1 - j / 14));
        }
        ctx.shadowBlur = 0;
      });
      ctx.globalAlpha = 1;
    }
    function frame(now: number) {
      if (now - last >= 32) {
        draw(now);
        last = now;
      }
      raf = requestAnimationFrame(frame);
    }
    function sync() {
      cancelAnimationFrame(raf);
      if (visible && !document.hidden) {
        draw(performance.now());
        if (!motion.matches) raf = requestAnimationFrame(frame);
      }
    }
    function size() {
      const b = box.getBoundingClientRect(),
        c = el.getBoundingClientRect(),
        a = form.getBoundingClientRect();
      const tono = getComputedStyle(el);
      [tinta, tenue, papel] = ['--estrella', '--tenue', '--negro'].map((v) => tono.getPropertyValue(v).trim());
      w = c.width;
      h = c.height;
      const scale = min(2, devicePixelRatio);
      el.width = w * scale;
      el.height = h * scale;
      ctx!.setTransform(scale, 0, 0, scale, 0, 0);
      k = min(b.width / 3000, b.height / 1980);
      left = b.left - c.left + (b.width - 2960 * k) / 2;
      top = b.top - c.top + (b.height - 1860 * k) / 2;
      stack = b.bottom <= a.top + 1;
      ax = a.right - c.left - (stack ? 29 : 0);
      ay = a.top - c.top + (stack ? 0 : a.height / 2);
      const next = k < 0.15 ? 24 : 16;
      if (step !== next) {
        step = next;
        dots = cloud(step);
      }
      sync();
    }
    function point(e: PointerEvent) {
      const c = el.getBoundingClientRect();
      px = e.clientX - c.left;
      py = e.clientY - c.top;
      tx = (px / w) * 2 - 1;
      force = 0.88;
    }
    function leave() {
      tx = 0;
    }
    refresh.current = size;
    const ro = new ResizeObserver(size);
    [host, box, form].forEach((x) => ro.observe(x));
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(box);
    host.addEventListener('pointermove', point, { passive: true });
    host.addEventListener('pointerdown', point, { passive: true });
    host.addEventListener('pointerleave', leave);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      refresh.current = () => {};
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
      host.removeEventListener('pointermove', point);
      host.removeEventListener('pointerdown', point);
      host.removeEventListener('pointerleave', leave);
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  return (
    <>
      <div
        ref={slot}
        className={s.map}
        role="img"
        data-estados={key}
        aria-label={`México en puntos. ${target.map((i) => names[i]).join(' y ')}. Cartografía: Natural Earth.`}
      />
      <canvas ref={canvas} aria-hidden="true" className={s.canvas} />
    </>
  );
}
