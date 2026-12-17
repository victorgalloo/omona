"""Genera la vista aislada desde el hero y una selección revisada fuera de Git."""
import json, re, sys, subprocess, shutil, hashlib
from pathlib import Path as P
app=P(__file__).resolve().parents[1]
site=app/'src/components/site'
hero,previa,sample,out=map(P,sys.argv[1:])
out.mkdir(exist_ok=True)
assert not any(out.iterdir()), 'Usa un destino vacío'
assert hashlib.sha256(sample.read_bytes()).hexdigest()=='fa0373fbea77e0f8b4667dfb8cde625823efc0dbbcaa5ea7b276466a736ee131', 'Revisar la muestra antes de cambiar su huella'
rows=json.loads(sample.read_bytes())
assert rows and len({e['rfc'] for e in rows})==len(rows)
for e in rows:
 assert sorted(e)==sorted('nombre rfc estado padron folio fecha corte'.split())
 assert re.fullmatch('[A-Z]{3}[0-9]{6}[A-Z0-9]{3}', e['rfc']) and not re.search(r'@|\d{7}|escuela|educa|colegio|universi',str({k:v for k,v in e.items() if k!='rfc'}),re.I)
for name in ['geist.woff2','OFL.txt','_headers','index.html']:
 shutil.copyfile(previa/'public'/name,out/name)
assert "connect-src 'none'" in (out/'_headers').read_text() and 'noindex' in (out/'_headers').read_text()
for path in ['datos']+['datos/empresa/'+e['rfc'] for e in rows]:
 target=out/(path+'.html');target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(out/'index.html',target)
# Sin fallback SPA: las API y las fichas ajenas a la muestra deben dar 404.
(out/'404.html').write_text('<!doctype html><html lang="es"><meta charset="utf-8"><meta name="robots" content="noindex"><title>Fuera de la muestra</title><a href="/datos">Volver a la muestra</a></html>')
data=json.loads((previa/'datos.json').read_text());assert data['totals'][11]==[290267,290934]
assert data['sha256'] in (hero/'consultaDenue.ts').read_text()
for name in ('denue2026.json','MapaMexico.tsx','mexico50m.json'):
 assert (hero/name).read_bytes()==(site/name).read_bytes()
s=(hero/'ConsultaMexico.tsx').read_text()
s=s[:s.index('  if (!data.found)')]+ '  return null;\n}\n'+s[s.index('export function ConsultaMexico'):]
s=re.sub('import .*rfcValido.*','',s)
s=s[:s.index('    const code =')]+'''    if(i<0){setError('Elige un estado o prueba una pregunta de ejemplo. No incluyas datos personales.');return;}
    setIndex(i);setData('''+json.dumps({k:data[k] for k in ('totals','url','cortes')})+''');field.current?.blur();}
'''+s[s.index('  return (\n    <section'):]
s=re.sub(r'code=\{text.*?\}\n','code=""\n',s,flags=re.S).replace(' o RFC de empresa','').replace(', tamaño o RFC de empresa',' o tamaño')
s=s[:s.index('        <a href="/datos"')]+'''        <span>Consulta privada en tu dispositivo.</span>
'''+s[s.index('      </div>\n    </section>'):]
anchor='          {(local || data || error) && ('
assert s.count(anchor)==1 and 'fetch(' not in s and 'RFC' not in s
s=s.replace(anchor,'''          {(local || data) && <div className={s.explorar}><a href="/datos">Explorar empresas</a><span>Muestra independiente · Padrones de Puebla</span></div>}
'''+anchor)
s+='''\nimport {createRoot} from 'react-dom/client';import {MesaEmpresas} from '@/components/site/MesaEmpresas';
createRoot(document.querySelector('main')!).render(<MesaEmpresas muestra={'''+json.dumps(rows)+'''}><ConsultaMexico/></MesaEmpresas>);'''
css=(hero/'ConsultaMexico.module.css').read_text()+'\n:global(body)'+(previa/'ConsultaMexico.module.css').read_text().split(':global(body)')[-1]+'''
.result:focus{outline:2px solid #1414e6;outline-offset:4px}.result{padding-inline:5px}header:before{content:'';display:inline-block;vertical-align:middle;border:4px solid #000;border-radius:50%;height:16px;width:16px;margin-right:6px}.explorar{display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap;margin-top:10px}.explorar a{background:#1414e6;color:white;padding:12px 16px;text-decoration:none;border-radius:8px}.explorar span{font-size:14px;color:#333}
@media(max-width:850px){.center:has(.result) .map{height:12svh}.center:has(.result) h2{display:none}.explorar{gap:4px}.explorar span{max-width:140px}.root:has(.result) .more{padding-bottom:6px}}
'''
for name in ['consultaDenue.ts','MapaMexico.tsx','denue2026.json','mexico50m.json']:shutil.copyfile(hero/name,out.parent/name)
(out.parent/'hero.tsx').write_text(s);(out.parent/'ConsultaMexico.module.css').write_text(css)
subprocess.run([app.parents[1]/'node_modules/.bin/esbuild',out.parent/'hero.tsx','--bundle','--jsx=automatic','--external:/geist.woff2','--minify','--tsconfig='+str(app/'tsconfig.json'),'--outfile='+str(out/'app.js')],check=True)
for name in ['ConsultaMexico.tsx','consultaDenue.ts','ConsultaMexico.module.css']:print(name,hashlib.sha256((hero/name).read_bytes()).hexdigest())
