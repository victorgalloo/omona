"use client";
import {useState} from 'react';

type Fila={permiso:string;actividad:string;energia_gj:string;registro_csv:number};
type Data={filas:Fila[];total:number;siguiente:{pagina:number}|null;fuente:string;fuente_url:string;recurso_url:string;licencia:string;licencia_url:string;corte:string;aviso:string};
export function Gas(){
 const [data,set]=useState<Data>();
 const [status,msg]=useState('');
 const [busy,wait]=useState(false);
 async function buscar(form:HTMLFormElement,page=1){
  const params=new URLSearchParams();
  new FormData(form).forEach((v,k)=>{const text=String(v).trim().toUpperCase();if(text)params.set(k,text)});
  set(undefined);wait(true);msg('Consultando…');
  try{
   const res=await fetch('/datos/v1/gas?'+params,{cache:'no-store'});
   if(!res.ok){msg(res.status===400?'Revisa el mes y el permiso.':'Fuente no disponible. Intenta de nuevo.');return}
   const d:Data=await res.json();set(d);msg(d.total?`${d.total} registros · Página ${page}`:'Sin coincidencias en esta selección.');
  }catch{msg('Fuente no disponible. Intenta de nuevo.')}finally{wait(false)}
 }
 const cls='w-full min-w-0 border bg-white p-2 text-black';
 return <details id="gas" className="my-4 border-b py-3 break-words">
  <summary className="cursor-pointer font-bold">Consultar energía mensual por permiso de gas natural →</summary>
  <p className="my-3">De julio a septiembre de 2026. Elige el mes. Puedes filtrar por número de permiso.</p>
  <form onSubmit={e=>{e.preventDefault();void buscar(e.currentTarget)}} onChange={()=>{set(undefined);msg('')}}>
   <fieldset disabled={busy} className="grid min-w-0 items-end gap-3 sm:grid-cols-3">
    <label>Mes<select className={cls} name="mes">{Array.from({length:3},(_,i)=>`2026-${String(i+7).padStart(2,'0')}`).map(m=><option key={m}>{m}</option>)}</select></label>
    <label>Permiso opcional<input className={cls} name="permiso" maxLength={20} placeholder="G/…/TRA/…"/></label>
    <button className="bg-black p-2 text-white">Ver energía</button>
   </fieldset>
   <p role="status" className="my-3">{status}</p>
   {data&&<><p><a className="underline" href={data.fuente_url}>{data.fuente}</a> · Corte: {data.corte} · <a href={data.licencia_url} className="underline">{data.licencia}</a> · <a className="underline" href={data.recurso_url}>Registro original (CSV)</a></p><p>{data.aviso}</p>
    <table className="w-full text-left table-fixed [overflow-wrap:anywhere]"><thead><tr><th>Permiso</th><th>Actividad</th><th>Energía (GJ)</th><th>Fila CSV</th></tr></thead>
     <tbody>{data.filas.map(x=><tr className="border-b" key={x.permiso}><td>{x.permiso}</td><td>{x.actividad}</td><td>{x.energia_gj}</td><td>{x.registro_csv}</td></tr>)}</tbody></table>
    </>}
  </form>
 </details>
}