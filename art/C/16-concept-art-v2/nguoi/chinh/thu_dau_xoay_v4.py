"""Bản sinh bốn góc lượt 1 đầu to hơn dáng đã duyệt: thu đầu bốn góc còn 0,83 quanh chân cổ.
Chạy trong chinh/: python -X utf8 thu_dau_xoay_v4.py   (ra khung/xoay-ingrid-v4-b.png)
"""
import numpy as np
from PIL import Image
from scipy import ndimage

S, CO = .83, 515
COT = ((0, 400, 212), (400, 790, 590), (790, 1100, 945), (1100, 1536, 1310))  # mép trái, mép phải, trục cổ
a = np.asarray(Image.open("gen/v4-xoay-a-1.png").convert("RGB"), float)
h, w = a.shape[:2]
oy, ox = np.mgrid[0:h, 0:w].astype(float)
sy = np.where(oy <= CO, CO - (CO - oy) / S, oy)
sx = ox.copy()
for trai, phai, cx in COT:
    m = (ox >= trai) & (ox < phai)
    t = np.clip((oy - 495) / 40, 0, 1)
    gan = np.where(oy <= 495, 1.0, np.clip((100 - np.abs(ox - cx)) / 45, 0, 1))
    f = 1 + (S + (1 - S) * t - 1) * gan
    sx[m] = (cx + (ox - cx) / f)[m]
ra = np.stack([ndimage.map_coordinates(a[..., i], [sy, sx], order=3, mode="nearest") for i in range(3)], -1)
Image.fromarray(ra.clip(0, 255).astype("uint8")).save("khung/xoay-ingrid-v4-b.png")
