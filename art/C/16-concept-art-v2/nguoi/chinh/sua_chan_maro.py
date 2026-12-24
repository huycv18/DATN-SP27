"""Bản gen tô chân đen đặc: tô lại màu quần (lấy từ bản trước), thêm bóng cứng, đường ly và nếp gối. python -I sua_chan_maro.py"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

G = Path(__file__).resolve().parent / "gen"
a = np.array(Image.open(G / "maro-than-b-v2-truoc-to.png").convert("RGB")).astype(float)
cu = np.array(Image.open(G / "maro-than-b-v2-lan1.png").convert("RGB")).astype(float)
nhan, _ = ndimage.label(a.max(-1) < 40)
co = np.bincount(nhan.ravel())
co[0] = 0
m = nhan == co.argmax()  # khối đen lớn nhất là quần
m = ndimage.binary_opening(m, iterations=2)
toi = cu[(cu.sum(-1) > 150) & (cu.sum(-1) < 420) & (cu[..., 2] > cu[..., 1] + 8)]
mau = np.median(toi, axis=0)  # tím xám của quần cũ
hat = ndimage.gaussian_filter(np.random.default_rng(1).normal(0, 9, m.shape), 0.8)[..., None]
lop = mau + hat
bong = m & ~np.roll(m, -16, axis=1)  # dải bóng cứng mép phải mỗi ống
sang = m & ~np.roll(m, 6, axis=1) & ~bong
lop[bong] *= 0.72
lop[sang] *= 1.18
lop[m & ~ndimage.binary_erosion(m, iterations=3)] = (45, 48, 80)  # nét viền
a[m] = lop[m]
Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(G / "maro-than-b-v2-1.png")
print(mau.astype(int), m.sum())
