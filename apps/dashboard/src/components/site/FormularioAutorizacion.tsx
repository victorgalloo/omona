'use client';

/**
 * Formulario de firma de /seguridad/autorizacion y /en/security/authorization.
 * Habla DIRECTO con el Worker omona-autorizacion (cuenta de Cloudflare de Omona): así el registro guarda la IP y el
 * navegador reales de quien firma. El Worker vuelve a validar todo; aquí solo se ayuda a llenar.
 * La casilla de aceptación va desmarcada de fábrica. `sitio` es la trampa de bots (oculta).
 */
import { useMemo, useState } from 'react';
import { SISTEMAS_AUTORIZABLES, CORREO_GRATIS, TEXTO_AUTORIZACION_SHA, VENTANA_MAX_DIAS } from '@/lib/autorizacionDatos';
import { TF, type LangAut } from './autorizacionTextos';

export const API_AUTORIZACION = process.env.NEXT_PUBLIC_AUTORIZACION_API || 'https://omona-autorizacion.victor-3aa.workers.dev';

const inputCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian placeholder:text-graphite';
const hoyMX = () => new Date(Date.now() - 6 * 3600 * 1000).toISOString().slice(0, 10);
const masDias = (iso: string, n: number) => new Date(Date.parse(iso + 'T12:00:00Z') + n * 86400000).toISOString().slice(0, 10);

