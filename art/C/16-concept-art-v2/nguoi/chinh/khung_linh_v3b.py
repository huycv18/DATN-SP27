"""Linh còn 0,85 u: từ bản sinh a, rút cổ, thân dưới và chân, đầu to thêm 6% cho cùng cỡ đầu Niamh.
Chạy trong chinh/: python -X utf8 khung_linh_v3b.py   (ra khung/linh-v3b.png)
"""
import numpy as np
from PIL import Image
from scipy import ndimage

a = np.asarray(Image.open("gen/v3-linh-a-1.png").convert("RGB"), float)
h, w = a.shape[:2]
# mốc trên ảnh a: cằm, cổ áo, đai, gấu gi-lê, cổ chân; hệ số co từng đoạn
MOC, CO = (285, 320, 620, 950, 1420), (.75, .9, .82, .75)
ra_y = [MOC[-1]]
for i in range(len(CO) - 1, -1, -1):
    ra_y.insert(0, ra_y[0] - (MOC[i + 1] - MOC[i]) * CO[i])
tren = ra_y[0]
nguon_y = np.interp(np.arange(h), [tren - MOC[0], *ra_y, h], [0, *MOC, h])
nen = np.median(a[:40].reshape(-1, 3), 0)
y = np.repeat(nguon_y[:, None], w, 1)
x = np.repeat(np.arange(w)[None, :], h, 0)
ra = np.stack([ndimage.map_coordinates(a[..., i], [y, x], order=3, mode="nearest") for i in range(3)], -1)
ra[: int(tren - MOC[0])] = nen
im = Image.fromarray(ra.clip(0, 255).astype("uint8"))
# phóng đầu quanh chân cổ
T, cx, cy = 1.06, 456, int(round(tren))
hop = (340, cy - 165, 570, cy)
dau = im.crop(hop)
mat_na = Image.fromarray(((np.abs(np.asarray(dau, int) - nen).max(2) > 14) * 255).astype("uint8"))
moi = (round(dau.width * T), round(dau.height * T))
im.paste(tuple(int(v) for v in nen), hop)
im.paste(dau.resize(moi, Image.LANCZOS), (round(cx - (cx - hop[0]) * T), cy - moi[1]), mat_na.resize(moi, Image.LANCZOS))
im.save("khung/linh-v3b.png")
print("chân cổ ở y", cy)
