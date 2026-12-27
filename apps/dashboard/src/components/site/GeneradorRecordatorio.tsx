'use client';

import { useState } from 'react';
import { ORDENES, codificacionSms, ordenIdiomas, sinAcentosSms, type Idioma, type Orden } from '@/lib/buzon';
import {
  CANALES,
  GIROS,
  MOMENTOS,
  armarMensaje,
  waLink,
  type Canal,
  type DatosRecordatorio,
  type Giro,
  type Momento,
} from '@/lib/recordatorio';

/**
 * Generador de mensaje de confirmación y recordatorio de cita. 0 llamadas a IA, cero fetch:
 * todo se arma con las plantillas fijas de lib/recordatorio.ts y se recalcula al escribir.
 */

const TXT = {
  es: {
    negocio: 'Nombre del negocio',
    negocioPh: 'Clínica Dental Sonrisa',
    vacio: '[Nombre del negocio]',
    giro: 'Tipo de negocio',
    momento: 'Qué mensaje',
    canal: 'Por dónde lo mandas',
    orden: 'Idiomas',
    cliente: 'Nombre del cliente (opcional)',
    clientePh: 'Ana',
    fecha: 'Fecha',
    fechaEs: 'Fecha en español',
    fechaEn: 'Fecha en inglés (opcional)',
    fechaPh: 'martes 12 de enero',
    fechaEnPh: 'Tuesday, Jan 12',
    fechaAyuda: 'Si la dejas vacía, el mensaje dice «mañana» u «hoy».',
    hora: 'Hora',
    horaPh: '10:00',
    direccion: 'Dirección (opcional)',
    direccionPh: '100 Main St, Houston, TX',
    telefono: 'Teléfono del negocio (opcional)',
    telefonoPh: '713-555-0100',
    horas: 'Horas de aviso para cancelar',
    cuota: 'Cuota si no llega ni avisa (opcional)',
    cuotaPh: '$25',
    waCliente: 'WhatsApp del cliente, con código de país (opcional)',
    waClientePh: '+1 713 555 0100',
    lang: { es: 'Español', en: 'English' } as Record<Idioma, string>,
    juntos: 'Los dos idiomas en un mensaje',
    asunto: 'Asunto',
    cuerpo: 'Texto del correo',
    cuentaSms: (c: number, n: number) => (n === 1 ? `Solo si usas un programa que manda mensajes: son ${c} letras y espacios, y cuenta como ${n} mensaje.` : `Solo si usas un programa que manda mensajes: son ${c} letras y espacios, y ese programa te cobra ${n} mensajes.`),
    culpables: 'Lo que lo hace costar más:',
    sinAcentos: 'Ver versión sin los acentos que cuestan más',
    ocultar: 'Ocultar esta versión',
    sinAcentosH: 'Sin los acentos que cuestan más. La é y la ñ se quedan porque no encarecen.',
    copiar: 'Copiar',
    copiado: 'Copiado',
    abrirWa: 'Abrir en WhatsApp',
    resultado: 'Tu mensaje',
    privado: 'La página no manda nada: tú mandas el mensaje y a ti te contestan. Lo que escribes aquí no se guarda ni nos llega. STOP quiere decir «ya no me escribas»: si te lo contestan, no le escribas más. Por WhatsApp y correo, el mensaje sale sin esa línea.',
  },
  en: {
    negocio: 'Business name',
    negocioPh: 'Sonrisa Dental Clinic',
    vacio: '[Business name]',
    giro: 'Type of business',
    momento: 'Which message',
    canal: 'How you send it',
    orden: 'Languages',
    cliente: 'Client name (optional)',
    clientePh: 'Ana',
    fecha: 'Date',
    fechaEs: 'Date in Spanish',
    fechaEn: 'Date in English (optional)',
    fechaPh: 'Tuesday, Jan 12',
    fechaEnPh: 'Tuesday, Jan 12',
    fechaAyuda: 'Leave it empty and the message says “tomorrow” or “today”.',
    hora: 'Time',
    horaPh: '10:00 AM',
    direccion: 'Address (optional)',
    direccionPh: '100 Main St, Houston, TX',
    telefono: 'Business phone (optional)',
    telefonoPh: '713-555-0100',
    horas: 'Hours of notice to cancel',
    cuota: 'No-show fee (optional)',
    cuotaPh: '$25',
    waCliente: 'Client’s WhatsApp, with country code (optional)',
    waClientePh: '+1 713 555 0100',
    lang: { es: 'Español', en: 'English' } as Record<Idioma, string>,
    juntos: 'Both languages in one message',
    asunto: 'Subject',
    cuerpo: 'Email body',
    cuentaSms: (c: number, n: number) => (n === 1 ? `If you use a texting program: ${c} characters, billed as ${n} text.` : `If you use a texting program: ${c} characters, billed as ${n} texts.`),
    culpables: 'What makes it cost more:',
    sinAcentos: 'See the version without the accents that cost more',
    ocultar: 'Hide this version',
    sinAcentosH: 'Without á, í, ó, ú. The é and ñ stay because they don’t cost more.',
    copiar: 'Copy',
    copiado: 'Copied',
    abrirWa: 'Open in WhatsApp',
    resultado: 'Your message',
    privado: 'This page doesn’t send anything: you send the message, and replies come to you. What you type here isn’t saved or sent to us. STOP means “don’t text me anymore.” If a client replies STOP, don’t message them again. WhatsApp and email messages leave that line out.',
  },
};

