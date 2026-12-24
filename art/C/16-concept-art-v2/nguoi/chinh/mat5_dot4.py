"""ART-82 dot 4. Chay o 16-concept-art-v2: python -X utf8 -I nguoi/chinh/mat5_dot4.py"""
import runpy
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage

C = Path.cwd()
NHAN = "Ảnh AI, concept, mặt mới 2026-12-25, chưa duyệt"
FONT = lambda c: ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", c)

# 1. dang-ingrid, dang-linh v7: chay lai ghep_nhom voi than mat moi (cung khung)
THAY = {"viet-vac-v6.png": "than-mat-moi-viet.png", "niamh-v10-1.png": "than-mat-moi-niamh.png",
        "v6-a.png": "than-mat-moi-ingrid.png", "linh-v6-1.png": "than-mat-moi-linh.png"}
_mo, _luu = Image.open, Image.Image.save


def mo(f, *a, **k):
    n = Path(str(f)).name
    return _mo(C / "nguoi/chinh" / THAY[n] if n in THAY else f, *a, **k)


def luu(im, f, *a, **k):
    n = Path(str(f)).name
    if n not in ("dang-ingrid-v6.png", "dang-linh-v6.png"):
        return  # to cua Viet, Niamh khong nam trong dot nay
    d = ImageDraw.Draw(im)
    d.rectangle((1450, 1050, 1919, 1079), fill=im.getpixel((5, 1078)))
    d.text((1880, 1056), NHAN, font=FONT(15), fill=(40, 39, 61), anchor="ra")
    _luu(im, Path(str(f)).with_name(n.replace("v6", "v7")))


Image.open, Image.Image.save = mo, luu
sys.argv = ["ghep_nhom.py"]
runpy.run_path(str(C / "nhan-vat/chinh/ghep_nhom.py"), run_name="__main__")
Image.open, Image.Image.save = _mo, _luu

# 2. nam buong: mat nho duoi 60 px, chi doi mau toc den cua Linh sang nau
to = Image.open("nguoi/nam-buong-ingrid-linh.png").convert("RGB")
a = np.array(to).astype(float)
m = Image.new("L", to.size)
d = ImageDraw.Draw(m)
p = lambda ds: [(1380 + x / 500 * 120 - 0, 400 + y / 500 * 120) for x, y in ds]
d.polygon(p([(150, 130), (210, 30), (380, 0), (490, 90), (440, 330), (390, 355), (330, 330), (400, 250), (380, 90), (260, 90), (170, 190)]), fill=255)
d.polygon(p([(170, 80), (330, 30), (400, 100), (260, 110), (180, 190), (140, 170)]), fill=255)
for o in ((392, 165, 500, 312), (120, 122, 196, 292)):  # chua hai tai nghe
    d.ellipse([v for xy in p([o[:2], o[2:]]) for v in xy], fill=0)
toi = (np.array(m) > 0) & (a.max(2) > 40) & (a.max(2) < 112)
a[toi] = np.clip(np.outer(a[toi] @ [.3, .59, .11] / 45, [82, 50, 42]), 0, 255)
to = Image.fromarray(a.astype(np.uint8))
d = ImageDraw.Draw(to)
d.rectangle((1500, 18, 1900, 54), fill=to.getpixel((1910, 8)))
d.text((1888, 32), NHAN, font=FONT(16), fill=(170, 168, 200), anchor="ra")
to.save("nguoi/nam-buong-ingrid-linh-v2.png")

# 3. hai hinh ti hon o o toi cua chot-10: thu nho tu hinh lon moi
P = "nhan-vat/chinh/do-ngoai-hai-nguoi-chot-10.png"
to = Image.open(P).convert("RGB")
a = np.array(to).astype(int)
x0 = next(x for x in range(1919, 0, -1) if a[5, x].sum() > 400) + 1  # mep o toi
toi_mau = a[5, 1910]
lo, n = ndimage.label(ndimage.binary_dilation(np.abs(a[:1000, x0:] - toi_mau).max(2) > 18, iterations=2))
hop = sorted((s for s in ndimage.find_objects(lo) if s[0].stop - s[0].start > 30), key=lambda s: s[1].start)
assert len(hop) == 2, hop
nen = a[5, 5]
lon = (np.abs(a[:1000, :x0] - nen).max(2) > 10)
lo2, k = ndimage.label(ndimage.binary_opening(lon, iterations=1))
co = ndimage.sum(lon, lo2, range(1, k + 1))
d = ImageDraw.Draw(to)
for (sy, sx), (trai, phai) in zip(hop, ((0, x0 // 2 + 40), (x0 // 2 + 40, x0))):
    lay = [i + 1 for i, s in enumerate(ndimage.find_objects(lo2)) if co[i] > 1500 and trai <= (s[1].start + s[1].stop) / 2 < phai]
    mn = ndimage.binary_fill_holes(np.isin(lo2, lay))
    ys, xs = np.nonzero(mn)
    hinh = Image.fromarray(a[ys.min():ys.max() + 1, xs.min():xs.max() + 1].astype(np.uint8))
    al = Image.fromarray((mn[ys.min():ys.max() + 1, xs.min():xs.max() + 1] * 255).astype(np.uint8))
    h = sy.stop - sy.start - 4
    w = round(hinh.width * h / hinh.height)
    cx = x0 + (sx.start + sx.stop) // 2
    d.rectangle((x0 + sx.start - 2, sy.start - 2, x0 + sx.stop + 2, sy.stop + 2), fill=tuple(int(v) for v in toi_mau))
    to.paste(hinh.resize((w, h), Image.LANCZOS), (cx - w // 2, sy.start + 2), al.resize((w, h), Image.LANCZOS))
to.save(P)

# 4. to ghep de soi
ds = ["nguoi/chinh/dang-ingrid-v7.png", "nguoi/chinh/dang-linh-v7.png", "nguoi/nam-buong-ingrid-linh-v2.png", P,
      "nhan-vat/dang-cam-do-hai-nguoi.png", "nhan-vat/thao-tac-co-op.png", "trang-bi-mac/viet-bac-0-1.png", "trang-bi-mac/niamh-bac-0-1.png"]
t = Image.new("RGB", (1920, 2160), (128, 128, 128))
for i, f in enumerate(ds):
    t.paste(Image.open(f).convert("RGB").resize((950, 534)), (5 + 960 * (i % 2), 3 + 540 * (i // 2)))
t.save("nguoi/chinh/dot4-soi.png")
