"""Ba bảng hashtag cầm tay: Việt, Niamh, logo The Novent. Mặt bảng, viền và tay cầm liền một miếng. Chạy ghep_net.py và pano/dung_nen.py trước.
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
PHAN = Image.open(O.parent / "pano/nen/to.jpg").convert("RGB")  # gradient tím, vệt phấn, họa tiết poster của pa-nô
P = 8          # điểm trên mm khi dựng (203 dpi)
MM = 72 / 25.4
W, H = 297, 420
MAT = 264      # mm đường kính mặt bảng
VIEN = 7       # mm viền màu
TAY = (40, 116)  # mm tay cầm: rộng, dài phần ló ra dưới mặt bảng
TRAN = 3       # mm màu tràn ra ngoài đường cắt
TOI = (19, 12, 48)
CX = W / 2
FONT = "C:/Windows/Fonts/segoeui.ttf"
rgb = lambda s: tuple(int(s[i:i + 2], 16) for i in (1, 3, 5))
# mã, tên, màu viền, cao người mm, dịch ngang mm, góc nền lấy từ PHAN (px trái)
NGUOI = [("viet", "Việt", "#FBA526", 229, -1, 1440), ("niamh", "Niamh", "#DD73A5", 215, 0, 0)]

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


def tron(m):
    """Bo góc lõm 18 mm và góc lồi 5 mm cho dễ cưa gỗ."""
    le = 30 * P  # chừa lề để phép nở không dính mép trang
    v = ndimage.binary_fill_holes(co(no(np.pad(m, le), 18), 18))
    return no(co(v, 5), 5)[le:-le, le:-le]


def dat_logo(trang, rong, y):
    lg = Image.open(LOGO).convert("RGBA")
    lg = lg.crop(lg.getbbox())
    dpi = lg.width / rong * 25.4
    lg = lg.resize((round(rong * P), round(rong * P * lg.height / lg.width)), Image.LANCZOS)
    trang.alpha_composite(lg, (round(CX * P - lg.width / 2), round(y * P - lg.height / 2)))
    return dpi


def xuat(doc, ma, ten, mau, trang, cat):
    assert ndimage.label(cat)[1] == 1 and ndimage.label(~cat)[1] == 1, ma  # một miếng, không lỗ
    y, x = np.nonzero(cat)
    h = [x.min(), y.min(), x.max() + 1, y.max() + 1]
    assert min(h[0], h[1], W * P - h[2], H * P - h[3]) >= (TRAN + 2) * P, (ma, [v / P for v in h])
    mieng = trang.copy()
    mieng.putalpha(mem(cat))
    mieng = mieng.crop((h[0] - 4, h[1] - 4, h[2] + 4, h[3] + 4))
    mieng.save(O / f"{ma}.png", dpi=(P * 25.4,) * 2)
    giay = Image.new("RGB", trang.size, "white")
    giay.paste(rgb(mau), mask=mem(no(cat, TRAN)))
    giay.paste(trang.convert("RGB"), mask=mem(cat))
    giay.save(TAM / f"in-{ma}.jpg", quality=95, subsampling=0)
    tr = doc.new_page(width=W * MM, height=H * MM)
    tr.insert_image(tr.rect, filename=TAM / f"in-{ma}.jpg")
    v = max(cv2.findContours(np.uint8(cat), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=len)[:, 0].astype(float)
    v = ndimage.uniform_filter1d(v, 9, axis=0, mode="wrap")[::6]
    s = tr.new_shape()
    s.draw_polyline([pymupdf.Point((a + .5) / P * MM, (b + .5) / P * MM) for a, b in v])
    s.finish(color=(.14, .1, .29), width=.25 * MM, closePath=True)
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
for ma, ten, mau, cao, lech, goc in NGUOI:
    y0 = 26  # đỉnh mặt tròn
    im = Image.open(TAM / f"net-{ma}.png")
    dpi = im.height / cao * 25.4
    im = im.resize((round(im.width / im.height * cao * P), round(cao * P)), Image.LANCZOS)
    lop = Image.new("RGBA", (W * P, H * P))
    lop.paste(im, (round((CX + lech) * P - im.width / 2), round((y0 - 13) * P)))
    hinh = np.asarray(lop.getchannel("A")) > 100
    r = MAT / 2
    long_ = ve("tron", (CX - r + VIEN, y0 + VIEN, CX + r - VIEN, y0 + MAT - VIEN))
    yb = y0 + MAT - 30  # tâm băng logo
    long_[round(yb * P):] = False  # dưới băng logo là màu viền, liền với tay cầm
    bang = ve("chu", (CX - 88, yb - 15, CX + 88, yb + 15), 15)
    tay = ve("chu", (CX - TAY[0] / 2, y0 + MAT - 30, CX + TAY[0] / 2, y0 + MAT + TAY[1]), 12)
    cat = tron(ve("tron", (CX - r, y0, CX + r, y0 + MAT)) | no(bang, VIEN) | no(hinh & ~long_, VIEN - 1.5) | tay)
    trang = Image.new("RGBA", lop.size, rgb(mau) + (255,))
    c = PHAN.crop((goc, 0, goc + 1040, 1040)).resize((MAT * P, MAT * P), Image.BICUBIC).convert("RGBA")
    nen = Image.new("RGBA", lop.size)
    nen.paste(c, (round((CX - r) * P), y0 * P))
    trang.paste(nen, mask=mem(long_))
    trang.paste(rgb(mau) + (255,), mask=mem(no(bang, 3)))
    trang.paste(TOI + (255,), mask=mem(bang))
    trang.paste((255, 255, 255, 255), mask=mem(no(ndimage.binary_fill_holes(hinh), 1.4) & ~bang))
    trang.alpha_composite(lop)
    assert not (hinh & bang).any(), f"{ma}: chân đè băng logo"
    dl = dat_logo(trang, 150, yb)
    mieng, co_ = xuat(doc, ma, ten, mau, trang, cat)
    ra.append(mieng)
    print(f"{ma}: miếng {co_}, người cao {cao} mm {dpi:.0f} dpi, logo {dl:.0f} dpi")

# bảng logo: hình ngang bo góc
y0, cao, rong = 90, 104, 277
mau = "#5B47C7"
mat = ve("chu", (CX - rong / 2, y0, CX + rong / 2, y0 + cao), 30)
long_ = co(mat, VIEN)
cat = tron(mat | ve("chu", (CX - TAY[0] / 2, y0 + cao - 30, CX + TAY[0] / 2, y0 + cao + TAY[1]), 12))
sang = np.asarray(PHAN.crop((0, 0, 2480, round(2480 * cao / rong))).resize((rong * P, cao * P), Image.BICUBIC).convert("L")).astype(np.float32)
t = np.clip((245 - sang) / 100, 0, 1)[..., None] * .75  # đổi nền phấn sáng thành tối: chỗ tím thành vệt sáng trên tím đen
c = Image.fromarray((np.array(TOI) * (1 - t) + np.array(rgb("#4A36A8")) * t).astype(np.uint8)).convert("RGBA")
nen = Image.new("RGBA", (W * P, H * P))
nen.paste(c, (round((CX - rong / 2) * P), y0 * P))
trang = Image.new("RGBA", nen.size, rgb(mau) + (255,))
trang.paste(nen, mask=mem(long_))
dl = dat_logo(trang, 240, y0 + cao / 2)
mieng, co_ = xuat(doc, "logo", "Logo", mau, trang, cat)
ra.append(mieng)
print(f"logo: miếng {co_}, logo {dl:.0f} dpi")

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
