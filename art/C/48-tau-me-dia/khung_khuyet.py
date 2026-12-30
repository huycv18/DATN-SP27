"""Khung dẫn bốn kiểu đĩa khuyết, đúng tỉ lệ (GD-207). python -B -X utf8 khung_khuyet.py <thư mục ra>
Bề ngang đĩa = EM trạm Ember, Ember rộng 0,8 cửa khoang."""
import sys, numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import binary_erosion
W, H, B, NGHIENG, EM = 1774, 887, 1360, .5, 18; CUA = B / EM / .8; DAY = round(CUA * 1.3); CX, CY = W / 2, 375; R = B / 2; HUONG = np.radians(62)   # hướng khuyết: xuống, hơi sang phải
def hinh(k):                                                            # mặt nạ nhìn thẳng từ trên, chiếu xuống màn
    y, x = np.mgrid[:H, :W]; X = (x - CX) / R; Y = (y - CY) / R / NGHIENG; r = np.hypot(X, Y); d = lambda t: np.hypot(X - t * np.cos(HUONG), Y - t * np.sin(HUONG)); g = np.abs((np.arctan2(Y, X) - HUONG + np.pi) % (2 * np.pi) - np.pi); u = X * np.cos(HUONG) + Y * np.sin(HUONG); v = -X * np.sin(HUONG) + Y * np.cos(HUONG)
    if k == "k1": return (r < 1) & (d(1.02) > .56), -.22
    if k == "k2": return (r < 1) & ~((np.abs(v) < .34) & (u > .1)) & (d(.1) > .34), -.46
    if k == "k4": return (r < 1) & (d(.2) > .5) & ((g > .5) | (u < 0)), -.66      # vành dày phía mũi, mỏng dần về hai đuôi
    return ((r < 1) & (r > .66) & (g > .56)) | (r < .4) | ((np.abs(v) < .16) & (u < -.3) & (r < .8)), 0
def khung(k):
    m, vom = hinh(k); o = Image.new("RGB", (W, H), "#9DB39A"); d = ImageDraw.Draw(o); than = np.zeros((H, W), bool)
    for t in range(DAY, 0, -1): than |= np.roll(m, t, 0)
    a = np.asarray(o).copy(); a[than] = (92, 80, 122); vien = m & ~binary_erosion(m, iterations=16); a[m] = (160, 146, 188); a[vien] = (236, 120, 44); o = Image.fromarray(a); d = ImageDraw.Draw(o)
    n = int(2 * np.pi * R / (CUA * 1.22))
    for q in range(n):                                                  # cửa khoang trên mặt vành quay về máy
        t = 2 * np.pi * q / n; x, y = CX + R * np.cos(t), CY + R * NGHIENG * np.sin(t)
        if np.sin(t) < .12 or not m[int(y - 4), int(x - 6 * np.cos(t))]: continue
        rx = CUA / 2 * max(.25, abs(np.sin(t))); yy = y + DAY * .52; d.ellipse((x - rx, yy - CUA / 2, x + rx, yy + CUA / 2), "#B9ABD0", "#1D1A3A", 4)
    x, y = CX + vom * R * np.cos(HUONG), CY + vom * R * NGHIENG * np.sin(HUONG); q = R * .22; d.pieslice((x - q, y - q * .95, x + q, y + q * .95), 180, 360, "#CFC4E2", "#1D1A3A", 4); d.pieslice((x - q, y - q * .5, x + q, y + q * .5), 0, 180, "#CFC4E2", "#1D1A3A", 4); return o
if __name__ == "__main__": [khung(k).save(f"{sys.argv[1]}/khung-{k}.png") for k in ("k1", "k2", "k3", "k4")]
