"""Download photos and switch successfully downloaded references to local files."""
import json
from pathlib import Path
from urllib.request import Request, urlopen
from concurrent.futures import ThreadPoolExecutor
root=Path(__file__).resolve().parent
photos=json.loads((root/'photos.json').read_text(encoding='utf-8'))
def download(item):
    key,p=item; dest=root/p['local']
    try:
        if not dest.exists():
            with urlopen(Request(p['url'],headers={'User-Agent':'MirAvtogonokCoursework/1.0 (educational photo archive)'}),timeout=30) as r: data=r.read()
            if not data.startswith(b'\xff\xd8'): raise ValueError('Not a JPEG')
            dest.write_bytes(data)
        print('OK:',key);return p
    except Exception as e: print('Failed:',key,e);return None
with ThreadPoolExecutor(max_workers=3) as pool: results=list(pool.map(download,photos.items()))
for file in [*root.glob('*.html'),*root.glob('js/*.js')]:
    text=file.read_text(encoding='utf-8')
    for p in filter(None,results): text=text.replace(p['url'],p['local'])
    file.write_text(text,encoding='utf-8')
if None in results: raise SystemExit('Some photos remain external; run again to retry.')
