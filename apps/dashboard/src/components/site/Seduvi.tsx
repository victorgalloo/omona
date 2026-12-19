"use client";
import {useState} from 'react';

type Data={filas:{codigo:string;alcaldia:string;registro_csv:number}[]; total:number; siguiente:{pagina:number}|null;
 fuente:string;fuente_url:string;corte:string;licencia:string;aviso:string};
export function Seduvi(){
 const [data,set]=useState<Data>();
 const [status,msg]=useState('');
 const [busy,wait]=useState(false);
 async function buscar(form:HTMLFormElement,page=1){
  const params=new URLSearchParams({pagina:String(page)});
  new FormData(form).forEach((v,k)=>{const text=String(v).trim().toUpperCase();if(text)params.set(k,text)});
  set(undefined);wait(true);msg('Consultando…');
  try{
   const res=await fetch('/datos/v1/seduvi?'+params,{cache:'no-store'});
   if(!res.ok){msg(res.status===400?'Revisa la alcaldía.':'Fuente no disponible. Intenta de nuevo.');return}
   const d:Data=await res.json();set(d);msg(d.total?`${d.total} registros · Página ${page}`:'Sin coincidencias en esta selección.');
  }catch{msg('Fuente no disponible. Intenta de nuevo.')}finally{wait(false)}
 }
 const cls='w-full min-w-0 border bg-white p-2 text-black';
 return <details id="seduvi" className="my-4 border-b py-3 break-words">
  <summary className="cursor-pointer font-bold">Consultar anuncios publicitarios de la Ciudad de México →</summary>
  <p className="my-3">Consulta por alcaldía los anuncios registrados en julio de 2018. No muestra la situación actual.</p>
  <form onChange={()=>{set(undefined);msg('')}} onSubmit={e=>{e.preventDefault();void buscar(e.currentTarget)}}>
   <fieldset disabled={busy} className="grid min-w-0 gap-3 md:grid-cols-2">
    <label>Alcaldía<select className={cls} name="alcaldia"><option value="">Todas las alcaldías</option>{["AZCAPOTZALCO", "BENITO JUÁREZ", "COYOACÁN", "CUAJIMALPA DE MORELOS", "CUAUHTÉMOC", "GUSTAVO A. MADERO", "IZTACALCO", "IZTAPALAPA", "MAGDALENA CONTRERAS", "MIGUEL HIDALGO", "MILPA ALTA", "TLALPAN", "TLÁHUAC", "VENUSTIANO CARRANZA", "XOCHIMILCO", "ÁLVARO OBREGÓN"].map(y=><option key={y} value={y}>{y}</option>)}</select></label>
    <button className="bg-black p-2 text-white">Consultar anuncios</button>
   </fieldset>
   <p role="status" className="my-3">{status}</p>
   {data&&<><p><a className="underline" href={data.fuente_url}>{data.fuente}</a> · Corte: {data.corte} · {data.licencia}</p><p>{data.aviso}</p>
    <table className="w-full text-left table-fixed [overflow-wrap:anywhere]"><thead><tr><th>Código</th><th>Alcaldía</th><th>Fila</th></tr></thead>
     <tbody>{data.filas.map(x=><tr className="border-b" key={x.codigo}><td>{x.codigo}</td><td>{x.alcaldia}</td><td>{x.registro_csv}</td></tr>)}</tbody></table>
    {data.siguiente&&<button type="button" className="my-2 underline" onClick={e=>void buscar(e.currentTarget.form!,data.siguiente!.pagina)}>Siguiente →</button>}</>}
  </form>
 </details>
}