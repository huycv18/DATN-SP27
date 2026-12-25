"""Sáu nhân vật có tiểu cảnh, mỗi người một trang A3 để làm standee. python -X utf8 standee.py  ->  standee-moi-nguoi-a3.pdf, xem-standee.png"""
import tempfile
from pathlib import Path

from PIL import Image

import dung as d

pdf, d.O = d.O, Path(tempfile.mkdtemp())  # to() ghi PNG phụ vào d.O, không đè co-canh/
d.VIEN, d.KHE = 5, 14
trang = []
for ten, f in d.CANH:
    im = d.gon(Image.open(d.ROI / f"{f}.png").convert("RGBA"))
    d.W, d.H = (420, 297) if im.width > im.height else (297, 420)
    trang.append(d.to("standee", [(ten, im, 1)], 1))
trang[0].save(pdf / "standee-moi-nguoi-a3.pdf", save_all=True, append_images=trang[1:], resolution=d.DPI, quality=95)
xem = Image.new("RGB", (1860, 1260), "gray")
for n, t in enumerate(trang):
    t.thumbnail((600, 600))
    xem.paste(t, (15 + n % 3 * 615, 15 + n // 3 * 620))
xem.save(pdf / "xem-standee.png")
