"""Thêm người vào map: ngoài trạm thì bay, trong trạm thì đứng dưới sàn. Sáng quanh người, tối dần ra rìa. Ra bay/. python -X utf8 -I nguoi_bay.py [tên ...]"""
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

O = Path(__file__).resolve().parent
NG = O.parents[1] / "12-nhan-dien/pano/nen"  # hai hình bay đã chốt, đã lột nền bằng dung_nen.py
W, H = 1920, 1080
CAO = 225  # mọi người cao bằng nhau trên khung 1080
BO = {  # map: file, người, lật, xoay, cao, tâm người, chân chạm sàn (trong trạm) hay không (ngoài trạm bay)
    "bai-xe": ("n1-bai-xe-v7.png", "ngoai-niamh", True, 14, CAO, (1110, 570), False),
    "cang": ("t3-cang-v4.png", "goc-viet-1", False, 0, CAO, (800, 700), True),
    "xuong": ("t2-xuong-v4.png", "goc-niamh-1", False, 0, CAO, (690, 770), True),
    "vuong-mien-da": ("gen/n2-song-1.png", "ngoai-viet", False, 12, CAO, (470, 590), False)}
VUNG = [(285, 150), (440, 90), (600, 70), (740, 70), (760, 170), (930, 125), (930, 200), (740, 270), (600, 420), (480, 520), (370, 580), (270, 530), (270, 450), (370, 380), (370, 320), (285, 290)]


def xoa_viet(im):
    """Việt dáng vươn tay vẽ liền trong tranh Vương miện đá, người dùng bỏ dáng này: xóa đi, lấp trời."""
    a = np.asarray(im).copy()
    v = Image.new("L", im.size)
    ImageDraw.Draw(v).polygon([(380 + x / 2, 660 + y / 2) for x, y in VUNG], fill=255)
    troi = np.median(a[850:900, 700:750].reshape(-1, 3), 0)
    m = (np.abs(a.astype(int) - troi).max(-1) > 16) & (np.asarray(v) > 0)
    m = ndimage.binary_fill_holes(ndimage.binary_closing(m, iterations=3))
    nhan, _ = ndimage.label(m)
    to = np.bincount(nhan.ravel()) > 120
    to[0] = False
    m = to[nhan]
    assert 12000 < m.sum() < 40000, m.sum()
    trong = cv2.inpaint(a, ndimage.binary_dilation(m, iterations=7).astype(np.uint8), 5, cv2.INPAINT_TELEA)
    return Image.fromarray(trong)


(O / "bay").mkdir(exist_ok=True)
yy, xx = np.mgrid[:H, :W].astype(np.float32)
for ten in sys.argv[1:] or BO:
    f, ai, lat, xoay, cao, (x, y), dung = BO[ten]
    a = Image.open(O / f).convert("RGB").resize((W, H), Image.LANCZOS)
    if ten == "vuong-mien-da":
        a = xoa_viet(a)
    v = np.asarray(a).astype(np.float32)
    if dung:
        d = np.hypot((xx - x) / (cao * .24), (yy - y - cao * .48) / (cao * .11))
        v *= (1 - .62 * np.clip((1.2 - d) * 2, 0, 1))[..., None]
    d = np.hypot((xx - x) / 1180, (yy - y) / 800)
    k = np.clip((d - .14) / .86, 0, 1)
    k = (k * k * (3 - 2 * k))[..., None]
    v *= (1.2 - .92 * k) * (np.array((1.05, 1, .95), np.float32) * (1 - k) + np.array((.88, .92, 1.1), np.float32) * k)
    q = np.exp(-(np.hypot(xx - x, (yy - y) * 1.1) / 270) ** 2)[..., None]  # quầng sáng sát người
    v = 255 - (255 - np.clip(v, 0, 255)) * (1 - q * np.array((.36, .32, .42), np.float32) * (1 if dung else .55))
    im = Image.fromarray(np.clip(v, 0, 255).astype(np.uint8))
    n = Image.open(NG / f"{ai}.png")
    n = n.crop(n.getchannel("A").point(lambda t: 255 * (t > 40)).getbbox())
    if lat:
        n = n.transpose(Image.FLIP_LEFT_RIGHT)
    n = n.convert("RGBa").rotate(xoay, Image.BICUBIC, expand=True)
    n = n.resize((round(n.width * cao / n.height), cao), Image.LANCZOS).convert("RGBA")
    vien = Image.new("L", (n.width + 40, n.height + 40))
    vien.paste(n.getchannel("A"), (20, 20))
    ox, oy = x - n.width // 2, y - n.height // 2
    if not dung:  # vòng mảnh dưới chân khi bay, dẹt theo camera 45 độ, vẽ gấp 4 rồi thu cho mịn
        r, cy = 40, y + cao // 2 + 34
        o4 = Image.new("L", (r * 8 + 32, r * 8 + 32))
        ImageDraw.Draw(o4).ellipse((16, 16 + r * 4 * .29, 16 + r * 8, 16 + r * 8 - r * 4 * .29), outline=255, width=9)
        o1 = o4.resize((o4.width // 4, o4.height // 4), Image.LANCZOS)
        im.paste((255, 176, 72), (x - o1.width // 2, cy - o1.height // 2), o1)
    im.paste((38, 28, 62), (ox - 20, oy - 20), vien.filter(ImageFilter.MaxFilter(3)))  # nét viền đậm như đồ vật trong map
    im.paste(n, (ox, oy), n)
    im.save(O / f"bay/{ten}.png")
o = Image.new("RGB", (W, H))
for i, ten in enumerate(BO):
    o.paste(Image.open(O / f"bay/{ten}.png").resize((W // 2, H // 2), Image.LANCZOS), (i % 2 * W // 2, i // 2 * H // 2))
o.save(O / "gen/soi-bay.png")
