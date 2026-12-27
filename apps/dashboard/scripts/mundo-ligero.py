"""Arma src/lib/envivo/mundo.json: mares, fronteras y nombres de países para ver el globo de lejos sin bajar mosaicos de calles.
Fuente: Natural Earth (dominio público, https://www.naturalearthdata.com/about/terms-of-use/), de github.com/nvkelso/natural-earth-vector/geojson:
ne_50m_ocean, ne_50m_lakes, ne_50m_admin_0_boundary_lines_land y ne_110m_admin_0_countries, guardados como .json en la carpeta de trabajo. Antes, con mapshaper:
  mapshaper ne_50m_ocean.json -simplify visvalingam weighted interval=15000 keep-shapes -clean -o s.json format=geojson
  mapshaper rejilla.json -clip s.json -explode -clean -o o.json precision=0.05 format=geojson
(rejilla.json: 72 cuadros de 30 grados. El mar entero es un polígono con cientos de huecos y, visto de lejos, el mapa lo pintaba encima de América.)
  mapshaper ne_50m_lakes.json -filter 'scalerank<=1' -simplify visvalingam weighted interval=15000 keep-shapes -o l.json precision=0.05 format=geojson
  mapshaper ne_50m_admin_0_boundary_lines_land.json -simplify visvalingam weighted interval=15000 keep-shapes -o f.json precision=0.05 format=geojson"""
import json,gzip,io
r=lambda c:[round(x,2) for x in c]
def anillos(g): return [[ [r(p) for p in a] for a in pol] for pol in (g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']])]
G=lambda n:[f['geometry'] for f in (json.load(open(n)).get('features') or [{'geometry':g} for g in json.load(open(n)).get('geometries',[])]) if f['geometry']]
def fila(P): # quita puntos repetidos al redondear
    o=[]
    for p in P:
        if not o or o[-1]!=p: o.append(p)
    return o
def pinta(n):
    out=[]
    for g in G(n):
        for pol in anillos(g):
            pol=[fila(a) for a in pol]; pol=[a for a in pol if len(a)>=4]
            if pol: out.append(pol)
    return out
agua=pinta('o.json')+pinta('l.json')
L=[]
for g in G('f.json'):
    for l in (g['coordinates'] if g['type']=='MultiLineString' else [g['coordinates']]):
        l=fila([r(p) for p in l])
        if len(l)>1: L.append(l)
N=[]
for f in json.load(open('ne_110m_admin_0_countries.json'))['features']:
    p=f['properties']
    if p['NAME_EN']=='Antarctica' or (p['TYPE']=='Dependency' and p['NAME_ES'] not in('Groenlandia','Puerto Rico')) or p['TYPE']=='Indeterminate' or p['LABELRANK']>6: continue
    N.append([p['NAME_ES'],round(p['LABEL_X'],1),round(p['LABEL_Y'],1),p['LABELRANK']])
N.sort(key=lambda x:x[3]); D={'agua':agua,'fronteras':L,'nombres':N}
t=json.dumps(D,ensure_ascii=False,separators=(',',':')); open('mundo.json','w').write(t)
print(len(t)//1024,'KB;',len(gzip.compress(t.encode(),9))//1024,'KB gz; polígonos',len(agua),'puntos',sum(len(a) for p in agua for a in p),'fronteras',len(L),'nombres',len(N)); print([n for n in N if n[3]<=3][:40]); print([n for n in N if n[0] in('México','Guatemala','Cuba','Groenlandia','Estados Unidos','Belice')], {n[0] for n in N if len(n[0])>18})