type Lang = 'es' | 'en';

const inCls = 'campo mt-1.5 w-full px-4 font-normal text-obsidian';
const lblCls = 'block text-base font-semibold text-grafito';
const ligaBtn = 'liga text-base';

function BotonCopiar({ texto, lang }: { texto: string; lang: Lang }) {
  const t = TXT[lang];
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard
          .writeText(texto)
          .then(() => {
            setOk(true);
            setTimeout(() => setOk(false), 1500);
          })
          .catch(() => {});
      }}
      className={ligaBtn}
    >
      {ok ? t.copiado : t.copiar}
    </button>
  );
}

function ContadorSms({ texto, lang }: { texto: string; lang: Lang }) {
  const t = TXT[lang];
  const c = codificacionSms(texto);
  return (
    <p className="mt-2 text-base tabular-nums text-graphite">
      {t.cuentaSms(c.caracteres, c.segmentos)}
      {c.codificacion === 'UCS-2' && (
        <span className="block text-base text-charcoal">
          {t.culpables}{' '}
          {c.culpables.map((x) => (
            <code key={x} className="mr-1.5 inline-block rounded-full border border-hair bg-white px-2 font-sans text-obsidian">
              {x === '\n' ? '↵' : x}
            </code>
          ))}
        </span>
      )}
    </p>
  );
}

