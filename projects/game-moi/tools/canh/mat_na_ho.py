"""Tính mặt nạ chỗ che của tranh nền ngoài trời cho đàn bơi lớp sâu (GD-132), ghi greybox-web/src/data/ho-song.mjs.

Chạy lại khi Art đổi cảnh canh:wake: python tools/canh/mat_na_ho.py
Đặt hình như khungHinh ở src/render/canh.mjs (góc 45, 45). Ô 64 px màn cơ sở, bit 1 là sàn hoặc vật đứng che quá nửa ô.
"""
import base64, json, math
from pathlib import Path

from PIL import Image

WEB = Path(__file__).resolve().parents[2] / 'greybox-web'
O, N = 64, 8  # ô, và số điểm mẫu mỗi chiều trong một ô
S = math.sin(math.radians(45))

bang = json.loads((WEB / 'anh/bang-anh.json').read_text(encoding='utf-8'))
manh = []
for ten in bang['use']['canh:wake']:
    e = bang['images'][ten]
    if e.get('lop') not in (None, 'san', 'L1'):  # lớp sâu, đèn và tiền cảnh không che đàn (chiaLop)
        continue
    anh = Image.open(WEB / 'anh' / e['file']).convert('RGBA').getchannel('A')
    k = 108 / e['pxPerU']
    x, z = e['at']
    x0 = 108 * (x * S - z * S) - e['anchor'][0] * k
    y0 = -108 * S * (x * S + z * S) - e['anchor'][1] * k
    rong, cao = e.get('px') or anh.size
    manh.append((x0, y0, rong * k, cao * k, anh))

gx = math.floor(min(m[0] for m in manh))
gy = math.floor(min(m[1] for m in manh))
cot = math.ceil((max(m[0] + m[2] for m in manh) - gx) / O)
hang = math.ceil((max(m[1] + m[3] for m in manh) - gy) / O)
ve = Image.new('L', (cot * N, hang * N), 0)
s = N / O
for x0, y0, w, h, anh in manh:
    a = anh.resize((max(1, round(w * s)), max(1, round(h * s))), Image.BOX)
    ve.paste(255, (round((x0 - gx) * s), round((y0 - gy) * s)), a)
phu = ve.reduce(N).tobytes()

bit = bytearray((cot * hang + 7) // 8)
kin = 0
for i, v in enumerate(phu):
    if v >= 128:
        bit[i >> 3] |= 1 << (i & 7)
        kin += 1
assert len(phu) == cot * hang and 0 < kin < cot * hang, (len(phu), kin)

ho = {'x0': gx, 'y0': gy, 'o': O, 'cot': cot, 'hang': hang, 'bit': base64.b64encode(bytes(bit)).decode('ascii')}
(WEB / 'src/data/ho-song.mjs').write_text(
    '// Sinh bởi tools/canh/mat_na_ho.py từ tranh nền canh:wake, không sửa tay.\n'
    f'export const HO = {json.dumps(ho, separators=(",", ":"))};\n', encoding='utf-8', newline='\n')
print(f'{len(manh)} mảnh, {cot} x {hang} ô, kín {kin / (cot * hang):.0%}, {len(ho["bit"])} ký tự')
