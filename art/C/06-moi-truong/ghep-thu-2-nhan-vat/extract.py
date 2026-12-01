"""Tach 8 dang nhan vat khoi tam sprite sheet (nen xam tim, bong xam).

Bong do va nen deu la mau xam tim ngả đều (ti le RGB gan nhau), con nhan vat
co mau lech (cam, trang, den, hong). Dung ti le do de loai bong, khong dung nguong do sang.
"""
import os, sys
import numpy as np
from PIL import Image

D = sys.argv[1]
OUT = os.path.join(D, "sprites")
os.makedirs(OUT, exist_ok=True)

src = np.asarray(Image.open(os.path.join(D, "src2.png")).convert("RGB")).astype(float)
H, W, _ = src.shape
BG = np.array([178.0, 171.0, 199.0])

dist_bg = np.abs(src - BG).sum(2)
ratio = src / BG
spread = ratio.max(2) - ratio.min(2)
# pixel gan nen hoac bong: cung ti le tren 3 kenh, toi hon nen mot chut
bgish = dist_bg < 30
shadowish = (spread < 0.06) & (ratio.mean(2) > 0.55) & (ratio.mean(2) < 1.02) & (dist_bg < 130)
char = ~(bgish | shadowish)

try:
    from scipy import ndimage as ndi
    have_scipy = True
except ImportError:
    have_scipy = False

if have_scipy:
    char = ndi.binary_opening(char, iterations=1)
    char = ndi.binary_closing(char, iterations=2)
    grow = ndi.binary_dilation(char, iterations=8)
    lab, n = ndi.label(grow)
    objs = ndi.find_objects(lab)
else:
    raise SystemExit("can scipy")

print("components", n)
boxes = []
for i, sl in enumerate(objs, start=1):
    area = int((char[sl] & (lab[sl] == i)).sum())
    if area < 2000:
        continue
    y0, y1 = sl[0].start, sl[0].stop
    x0, x1 = sl[1].start, sl[1].stop
    boxes.append((y0, x0, y1, x1, area, i))

boxes.sort(key=lambda b: (b[0] > 400, b[1]))
for k, (y0, x0, y1, x1, area, i) in enumerate(boxes):
    row = 1 if y0 > 400 else 0
    print(f"{k}: row{row} box x{x0}-{x1} y{y0}-{y1} w{x1-x0} h{y1-y0} area{area}")
    m = (lab == i) & char
    m = ndi.binary_fill_holes(m)
    crop = src[y0:y1, x0:x1]
    alpha = m[y0:y1, x0:x1].astype(np.uint8) * 255
    rgba = np.dstack([crop.astype(np.uint8), alpha])
    Image.fromarray(rgba, "RGBA").save(os.path.join(OUT, f"sp_r{row}_{k}.png"))

# bang tom tat de chon dang
print("saved to", OUT)
