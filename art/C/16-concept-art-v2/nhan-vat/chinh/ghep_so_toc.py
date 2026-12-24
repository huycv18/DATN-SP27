"""Tờ so tóc Niamh: A, B, C (C cỡ lớn nhất), kèm tô đen.
Mặt và thân ảnh sinh khớp bản chốt nên không ghép đè.  Chạy: python -X utf8 -I ghep_so_toc.py
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

O = Path(__file__).resolve().parent
sys.dont_write_bytecode = True
sys.path.insert(0, str(O.parents[2] / "05-nhan-vat" / "style-citizen-sleeper"))
from ghep_to import CHU, NEN, font  # noqa: E402

HONG, XAM = (214, 48, 155), (110, 112, 125)
goc = Image.open(O / "gen/niamh-v7-1.png").convert("RGB")


def lay(k):
    return Image.open(O / f"gen/niamh-toc-{k}2-1.png").convert("RGB").resize(goc.size, Image.LANCZOS)


def cat(im):
    a = np.asarray(im, int)
    nen = np.median(a[:20], (0, 1))
    lech = np.abs(a - nen).sum(2)
    mm = lech > 16
    lo, so = ndimage.label(ndimage.binary_fill_holes(mm) & ~mm)
    for i, giua in enumerate(ndimage.median(lech, lo, range(1, so + 1)), 1):
        if giua > 6:  # lỗ là vải trắng thì lấp, lỗ đúng màu nền là khe hở thì giữ
            mm |= lo == i
    nhan, n = ndimage.label(ndimage.binary_dilation(mm, iterations=2))
    mm &= nhan == 1 + np.argmax(ndimage.sum(mm, nhan, range(1, n + 1)))
    return mm


v8 = Image.open(O / "gen/niamh-v8-1.png").convert("RGB").resize(goc.size, Image.LANCZOS)
hinh = [("A: đung đưa nhẹ", lay("a")), ("B: bay rõ", lay("b")), ("C: kiểu B, đung đưa như A", v8)]
mat_na = [cat(im) for _, im in hinh]
ys, xs = np.nonzero(np.any(mat_na, axis=0))
khung = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)  # cùng một khung nên cùng tỉ lệ
to = Image.new("RGB", (1920, 1080), NEN)
d = ImageDraw.Draw(to)
d.text((40, 24), "NIAMH, so tóc", font=font(40), fill=HONG)
# C to nhất: (tâm x, đỉnh, cao hình, đỉnh tô đen, cao tô đen)
CHO = ((240, 240, 500, 790, 250), (690, 240, 500, 790, 250), (1420, 30, 960, 440, 420))
for (ten, im), mn, (x, y, cao, yd, caod) in zip(hinh, mat_na, CHO):
    rgba = im.convert("RGBA")
    rgba.putalpha(Image.fromarray((mn * 255).astype("uint8")))
    c = rgba.crop(khung)
    co = lambda h: c.resize((round(c.width * h / c.height), h), Image.LANCZOS)
    lon, nho = co(cao), co(caod)
    to.paste(lon, (x - lon.width // 2, y), lon)
    d.text((x, y + cao + 8), ten, font=font(24), fill=CHU, anchor="ma")
    xd = 1800 - nho.width // 2 if cao > 600 else x - nho.width // 2
    to.paste(Image.new("RGB", nho.size, (30, 34, 66)), (xd, yd), nho.getchannel("A"))
d.text((1890, 1056), "Ảnh AI, concept, chưa duyệt", font=font(14, False), fill=XAM, anchor="ra")
to.save(O / "so-toc-niamh.png")
