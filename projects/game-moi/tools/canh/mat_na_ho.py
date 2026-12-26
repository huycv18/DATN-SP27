"""Tính mặt nạ chỗ che của tranh nền ngoài trời cho đàn bơi lớp sâu (GD-132), ghi greybox-web/src/data/ho-song.mjs.

Chạy lại khi Art đổi cảnh canh:wake: python tools/canh/mat_na_ho.py
Đặt hình như khungHinh ở src/render/canh.mjs (góc 45, 45). Ô 64 px màn cơ sở. Hai lớp bit:
- bit: 1 là sàn hoặc vật đứng che quá nửa ô.
- phang: 1 là mảng sáng và ít chi tiết của tranh lớp sâu (boong phẳng), đàn nên tránh. Ghép L4, L3, L2 đúng chỗ mắt
  thấy khi camera ở ô đó (parallax và sương theo config/VisualDepth.csv, chỉ cần đúng tương đối).
"""
import base64, json, math
from pathlib import Path

from PIL import Image, ImageChops

WEB = Path(__file__).resolve().parents[2] / 'greybox-web'
O, N = 64, 8  # ô, và số điểm mẫu mỗi chiều trong một ô
S = math.sin(math.radians(45))
P = lambda x, z: (108 * (x * S - z * S), -108 * S * (x * S + z * S))
LOP_SAU = (('L4', .4, .38, .75), ('L3', .65, .50, .45), ('L2', .85, .62, .15))  # parallax, độ sáng trần, sương
SUONG = (30, 30, 62)
SANG, LECH = 44, 8  # ô phẳng sáng: sáng trung bình từ SANG và độ lệch chuẩn tới LECH (0..255)

bang = json.loads((WEB / 'anh/bang-anh.json').read_text(encoding='utf-8'))
manh = []
for ten in bang['use']['canh:wake']:
    e = bang['images'][ten]
    if e.get('lop') not in (None, 'san', 'L1'):  # lớp sâu, đèn và tiền cảnh không che đàn (chiaLop)
        continue
    anh = Image.open(WEB / 'anh' / e['file']).convert('RGBA').getchannel('A')
    k = 108 / e['pxPerU']
    bx, by = P(*e['at'])
    x0 = bx - e['anchor'][0] * k
    y0 = by - e['anchor'][1] * k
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

sau = Image.new('RGB', ve.size, (16, 18, 40))
for lop, f, tran, suong in LOP_SAU:
    for ten in bang['use']['canh:wake']:
        e = bang['images'][ten]
        if e.get('lop') != lop:
            continue
        k = 108 / e['pxPerU']
        bx, by = P(*e['at'])
        ff = f if e.get('tam') else 1
        tx, ty = P(*e['tam']) if e.get('tam') else (0, 0)
        x0 = (bx - e['anchor'][0] * k - (1 - ff) * tx) / ff
        y0 = (by - e['anchor'][1] * k - (1 - ff) * ty) / ff
        w, h = e['px']
        X, Y, W, H = (x0 - gx) * s, (y0 - gy) * s, w * k / ff * s, h * k / ff * s
        if X > sau.width or Y > sau.height or X + W < 0 or Y + H < 0:
            continue
        r, g, b, a = Image.open(WEB / 'anh' / e['file']).convert('RGBA').resize((max(1, round(W)), max(1, round(H))), Image.BOX).split()
        rgb = Image.merge('RGB', (r, g, b)).point(lambda v: v * tran)
        sau.paste(Image.blend(rgb, Image.new('RGB', rgb.size, SUONG), suong), (round(X), round(Y)), a)
xam = sau.convert('L').convert('F')
tb = list(xam.reduce(N).getdata())
bp = list(ImageChops.multiply(sau.convert('L'), sau.convert('L')).convert('F').reduce(N).getdata())  # bình phương / 255


def dong_goi(co):
    ra = bytearray((cot * hang + 7) // 8)
    for i, v in enumerate(co):
        if v:
            ra[i >> 3] |= 1 << (i & 7)
    return base64.b64encode(bytes(ra)).decode('ascii')


che = [v >= 128 for v in phu]
phang = [tb[i] >= SANG and math.sqrt(max(0, bp[i] * 255 - tb[i] ** 2)) <= LECH for i in range(len(tb))]
assert len(phu) == len(tb) == cot * hang and 0 < sum(che) < cot * hang and 0 < sum(phang) < cot * hang, (sum(che), sum(phang))

ho = {'x0': gx, 'y0': gy, 'o': O, 'cot': cot, 'hang': hang, 'bit': dong_goi(che), 'phang': dong_goi(phang)}
(WEB / 'src/data/ho-song.mjs').write_text(
    '// Sinh bởi tools/canh/mat_na_ho.py từ tranh nền canh:wake, không sửa tay.\n'
    f'export const HO = {json.dumps(ho, separators=(",", ":"))};\n', encoding='utf-8', newline='\n')
print(f'{len(manh)} mảnh che, {cot} x {hang} ô, kín {sum(che) / len(che):.0%}, phẳng sáng {sum(phang) / len(phang):.0%}')
