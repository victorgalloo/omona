"use client";
import {useState} from 'react';

type Datos={filas:{rfc:string;contrato:string;firma?:string;fecha?:string;ocid?:string}[];fuente:string;url:string;corte:string;nota:string;licencia:string;licencia_url:string;siguiente:number|null;total:number};
export function Contratos(){
 const [sinOCID,cambiar]=useState(false);
 const [data,set]=useState<Datos>();
 const [mensaje,msg]=useState('');
 const [busy,wait]=useState(false);
 async function consultar(form:HTMLFormElement,pagina=1){
  const params=new URLSearchParams({pagina:String(pagina)});
  new FormData(form).forEach((v,k)=>{if(v)params.set(k,String(v).trim())});
  set(undefined);wait(true);msg('Consultando…');
  try{
   const res=await fetch('/datos/v1/contratos?'+params,{cache:'no-store'});
   if(!res.ok){msg(res.status===400?'Revisa el formato de los filtros.':'Fuente no disponible. Intenta de nuevo.');return}
   const d:Datos=await res.json();set(d);msg(`${d.total} contratos en esta selección. Página ${pagina}.`);
  }catch{msg('No se pudo consultar. Intenta de nuevo.')}finally{wait(false)}
 }
 return <details id="contratos" className="my-4 border-y py-3">
  <summary className="cursor-pointer font-bold">Contratos de gobierno de años pasados: Guadalajara, Nuevo León, Puebla y CDMX →</summary>
  <p className="my-3">Elige una fuente. Puedes dejar los filtros vacíos o buscar por claves exactas. No ingreses datos personales.</p>
  <form onChange={()=>{set(undefined);msg('')}} onSubmit={e=>{e.preventDefault();void consultar(e.currentTarget)}}>
   <fieldset disabled={busy} className="flex min-w-0 flex-wrap items-end gap-3">
    <label className="min-w-0">Fuente<select name="fuente" onChange={e=>cambiar(['pad','pli','cov'].includes(e.target.value))} className="block max-w-full border p-2"><option value="gdl">Guadalajara · 2023–2025</option><option value="nl">Movilidad NL · 2016–2023</option><option value="pad">Puebla · Adjudicación directa</option><option value="pli">Puebla · Licitación e invitación</option><option value="cov">CDMX · COVID-19 · 2020</option></select></label>
    {(sinOCID?['rfc','contrato']:['rfc','contrato','ocid']).map(k=><label key={k} className="min-w-0">{k==='rfc'?'RFC de persona moral':k==='ocid'?'Proceso (OCID)':'Número de contrato'}<input className="block w-full border p-2" name={k} maxLength={k==='rfc'?12:80}/></label>)}
    <button className="btn-fill">Ver contratos</button>
   </fieldset>
   <p role="status" className="my-3">{mensaje}</p>
   {data&&<><p><a className="underline" href={data.url}>{data.fuente}</a> · Consulta {data.corte} · <a className="underline" href={data.licencia_url}>{data.licencia}</a>. {data.nota}</p>
    <ul>{data.filas.map(f=><li className="border-b py-2 [overflow-wrap:anywhere]" key={f.contrato}>{f.contrato} · RFC {f.rfc} · {f.fecha?`${data.licencia==='CC BY 4.0'?'Adjudicación':'Fecha del contrato'} ${f.fecha}`:`Firma ${f.firma} · ${f.ocid}`}</li>)}</ul>
    {data.siguiente&&<button type="button" className="py-3 underline" onClick={e=>void consultar(e.currentTarget.form!,data.siguiente!)}>Siguientes contratos →</button>}</>}
  </form>
 </details>
}