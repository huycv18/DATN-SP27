"""Ba bảng hashtag cầm tay: Việt, Niamh, logo The Novent. Đường ngoài đi theo dáng nhân vật, tay cầm liền một miếng. Chạy ghep_net.py trước.
python -X utf8 dung.py  ->  bang-cam-tay-a3.pdf (3 trang A3, đúng khổ mm), viet.png, niamh.png, logo.png (nền trong, cắt sẵn), xem.png"""
from pathlib import Path

import cv2
import numpy as np
import pymupdf
from PIL import Image, ImageDraw
from scipy import ndimage

O = Path(__file__).resolve().parent
TAM = O / "tam"
LOGO = O.parents[1] / "08-ui-art/logo/lead/the-novent-logo.png"
P = 8          # điểm trên mm khi dựng (203 dpi)
MM = 72 / 25.4
W, H = 297, 420
MEP = 2        # mm mép trắng quanh người
KHE = 7        # mm: khe hẹp hơn 2 lần số này được lấp trắng cho khỏi gãy
TAY = (40, 120)  # mm tay cầm: rộng, dài phần ló ra dưới miếng logo
LG = (190, 32)   # mm miếng logo ở cổ tay cầm
MO = 50        # mm mô cong nhô trên miếng logo, đỡ sau hai giày. Không có thì cổ chân chỉ rộng 16-19 mm, dễ gãy
TRAN = 3       # mm màu tràn ra ngoài đường cắt
TOI = (19, 12, 48)
CX = W / 2
FONT = "C:/Windows/Fonts/segoeui.ttf"
# mã, tên, cao người mm (Niamh 0,94 so với Việt), dịch ngang mm để chân chạm gần giữa tay cầm,
NGUOI = [("viet", "Việt", 257, 8), ("niamh", "Niamh", 241, -16)]

no = lambda m, r: ndimage.distance_transform_edt(~m) <= r * P
co = lambda m, r: ndimage.distance_transform_edt(m) > r * P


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


def dat_logo(trang, rong, y):
    lg = Image.open(LOGO).convert("RGBA")
    lg = lg.crop(lg.getbbox())
    dpi = lg.width / rong * 25.4
    lg = lg.resize((round(rong * P), round(rong * P * lg.height / lg.width)), Image.LANCZOS)
    trang.alpha_composite(lg, (round(CX * P - lg.width / 2), round(y * P - lg.height / 2)))
    return dpi


def xuat(doc, ma, ten, trang, cat, toi):
    assert ndimage.label(cat)[1] == 1 and ndimage.label(~cat)[1] == 1, ma  # một miếng, không lỗ
    y, x = np.nonzero(cat)
    h = [x.min(), y.min(), x.max() + 1, y.max() + 1]
    assert min(h[0], h[1], W * P - h[2], H * P - h[3]) >= (TRAN + 2) * P, (ma, [v / P for v in h])
    mieng = trang.copy()
    mieng.putalpha(mem(cat))
    mieng = mieng.crop((h[0] - 4, h[1] - 4, h[2] + 4, h[3] + 4))
    mieng.save(O / f"{ma}.png", dpi=(P * 25.4,) * 2)
    giay = Image.new("RGB", trang.size, "white")
    giay.paste(TOI, mask=mem(no(toi, TRAN)))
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


doc = pymupdf.open()
ra = []
hang = np.arange(H * P)[:, None]
for ma, ten, cao, lech in NGUOI:
    yb = 276  # tâm miếng logo, tính từ đỉnh trang
    im = Image.open(TAM / f"net-{ma}.png")
    dpi = im.height / cao * 25.4
    im = im.resize((round(im.width / im.height * cao * P), round(cao * P)), Image.LANCZOS)
    lop = Image.new("RGBA", (W * P, H * P))
    lop.paste(im, (round((CX + lech) * P - im.width / 2), round((yb - LG[1] / 2 + 6 - cao) * P)))  # giày giẫm lên miếng logo 6 mm
    hinh = np.asarray(lop.getchannel("A")) > 100
    tam = ve("chu", (CX - LG[0] / 2, yb - LG[1] / 2, CX + LG[0] / 2, yb + LG[1] / 2), 12) | ve("chu", (CX - TAY[0] / 2, yb, CX + TAY[0] / 2, yb + LG[1] / 2 + TAY[1]), 12)
    r = LG[1] / 2 + MO
    tam |= ve("tron", (CX - LG[0] / 2, yb - r, CX + LG[0] / 2, yb + r)) & (hang <= yb * P)
    tam = tron(tam, 12, 5)
    cat = tron(no(hinh, MEP) | tam, KHE, 1.5) | no(hinh, MEP - .3)
    toi = cat & (tam | (hang > yb * P))
    trang = Image.new("RGBA", lop.size, "white")
    trang.paste(TOI + (255,), mask=mem(no(toi, 1) & (tam | ~cat | (hang > yb * P))))
    trang.paste((255, 255, 255, 255), mask=mem(no(hinh, 1.4)))
    trang.alpha_composite(lop)
    dl = dat_logo(trang, 160, yb + 1.5)
    co_ngang = cat[round((yb - LG[1] / 2 - 70) * P):round((yb - LG[1] / 2) * P)].sum(1).min() / P
    mieng, kho = xuat(doc, ma, ten, trang, cat, toi)
    ra.append(mieng)
    print(f"{ma}: miếng {kho}, người cao {cao} mm {dpi:.0f} dpi, logo {dl:.0f} dpi, chỗ hẹp nhất trên miếng logo {co_ngang:.0f} mm")

# bảng logo: nền phẳng, tay cầm cùng màu
y0, cao, rong = 90, 90, 277
toi = tron(ve("chu", (CX - rong / 2, y0, CX + rong / 2, y0 + cao), 26) | ve("chu", (CX - TAY[0] / 2, y0 + cao - 30, CX + TAY[0] / 2, y0 + cao + TAY[1]), 12), 18, 5)
trang = Image.new("RGBA", (W * P, H * P), TOI + (255,))
dl = dat_logo(trang, 245, y0 + cao / 2)
mieng, kho = xuat(doc, "logo", "Logo", trang, toi, toi)
ra.append(mieng)
print(f"logo: miếng {kho}, logo {dl:.0f} dpi")

doc.subset_fonts()
f = O / "bang-cam-tay-a3.pdf"
doc.save(f, deflate=True, garbage=4)
d = pymupdf.open(f)
print("PDF", [tuple(round(v / MM) for v in p.rect[2:]) for p in d], round(f.stat().st_size / 1e6, 1), "MB")
xem = Image.new("RGBA", (2700, 1300), "#EDEAF7")
x = 60
for m in ra:
    m = m.resize((round(m.width * .36), round(m.height * .36)), Image.LANCZOS)
    xem.alpha_composite(m, (x, 1240 - m.height))
    x += m.width + 60
xem.crop((0, 0, x, 1300)).convert("RGB").save(O / "xem.png")
