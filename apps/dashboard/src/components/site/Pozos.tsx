"use client";
import {useState} from 'react';

type Fila={asignacion:string;pozo:string;registro_csv:number;titulo_csv:number;petroleo_bls:string;condensado_bls:string;agua_bls:string;gas_asociado_mmpc:string;gas_no_asociado_mmpc:string};
type Data={filas:Fila[];total:number;siguiente:{pagina:number}|null;fuente:string;fuente_url:string;titulos_url:string;licencia:string;licencia_url:string;corte:string;aviso:string};
export function Pozos(){
 const [data,set]=useState<Data>();
 const [status,msg]=useState('');
 const [busy,wait]=useState(false);
 async function buscar(form:HTMLFormElement,page=1){
  const params=new URLSearchParams({pagina:String(page)});
  new FormData(form).forEach((v,k)=>{const text=String(v).trim().toUpperCase();if(text)params.set(k,text)});
  set(undefined);wait(true);msg('Consultando…');
  try{
   const res=await fetch('/datos/v1/pozos?'+params,{cache:'no-store'});
   if(!res.ok){msg(res.status===400?'Revisa el mes y la asignación.':'Fuente no disponible. Intenta de nuevo.');return}
   const d:Data=await res.json();set(d);msg(d.total?`${d.total} registros · Página ${page}`:'Sin coincidencias en esta selección.');
  }catch{msg('Fuente no disponible. Intenta de nuevo.')}finally{wait(false)}
 }
 const cls='w-full min-w-0 border bg-white p-2 text-black';
 return <details id="pozos" className="my-4 border-b py-3 break-words">
  <summary className="cursor-pointer font-bold">Consultar producción mensual por pozo →</summary>
  <p className="my-3">De enero a octubre de 2026. Elige el mes y, si la conoces, escribe la clave de asignación.</p>
  <form onSubmit={e=>{e.preventDefault();void buscar(e.currentTarget)}} onChange={()=>{set(undefined);msg('')}}>
   <fieldset disabled={busy} className="grid min-w-0 items-end gap-3 sm:grid-cols-3">
    <label>Mes<select className={cls} name="mes">{Array.from({length:10},(_,i)=>`2026-${String(i+1).padStart(2,'0')}`).map(m=><option key={m}>{m}</option>)}</select></label>
    <label>Asignación opcional<input className={cls} name="asignacion" maxLength={6} placeholder="A-0000"/></label>
    <button className="bg-black p-2 text-white">Ver producción</button>
   </fieldset>
   <p role="status" className="my-3">{status}</p>
   {data&&<><p><a className="underline" href={data.fuente_url}>{data.fuente}</a> · Corte: {data.corte} · <a href={data.licencia_url} className="underline">{data.licencia}</a> · <a className="underline" href={data.titulos_url}>Títulos de asignación (CSV)</a></p><p>{data.aviso}</p>
    <p className="my-3">Líquidos en barriles: petróleo / condensado / agua. Gas en millones de pies cúbicos: asociado / no asociado. Filas de los CSV: producción / título.</p>
    <table className="w-full text-left table-fixed [overflow-wrap:anywhere]"><thead><tr><th>Pozo y asignación</th><th>Líquidos</th><th>Gas</th><th>Filas</th></tr></thead>
     <tbody>{data.filas.map(x=><tr className="border-b" key={x.pozo}><td>{x.pozo} · {x.asignacion}</td><td>{x.petroleo_bls} / {x.condensado_bls} / {x.agua_bls}</td><td>{x.gas_asociado_mmpc} / {x.gas_no_asociado_mmpc}</td><td>{x.registro_csv} / {x.titulo_csv}</td></tr>)}</tbody></table>
    {data.siguiente&&<button type="button" className="my-2 underline" onClick={e=>void buscar(e.currentTarget.form!,data.siguiente!.pagina)}>Siguiente →</button>}</>}
  </form>
 </details>
}
