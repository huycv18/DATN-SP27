"""Hình cắt dán lên gỗ làm bảng cầm tay: Việt, Niamh, logo The Novent. Chạy ghep_net.py trước.
python -X utf8 dung.py  ->  bang-cam-tay-a3.pdf (3 trang A3, đúng khổ mm), viet.png, niamh.png, logo.png (nền trong, có viền trắng), tam/xem.png"""
from pathlib import Path

import cv2
import numpy as np
import pymupdf
from PIL import Image, ImageDraw
from scipy import ndimage

O = Path(__file__).resolve().parent
TAM = O / "tam"
LOGO = O.parents[1] / "08-ui-art/logo/lead/the-novent-logo.png"
VIEN = 5      # mm viền trắng
LAP = 9       # mm: khe hẹp hơn 2 lần số này được lấp để dễ cắt
DEM = 9       # mm nền tím đen quanh logo
TIM = (19, 12, 48)
P = 8         # điểm trên mm khi dựng (203 dpi)
MM = 72 / 25.4
FONT = "C:/Windows/Fonts/segoeui.ttf"
MON = [("viet", "Việt", 360, False), ("niamh", "Niamh", 338, False), ("logo", "Logo", 360, True)]  # cạnh dài mm. Việt 1,00 u, Niamh 0,94 u


def no(m, r):
    return ndimage.distance_transform_edt(~m) <= r * P


def co(m, r):
    return ndimage.distance_transform_edt(m) > r * P


def bao(m, vien, lap):
    """Nở ra một viền, lấp khe hẹp và lỗ kín, bo tròn góc lõm lẫn góc lồi."""
    v = ndimage.binary_fill_holes(co(no(m, vien + lap), lap))
    return no(co(v, 3), 3) | no(m, vien - .5)


doc = pymupdf.open()
for ma, ten, dai, ngang in MON:
    if ma == "logo":
        im = Image.open(LOGO).convert("RGBA")
        im = im.crop(im.getbbox())
        px = im.width
    else:
        im = Image.open(TAM / f"net-{ma}.png")
        px = im.height
    k = dai * P / (im.width if ngang else im.height)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    le = (VIEN + DEM + LAP + 4) * P  # đủ chỗ cho phép nở lấp khe, không chạm mép
    tam = Image.new("RGBA", (im.width + 2 * le, im.height + 2 * le))
    tam.paste(im, (le, le))
    hinh = np.asarray(tam.getchannel("A")) > 100
    nen = Image.new("RGBA", tam.size, (255, 255, 255, 255))
    if ma == "logo":
        tim = Image.new("L", tam.size, 0)
        ImageDraw.Draw(tim).rounded_rectangle((le - DEM * P, le - DEM * P, le + im.width + DEM * P, le + im.height + DEM * P), 12 * P, fill=255)
        mieng = np.asarray(tim) > 0
        nen.paste(TIM + (255,), mask=Image.fromarray(np.uint8(ndimage.gaussian_filter(mieng * 255., 1))))
        cat = bao(mieng, VIEN, LAP)
    else:
        cat = bao(hinh, VIEN, LAP)
    assert ndimage.label(cat)[1] == 1 and (cat | ~no(hinh, VIEN - 1)).all(), ma
    nen.alpha_composite(tam)
    mem = ndimage.gaussian_filter(cat.astype(np.float32), 4)
    nen.putalpha(Image.fromarray(np.uint8(np.clip((mem - .5) * 6 + .5, 0, 1) * 255)))
    y, x = np.nonzero(cat)
    h = (x.min() - 2, y.min() - 2, x.max() + 3, y.max() + 3)
    nen.crop(h).save(O / f"{ma}.png", dpi=(P * 25.4,) * 2)
    rong, cao = (h[2] - h[0]) / P, (h[3] - h[1]) / P

    W, H = (420, 297) if ngang else (297, 420)
    assert rong <= W - 14 and cao <= H - 14, (ma, rong, cao)
    tr = doc.new_page(width=W * MM, height=H * MM)
    dx, dy = (W - rong) / 2 - h[0] / P, (H - cao) / 2 - h[1] / P
    phang = Image.new("RGB", nen.size, "white")
    phang.paste(nen, mask=nen.getchannel("A"))
    phang.save(TAM / f"in-{ma}.png")
    tr.insert_image(pymupdf.Rect(*(v * MM for v in (dx, dy, dx + nen.width / P, dy + nen.height / P))), filename=TAM / f"in-{ma}.png")
    v = max(cv2.findContours(np.uint8(mem > .5), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=len)[:, 0].astype(float)
    duong = ndimage.uniform_filter1d(v, 9, axis=0, mode="wrap")[::6]  # bỏ răng cưa điểm ảnh
    s = tr.new_shape()
    s.draw_polyline([pymupdf.Point((a / P + dx) * MM, (b / P + dy) * MM) for a, b in duong + .5])
    s.finish(color=(.45, .45, .45), width=.3 * MM, closePath=True)
    # thước kiểm 100 mm ở góc trống
    gx, gy = (12, H - 12) if ngang else (12, 12)
    s.draw_line(pymupdf.Point(gx * MM, gy * MM), pymupdf.Point((gx + 100) * MM, gy * MM))
    for t in (0, 100):
        s.draw_line(pymupdf.Point((gx + t) * MM, (gy - 2) * MM), pymupdf.Point((gx + t) * MM, (gy + 2) * MM))
    s.finish(color=(.45, .45, .45), width=.3 * MM)
    s.commit()
    tr.insert_text(pymupdf.Point(gx * MM, (gy - 3.5) * MM), f"{ten}. In 100%, không co theo giấy. Vạch này dài đúng 100 mm.", fontsize=8, fontname="seg", fontfile=FONT, color=(.35, .35, .35))
    print(f"{ma}: hình {im.width / P:.0f} x {im.height / P:.0f} mm, miếng cắt {rong:.0f} x {cao:.0f} mm, nét thật {px / dai * 25.4:.0f} dpi")
doc.subset_fonts()
f = O / "bang-cam-tay-a3.pdf"
doc.save(f, deflate=True, garbage=4)
d = pymupdf.open(f)
print("PDF", [tuple(round(v / MM) for v in p.rect[2:]) for p in d], round(f.stat().st_size / 1e6, 1), "MB")
xem = Image.new("RGB", (2500, 1000), (120, 120, 120))
x = 10
for p in d:
    q = p.get_pixmap(dpi=58)
    xem.paste(Image.frombytes("RGB", (q.width, q.height), q.samples), (x, 15))
    x += q.width + 15
xem.crop((0, 0, x, 990)).save(TAM / "xem.png")
