"""Ba bảng hashtag cầm tay: Việt, Niamh, logo The Novent. Bán thân, nền trời sao và viền trắng theo dáng, logo đè ngang, tay cầm trắng liền một miếng. Chạy ghep_net.py và ../pano/dung_nen.py (sinh nền) trước.
python -X utf8 dung.py  ->  bang-cam-tay-a3.pdf (3 trang A3, đúng khổ mm), viet.png, niamh.png, logo.png (nền trong, cắt sẵn), xem.png"""
from pathlib import Path

import cv2
import numpy as np
import pymupdf
from PIL import Image, ImageDraw
from scipy import ndimage

O = Path(__file__).resolve().parent
TAM = O / "tam"
TROI = O.parent / "pano/nen/logo.jpg"  # nền trời sao của pa-nô, chỉ đọc
LOGO = O.parents[1] / "08-ui-art/logo/lead/the-novent-logo.png"
P = 8          # điểm trên mm khi dựng (203 dpi)
MM = 72 / 25.4
W, H = 297, 420
NEN = (16, 8)    # mm nền ló ra quanh người, quanh logo
MEP = 4          # mm viền trắng ngoài cùng
KHE = 9          # mm: khe hẹp hơn 2 lần số này được lấp trắng cho dễ cắt
DAM = 2.6        # mm viền tím đen ôm chữ logo, cho chữ cam nổi trên nền trắng
TAY = (42, 130)  # mm tay cầm: rộng, dài phần ló ra dưới logo
RONG_LOGO = 250
TOI = (19, 12, 48)
CX = W / 2
FONT = "C:/Windows/Fonts/segoeui.ttf"
# mã, tên, mm mỗi điểm ảnh gốc, cắt ngang ở hàng nào của ảnh gốc, cột nào của ảnh gốc nằm giữa trang
NGUOI = [("viet", "Việt", .345, 505, 402), ("niamh", "Niamh", .385, 448, 290)]
S = 4  # như ghep_net.py

xa = lambda m: cv2.distanceTransform(np.uint8(m), cv2.DIST_L2, cv2.DIST_MASK_PRECISE)
no = lambda m, r: xa(~m) <= r * P
co = lambda m, r: xa(m) > r * P


def ve(kieu, hop, r=0):
    """Mặt nạ một hình cơ bản, hop tính bằng mm trên trang A3."""
    im = Image.new("L", (W * P, H * P))
    d = ImageDraw.Draw(im)
    o = [round(v * P) for v in hop]
    d.ellipse(o, fill=255) if kieu == "tron" else d.rounded_rectangle(o, round(r * P), fill=255)
    return np.asarray(im) > 0


def mem(m):
    return Image.fromarray(np.uint8(ndimage.gaussian_filter(m.astype(np.float32), 1.1) * 255))


def tron(m, lom, loi):
    """Lấp khe, bo góc lõm và góc lồi cho dễ cưa gỗ."""
    le = 30 * P  # chừa lề để phép nở không dính mép trang
    v = ndimage.binary_fill_holes(co(no(np.pad(m, le), lom), lom))
    return no(co(v, loi), loi)[le:-le, le:-le]


def ve_logo(y):
    """Logo giữa trang, tâm ở y mm. Trả lớp chữ có viền tím đen và mặt nạ của nó."""
    lg = Image.open(LOGO).convert("RGBA")
    lg = lg.crop(lg.getbbox())
    dpi = lg.width / RONG_LOGO * 25.4
    lg = lg.resize((round(RONG_LOGO * P), round(RONG_LOGO * P * lg.height / lg.width)), Image.LANCZOS)
    chu = Image.new("RGBA", (W * P, H * P))
    chu.paste(lg, (round(CX * P - lg.width / 2), round(y * P - lg.height / 2)))
    m = ndimage.binary_fill_holes(no(np.asarray(chu.getchannel("A")) > 100, DAM))
    lop = Image.new("RGBA", chu.size)
    lop.paste(TOI + (255,), mask=mem(m))
    lop.alpha_composite(chu)
    return lop, m, lg.height / P, dpi


