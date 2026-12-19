"use client";
import {useState} from 'react';

type Data={filas:{usdot:string;estado:string}[]; total:number; siguiente:{pagina:number}|null;
 fuente:string;fuente_url:string;corte:string;corroboracion:string;licencia:string;licencia_url:string;aviso:string};
export function Usdot(){
 const [data,set]=useState<Data>();
 const [status,msg]=useState('');
 const [busy,wait]=useState(false);
 async function buscar(form:HTMLFormElement,page=1){
  const params=new URLSearchParams({pagina:String(page)});
  new FormData(form).forEach((v,k)=>{const text=String(v).trim().toUpperCase();if(text)params.set(k,text)});
  set(undefined);wait(true);msg('Consultando…');
  try{
   const res=await fetch('/datos/v1/usdot?'+params,{cache:'no-store'});
   if(!res.ok){msg(res.status===400?'Revisa el número USDOT o el código de estado.':'Fuente no disponible. Intenta de nuevo.');return}
   const d:Data=await res.json();set(d);msg(d.total?`${d.total} registros · Página ${page}`:'Sin coincidencias en esta selección.');
  }catch{msg('Fuente no disponible. Intenta de nuevo.')}finally{wait(false)}
 }
 const cls='w-full min-w-0 border bg-white p-2 text-black';
 return <details id="usdot" className="my-4 border-b py-3 break-words">
  <summary className="cursor-pointer font-bold">Consultar registros USDOT de transportistas en México →</summary>
  <p className="my-3">Busca por número USDOT, por código estatal de la FMCSA o deja ambos campos vacíos para recorrer el censo histórico seleccionado.</p>
  <form onChange={()=>{set(undefined);msg('')}} onSubmit={e=>{e.preventDefault();void buscar(e.currentTarget)}}>
   <fieldset disabled={busy} className="grid min-w-0 gap-3 md:grid-cols-3">
    <label>Número USDOT<input className={cls} inputMode="numeric" name="usdot" maxLength={9}/></label>
    <label>Estado (código FMCSA)<input className={cls} name="estado" maxLength={3}/></label>
    <button className="bg-black p-2 text-white">Consultar USDOT</button>
   </fieldset>
   <p role="status" className="my-3">{status}</p>
   {data&&<><p><a className="underline" href={data.fuente_url}>{data.fuente}</a> · Corte: {data.corte} · Corroboración: {data.corroboracion} · <a className="underline" href={data.licencia_url}>{data.licencia}</a></p><p>{data.aviso}</p>
    <table className="w-full text-left"><thead><tr><th>USDOT</th><th>Estado FMCSA</th></tr></thead>
     <tbody>{data.filas.map(x=><tr className="border-b" key={x.usdot}><td>{x.usdot}</td><td>{x.estado}</td></tr>)}</tbody></table>
    {data.siguiente&&<button type="button" className="my-2 underline" onClick={e=>void buscar(e.currentTarget.form!,data.siguiente!.pagina)}>Siguiente →</button>}</>}
  </form>
 </details>
}
