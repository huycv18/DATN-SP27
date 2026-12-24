"""Sửa sau khi sinh: đổi bên mặt nạ góc 3/4 Daskel, tô áo tối hàng lộ mặt Maro. python -X utf8 -I sua_v4.py"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

G = Path(__file__).resolve().parent / "gen"

# 1. góc 3/4: nửa lục phải ở bên trái của nhân vật (bên phải màn hình). Tạo tệp mới, giữ bản sinh.
a = np.array(Image.open(G / "daskel-goc-v4-1.png").convert("RGB")).astype(float)
o = a[40:160, 640:740]
r, gr, b = o[..., 0], o[..., 1], o[..., 2]
luc, _ = ndimage.label((gr > 180) & (b < 120))
toi, _ = ndimage.label((o.mean(-1) < 60) & (o.mean(-1) > 22))
# mảng lục mặt nạ: thành phần lục lớn nhất (vòng gai mảnh và sẫm hơn). Mảng tối: thành phần chứa điểm giữa nửa phải
mL = luc == np.bincount(luc.ravel())[1:].argmax() + 1
mT = toi == toi[50, 70]
# đường hàm từ cằm (687, 136) lên gáy (718, 114): dưới đường đó là cổ, giữ nguyên
yy, xx = np.mgrid[40:160, 640:740]
mT &= yy < 136 - (xx - 687) * 22 / 31
assert 200 < mL.sum() < 3000 and toi[50, 70] and 200 < mT.sum() < 3000, (mL.sum(), mT.sum(), toi[50, 70])
mau_luc, mau_toi = np.median(o[mL], 0), np.median(o[mT], 0)
ca = ndimage.binary_closing(mL | mT, iterations=3) & (yy <= 136 - (xx - 687) * 22 / 31 + 1)
trai = ndimage.binary_dilation(mL, iterations=2)
o[ca & trai] = mau_toi
o[ca & ~trai] = mau_luc
Image.fromarray(a.astype(np.uint8)).save(G / "daskel-goc-v4-2.png")

# 2. Maro lộ mặt, hàng dưới: chỉ tô mảng trắng dưới cổ
a = np.array(Image.open(G / "bieu-cam-v2-1.png").convert("RGB")).astype(float)
y0 = 686
o = a[y0:]
lum = o.mean(-1)
nen = np.median(a[445:450], axis=(0, 1))
# mảng sáng khép kín bởi nét mực, không chạm nền
sang = (lum > 128) & (o[..., 1] - o[..., 2] < 40)
nhan, n = ndimage.label(sang & (np.abs(o - nen).max(-1) > 4))
co = np.bincount(nhan.ravel())
nen_nhan, _ = ndimage.label(np.abs(o - nen).max(-1) <= 4)
nen_lon = np.isin(nen_nhan, np.unique(np.r_[nen_nhan[0], nen_nhan[:, 0], nen_nhan[:, -1]])) & (nen_nhan > 0)
ao = (co[nhan] > 300) & (nhan > 0)
ao = ndimage.binary_fill_holes(ao) & (lum > 60) & (o[..., 1] - o[..., 2] < 40) & ~nen_lon
ra = o.copy()
nhan, n = ndimage.label(ao)
for i in range(1, n + 1):
    m = nhan == i
    if m.sum() < 60:
        continue
    ys, xs = np.nonzero(m)
    x = xs.mean() % 443.5  # vị trí trong ô
    vai = m.sum() > 1500 and (x < 170 or x > 280) and ys.mean() + y0 < 800
    bong, sang_m = (np.array((30, 32, 56)), np.array((58, 62, 92))) if vai else (np.array((66, 72, 112)), np.array((106, 113, 154)))
    mo = ndimage.binary_dilation(m, iterations=1) & (lum > 60) & (o[..., 1] - o[..., 2] < 40) & ~nen_lon
    t = np.clip((lum - 175) / 50, 0, 1)[..., None]
    hat = ((lum - ndimage.uniform_filter(lum, 9)) * 0.5)[..., None]
    ra[mo] = (bong * (1 - t) + sang_m * t + hat.clip(-6, 6))[mo]
    if vai:  # viền sáng mảnh như giáp vai Daskel
        ra[m & ~ndimage.binary_erosion(m, iterations=3)] = (226, 222, 214)
a[y0:] = ra
Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(G / "bieu-cam-v4-duoi.png")
print("xong")
