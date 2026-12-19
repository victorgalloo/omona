"use client";
import { useState, type FormEvent } from 'react';

type Apoyo = { rfc: string; programa: string; fecha_entrega: string; monto: string };
type Datos = { filas: Apoyo[]; fuente: string; corte: string; licencia: string; url: string; licencia_url: string; nota: string };

export function Estimulos() {
  const [datos, mostrar] = useState<Datos>();
  const [estado, avisar] = useState('');
  const ocupado = estado === 'Consultando…';
  async function consultar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const rfc = String(new FormData(e.currentTarget).get('rfc') || '').trim().toUpperCase();
    mostrar(undefined);
    if (rfc && !/^[A-ZÑ&]{3}[0-9]{6}[A-Z0-9]{3}$/.test(rfc)) return avisar('Usa un RFC empresarial de 12 caracteres.');
    avisar('Consultando…');
    try {
      const res = await fetch('/datos/v1/estimulos' + (rfc ? '?' + new URLSearchParams({ rfc }) : ''), { cache: 'no-store' });
      if (res.status === 400) return avisar('Revisa el RFC empresarial.');
      if (!res.ok) throw Error();
      const d: Datos = await res.json();
      mostrar(d);
      avisar(d.filas.length ? `Apoyos encontrados: ${d.filas.length}` : 'Sin coincidencias en esta selección.');
    } catch { avisar('Fuente no disponible. Vuelve a intentarlo.'); }
  }
  return <details id="estimulos" className="my-4 border-b py-3 break-words">
    <summary className="cursor-pointer font-bold">Consultar estímulos económicos de Puebla en 2020 →</summary>
    <form onSubmit={consultar} className="my-4 flex flex-wrap items-end gap-3">
      <label>RFC empresarial exacto (opcional)
        <input className="block w-full border p-2" name="rfc" autoComplete="off" disabled={ocupado} onChange={() => { mostrar(undefined); avisar(''); }} />
      </label>
      <button disabled={ocupado} className="bg-black p-2 text-white">Ver apoyos</button>
    </form>
    <p role="status">{estado}</p>
    {datos && <>
      <p className="my-3"><a className="liga" href={datos.url}>{datos.fuente}</a> · Corte {datos.corte} · <a className="liga" href={datos.licencia_url}>{datos.licencia}</a>. {datos.nota}</p>
      <ul>{datos.filas.map(f => <li className="border-t py-2" key={f.rfc}>{f.rfc} · {f.programa} · Entrega {f.fecha_entrega} · Monto {f.monto}</li>)}</ul>
    </>}
  </details>;
}