function Bloque({
  titulo,
  texto,
  asunto,
  canal,
  waTel,
  lang,
  idioma,
}: {
  titulo: string;
  texto: string;
  asunto?: string;
  canal: Canal;
  waTel: string;
  lang: Lang;
  idioma?: Idioma;
}) {
  const t = TXT[lang];
  const [ver, setVer] = useState(false);
  const sms = canal === 'sms';
  const c = codificacionSms(texto);
  const barato = sinAcentosSms(texto);
  const langAttr = idioma ? (idioma === 'es' ? 'es-US' : 'en-US') : undefined;
  return (
    <div className="py-4">
      <p className="mono-label text-graphite">{titulo}</p>
      {asunto && (
        <div className="mt-3">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-base text-stone">{t.asunto}</p>
            <BotonCopiar texto={asunto} lang={lang} />
          </div>
          <p lang={langAttr} className="mt-1 text-body font-semibold leading-[1.5] text-obsidian">
            {asunto}
          </p>
        </div>
      )}
      <div className={`flex items-baseline justify-between gap-4 ${asunto ? 'mt-4' : 'mt-2'}`}>
        <p className="text-base text-stone">{asunto ? t.cuerpo : ''}</p>
        <BotonCopiar texto={texto} lang={lang} />
      </div>
      <p lang={langAttr} className="mt-1 whitespace-pre-line text-body leading-[1.5] text-obsidian">
        {texto}
      </p>
      {sms && <ContadorSms texto={texto} lang={lang} />}
      {canal === 'whatsapp' && (
        <p className="mt-3">
          <a href={waLink(texto, waTel)} target="_blank" rel="noopener noreferrer" className={ligaBtn}>
            {t.abrirWa} →
          </a>
        </p>
      )}
      {sms && c.codificacion === 'UCS-2' && barato !== texto && (
        <div className="mt-3">
          <button type="button" onClick={() => setVer((v) => !v)} className={ligaBtn} aria-expanded={ver}>
            {ver ? t.ocultar : t.sinAcentos}
          </button>
          {ver && (
            <div className="mt-3 border-l border-hair pl-4">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-base text-stone">{t.sinAcentosH}</p>
                <BotonCopiar texto={barato} lang={lang} />
              </div>
              <p lang={langAttr} className="mt-1.5 whitespace-pre-line text-body leading-[1.5] text-obsidian">
                {barato}
              </p>
              <ContadorSms texto={barato} lang={lang} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function GeneradorRecordatorio({ lang }: { lang: Lang }) {
  const t = TXT[lang];
  const es = lang === 'es';
  const [negocio, setNegocio] = useState('');
  const [giro, setGiro] = useState<Giro>('general');
  const [momento, setMomento] = useState<Momento>('dia-antes');
  const [canal, setCanal] = useState<Canal>('sms');
  const [orden, setOrden] = useState<Orden>(es ? 'es' : 'en');
  const [cliente, setCliente] = useState('');
  const [fecha, setFecha] = useState('');
  const [fechaEn, setFechaEn] = useState('');
  const [hora, setHora] = useState('');
  const [direccion, setDireccion] = useState('');
  const [telefono, setTelefono] = useState('');
  const [horasAviso, setHorasAviso] = useState('24');
  const [cuota, setCuota] = useState('');
  const [waTel, setWaTel] = useState('');

  const idiomas = ordenIdiomas(orden);
  const dos = idiomas.length === 2;
  // En la página en inglés con un solo idioma, el campo de fecha único es el de esa lengua.
  const soloEn = idiomas.length === 1 && idiomas[0] === 'en';
  const politica = momento === 'politica';

  const d: DatosRecordatorio = {
    negocio: negocio.trim() || t.vacio,
    giro,
    momento,
    canal,
    orden,
    cliente,
    fecha: soloEn ? '' : fecha,
    fechaEn: soloEn ? fecha : fechaEn,
    hora,
    direccion,
    telefono,
    horasAviso: Number(horasAviso) || 24,
    cuota,
  };
  const m = armarMensaje(d);
  const lista: { titulo: string; texto: string; asunto?: string; idioma?: Idioma }[] = idiomas.map((l) => ({
    titulo: t.lang[l],
    texto: m[l] ?? '',
    asunto: l === 'es' ? m.asuntoEs : m.asuntoEn,
    idioma: l,
  }));
  if (dos && m.bilingue)
    lista.push({
      titulo: t.juntos,
      texto: m.bilingue,
      asunto: canal === 'correo' ? idiomas.map((l) => (l === 'es' ? m.asuntoEs : m.asuntoEn)).join(' / ') : undefined,
    });

  return (
    <div>
      <form onSubmit={(e) => e.preventDefault()} className="ring-card grid gap-4 px-5 py-6 sm:grid-cols-2 sm:px-6">
        <label className={`${lblCls} sm:col-span-2`}>
          {t.negocio}
          <input
            type="text"
            maxLength={60}
            value={negocio}
            onChange={(e) => setNegocio(e.target.value)}
            placeholder={t.negocioPh}
            autoComplete="organization"
            className={inCls}
          />
        </label>
        <label className={lblCls}>
          {t.giro}
          <select value={giro} onChange={(e) => setGiro(e.target.value as Giro)} className={inCls}>
            {GIROS.map((g) => (
              <option key={g.id} value={g.id}>
                {es ? g.es : g.en}
              </option>
            ))}
          </select>
        </label>
        <label className={lblCls}>
          {t.momento}
          <select value={momento} onChange={(e) => setMomento(e.target.value as Momento)} className={inCls}>
            {MOMENTOS.map((x) => (
              <option key={x.id} value={x.id}>
                {es ? x.es : x.en}
              </option>
            ))}
          </select>
        </label>
        <label className={lblCls}>
          {t.canal}
          <select value={canal} onChange={(e) => setCanal(e.target.value as Canal)} className={inCls}>
            {CANALES.map((x) => (
              <option key={x.id} value={x.id}>
                {es ? x.es : x.en}
              </option>
            ))}
          </select>
        </label>
        <label className={lblCls}>
          {t.orden}
          <select value={orden} onChange={(e) => setOrden(e.target.value as Orden)} className={inCls}>
            {ORDENES.map((o) => (
              <option key={o.id} value={o.id}>
                {es ? o.es : o.en}
              </option>
            ))}
          </select>
        </label>
        <label className={lblCls}>
          {t.cliente}
          <input type="text" maxLength={40} value={cliente} onChange={(e) => setCliente(e.target.value)} placeholder={t.clientePh} className={inCls} />
        </label>
        {!politica && (
          <>
            <label className={lblCls}>
              {dos ? t.fechaEs : t.fecha}
              <input
                type="text"
                maxLength={40}
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                placeholder={dos ? TXT.es.fechaPh : t.fechaPh}
                className={inCls}
                aria-describedby="fecha-ayuda"
              />
              <span id="fecha-ayuda" className="mt-1 block text-base font-normal text-stone">
                {t.fechaAyuda}
              </span>
            </label>
            {dos && (
              <label className={lblCls}>
                {t.fechaEn}
                <input type="text" maxLength={40} value={fechaEn} onChange={(e) => setFechaEn(e.target.value)} placeholder={t.fechaEnPh} className={inCls} />
              </label>
            )}
            <label className={lblCls}>
              {t.hora}
              <input type="text" maxLength={20} value={hora} onChange={(e) => setHora(e.target.value)} placeholder={t.horaPh} className={inCls} />
            </label>
            <label className={lblCls}>
              {t.direccion}
              <input type="text" maxLength={80} value={direccion} onChange={(e) => setDireccion(e.target.value)} placeholder={t.direccionPh} className={inCls} />
            </label>
          </>
        )}
        <label className={lblCls}>
          {t.telefono}
          <input type="tel" maxLength={25} value={telefono} onChange={(e) => setTelefono(e.target.value)} placeholder={t.telefonoPh} className={inCls} />
        </label>
        {politica && (
          <>
            <label className={lblCls}>
              {t.horas}
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={168}
                value={horasAviso}
                onChange={(e) => setHorasAviso(e.target.value)}
                className={inCls}
              />
            </label>
            <label className={lblCls}>
              {t.cuota}
              <input type="text" maxLength={12} value={cuota} onChange={(e) => setCuota(e.target.value)} placeholder={t.cuotaPh} className={inCls} />
            </label>
          </>
        )}
        {canal === 'whatsapp' && (
          <label className={lblCls}>
            {t.waCliente}
            <input type="tel" maxLength={25} value={waTel} onChange={(e) => setWaTel(e.target.value)} placeholder={t.waClientePh} className={inCls} />
          </label>
        )}
      </form>

      <div aria-live="polite" className="mt-8">
        <h2 className="text-sub font-semibold text-obsidian">{t.resultado}</h2>
        <div className="mt-4 divide-y divide-hair border-y border-hair">
          {lista.map((x) => (
            <Bloque key={x.titulo} titulo={x.titulo} texto={x.texto} asunto={x.asunto} canal={canal} waTel={waTel} lang={lang} idioma={x.idioma} />
          ))}
        </div>
        <p className="mt-4 text-base text-stone">{t.privado}</p>
      </div>
    </div>
  );
}