def xuat(doc, ma, ten, trang, cat):
    assert ndimage.label(cat)[1] == 1 and ndimage.label(~cat)[1] == 1, ma  # một miếng, không lỗ
    y, x = np.nonzero(cat)
    h = [x.min(), y.min(), x.max() + 1, y.max() + 1]
    assert min(h[0], h[1], W * P - h[2], H * P - h[3]) >= 5 * P, (ma, [v / P for v in h])
    mieng = trang.copy()
    mieng.putalpha(mem(cat))
    mieng = mieng.crop((h[0] - 4, h[1] - 4, h[2] + 4, h[3] + 4))
    mieng.save(O / f"{ma}.png", dpi=(P * 25.4,) * 2)
    giay = Image.new("RGB", trang.size, "white")
    giay.paste(trang.convert("RGB"), mask=mem(cat))
    giay.save(TAM / f"in-{ma}.jpg", quality=95, subsampling=0)
    tr = doc.new_page(width=W * MM, height=H * MM)
    tr.insert_image(tr.rect, filename=TAM / f"in-{ma}.jpg")
    v = max(cv2.findContours(np.uint8(cat), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=len)[:, 0].astype(float)
    v = ndimage.uniform_filter1d(v, 9, axis=0, mode="wrap")[::6]
    s = tr.new_shape()
    s.draw_polyline([pymupdf.Point((a + .5) / P * MM, (b + .5) / P * MM) for a, b in v])
    s.finish(color=(.5, .5, .5), width=.25 * MM, closePath=True)
    gx, gy = 12, H - 12  # thước kiểm 100 mm, nằm bên trái tay cầm
    for a, b in (((0, 0), (100, 0)), ((0, -2), (0, 2)), ((100, -2), (100, 2))):
        s.draw_line(*(pymupdf.Point((gx + p[0]) * MM, (gy + p[1]) * MM) for p in (a, b)))
    s.finish(color=(.4, .4, .4), width=.25 * MM)
    s.commit()
    for i, t in enumerate((f"{ten}. In 100%, không co theo giấy.", "Vạch dưới dài đúng 100 mm. Cắt theo đường mảnh.")):
        tr.insert_text(pymupdf.Point(gx * MM, (gy - 8 + i * 4) * MM), t, fontsize=8, fontname="seg", fontfile=FONT, color=(.35, .35, .35))
    return mieng, f"{(h[2] - h[0]) / P:.0f} x {(h[3] - h[1]) / P:.0f} mm"


def ve_troi():
    """Nền trời sao phủ kín trang, thêm sao to rải theo hạt giống cố định để lên giấy còn thấy."""
    im = Image.open(TROI).convert("RGB")
    im = im.crop((0, 0, round(im.height * W / 270), im.height)).resize((W * P, 270 * P), Image.LANCZOS)
    nen = Image.new("RGB", (W * P, H * P), im.getpixel((9, im.height - 9)))
    nen.paste(im)
    d = ImageDraw.Draw(nen)
    rd = np.random.default_rng(7)
    for x, y, r in zip(rd.uniform(0, W, 420), rd.uniform(0, 270, 420), rd.uniform(.25, .8, 420) ** 1.4):
        d.ellipse([(x - r) * P, (y - r) * P, (x + r) * P, (y + r) * P], fill=(226, 220, 255))
    return nen


doc = pymupdf.open()
ra = []
troi = ve_troi()
for ma, ten, mm, day, giua in NGUOI + [("logo", "Logo", 0, 0, 0)]:
    y = 215 if mm else 110  # tâm logo, tính từ đỉnh trang
    lop, m_logo, cao_logo, dl = ve_logo(y)
    trang = Image.new("RGBA", lop.size, "white")
    tay = ve("chu", (CX - TAY[0] / 2, y, CX + TAY[0] / 2, y + cao_logo / 2 + TAY[1]), TAY[0] / 2)
    bang = tron(m_logo, 25, 1)  # lấp khe giữa các chữ để mép quanh logo phẳng, dễ cắt
    khoi = no(bang, NEN[1])
    if mm:
        im = Image.open(TAM / f"net-{ma}.png")
        im = im.crop((0, 0, im.width, day * S))
        im = im.resize((round(im.width / S * mm * P), round(day * mm * P)), Image.LANCZOS)
        nguoi = Image.new("RGBA", lop.size)
        nguoi.paste(im, (round((CX - giua * mm) * P), round(y * P) - im.height))  # mép cắt ngang giấu sau logo
        hinh = np.asarray(nguoi.getchannel("A")) > 100
        khoi |= no(hinh, NEN[0])
    khoi = tron(khoi, KHE, 3)
    trang.paste(troi, mask=mem(khoi))
    if mm:
        trang.paste((255, 255, 255, 255), mask=mem(no(hinh, 1.3)))  # viền mảnh để găng tay tối không chìm vào nền
        trang.alpha_composite(nguoi)
    trang.paste(TOI + (255,), mask=mem(no(bang, 1.5)))
    trang.alpha_composite(lop)
    cat = tron(no(khoi, MEP) | tay, KHE, 3)
    mieng, kho = xuat(doc, ma, ten, trang, cat)
    ra.append(mieng)
    print(f"{ma}: miếng {kho}, logo {dl:.0f} dpi" + (f", thân {25.4 / mm:.0f} dpi" if mm else ""))

doc.subset_fonts()
f = O / "bang-cam-tay-a3.pdf"
doc.save(f, deflate=True, garbage=4)
d = pymupdf.open(f)
print("PDF", [tuple(round(v / MM) for v in p.rect[2:]) for p in d], round(f.stat().st_size / 1e6, 1), "MB")
xem = Image.new("RGBA", (2700, 1300), "#A9A0CF")
x = 60
for m in ra:
    m = m.resize((round(m.width * .36), round(m.height * .36)), Image.LANCZOS)
    xem.alpha_composite(m, (x, 1240 - m.height))
    x += m.width + 60
xem.crop((0, 1180 - round(max(m.height for m in ra) * .36), x, 1300)).convert("RGB").save(O / "xem.png")
