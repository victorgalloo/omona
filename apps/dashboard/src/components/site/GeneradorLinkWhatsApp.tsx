'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { ligaWa, numeroWa } from '@/lib/kitWhatsapp';
import type { Lang } from '@/components/site/kitWhatsAppTextos';

/**
 * Producto p-004 · herramienta gratis: link de WhatsApp (wa.me) con mensaje ya escrito y su código QR
 * (0 tokens, sin servidor: el número y el mensaje no salen del navegador). QR con el paquete `qrcode`
 * (corrección M, margen 4): dibujado como SVG en la página y descargable en PNG de 1024 px y en SVG.
 * Al crear el primer link de la carga manda un «uso» a /api/interes (sin datos); ?prueba=1 no lo manda.
 */

const PRODUCTO = 'p-004';

const TXT = {
  es: {
    pais: 'País del número',
    paises: [
      ['1', 'EE. UU. (+1)'],
      ['52', 'México (+52)'],
      ['', 'Ya trae código de país'],
    ],
    numero: 'Número de WhatsApp del negocio',
    numeroPh: '713 555 0147',
    mensaje: 'Mensaje que llega escrito (puede quedar vacío)',
    mensajeIni: 'Hola, vi su página y quiero un precio.',
    crear: 'Crear mi link',
    error: 'Revisa el número: en EE. UU. y en México son 10 dígitos.',
    resH: 'Tu link de WhatsApp',
    copiar: 'Copiar',
    copiado: 'Copiado',
    probar: 'Probar mi link',
    qrAlt: 'Código QR de tu link de WhatsApp',
    png: 'Descargar QR (imagen PNG)',
    svg: 'Descargar QR (SVG, para imprenta)',
    kit: 'Esto lo haces tú en un minuto. El kit te deja todo lo demás listo: perfil, catálogo, 15 respuestas rápidas, QR para tu camioneta y el botón de tu página. ',
    kitLiga: 'Pedir mi kit',
  },
  en: {
    pais: 'Country of the number',
    paises: [
      ['1', 'US (+1)'],
      ['52', 'Mexico (+52)'],
      ['', 'Already has the country code'],
    ],
    numero: 'Business WhatsApp number',
    numeroPh: '713 555 0147',
    mensaje: 'Message that arrives already written (can be left empty)',
    mensajeIni: 'Hi, I saw your page and would like a price.',
    crear: 'Create my link',
    error: 'Check the number: US and Mexico numbers have 10 digits.',
    resH: 'Your WhatsApp link',
    copiar: 'Copy',
    copiado: 'Copied',
    probar: 'Test my link',
    qrAlt: 'QR code for your WhatsApp link',
    png: 'Download QR (PNG image)',
    svg: 'Download QR (SVG, for print)',
    kit: 'You can do this in a minute. The kit gets everything else ready: profile, catalog, 15 quick replies, QR codes for your truck and the button for your website. ',
    kitLiga: 'Get my kit',
  },
};

const OPC = { errorCorrectionLevel: 'M' as const, margin: 4 };
const selCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian';
const inCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian placeholder:text-graphite';
const lblCls = 'block text-base font-semibold text-grafito';

