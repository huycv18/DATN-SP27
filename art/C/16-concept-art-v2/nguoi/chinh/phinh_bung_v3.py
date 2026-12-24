"""Bản c bụng gần phẳng: phình ngang nhẹ quanh bụng cho rộng nhất ở bụng, phần ngoài dời ra chứ không méo.
Chạy trong chinh/: python -X utf8 phinh_bung_v3.py   (ra gen/v3-ingrid-d.png)
"""
import numpy as np
from PIL import Image
from scipy import ndimage

S, R, Y, RONG = 1.2, 245, 790, 150   # độ phình, nửa bề ngang tạp dề, tâm bụng, độ lan
a = np.asarray(Image.open("gen/v3-ingrid-c-1.png").convert("RGB"), float)
h, w = a.shape[:2]
y, x = np.mgrid[0:h, 0:w].astype(float)
s = 1 + (S - 1) * np.exp(-(((y - Y) / RONG) ** 2))
d = x - 512
ad = np.abs(d)
nguon = 512 + np.sign(d) * np.where(ad < R * s, ad / s, ad - R * (s - 1))
ra = np.stack([ndimage.map_coordinates(a[..., i], [y, nguon], order=3, mode="nearest") for i in range(3)], -1)
Image.fromarray(ra.clip(0, 255).astype("uint8")).save("gen/v3-ingrid-d.png")
