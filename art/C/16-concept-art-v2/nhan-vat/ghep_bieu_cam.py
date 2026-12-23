"""Tờ biểu cảm 1920x1080: 4 mặt mỗi người, cắt từ ảnh 2x2. Chạy: python -X utf8 ghep_bieu_cam.py"""
import numpy as np
from PIL import Image, ImageDraw

from ghep_xoay import CAM, HONG, XAM, cam, hong, keo
from ghep_to import CHU, NEN, font

TEN = ("Bình thường", "Vui", "Lo", "Quyết tâm")
to = Image.new("RGB", (1920, 1080), NEN)
d = ImageDraw.Draw(to)
for r, (ten, f, loc, dich) in enumerate((("VIỆT", "viet", cam, CAM), ("NIAMH", "niamh", hong, HONG))):
    a = np.asarray(Image.open(f"gen/bieu-cam-{f}-a-1.png").convert("RGB"), float)
    m = loc(a)
    print(ten, "màu nhấn gốc", np.median(a[m], 0))
    im = Image.fromarray(keo(a, m, dich).round().astype("uint8"))
    y = 78 + r * 500
    d.text((40, y - 62), ten, font=font(40), fill=tuple(int(v) for v in dich))
    for k, t in enumerate(TEN):
        # chừa 2 px mép để không dính khe xám giữa các ô
        px, py = (14, 782)[k % 2] + 40, (16, 528)[k // 2]
        o = im.crop((px, py, px + 552, py + 480)).resize((445, 387), Image.LANCZOS)
        x = 40 + k * 465
        to.paste(o, (x, y))
        d.rectangle((x, y, x + 444, y + 386), outline=(196, 198, 206))
        d.text((x + 222 - d.textlength(t, font=font(24)) / 2, y + 392), t, font=font(24), fill=CHU)
d.text((40, 1050), "Ảnh AI, concept, duyệt 2026-12-24", font=font(14, False), fill=XAM)
to.save("bieu-cam-hai-nguoi.png")
