"""Arma los archivos fijos del motor: luces de noche, biblioteca del mapa, lugares y ejemplos."""
import io, json, shutil, urllib.request, zipfile
from pathlib import Path
import numpy as np
from PIL import Image
A = Path(__file__).resolve().parent; S = A.parent / 'sonda'; P = A / 'publico/datos/en-vivo/api'
V = '6.23.1'
for d in ('noche', 'ejemplos', f'lib/{V}'): (P / d).mkdir(parents=True, exist_ok=True)
# Luces de noche (NASA Black Marble 2016): negro pleno y luz blanca apenas azulada
n = 0
for f in sorted((S / 'noche').glob('*.png')):
    z, x, y = f.stem.split('-'); a = np.asarray(Image.open(f).convert('RGB')).astype(float)
    luz = np.clip((a.max(2) - 34) / 200, 0, 1) ** .8; tierra = np.clip((a[..., 0] - 8) / 60, 0, 1) * (1 - luz)
    o = np.stack([luz * 235 + tierra * 20, luz * 238 + tierra * 22, luz * 255 + tierra * 38], 2)
    Image.fromarray(np.clip(o, 0, 255).astype('uint8')).save(P / 'noche' / f'{z}-{x}-{y}.webp', quality=62, method=6); n += 1
print('noche', n)
for f in ('maplibre-gl.mjs', 'maplibre-gl-worker.mjs', 'maplibre-gl.css'):
    t = (S / 'node_modules/maplibre-gl/dist' / f).read_text(); (P / f'lib/{V}' / f).write_text(t.split('\n//# sourceMappingURL')[0])
shutil.copy(S / 'node_modules/maplibre-gl/LICENSE.txt', P / f'lib/{V}/LICENSE.txt')
# Lugares (GeoNames, CC BY 4.0)
def baja(n):
    f = S / n
    if not f.exists(): f.write_bytes(urllib.request.urlopen(f'https://download.geonames.org/export/dump/{n}').read())
    return f
def filas(n): return zipfile.ZipFile(baja(n + '.zip')).read(n + '.txt').decode().rstrip('\n').split('\n')
adm = dict(l.split('\t')[:2] for l in baja('admin1CodesASCII.txt').read_text().split('\n') if l); adm8 = {l.split('\t')[0]: l.split('\t')[1] for l in baja('admin1CodesASCII.txt').read_text().split('\n') if l}
pais = {l.split('\t')[0]: l.split('\t')[4] for l in baja('countryInfo.txt').read_text().split('\n') if l and l[0] != '#'}
tz, grupos, L, vistos = [], [], [], set()
def ix(c, v):
    if v not in c: c.append(v)
    return c.index(v)
for nom, mx in (('cities500', True), ('cities15000', False)):
    for l in filas(nom):
        c = l.split('\t'); esmx = c[8] == 'MX'; pob = int(c[14] or 0)
        if esmx != mx or (not mx and pob < 60000 and c[7] != 'PPLC') or c[7] in ('PPLX', 'PPLH', 'PPLW', 'PPLQ'): continue
        g = adm8.get(c[8] + '.' + c[10], '') + (', ' + pais.get(c[8], '') if not mx else ''); k = (c[1], g)
        if k in vistos: continue
        vistos.add(k); L.append([c[1], ix(grupos, g), round(float(c[4]), 3), round(float(c[5]), 3), ix(tz, c[17]), pob])
L.sort(key=lambda r: (-(r[5] * (6 if '/' and grupos[r[1]].find(',') < 0 else 1))))
j = {'grupos': grupos, 'zonas': tz, 'lugares': [r[:5] for r in L]}
(P / 'lugares.json').write_text(json.dumps(j, ensure_ascii=False, separators=(',', ':'))); print('lugares', len(L), 'MX', sum(',' not in grupos[r[1]] for r in L), (P / 'lugares.json').stat().st_size)
for n, a, b, km in (('aifa', 2018, 2026, 12), ('dosbocas', 2018, 2026, 12), ('tulumaero', 2018, 2026, 12), ('cuitzeo', 2018, 2024, 24)):
    for y in (a, b): Image.open(S / f'e-{n}-{y}-{km}.jpg').save(P / 'ejemplos' / f'{n}-{y}.webp', quality=78, method=6)
(A / 'publico/_headers').write_text(f'/datos/en-vivo/api/lib/*\n  Cache-Control: public, max-age=31536000, immutable\n  X-Content-Type-Options: nosniff\n/datos/en-vivo/api/noche/*\n  Cache-Control: public, max-age=2592000\n/datos/en-vivo/api/ejemplos/*\n  Cache-Control: public, max-age=2592000\n/datos/en-vivo/api/lugares.json\n  Cache-Control: public, max-age=86400\n')
