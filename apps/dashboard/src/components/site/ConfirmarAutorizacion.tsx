'use client';

/**
 * Página a la que lleva la liga del correo: muestra lo firmado, confirma UNA vez (POST, para que los lectores de
 * correo que abren ligas solos no confirmen por el cliente) y, si hace falta, comprueba el TXT o el archivo.
 */
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { API_AUTORIZACION } from './FormularioAutorizacion';
import { TC, TA, type LangAut } from './autorizacionTextos';

type Folio = {
  ok: boolean; motivo?: string; confirmada?: boolean; folio?: string; nombre?: string; empresa?: string; dominio?: string;
  sistemas?: { id: string; texto: string }[]; ventana?: { inicio: string; fin: string }; texto_version?: string; texto_sha256?: string;
  regla_dominio?: { nivel_requerido: string; motivo: string }; huella?: string; estado?: { probado: boolean };
  txt_nombre?: string; txt_valor?: string; archivo?: string;
};

import { Pausa } from './Pausa';

export function ConfirmarAutorizacion(props: Parameters<typeof ConfirmarAutorizacionActivo>[0]) {
  if (process.env.NEXT_PUBLIC_READ_ONLY === '1') return <Pausa lang={props.lang} />;
  return <ConfirmarAutorizacionActivo {...props} />;
}

