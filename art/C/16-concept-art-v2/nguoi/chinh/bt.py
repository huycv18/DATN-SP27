"""Bản bóng tối Daskel bằng code. python -X utf8 -I bt.py 1|4|5  (ra gen/daskel-bt-N.png)
1 mặt chìm, 4 bớt lục, 5 = 1 và 4 áp lên bản 2."""
import shutil
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

G = Path(__file__).resolve().parent / "gen"
# mặt nạ trên ảnh gốc (toạ độ khoanh trên bản phóng 2 lần)
MAT = [(x / 2, y / 2) for x, y in ((1043, 141), (1070, 152), (1102, 185), (1126, 232), (1131, 268), (1117, 298), (1079, 336),
                                   (1040, 310), (1000, 282), (977, 258), (972, 222), (985, 184), (1010, 157))]
VONG = (527, 120, 108)  # tâm và bán kính vòng gai


def luc(a):
    return (a[..., 1] - a[..., 2] > 60) & (a[..., 1] > 110)


def mat_chim(a):
    m = Image.new("L", a.shape[1::-1])
    ImageDraw.Draw(m).polygon(MAT, fill=255)
    m = np.array(m) > 0
    khe = ndimage.binary_dilation(luc(a) & m, iterations=1)
    lum = a.mean(-1, keepdims=True)
    toi = np.array((26, 28, 50)) + (lum - lum[m].mean()) * 0.10
    w = ndimage.gaussian_filter((m & ~khe).astype(float), 0.7)[..., None]
    a = a * (1 - w) + toi * w
    # viền sáng mảnh chạy mép trái mặt nạ (ngược sáng)
    vien = m & ~ndimage.binary_erosion(m, iterations=3)
    vien[:, 510:] = False
    w = ndimage.gaussian_filter(vien.astype(float), 0.8)[..., None]
    return a * (1 - w) + np.array((216, 212, 202)) * w


def bot_luc(a):
    h, w = a.shape[:2]
    y, x = np.mgrid[:h, :w]
    m = Image.new("L", (w, h))
    ImageDraw.Draw(m).polygon(MAT, fill=255)
    giu = ((x - VONG[0]) ** 2 + (y - VONG[1]) ** 2 < VONG[2] ** 2) | (np.array(m) > 0)
    vach = ndimage.binary_dilation(luc(a), iterations=1) & (a[..., 1] - a[..., 2] > 25) & ~giu
    return np.where(vach[..., None], a * 0.35 + np.array((30, 32, 56)) * 0.65, a)


def doc(ten):
    return np.array(Image.open(G / f"{ten}.png").convert("RGB")).astype(float)


def ghi(a, ten):
    Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(G / f"{ten}.png")


def xoa_dia(a):
    """Bản 3 sinh ra có đĩa xám trong vòng gai: trả vùng xám trung tính trong vòng về màu nền, chừa mặt nạ."""
    h, w = a.shape[:2]
    y, x = np.mgrid[:h, :w]
    m = Image.new("L", (w, h))
    ImageDraw.Draw(m).polygon(MAT, fill=255)
    mat = ndimage.binary_dilation(np.array(m) > 0, iterations=5)
    co = ndimage.binary_dilation(mat, iterations=1) | ((abs(x - 527) < 30) & (y > 140) & (y < 185))
    xam = ((x - VONG[0]) ** 2 + (y - VONG[1]) ** 2 < 100 ** 2) & ~co & (a[..., 1] - a[..., 2] < 25) & (a.mean(-1) > 75)
    return np.where(ndimage.binary_dilation(xam, iterations=1)[..., None] & ~mat[..., None] & (a[..., 1] - a[..., 2] < 30)[..., None], a[5, 5], a)


n = sys.argv[1]
if n == "3":
    ghi(xoa_dia(doc("daskel-bt-3")), "daskel-bt-3")
elif n == "1":
    ghi(mat_chim(doc("daskel-vai-toi")), "daskel-bt-1")
elif n == "4":
    ghi(bot_luc(doc("daskel-vai-toi")), "daskel-bt-4")
else:
    ghi(mat_chim(bot_luc(doc("daskel-bt-2"))), "daskel-bt-5")