// Misma regla que worker/regla.js → reglaDominio (solo para avisar antes de firmar; manda el Worker).
function nivel(correo: string, dominio: string, ids: string[]): 'a' | 'b' | null {
  const c = correo.toLowerCase().split('@')[1] || '';
  const d = dominio.toLowerCase().trim().replace(/^https?:\/\//, '').replace(/[/?#].*$/, '').replace(/^www\./, '');
  if (!c || !d || !ids.length) return null;
  const gratis = CORREO_GRATIS.includes(c);
  const delDominio = !gratis && (c === d || d.endsWith('.' + c));
  const activa = ids.some((id) => SISTEMAS_AUTORIZABLES.find((s) => s.id === id)?.activa);
  return delDominio && !activa ? 'a' : 'b';
}

import { Pausa } from './Pausa';

export function FormularioAutorizacion(props: Parameters<typeof FormularioAutorizacionActivo>[0]) {
  if (process.env.NEXT_PUBLIC_READ_ONLY === '1') return <Pausa lang={props.lang} solicitud />;
  return <FormularioAutorizacionActivo {...props} />;
}

function FormularioAutorizacionActivo({ lang }: { lang: LangAut }) {
  const t = TF[lang];
  const hoy = hoyMX();
  const [ids, setIds] = useState<string[]>([]);
  const [correo, setCorreo] = useState('');
  const [dominio, setDominio] = useState('');
  const [estado, setEstado] = useState<'listo' | 'enviando' | 'hecho'>('listo');
  const [error, setError] = useState<string | null>(null);
  const [hecho, setHecho] = useState<{ folio: string; correo: string; enviado: boolean; nivel: string } | null>(null);
  const pide = useMemo(() => nivel(correo, dominio, ids), [correo, dominio, ids]);
  const capaB = ids.some((id) => id.startsWith('B'));

  const toggle = (id: string) => setIds((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));

  async function firmar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const f = new FormData(e.currentTarget);
    const cuerpo = {
      idioma: lang,
      nombre: String(f.get('nombre') || ''),
      cargo: String(f.get('cargo') || ''),
      empresa: String(f.get('empresa') || ''),
      correo: String(f.get('correo') || ''),
      dominio: String(f.get('dominio') || ''),
      sistemas: ids,
      identificadores: String(f.get('identificadores') || ''),
      inicio: String(f.get('inicio') || ''),
      fin: String(f.get('fin') || ''),
      contacto: String(f.get('contacto') || ''),
      acepto: f.get('acepto') === 'si',
      texto_sha256: TEXTO_AUTORIZACION_SHA[lang],
      sitio: String(f.get('sitio') || ''),
    };
    if (!cuerpo.acepto) return setError(t.errores.casilla);
    if (!ids.length) return setError(t.errores.sistemas);
    setEstado('enviando');
    try {
      const r = await fetch(`${API_AUTORIZACION}/firmar`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(cuerpo) });
      const j = (await r.json().catch(() => ({}))) as { ok?: boolean; folio?: string | null; motivo?: string; correo_enviado?: boolean; nivel_requerido?: string; liga_prueba?: string };
      if (!r.ok || !j.ok) {
        setEstado('listo');
        return setError(t.errores[j.motivo || 'red'] || t.errores.red);
      }
      setHecho({ folio: j.folio || '—', correo: cuerpo.correo, enviado: j.correo_enviado !== false, nivel: j.nivel_requerido || '' });
      setEstado('hecho');
      if (j.liga_prueba) (window as unknown as { __ligaPrueba?: string }).__ligaPrueba = j.liga_prueba;
    } catch {
      setEstado('listo');
      setError(t.errores.red);
    }
  }

  if (estado === 'hecho' && hecho) {
    return (
      <div role="status" data-folio={hecho.folio} className="ring-card px-5 py-6 text-body leading-[1.5] text-obsidian sm:px-6">
        <p className="font-semibold">{hecho.enviado ? t.listo(hecho.correo, hecho.folio) : t.sinCorreo}</p>
        {hecho.nivel === 'b' && <p className="mt-2">{t.listoB}</p>}
      </div>
    );
  }

  const campo = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="block text-base font-semibold text-grafito">
      {label}
      <input name={name} required className={inputCls} {...props} />
    </label>
  );

  return (
    <form onSubmit={firmar} noValidate className="ring-card grid gap-5 px-5 py-6 sm:grid-cols-2 sm:px-6" data-formulario="autorizacion">
      {campo('nombre', t.nombre, { autoComplete: 'name', maxLength: 120, minLength: 5 })}
      {campo('cargo', t.cargo, { autoComplete: 'organization-title', maxLength: 80 })}
      {campo('empresa', t.empresa, { autoComplete: 'organization', maxLength: 120 })}
      {campo('correo', t.correo, { type: 'email', autoComplete: 'email', maxLength: 254, value: correo, onChange: (e) => setCorreo(e.target.value) })}
      <div className="sm:col-span-2">
        {campo('dominio', t.dominio, { placeholder: t.dominioPh, maxLength: 253, value: dominio, onChange: (e) => setDominio(e.target.value), autoCapitalize: 'none', spellCheck: false })}
      </div>

      <fieldset className="sm:col-span-2">
        <legend className="text-base font-semibold text-grafito">{t.sistemas}</legend>
        {(['A', 'B'] as const).map((capa) => (
          <div key={capa} className="mt-3">
            <p className="text-base font-semibold text-obsidian">{lang === 'es' ? `Capa ${capa}` : `Layer ${capa}`}</p>
            <ul className="mt-2 grid gap-2">
              {SISTEMAS_AUTORIZABLES.filter((s) => s.capa === capa).map((s) => (
                <li key={s.id}>
                  <label className="flex items-start gap-2.5 text-base leading-[1.45] text-charcoal">
                    <input type="checkbox" name="sistema" value={s.id} checked={ids.includes(s.id)} onChange={() => toggle(s.id)} className="mt-1 h-4 w-4 shrink-0 accent-obsidian" />
                    <span>
                      <span className="font-mono text-obsidian">{s.id}</span> · {s[lang]}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </fieldset>

      {capaB && (
        <label className="block text-base font-semibold text-grafito sm:col-span-2">
          {t.identificadores}
          <textarea name="identificadores" rows={3} maxLength={1000} required className={`${inputCls} py-3`} />
        </label>
      )}

      {campo('inicio', t.inicio, { type: 'date', defaultValue: hoy, min: hoy, max: masDias(hoy, 60) })}
      {campo('fin', t.fin, { type: 'date', defaultValue: masDias(hoy, 14), min: hoy, max: masDias(hoy, 60 + VENTANA_MAX_DIAS) })}
      <p className="-mt-3 text-base text-grafito sm:col-span-2">{t.ventanaNota}</p>
      <div className="sm:col-span-2">{campo('contacto', t.contacto, { maxLength: 200 })}</div>

      <input name="sitio" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {pide && (
        <p className="border-l-2 border-obsidian pl-3 text-base text-obsidian sm:col-span-2" data-pide={pide}>
          {pide === 'a' ? t.pideA : `${t.pideB}.`}
        </p>
      )}

      <label className="flex items-start gap-2.5 text-base leading-[1.45] text-obsidian sm:col-span-2">
        <input type="checkbox" name="acepto" value="si" className="mt-1 h-4 w-4 shrink-0 accent-obsidian" />
        <span className="font-semibold">{t.acepto}</span>
      </label>

      <div className="sm:col-span-2">
        <button type="submit" disabled={estado === 'enviando'} className="btn-fill">
          {estado === 'enviando' ? t.enviando : t.enviar}
        </button>
        {error && <p className="mt-3 border-l-2 border-obsidian pl-3 text-base text-obsidian" role="alert">× {error}</p>}
      </div>
    </form>
  );
}