"""Bundle the unmodified PDF.js binary character maps for static hosting."""
from pathlib import Path
import base64,gzip,json
root=Path(__file__).resolve().parents[1]/'honghao'/'study-desk'/'study-assets'/'pdfjs5'
maps=sorted((root/'cmaps').glob('*.bcmap'))
out=root/'cmap-bundles'
out.mkdir(exist_ok=True)
index={}
for offset in range(0,len(maps),16):
 name=f'maps-{offset//16}.json.gz'
 data={p.stem:base64.b64encode(p.read_bytes()).decode('ascii') for p in maps[offset:offset+16]}
 raw=json.dumps(data,separators=(',',':')).encode()
 (out/name).write_bytes(gzip.compress(raw,compresslevel=9,mtime=0))
 index.update({key:name for key in data})
(out/'index.json').write_text(json.dumps(index,separators=(',',':')),encoding='utf-8')
print(f'{len(maps)} original maps in {(len(maps)+15)//16} compressed bundles')
