"""Kéo màu nhấn và chàm của hình nhân vật về đúng mã, giữ nguyên bóng và nét.
python -X utf8 -I keo_mau.py vào.png ra.png x0-x1:mã[,mã] ...   (mã: cam ngoc chanh hong cham, x theo phần trăm bề ngang)"""
import sys
import numpy as np
from PIL import Image, ImageFilter
import colorsys

# chàm nâng sáng từ 3A3A5C để nét và bóng trên áo tối còn đọc được
# mã đích, khoảng sắc độ (độ), độ bão hòa tối thiểu, độ sáng thấp nhất và cao nhất
MAU = {"cam": ("F26B1D", 15, 35, .72, .75, 1), "ngoc": ("1FB5D6", 175, 200, .55, .5, 1), "chanh": ("D8E21F", 54, 72, .6, .6, 1),
       "hong": ("D6309B", 310, 348, .42, .5, 1), "cham": ("474770", 230, 275, .2, .27, .62)}


def hsv(a):
    mx, mn = a.max(2), a.min(2)
    c = mx - mn
    m = np.maximum(c, 1e-6)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    h = np.where(mx == r, ((g - b) / m) % 6, np.where(mx == g, (b - r) / m + 2, (r - g) / m + 4)) * 60
    return h, c / np.maximum(mx, 1e-6), mx


def keo(a, ten):
    ma, h0, h1, smin, v0, v1 = MAU[ten]
    dich = np.array([int(ma[i:i + 2], 16) / 255 for i in (0, 2, 4)])
    h, s, v = hsv(a)
    m = (h >= h0) & (h <= h1) & (s >= smin) & (v >= v0) & (v <= v1)
    if m.sum() < 500:
        return a, None
    # lấy màu nền chính của mảng: nửa sáng, bỏ bóng
    cu = np.median(a[m & (v >= np.median(v[m]))], 0)
    w = np.asarray(Image.fromarray((m * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(.7)), float)[..., None] / 255
    return np.clip(a * (1 + w * (dich / np.maximum(cu, .04) - 1).clip(-.7, 1.5)), 0, 1), cu


if __name__ == "__main__":
    vao, ra, *vung = sys.argv[1:]
    a = np.asarray(Image.open(vao).convert("RGB"), float) / 255
    W = a.shape[1]
    for o in vung:
        x, ds = o.split(":")
        x0, x1 = (round(int(i) * W / 100) for i in x.split("-"))
        for t in ds.split(","):
            a[:, x0:x1], cu = keo(a[:, x0:x1].copy(), t)
            print(vao, x, t, "không thấy" if cu is None else "từ " + "".join(f"{round(i * 255):02X}" for i in cu) + " về " + MAU[t][0])
    Image.fromarray((a * 255).round().astype("uint8")).save(ra)
