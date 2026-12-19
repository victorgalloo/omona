"use client";
import {useState} from 'react';

type Data={filas:{control:string;inicio:string;archivo:string;registro_csv:number}[]; total:number; siguiente:{pagina:number}|null;
 fuente:string;fuente_url:string;corte:string;licencia:string;aviso:string};
export function Cgtma(){
 const [data,set]=useState<Data>();
 const [status,msg]=useState('');
 const [busy,wait]=useState(false);
 async function buscar(form:HTMLFormElement,page=1){
  const params=new URLSearchParams({pagina:String(page)});
  new FormData(form).forEach((v,k)=>{const text=String(v).trim().toUpperCase();if(text)params.set(k,text)});
  set(undefined);wait(true);msg('Consultando…');
  try{
   const res=await fetch('/datos/v1/cgtma?'+params,{cache:'no-store'});
   if(!res.ok){msg(res.status===400?'Revisa el año.':'Fuente no disponible. Intenta de nuevo.');return}
   const d:Data=await res.json();set(d);msg(d.total?`${d.total} registros · Página ${page}`:'Sin coincidencias en esta selección.');
  }catch{msg('Fuente no disponible. Intenta de nuevo.')}finally{wait(false)}
 }
 const cls='w-full min-w-0 border bg-white p-2 text-black';
 return <details id="cgtma" className="my-4 border-b py-3 break-words">
  <summary className="cursor-pointer font-bold">Consultar licencias históricas de Puebla capital →</summary>
  <p className="my-3">Busca por año de inicio de vigencia. El trimestre identifica el archivo municipal, no la fecha de apertura.</p>
  <form onChange={()=>{set(undefined);msg('')}} onSubmit={e=>{e.preventDefault();void buscar(e.currentTarget)}}>
   <fieldset disabled={busy} className="grid min-w-0 gap-3 md:grid-cols-2">
    <label>Año de inicio<select className={cls} name="anio"><option value="">Todos los años</option>{[2022,2020,2019,2018].map(y=><option key={y} value={y}>{y}</option>)}</select></label>
    <button className="bg-black p-2 text-white">Consultar licencias</button>
   </fieldset>
   <p role="status" className="my-3">{status}</p>
   {data&&<><p><a className="underline" href={data.fuente_url}>{data.fuente}</a> · Corte: {data.corte} · {data.licencia}</p><p>{data.aviso}</p>
    <table className="w-full text-left table-fixed [overflow-wrap:anywhere]"><thead><tr><th>Control</th><th>Inicio</th><th>Archivo</th><th>Fila</th></tr></thead>
     <tbody>{data.filas.map(x=><tr className="border-b" key={x.control}><td>{x.control}</td><td>{x.inicio}</td><td>{x.archivo}</td><td>{x.registro_csv}</td></tr>)}</tbody></table>
    {data.siguiente&&<button type="button" className="my-2 underline" onClick={e=>void buscar(e.currentTarget.form!,data.siguiente!.pagina)}>Siguiente →</button>}</>}
  </form>
 </details>
}