"""Thêm người đang bay vào map, sáng quanh người, tối dần ra rìa. Ra bay/. python -X utf8 -I nguoi_bay.py [tên ...]"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

O = Path(__file__).resolve().parent
NG = O.parents[1] / "12-nhan-dien/pano/nen"  # hai hình bay đã chốt, đã lột nền bằng dung_nen.py
W, H = 1920, 1080
BO = {  # map: file, người, lật, xoay, cao, tâm người, bóng dưới sàn (x, y) hoặc không
    "bai-xe": ("n1-bai-xe-v7.png", "niamh", True, 14, 330, (1010, 720), None),
    "cang": ("t3-cang-v4.png", "viet", False, -6, 340, (775, 660), (790, 930)),
    "xuong": ("t2-xuong-v4.png", "niamh", False, -8, 340, (650, 670), (655, 950)),
    "vuong-mien-da": ("gen/n2-song-1.png", None, False, 0, 0, (680, 800), None)}
(O / "bay").mkdir(exist_ok=True)
yy, xx = np.mgrid[:H, :W].astype(np.float32)
for ten in sys.argv[1:] or BO:
    f, ai, lat, xoay, cao, (x, y), bong = BO[ten]
    a = Image.open(O / f).convert("RGB")
    v = np.asarray(a.resize((W, H), Image.LANCZOS)).astype(np.float32)
    if bong:
        d = np.hypot((xx - bong[0]) / 105, (yy - bong[1]) / 52)
        v *= (1 - .5 * np.clip(1.25 - d, 0, 1))[..., None]
    d = np.hypot((xx - x) / 1180, (yy - y) / 800)
    k = np.clip((d - .14) / .86, 0, 1)
    k = (k * k * (3 - 2 * k))[..., None]
    v *= (1.2 - .92 * k) * (np.array((1.05, 1, .95), np.float32) * (1 - k) + np.array((.88, .92, 1.1), np.float32) * k)
    q = np.exp(-(np.hypot(xx - x, (yy - y) * 1.1) / 270) ** 2)[..., None]  # quầng sáng sát người
    v = 255 - (255 - np.clip(v, 0, 255)) * (1 - q * np.array((.36, .32, .42), np.float32) * (1 if bong else .55))
    im = Image.fromarray(np.clip(v, 0, 255).astype(np.uint8))
    if ai:
        n = Image.open(NG / f"ngoai-{ai}.png")
        n = n.crop(n.getchannel("A").point(lambda t: 255 * (t > 40)).getbbox())
        if lat:
            n = n.transpose(Image.FLIP_LEFT_RIGHT)
        n = n.convert("RGBa").rotate(xoay, Image.BICUBIC, expand=True)
        n = n.resize((round(n.width * cao / n.height), cao), Image.LANCZOS).convert("RGBA")
        vien = Image.new("L", (n.width + 40, n.height + 40))
        vien.paste(n.getchannel("A"), (20, 20))
        ox, oy = x - n.width // 2, y - n.height // 2
        im.paste((255, 226, 178), (ox - 20, oy - 20), vien.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(9)).point(lambda t: round(t * .55)))
        im.paste((38, 28, 62), (ox - 20, oy - 20), vien.filter(ImageFilter.MaxFilter(3)))  # nét viền đậm như đồ vật trong map
        im.paste(n, (ox, oy), n)
    im.save(O / f"bay/{ten}.png")
o = Image.new("RGB", (W, H))
for i, ten in enumerate(BO):
    o.paste(Image.open(O / f"bay/{ten}.png").resize((W // 2, H // 2), Image.LANCZOS), (i % 2 * W // 2, i // 2 * H // 2))
o.save(O / "gen/soi-bay.png")
