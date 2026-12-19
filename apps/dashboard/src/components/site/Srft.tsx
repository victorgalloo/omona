"use client";
import {useState} from 'react';

type Data={filas:{id:number;firma:string;clase:string;informe:number;corte:string;registro_csv:number}[]; total:number; siguiente:{pagina:number}|null;
 fuente:string;fuente_url:string;corte:string;licencia:string;aviso:string};
export function Srft(){
 const [data,set]=useState<Data>();
 const [status,msg]=useState('');
 const [busy,wait]=useState(false);
 async function buscar(form:HTMLFormElement,page=1){
  const params=new URLSearchParams({pagina:String(page)});
  new FormData(form).forEach((v,k)=>{const text=String(v).trim().toUpperCase();if(text)params.set(k,text)});
  set(undefined);wait(true);msg('Consultando…');
  try{
   const res=await fetch('/datos/v1/srft?'+params,{cache:'no-store'});
   if(!res.ok){msg(res.status===400?'Revisa la entidad y el informe.':'Fuente no disponible. Intenta de nuevo.');return}
   const d:Data=await res.json();set(d);msg(d.total?`${d.total} registros · Página ${page}`:'Sin coincidencias en esta selección.');
  }catch{msg('Fuente no disponible. Intenta de nuevo.')}finally{wait(false)}
 }
 const cls='w-full min-w-0 border bg-white p-2 text-black';
 return <details id="srft" className="my-4 border-b py-3 break-words">
  <summary className="cursor-pointer font-bold">Consultar contratos de proyectos con recursos federales →</summary>
  <p className="my-3">Elige dónde se reportó la obra. El informe indica el primer corte incluido, no el año de firma. Selección de 28 entidades. El archivo de 2023 cubre 11 y se consulta por separado.</p>
  <form onChange={()=>{set(undefined);msg('')}} onSubmit={e=>{e.preventDefault();void buscar(e.currentTarget)}}>
   <fieldset disabled={busy} className="grid min-w-0 gap-3 md:grid-cols-2">
    <label>Entidad del proyecto<select className={cls} name="entidad"><option value="01">Aguascalientes</option><option value="02">Baja California</option><option value="03">Baja California Sur</option><option value="04">Campeche</option><option value="05">Coahuila</option><option value="06">Colima</option><option value="07">Chiapas</option><option value="08">Chihuahua</option><option value="10">Durango</option><option value="11">Guanajuato</option><option value="12">Guerrero</option><option value="13">Hidalgo</option><option value="15">Estado de México</option><option value="16">Michoacán</option><option value="17">Morelos</option><option value="18">Nayarit</option><option value="20">Oaxaca</option><option value="22">Querétaro</option><option value="23">Quintana Roo</option><option value="24">San Luis Potosí</option><option value="25">Sinaloa</option><option value="26">Sonora</option><option value="27">Tabasco</option><option value="28">Tamaulipas</option><option value="29">Tlaxcala</option><option value="30">Veracruz</option><option value="31">Yucatán</option><option value="32">Zacatecas</option></select></label>
    <label>Informe<select className={cls} name="informe"><option value="">2024 a 2026</option><option value="2023">2023 definitivo · archivo</option><option value="2024">2024 definitivo</option><option value="2025">2025 definitivo</option><option value="2026">2026 · tercer trimestre</option></select></label>
    <button className="bg-black p-2 text-white">Ver contratos</button>
   </fieldset>
   <p role="status" className="my-3">{status}</p>
   {data&&<><p><a className="underline" href={data.fuente_url}>{data.fuente}</a> · Corte: {data.corte} · {data.licencia}</p><p>{data.aviso}</p>
    <table className="w-full text-left table-fixed [overflow-wrap:anywhere]"><thead><tr><th>ID y fila CSV</th><th>Proyecto</th><th>Firma</th><th>Corte</th></tr></thead>
     <tbody>{data.filas.map(x=><tr className="border-b" key={x.id}><td>{x.id} · {x.registro_csv}</td><td>{x.clase}</td><td>{x.firma}</td><td>{x.corte}</td></tr>)}</tbody></table>
    {data.siguiente&&<button type="button" className="my-2 underline" onClick={e=>void buscar(e.currentTarget.form!,data.siguiente!.pagina)}>Siguiente →</button>}</>}
  </form>
 </details>
}