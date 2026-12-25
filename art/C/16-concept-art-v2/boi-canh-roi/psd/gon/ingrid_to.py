"""Tiểu cảnh Xưởng với Ingrid to hơn 1,25 lần, chân giữ chỗ cũ, máy và bàn giữ nguyên. python -X utf8 -I gon/ingrid_to.py"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from PIL import Image, ImageDraw
from psd_tools import PSDImage

import nhanvat as nv
from keo import hop

K = 1.25
RA = nv.O.parent
# khung cắt của 3-xuong-canh-tay-may-theo-keo.png: cảnh ở (40, 40), người (149, 573) tới (620, 1120)
CX, DAY, CAO = 384, 1120, 547 * K
nguoi, _, dau, giay, _, (rx, ry) = nv.VAI[2]
assert nguoi == "INGRID", nguoi
phan = nv.cac_bo_phan(PSDImage.open(nv.O.parents[1] / "psd/the-novent-nhan-vat.psd"), nguoi)
theo = {p.name: p for p in phan}
x0, y0, x1, y1 = hop([l for p in phan for l in p])
s, ox = CAO / (y1 - y0), (x0 + x1) / 2
ds = [(p.name, list(p)) for p in phan]
if nguoi in nv.DAU:
    ds = nv.thay_dau(ds, nguoi)

im = Image.new("RGBA", (832, 1200))
canh = Image.open(RA / "3-xuong-canh-tay-may-gon.png").convert("RGBA")
b = canh.getchannel("A").point(lambda v: 255 * (v > 8)).getbbox()
im.alpha_composite(canh.crop(b), (40, 40))
fx = round(CX + (sum((theo[v].left + theo[v].right) / 2 for v in giay) / len(giay) - ox) * s)
fy = round(DAY + (max(theo[v].bottom for v in giay) - y1) * s)
t = (max(theo[v].bottom for v in giay) - theo[dau].top) * s / (nv.VAI[2][1] * nv.U)
rx, ry = round(rx * t), round(ry * t)
m = Image.new("L", (rx * 8 + 8, ry * 8 + 8))
ImageDraw.Draw(m).ellipse((4, 4, rx * 8 + 4, ry * 8 + 4), fill=120)
bong = Image.new("RGBA", (rx * 2 + 2, ry * 2 + 2), (58, 40, 96, 0))
bong.putalpha(m.resize(bong.size, Image.LANCZOS))
im.alpha_composite(bong, (fx - rx - 1, fy - ry - 2))
for _, lop in ds:  # dưới lên trên
    for l in lop:
        if l.width:
            a, x, y = nv.thu_nho(l, s, ox, y1)
            im.alpha_composite(a, (round(CX) + x, round(DAY) + y))
b = im.getchannel("A").point(lambda v: 255 * (v > 8)).getbbox()
im.crop((b[0] - 40, b[1] - 40, b[2] + 40, b[3] + 40)).save(RA / "3-xuong-canh-tay-may-ingrid-to.png")
print(im.size, b)
