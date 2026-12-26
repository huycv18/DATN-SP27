"""Mặt bằng mái trạm cho tranh E, dựng từ số liệu của sơ đồ đã duyệt (tram/ember_hinh.py), không chữ, không khoang chưa có.
Chạy: python -P art/C/26-splash/mat_bang_e.py -> mau-mat-bang.png"""
import sys
sys.dont_write_bytecode = True
from pathlib import Path
D = Path(__file__).resolve().parent
sys.path.insert(0, str(D.parent / '16-concept-art-v2/tram'))
from ember_hinh import CANG, CANH, CO, CO_CANG, DOCK, HUB, PHONG, canh, hop, o_cang, st
from PIL import Image, ImageDraw

SS, U, OX, OY = 2, 26.5, 660, 489
NAVY, NGA, NGA2, KHOP, CAM, PIN, DEN = (38, 42, 79), (247, 238, 224), (226, 214, 206), (176, 166, 196), (242, 107, 29), (44, 54, 120), (255, 205, 110)
im = Image.new('RGB', (1672 * SS, 941 * SS), (0, 255, 0))
d = ImageDraw.Draw(im)


def px(p):
    s, t = st(*p)
    return (OX + s * U) * SS, (OY - t * U) * SS


def hinh(p, mau, net=3):
    q = [px(a) for a in p]
    d.polygon(q, fill=mau)
    d.line(q + q[:2], fill=NAVY, width=net * SS, joint='curve')


def co(p, f):
    cx, cz = sum(a[0] for a in p) / len(p), sum(a[1] for a in p) / len(p)
    return [(cx + (a[0] - cx) * f, cz + (a[1] - cz) * f) for a in p]


def vat_goc(p, k=.28):
    """Hộp vuông thành tám cạnh, như mái khoang ở tranh trạm."""
    q = []
    for i, b in enumerate(p):
        a, c = p[i - 1], p[(i + 1) % len(p)]
        q += [(b[0] + (a[0] - b[0]) * k, b[1] + (a[1] - b[1]) * k), (b[0] + (c[0] - b[0]) * k, b[1] + (c[1] - b[1]) * k)]
    return q


def tron(p, r, mau, net=3):
    x, y = px(p)
    r *= U * SS
    d.ellipse((x - r, y - r, x + r, y + r), fill=mau, outline=NAVY, width=net * SS)


for x, dz in CANH.values():
    hinh(hop(x, dz * 13.9, .7, 1.6), KHOP)
    c = canh(x, dz)
    hinh(c, NGA)
    hinh(co(c, .86), PIN)
for z in (-4.1, -2, .1):
    hinh([(-14.6, z - .7), (-14.6, z + .7), (-16.6, z + 1), (-16.6, z - 1)], KHOP)
for v in CO.values():
    hinh(hop(*v), KHOP)
hinh(CO_CANG, KHOP)
for k, (s, t) in DOCK.items():
    hinh(o_cang(*{1: (s, t + .7, 2.6, 1.4), 2: (s + .7, t, 1.4, 2.6), 3: (s, t - .7, 2.6, 1.4)}[k]), KHOP)
for ten, cx, cz, w, h, _ in PHONG.values():
    p = vat_goc(hop(cx, cz, w, h))
    hinh(p, CAM)
    hinh(co(p, .93), NGA2)
    hinh(co(p, .66), NGA)
    tron((cx, cz), .5, DEN, 2)
hinh(CANG, CAM)
hinh(co(CANG, .95), NGA2)
hinh(co(CANG, .74), NGA)
hinh(co(HUB, 1.04), CAM)
hinh(co(HUB, .98), NGA2)
for f in (.72, .44, .2):
    hinh(co(HUB, f), NGA)
tron((12.75, 2.6), .95, KHOP)   # vòng cửa khí
tron((5.0, -9.6), 1.5, NGA2)    # chảo ăng-ten trên khoang liên lạc
tron((5.0, -9.6), .3, CAM, 2)
im.resize((1672, 941), Image.LANCZOS).save(D / 'mau-mat-bang.png')