function ConfirmarAutorizacionActivo({ lang }: { lang: LangAut }) {
  const t = TC[lang];
  const [q, setQ] = useState<{ f: string; t: string } | null>(null);
  const [d, setD] = useState<Folio | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ocupado, setOcupado] = useState<'' | 'confirmar' | 'comprobar'>('');
  const [aviso, setAviso] = useState<string | null>(null);
  const [recien, setRecien] = useState(false);

  async function leer(f: string, tok: string) {
    try {
      const r = await fetch(`${API_AUTORIZACION}/folio?f=${encodeURIComponent(f)}&t=${encodeURIComponent(tok)}`, { cache: 'no-store' });
      const j = (await r.json()) as Folio;
      if (!j.ok) setError(t.errores[j.motivo || 'red'] || t.errores.red);
      else setD(j);
    } catch {
      setError(t.errores.red);
    }
  }
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const f = p.get('folio') || '', tok = p.get('t') || '';
    if (!f || !tok) { setError(t.sinLiga); return; }
    setQ({ f, t: tok });
    leer(f, tok);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function post(ruta: '/confirmar' | '/comprobar') {
    if (!q) return null;
    const r = await fetch(`${API_AUTORIZACION}${ruta}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ folio: q.f, t: q.t }) });
    return (await r.json().catch(() => ({ ok: false, motivo: 'red' }))) as { ok: boolean; motivo?: string; probado?: boolean };
  }
  async function confirmar() {
    setOcupado('confirmar'); setError(null);
    try {
      const j = await post('/confirmar');
      if (j && !j.ok && j.motivo !== 'ya_confirmada') setError(t.errores[j.motivo || 'red'] || t.errores.red);
      else { setRecien(j?.ok === true); if (j?.motivo === 'ya_confirmada') setAviso(t.yaConfirmada); if (q) await leer(q.f, q.t); }
    } catch { setError(t.errores.red); }
    setOcupado('');
  }
  async function comprobar() {
    setOcupado('comprobar'); setAviso(null);
    try {
      const j = await post('/comprobar');
      if (j && j.ok) { setAviso(j.probado ? t.visto : t.noVisto); if (j.probado && q) await leer(q.f, q.t); }
      else setError(t.errores[j?.motivo || 'red'] || t.errores.red);
    } catch { setError(t.errores.red); }
    setOcupado('');
  }

  const fila = (k: string, v: React.ReactNode) => (
    <div className="grid gap-1 py-3 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-6">
      <dt className="mono-label pt-0.5 text-graphite">{k}</dt>
      <dd className="text-base leading-[1.5] text-charcoal [overflow-wrap:anywhere]">{v}</dd>
    </div>
  );
  const codigo = (s?: string) => <code className="font-mono text-base text-obsidian [overflow-wrap:anywhere]">{s}</code>;

  if (error && !d) {
    return (
      <div role="alert" className="ring-card px-5 py-6 text-body text-obsidian sm:px-6">
        <p>× {error}</p>
        <p className="mt-3"><Link href={TA[lang].path} className="liga">{t.firmar}</Link></p>
      </div>
    );
  }
  if (!d) return <p className="text-body text-charcoal" role="status">{t.cargando}</p>;

  return (
    <div className="grid gap-6" data-confirmada={d.confirmada ? 'si' : 'no'} data-probado={d.estado?.probado ? 'si' : 'no'}>
      <section className="ring-card px-5 py-5 sm:px-6">
        <h2 className="text-sub font-semibold text-obsidian">{t.resumen}</h2>
        <dl className="mt-3 divide-y divide-hair border-y border-hair">
          {fila('Folio', codigo(d.folio))}
          {fila(lang === 'es' ? 'Firma' : 'Signature', `${d.nombre} · ${d.empresa}`)}
          {fila(t.dominio, d.dominio)}
          {fila(t.ventana, `${d.ventana?.inicio} → ${d.ventana?.fin}`)}
          {fila(t.sistemas, <ul className="grid gap-1">{d.sistemas?.map((s) => <li key={s.id}><span className="font-mono">{s.id}</span> · {s.texto}</li>)}</ul>)}
          {fila(t.texto, <>{d.texto_version} · {codigo(d.texto_sha256)}</>)}
        </dl>
        {!d.confirmada && (
          <button type="button" onClick={confirmar} disabled={ocupado !== ''} className="btn-fill mt-5" data-accion="confirmar">
            {ocupado === 'confirmar' ? t.confirmando : t.boton}
          </button>
        )}
      </section>

      {d.confirmada && (
        <section className="ring-card px-5 py-5 sm:px-6" data-huella={d.huella}>
          <p className="text-body font-semibold text-obsidian">{recien ? t.confirmada : aviso === t.yaConfirmada ? t.yaConfirmada : t.confirmada}</p>
          <p className="mt-3 text-base text-charcoal">{t.huella}</p>
          <p className="mt-1">{codigo(d.huella)}</p>
          {d.estado?.probado ? (
            <p className="mt-4 text-base text-obsidian">✓ {t.probado}</p>
          ) : (
            <div className="mt-5 border-t border-hair pt-4">
              <p className="text-base text-obsidian">{t.faltaB}</p>
              <p className="mt-3 text-base text-charcoal">1. {t.txt}</p>
              <dl className="mt-1 divide-y divide-hair border-y border-hair">{fila(t.nombreL, codigo(d.txt_nombre))}{fila(t.valorL, codigo(d.txt_valor))}</dl>
              <p className="mt-3 text-base text-charcoal">2. {t.archivo}</p>
              <dl className="mt-1 divide-y divide-hair border-y border-hair">{fila(t.archivoL, codigo(d.archivo))}{fila(t.lineaL, codigo(d.txt_valor))}</dl>
              <button type="button" onClick={comprobar} disabled={ocupado !== ''} className="btn-ghost mt-4" data-accion="comprobar">
                {ocupado === 'comprobar' ? t.comprobando : t.comprobar}
              </button>
            </div>
          )}
          {aviso && aviso !== t.yaConfirmada && <p className="mt-3 border-l-2 border-obsidian pl-3 text-base text-obsidian" role="status">{aviso}</p>}
          <p className="mt-5 text-base text-charcoal">{t.sigue}</p>
        </section>
      )}
      {error && <p className="border-l-2 border-obsidian pl-3 text-base text-obsidian" role="alert">× {error}</p>}
    </div>
  );
}