function bajar(href: string, nombre: string) {
  const a = document.createElement('a');
  a.href = href;
  a.download = nombre;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/** El QR como <svg> de React: un cuadro por módulo oscuro, con el margen de 4 módulos alrededor. */
function QrSvg({ link, titulo }: { link: string; titulo: string }) {
  const { n, d } = useMemo(() => {
    const m = QRCode.create(link, { errorCorrectionLevel: OPC.errorCorrectionLevel }).modules;
    let p = '';
    for (let r = 0; r < m.size; r++) {
      for (let c = 0; c < m.size; c++) if (m.get(r, c)) p += `M${c + OPC.margin} ${r + OPC.margin}h1v1h-1z`;
    }
    return { n: m.size + OPC.margin * 2, d: p };
  }, [link]);
  return (
    <svg viewBox={`0 0 ${n} ${n}`} width={240} height={240} role="img" aria-label={titulo} shapeRendering="crispEdges" className="block h-[240px] w-[240px]">
      <rect width={n} height={n} fill="#ffffff" />
      <path d={d} fill="#000000" />
    </svg>
  );
}

export function GeneradorLinkWhatsApp({ lang, ruta }: { lang: Lang; ruta: string }) {
  const t = TXT[lang];
  const [link, setLink] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [ok, setOk] = useState(false);
  const usoEnviado = useRef(false);
  const resultado = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (link && resultado.current) resultado.current.focus();
  }, [link]);

  function crear(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const num = numeroWa(String(f.get('numero') || ''), String(f.get('pais') ?? ''));
    if (!num) {
      setError(true);
      setLink(null);
      return;
    }
    setError(false);
    setOk(false);
    setLink(ligaWa(num, String(f.get('mensaje') || '').slice(0, 500)));
    if (!usoEnviado.current && !new URLSearchParams(window.location.search).has('prueba')) {
      usoEnviado.current = true;
      fetch('/api/interes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tipo: 'uso', producto: PRODUCTO, ruta }),
      }).catch(() => {});
    }
  }

  async function png() {
    if (!link) return;
    bajar(await QRCode.toDataURL(link, { ...OPC, width: 1024 }), 'whatsapp-qr.png');
  }

  async function svg() {
    if (!link) return;
    const texto = await QRCode.toString(link, { type: 'svg', ...OPC });
    const url = URL.createObjectURL(new Blob([texto], { type: 'image/svg+xml' }));
    bajar(url, 'whatsapp-qr.svg');
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <>
      <form onSubmit={crear} className="ring-card grid gap-4 px-5 py-6 sm:grid-cols-2 sm:px-6" data-generador="wa" noValidate>
        <label className={lblCls}>
          {t.pais}
          <select name="pais" defaultValue="1" className={selCls}>
            {t.paises.map(([v, l]) => (
              <option key={l} value={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <label className={lblCls}>
          {t.numero}
          <input
            name="numero"
            inputMode="tel"
            maxLength={24}
            placeholder={t.numeroPh}
            className={inCls}
            autoComplete="tel"
            aria-invalid={error || undefined}
            aria-describedby={error ? 'wa-error' : undefined}
            onInput={() => error && setError(false)}
          />
        </label>
        <label className={`${lblCls} sm:col-span-2`}>
          {t.mensaje}
          <textarea name="mensaje" rows={3} maxLength={500} defaultValue={t.mensajeIni} className={`${inCls} py-3`} />
        </label>
        {error && (
          <p id="wa-error" role="alert" className="text-base font-semibold text-obsidian sm:col-span-2">
            {t.error}
          </p>
        )}
        <div className="sm:col-span-2">
          <button type="submit" className="btn-fill">
            {t.crear}
          </button>
        </div>
      </form>

      {link && (
        <div ref={resultado} tabIndex={-1} aria-live="polite" className="mt-8" data-resultado="wa">
          <h3 className="text-sub font-semibold text-obsidian">{t.resH}</h3>
          <div className="mt-4 grid gap-x-8 gap-y-6 border-y border-hair py-4 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <code data-link className="block font-mono text-base leading-[1.5] text-obsidian [overflow-wrap:anywhere]">
                {link}
              </code>
              <p className="mt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => {
                    navigator.clipboard?.writeText(link).then(
                      () => {
                        setOk(true);
                        setTimeout(() => setOk(false), 1800);
                      },
                      () => {},
                    );
                  }}
                >
                  {ok ? t.copiado : t.copiar}
                </button>
                <a href={link} target="_blank" rel="noopener" className="liga text-base">
                  {t.probar} ↗
                </a>
              </p>
              <p className="mt-4 flex flex-wrap gap-2.5">
                <button type="button" className="btn-ghost" onClick={() => void png()}>
                  {t.png}
                </button>
                <button type="button" className="btn-ghost" onClick={() => void svg()}>
                  {t.svg}
                </button>
              </p>
            </div>
            <div data-qr className="w-fit">
              <QrSvg link={link} titulo={t.qrAlt} />
            </div>
          </div>
          <p className="mt-4 max-w-[72ch] text-body leading-[1.5] text-charcoal">
            {t.kit}
            <a href="#pedir" className="liga">
              {t.kitLiga} ↓
            </a>
          </p>
        </div>
      )}
    </>
  );
}
