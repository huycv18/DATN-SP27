"""Bản gen Maro cải trang tự thêm huy hiệu ba vạch lên mũ và hộp hàng: tô lại, vẽ một vạch lục rất mờ ở gáy. python -I sua_maro.py"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

f = Path(__file__).resolve().parent / "gen" / "maro-cai-trang-v2-1.png"
a = np.array(Image.open(f).convert("RGB")).astype(int)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
luc = ndimage.binary_dilation((g - b > 30) & (g - r > 6), iterations=5)
gan = ndimage.distance_transform_edt(luc, return_distances=False, return_indices=True)
a[luc] = ndimage.median_filter(a[gan[0], gan[1]], size=(5, 5, 1))[luc]
im = Image.fromarray(a.astype(np.uint8)).convert("RGBA")
im.convert("RGB").save(f)

# Vá vệt loang chỗ huy hiệu: nội suy dọc chiều nếp gấp để đường nếp không đứt, rồi kẻ vạch gáy.
a = np.array(Image.open(f).convert("RGB")).astype(float)
vung = Image.new("L", a.shape[1::-1])
ImageDraw.Draw(vung).polygon([(570, 245), (600, 208), (668, 238), (664, 275), (630, 352), (572, 352)], fill=1)
m = np.array(vung) > 0
d = np.array([-0.42, 1.0]) / np.hypot(0.42, 1.0)  # hướng nếp (x, y)
goc = a.copy()
for y, x in zip(*np.nonzero(m)):
    dau = []
    for chieu in (1, -1):
        t = 1
        while m[round(y + chieu * t * d[1]), round(x + chieu * t * d[0])]:
            t += 1
        t += 2
        dau.append((t, goc[round(y + chieu * t * d[1]), round(x + chieu * t * d[0])]))
    (t1, c1), (t2, c2) = dau
    a[y, x] = (c1 * t2 + c2 * t1) / (t1 + t2)
im = Image.fromarray(a.astype(np.uint8)).convert("RGBA")
lop = Image.new("RGBA", im.size)
ImageDraw.Draw(lop).line([(652, 268), (662, 320), (660, 372)], fill=(124, 252, 58, 45), width=5, joint="curve")
Image.alpha_composite(im, lop).convert("RGB").save(f)
