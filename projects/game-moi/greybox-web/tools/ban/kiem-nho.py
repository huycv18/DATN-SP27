# kiem-nho.py <gói> <anh gốc>: GD-204, hai tranh phủ màn trong gói nhẹ phải đúng cỡ gốc
import sys, json, glob, base64, io
from PIL import Image
goi, goc = sys.argv[1:3]
co = {}
for f in glob.glob(goi + '/anh/nho/*.json'):
    d = json.load(open(f, encoding='utf8'))
    if isinstance(d, dict): co.update({k: v for k, v in d.items() if isinstance(v, str) and v.startswith('data:image')})
for t in ('ui/tranh/tinh-day.webp', 'ui/tranh/map-khong-chu.webp'):
    a = Image.open(f'{goc}/{t}').size
    b = Image.open(io.BytesIO(base64.b64decode(co[t].split(',')[1]))).size if t in co else None
    print('ĐẠT' if a == b else 'RỚT', t, 'gốc', a, 'gói nhẹ', b)
