"""Bản sinh v3 ra bụng như quả bóng: bóp ngang phần thân giữa 13%, tay dời vào chứ không méo.
Chạy trong chinh/: python -X utf8 bop_bung_v3.py   (ra gen/v3-ingrid-b.png)
"""
import numpy as np
from PIL import Image
from scipy import ndimage

S, R = .87, 322  # tỉ lệ bóp, nửa bề ngang thân
a = np.asarray(Image.open("gen/v3-ingrid-a-1.png").convert("RGB"), float)
h, w = a.shape[:2]
y, x = np.mgrid[0:h, 0:w].astype(float)
# mức bóp theo chiều cao: 0 ở vai và gối, 1 ở bụng, chuyển mượt
muc = np.clip((y - 300) / 320, 0, 1) * np.clip((1360 - y) / 380, 0, 1)
muc = muc * muc * (3 - 2 * muc)
s = 1 - (1 - S) * muc
d = x - 512
ad = np.abs(d)
nguon = 512 + np.sign(d) * np.where(ad < R * s, ad / s, ad + R * (1 - s))
ra = np.stack([ndimage.map_coordinates(a[..., i], [y, nguon], order=3, mode="nearest") for i in range(3)], -1)
Image.fromarray(ra.clip(0, 255).astype("uint8")).save("gen/v3-ingrid-b.png")
