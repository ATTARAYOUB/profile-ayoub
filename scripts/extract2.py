import zipfile
from pathlib import Path
import xml.etree.ElementTree as ET

src = Path(r'C:\Users\Laptop\Downloads\hl7-inspector presentation\HL7 Inspector User Guide — Eagle1st Edition.pptx')
z = zipfile.ZipFile(src)
slides = sorted([n for n in z.namelist() if n.startswith('ppt/slides/slide') and n.endswith('.xml')], key=lambda x:int(x.split('slide')[-1].split('.')[0]))
doc = Path(r'C:\Users\Laptop\Downloads\profile-ayoub\docs\hl7-inspector-extracted-content.md')
lines = ['# HL7 Inspector — Extracted PowerPoint Content\n']
for s in slides:
    xml = z.read(s)
    root = ET.fromstring(xml)
    texts = []
    for t in root.iter('{http://schemas.openxmlformats.org/drawingml/2006/main}t'):
        texts.append(t.text or '')
    title = texts[0] if texts else '(no title)'
    lines.append(f'\n## {s}\n')
    lines.append(f'**Title:** {title}\n')
    lines.append('**Text:**')
    for t in texts:
        lines.append(f'- {t}')
    lines.append('')
doc.write_text('\n'.join(lines), encoding='utf-8')
print('done', len(slides))