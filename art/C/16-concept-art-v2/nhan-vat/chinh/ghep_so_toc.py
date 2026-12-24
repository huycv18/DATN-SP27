"""Tờ so tóc Niamh: hình đang chốt, A, B cùng cỡ, kèm tô đen.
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


hinh = [("Đang chốt", goc), ("A: đung đưa nhẹ", lay("a")), ("B: bay rõ", lay("b"))]
mat_na = [cat(im) for _, im in hinh]
ys = np.nonzero(np.any(mat_na, axis=0))[0]
xs = np.nonzero(np.any(mat_na, axis=0))[1]
khung = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)  # cùng một khung nên cùng cỡ
to = Image.new("RGB", (1920, 1080), NEN)
d = ImageDraw.Draw(to)
d.text((40, 24), "NIAMH, so tóc", font=font(40), fill=HONG)
for (ten, im), mn, x in zip(hinh, mat_na, (330, 960, 1590)):
    rgba = im.convert("RGBA")
    rgba.putalpha(Image.fromarray((mn * 255).astype("uint8")))
    c = rgba.crop(khung)
    to_lon = c.resize((round(c.width * 660 / c.height), 660), Image.LANCZOS)
    to.paste(to_lon, (x - to_lon.width // 2, 80), to_lon)
    d.text((x, 748), ten, font=font(24), fill=CHU, anchor="ma")
    nho = c.resize((round(c.width * 250 / c.height), 250), Image.LANCZOS)
    to.paste(Image.new("RGB", nho.size, (30, 34, 66)), (x - nho.width // 2, 790), nho.getchannel("A"))
d.text((1890, 1056), "Ảnh AI, concept, chưa duyệt", font=font(14, False), fill=XAM, anchor="ra")
to.save(O / "so-toc-niamh.png")
