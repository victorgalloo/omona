"use client";
import {useState} from 'react';

type Page=number;
type Data={filas:{permiso:string;tramo:string;cargo:string;unidad:string;anio:string;tarifa:string;fila_csv:string}[];
 siguiente:Page|null;total:number;pagina:number;fuente:string;corte:string;url:string;licencia:string;licencia_url:string;nota:string};
export function Tarifas(){
 const [data,set]=useState<Data>();
 const [status,msg]=useState('');
 const [busy,wait]=useState(false);

 async function buscar(form:HTMLFormElement,next?:Page){
  const params=new URLSearchParams();
  new FormData(form).forEach((v,k)=>{if(v)params.set(k,String(v).trim())});
  if(next)params.set('pagina',String(next));
  set(undefined);wait(true);msg('Consultando…');
  try{
   const res=await fetch('/datos/v1/tarifas?'+params,{cache:'no-store'});
   if(!res.ok){msg(res.status===400?'Revisa el permiso o el año.':'Fuente no disponible. Intenta de nuevo.');return}
   const d:Data=await res.json();set(d);msg(d.total?`${d.total} tarifas · Página ${d.pagina}`:'Sin coincidencias en esta selección.');
  }catch{msg('Fuente no disponible. Intenta de nuevo.')}finally{wait(false)}
 }
 const cls='w-full min-w-0 border bg-white p-2 text-black';
 return <details id="tarifas" className="my-4 border-b py-3 break-words">
  <summary className="cursor-pointer font-bold">Consultar tarifas máximas de gas LP →</summary>
  <p className="my-3">Elige una serie de la Comisión Nacional de Energía. Puedes filtrar por permiso exacto y año. Las tarifas máximas no indican cuánto pagó cada empresa.</p>
  <form onChange={()=>{set(undefined);msg('')}} onSubmit={e=>{e.preventDefault();void buscar(e.currentTarget)}}>
   <fieldset disabled={busy} className="grid min-w-0 gap-3 md:grid-cols-4">
    <label className="min-w-0">Serie<select className={cls} name="recurso"><option value="historico">Histórica 2010–2023</option><option value="transporte">Transporte 2026</option><option value="almacenamiento">Almacenamiento 2026</option></select></label>
    <label className="min-w-0">Permiso<input className={cls} name="permiso" maxLength={32} /></label>
    <label className="min-w-0">Año<input className={cls} name="anio" inputMode="numeric" maxLength={4} /></label>

    <button className="bg-black p-2 text-white">Ver tarifas</button>
   </fieldset>
   <p role="status" className="my-3">{status}</p>
   {data&&<><p><a className="underline" href={data.url}>{data.fuente}</a> · Corte {data.corte} · <a className="underline" href={data.licencia_url}>{data.licencia}</a></p><p>{data.nota}</p>
    <ul>{data.filas.map(x=><li key={x.fila_csv} className="border-b py-2">{x.permiso} · {x.anio} · Tramo: {x.tramo} · {x.cargo}: <b>{x.tarifa} {x.unidad}</b> · Fila {x.fila_csv}</li>)}</ul>
    {data.siguiente&&<button type="button" className="my-2 underline" onClick={e=>void buscar(e.currentTarget.form!,data.siguiente!)}>Siguiente →</button>}</>}
  </form>
 </details>
}
