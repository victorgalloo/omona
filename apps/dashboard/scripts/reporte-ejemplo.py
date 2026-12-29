"""Arma public/plantillas/ejemplo-reporte-pentest.docx con el mismo texto de la página (data/pentest/reporte.json).

Desde apps/dashboard:  uv run --no-project --with python-docx python scripts/reporte-ejemplo.py
"""
import json
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

R = json.loads(Path('data/pentest/reporte.json').read_text())
AZUL, TINTA = RGBColor(0x14, 0x14, 0xE6), RGBColor(0x0A, 0x0A, 0x0F)
d = Document()
sec = d.sections[0]
sec.page_width, sec.page_height = Cm(21.59), Cm(27.94)
sec.left_margin = sec.right_margin = Cm(2.3)
for nombre, tam in (('Normal', 11), ('Title', 26), ('Heading 1', 18), ('Heading 2', 13)):
    e = d.styles[nombre]
    e.font.name, e.font.size, e.font.color.rgb = 'Arial', Pt(tam), TINTA
    fuentes = e.element.get_or_add_rPr().get_or_add_rFonts()
    for a in ('asciiTheme', 'hAnsiTheme', 'eastAsiaTheme', 'cstheme'):
        fuentes.attrib.pop(qn('w:' + a), None)
    fuentes.set(qn('w:hAnsi'), 'Arial')
    e.paragraph_format.space_after = Pt(8)
d.styles['Normal'].paragraph_format.line_spacing = 1.2

# EJEMPLO en cada hoja: encabezado y pie se repiten solos.
h = sec.header.paragraphs[0]
r = h.add_run('EJEMPLO · empresa y datos inventados')
r.bold, r.font.size, r.font.color.rgb = True, Pt(10), AZUL
pie = sec.footer.paragraphs[0]
pie.alignment = WD_ALIGN_PARAGRAPH.RIGHT
pie.add_run('EJEMPLO · omona.tech/ejemplo-reporte-pentest · hoja ').font.size = Pt(9)
n = pie.add_run()
n.font.size = Pt(9)
for tipo, texto in (('begin', None), (None, 'PAGE'), ('end', None)):
    x = OxmlElement('w:fldChar' if tipo else 'w:instrText')
    if tipo:
        x.set(qn('w:fldCharType'), tipo)
    else:
        x.text = texto
    n._r.append(x)


def partes(filas):
    t = d.add_table(rows=0, cols=2, style='Table Grid')
    t.autofit = False
    for que, dice in filas:
        c = t.add_row().cells
        c[0].width, c[1].width = Cm(4.6), Cm(12.3)
        c[0].paragraphs[0].add_run(que).bold = True
        c[1].paragraphs[0].add_run(dice)
    t.columns[0].width, t.columns[1].width = Cm(4.6), Cm(12.3)
    d.add_paragraph()


def hoja(titulo):
    d.add_page_break()
    d.add_heading(titulo, 1)


d.add_heading('Reporte de pentesting', 0)
d.add_paragraph('Un pentest es un simulacro de hackeo con permiso. Este documento muestra cómo se ve su reporte.')
d.add_paragraph('La empresa y las fallas son inventadas. Úsalo para comparar el reporte que te entreguen, o cambia los textos por los tuyos: al final hay una hoja en blanco para cada falla.')
partes([['Empresa:', R['empresa'] + ' (inventada)'], ['Sitio:', R['sitio'] + ' (inventado)'], ['Fecha del reporte:', '[día, mes y año]'], ['Versión:', '[1, 2…]'], ['Quién hizo la prueba:', '[nombre y contacto]'], ['Quién lo recibe:', '[nombre y puesto]']])
hoja(R['resumen']['titulo'])
for t in R['resumen']['parrafos']:
    d.add_paragraph(t)
t = d.add_table(rows=1, cols=3, style='Table Grid')
for c, x in zip(t.rows[0].cells, ('Falla', 'Gravedad', 'Segunda prueba')):
    c.paragraphs[0].add_run(x).bold = True
for f in R['fallas']:
    fila = t.add_row().cells
    fila[0].text, fila[1].text = f['falla'], f['gravedad'].replace('Gravedad ', '').capitalize()
    fila[2].text = f['partes'][-1][1].split('.')[0].capitalize()
hoja(R['alcance']['titulo'])
partes(R['alcance']['puntos'])
d.add_heading(R['fuera']['titulo'], 1)
partes(R['fuera']['puntos'])
hoja(R['gravedad']['titulo'])
d.add_paragraph(R['gravedad']['intro'])
partes(R['gravedad']['puntos'])
for i, f in enumerate(R['fallas'], 1):
    hoja(f'Falla {i}. {f["falla"]}')
    d.add_paragraph().add_run(f['gravedad']).bold = True
    partes(f['partes'])
hoja('Hoja en blanco para otra falla')
partes([['Falla:', '[una frase que entienda cualquiera]'], ['Gravedad:', '[alta, media o baja]']] + [[que, '[…]'] for que, _ in R['fallas'][0]['partes']])
cp = d.core_properties
cp.author, cp.title, cp.language, cp.comments = 'Omona', 'Ejemplo de reporte de pentesting', 'es-MX', 'Empresa y datos inventados.'
salida = Path('public/plantillas/ejemplo-reporte-pentest.docx')
d.save(salida)
print(salida, salida.stat().st_size)
