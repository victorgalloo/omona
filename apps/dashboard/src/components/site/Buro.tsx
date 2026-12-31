"use client";
import {useState} from 'react';
type Serie={registro:number;fecha:string;estado:string;razon_social:string};
type Data={filas:Serie[];total:number;siguiente:{pagina:number}|null;fuente:string;fuente_url:string;licencia:string;licencia_url:string;corte:string;aviso:string};
export function Buro(){
 const [anio,year]=useState(2026);const [proveedor,change]=useState('');
 const [data,set]=useState<Data>();const [page,go]=useState(1);const [busy,wait]=useState(false);const [status,msg]=useState('');
 async function buscar(n:number){
  set(undefined);wait(true);msg('Consultando…');
  try{const r=await fetch('/datos/v1/buro?anio='+anio+'&pagina='+n+(proveedor?'&proveedor='+encodeURIComponent(proveedor.trim().toUpperCase()):''),{cache:'no-store'});if(!r.ok)throw Error();
   const d:Data=await r.json();go(n);set(d);msg(`${d.total} expedientes · Página ${n}`);
  }catch{msg('Fuente no disponible. Intenta de nuevo.')}finally{wait(false)}
 }
 return <details id="buro" className="my-4 border-b py-3 break-words">
  <summary className="cursor-pointer font-bold">Quejas en PROFECO de una selección de empresas, por año →</summary>
  <p className="my-3">Consulta una selección de 81 sociedades. Una queja no acredita responsabilidad. El estado corresponde al corte de noviembre de 2026, no a la situación actual.</p>
  <label>Año de ingreso <select disabled={busy} value={anio} onChange={e=>{year(+e.target.value);set(undefined);msg('')}}>{[2026,2025,2024,2023,2022,2021,2020,2019].map(y=><option key={y}>{y}</option>)}</select></label>
  <label className="block my-3">Razón social exacta (opcional) <input className="max-w-full border" disabled={busy} value={proveedor} maxLength={80} onChange={e=>{change(e.target.value);set(undefined);msg('')}} /></label>
  <button type="button" disabled={busy} onClick={()=>void buscar(1)}>Ver desde la primera página</button>
  <p role="status">{status}</p>
  {data&&<><p><a href={data.fuente_url} className="underline">{data.fuente}</a> · {data.corte} · <a href={data.licencia_url} className="underline">{data.licencia}</a></p><p>{data.aviso}</p>
  <div className="max-w-full overflow-x-auto" tabIndex={0}><table className="w-full text-left tabular-nums"><thead><tr>{['Registro CSV','Ingreso','Estado procesal','Razón social'].map(x=><th className="p-2" key={x}>{x}</th>)}</tr></thead>
  <tbody>{data.filas.map(f=><tr key={f.registro} className="border-t">{[f.registro,f.fecha,f.estado,f.razon_social].map((x,i)=><td className="p-2" key={i}>{x}</td>)}</tr>)}</tbody></table></div>
  <div className="flex justify-between py-3">{page>1&&<button type="button" onClick={()=>void buscar(page-1)}>← Anterior</button>}{data.siguiente&&<button type="button" onClick={()=>void buscar(page+1)}>Siguiente →</button>}</div></>}
 </details>
}