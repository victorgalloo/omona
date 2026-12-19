"use client";
import {useState} from 'react';
type Volumen=string|null;
type Serie={campo:string;operador:string;categorias:{registro_csv:number;categoria:string;aceite_mmb:Volumen;gas_natural_mmmpc:Volumen;crudo_equivalente_mmbpce:Volumen;condensado_mmb:Volumen}[]};
type Data={filas:Serie[];total:number;siguiente:{pagina:number}|null;fuente:string;fuente_url:string;licencia:string;licencia_url:string;corte:string;aviso:string};
export function Reservas(){
 const [data,set]=useState<Data>();const [page,go]=useState(1);const [busy,wait]=useState(false);const [status,msg]=useState('');
 async function buscar(n:number){
  set(undefined);wait(true);msg('Consultando…');
  try{const r=await fetch('/datos/v1/reservas?pagina='+n,{cache:'no-store'});if(!r.ok)throw Error();
   const d:Data=await r.json();go(n);set(d);msg(`${d.total} campos · Página ${n}`);
  }catch{msg('Fuente no disponible. Intenta de nuevo.')}finally{wait(false)}
 }
 return <details id="reservas" className="my-4 border-b py-3 break-words">
  <summary className="cursor-pointer font-bold">Consultar reservas de hidrocarburos por campo →</summary>
  <p className="my-3">Selección al 1 de enero de 2024. Compara las reservas probadas (1P), probadas y probables (2P) y las que también incluyen posibles (3P). No sumes las categorías.</p>
  <button type="button" disabled={busy} onClick={()=>void buscar(1)}>Ver desde la primera página</button>
  <p role="status">{status}</p>
  {data&&<><p><a href={data.fuente_url} className="underline">{data.fuente}</a> · {data.corte} · <a href={data.licencia_url} className="underline">{data.licencia}</a></p><p>{data.aviso} El guion indica un dato ausente.</p>
  <div className="max-w-full overflow-x-auto" tabIndex={0}><table className="w-full text-left tabular-nums"><thead><tr>{['Campo','Operador','Categoría','Aceite (MMb)','Gas natural (MMMpc)','Crudo equivalente (MMbpce)','Condensado (MMb)','Fila CSV'].map(x=><th className="p-2" key={x}>{x}</th>)}</tr></thead>
  <tbody>{data.filas.flatMap(f=>f.categorias.map(c=><tr key={c.registro_csv} className="border-t">{[f.campo,f.operador,c.categoria,c.aceite_mmb,c.gas_natural_mmmpc,c.crudo_equivalente_mmbpce,c.condensado_mmb,c.registro_csv].map((x,i)=><td className="p-2" key={i}>{x??'—'}</td>)}</tr>))}</tbody></table></div>
  <div className="flex justify-between py-3">{page>1&&<button type="button" onClick={()=>void buscar(page-1)}>← Anterior</button>}{data.siguiente&&<button type="button" onClick={()=>void buscar(page+1)}>Siguiente →</button>}</div></>}
 </details>
}
