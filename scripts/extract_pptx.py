import zipfile
from pathlib import Path
import xml.etree.ElementTree as ET

src = Path(r'C:\Users\Laptop\Downloads\hl7-inspector presentation\HL7 Inspector User Guide — Eagle1st Edition.pptx')
out = Path(r'C:\Users\Laptop\Downloads\profile-ayoub\public\images\projects\hl7-inspector\source')
out.mkdir(parents=True, exist_ok=True)
z = zipfile.ZipFile(src)
print('=== NAMelist ===')
for n in z.namelist():
    print(n)
# extract media
for n in z.namelist():
    if n.startswith('ppt/media/'):
        data = z.read(n)
        (out / Path(n).name).write_bytes(data)
print('media extracted')
PY