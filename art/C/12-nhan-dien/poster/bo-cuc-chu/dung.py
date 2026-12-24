"""5 phác bố cục chữ poster The Novent, mảng phẳng, không sinh ảnh. python -X utf8 -I dung.py"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFont
from scipy import ndimage

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
C = O.parents[2]
NV = C / "16-concept-art-v2/nhan-vat/chinh/gen"
S = 2  # vẽ gấp đôi rồi thu cho mép mịn
NEN, KEM, XAM, XAM2 = (23, 20, 46), (244, 234, 213), (93, 90, 114), (58, 54, 84)
CAM, HONG, TIM = (242, 107, 29), (214, 45, 150), (138, 114, 216)
TEN, SL = "ariblk.ttf", "seguibl.ttf"  # font chỉ cho khẩu hiệu và nhãn, tên game lấy từ LOGO
CAU = ("Vũ trụ vỡ vụn?", "Nhặt lên, lắp lại!")


def p(*xy):
    return [(x * S, y * S) for x, y in xy]


LOGO = Image.open(C / "08-ui-art/logo/lead/the-novent-logo.png").convert("RGBA").getchannel("A")
# đa giác cắt từng chữ, đo trên logo phóng 2 lần
CAT = {"T": [(0, 0), (297, 0), (297, 288), (0, 288)], "H": [(297, 0), (606, 0), (606, 288), (297, 288)],
       "E": [(606, 0), (868, 0), (868, 288), (606, 288)], "N": [(868, 0), (957, 0), (1103, 146), (1103, 288), (868, 288)],
       "O": [(1103, 0), (1438, 0), (1438, 288), (1103, 288)], "V": [(1433, 0), (1757, 0), (1757, 288), (1433, 288)],
       "E2": [(1757, 0), (2029, 0), (2029, 288), (1757, 288)],
       "N2": [(2029, 0), (2190, 0), (2190, 86), (2345, 232), (2345, 288), (2029, 288)],
       "T2": [(2190, 0), (2584, 0), (2584, 288), (2345, 288), (2345, 232), (2190, 86)]}
CUM = {"THE": ("T", "H", "E"), "NO": ("N", "O"), "VENT": ("V", "E2", "N2", "T2")}
CUM["NT"] = ("N2", "T2")
CUM["NOVENT"] = CUM["NO"] + CUM["VENT"]


def logo(ten, w=None, h=None):
    """Mặt nạ cắt từ logo thật, co đều theo w hoặc h (tính theo 1000 x 1500), không kéo méo."""
    khuon = Image.new("L", (LOGO.width * 2, LOGO.height * 2))
    v = ImageDraw.Draw(khuon)
    for c in CUM.get(ten, (ten,)):
        v.polygon(CAT[c], fill=255)
    m = ImageChops.multiply(LOGO.resize(khuon.size, Image.LANCZOS), khuon)
    hinh, _ = ndimage.label(np.array(m) > 40)  # bỏ mảnh vụn chữ bên cạnh còn sót ở mép cắt
    m = Image.fromarray(np.where(np.bincount(hinh.ravel())[hinh] > 1500, np.array(m), 0).astype(np.uint8))
    m = m.crop(m.point(lambda a: 255 if a > 40 else 0).getbbox())
    k = w * S / m.width if w else h * S / m.height
    return m.resize((round(m.width * k), round(m.height * k)), Image.LANCZOS)


def chu(s, w, h, font=TEN):
    """Mặt nạ chữ co giãn đúng khung w x h (tính theo 1000 x 1500)."""
    f = ImageFont.truetype("C:/Windows/Fonts/" + font, 400)
    x0, y0, x1, y1 = f.getbbox(s)
    m = Image.new("L", (x1 - x0, y1 - y0))
    ImageDraw.Draw(m).text((-x0, -y0), s, font=f, fill=255)
    return m.resize((round(w * S), round(h * S)), Image.LANCZOS)


def dan(to, mau, m, x, y, xoay=0):
    """Dán mặt nạ m bằng một màu, tâm tại (x, y)."""
    if xoay:
        m = m.rotate(xoay, expand=True, resample=Image.BICUBIC)
    to.paste(mau, (round(x * S - m.width / 2), round(y * S - m.height / 2)), m)


def viet_chu(to, x, y, s, co, mau, neo="ma", font=SL):
    ImageDraw.Draw(to).text((x * S, y * S), s, font=ImageFont.truetype("C:/Windows/Fonts/" + font, co * S), fill=mau, anchor=neo)


def bong(tep):
    """Mặt nạ bóng người ở cỡ gốc (chưa cắt), bỏ nền xám phẳng."""
    a = np.array(Image.open(NV / tep).convert("RGB")).astype(int)
    lech = ndimage.median_filter(a, size=(5, 5, 1)) - np.median(a[:8], axis=(0, 1)).astype(int)
    nen, n = ndimage.label(np.abs(lech).max(-1) <= 5)
    co = np.bincount(nen.ravel())
    mep = set(np.unique(np.r_[nen[0], nen[-1], nen[:, 0], nen[:, -1]]))
    m = ~np.isin(nen, [i for i in range(1, n + 1) if i in mep or co[i] > 3000])
    hinh, _ = ndimage.label(m)
    m &= np.bincount(hinh.ravel())[hinh] > 2000
    return Image.fromarray((m * 255).astype(np.uint8))


def moi():
    to = Image.new("RGB", (1000 * S, 1500 * S), NEN)
    return to, ImageDraw.Draw(to)


VIET, NIAMH = bong("viet-vac-v6.png"), bong("niamh-v10-1.png")


def a():
    to, d = moi()
    for xac in ((0, 90, 250, 0, 330, 60, 120, 330, 0, 290), (760, 560, 1000, 450, 1000, 820, 870, 760),
                (0, 620, 150, 700, 90, 930, 0, 900), (780, 1180, 1000, 1060, 1000, 1420, 850, 1500, 760, 1500)):
        d.polygon(p(*zip(xac[::2], xac[1::2])), fill=XAM2)
    hop = VIET.getbbox()
    k = min(970 / (hop[2] - hop[0]), 1480 / (hop[3] - hop[1]))  # px phác trên px ảnh gốc
    x0, y0 = 500 - (hop[2] - hop[0]) * k / 2, 1500 - (hop[3] - hop[1]) * k - 5

    def xy(x, y):
        return x0 + (x - hop[0]) * k, y0 + (y - hop[1]) * k

    g = VIET.crop(hop)
    dan(to, CAM, g.resize((round(g.width * k * S), round(g.height * k * S)), Image.LANCZOS), x0 + g.width * k / 2, y0 + g.height * k / 2)
    dan(to, NEN, logo("THE", 330 * k), *xy(765, 290))
    dan(to, NEN, logo("NO", 350 * k), *xy(455, 650))
    dan(to, NEN, logo("VENT", 430), 585, 1025, xoay=-84)
    cx, cy = xy(215, 1390)
    for i, s in enumerate(("Vũ trụ vỡ vụn?", "Nhặt lên,", "lắp lại!")):
        viet_chu(to, cx, cy - 48 + i * 36, s, 29, NEN, "mm")
    return to


def b():
    to, d = moi()
    cat = (340, 205, 660, 650)
    g = Image.open(NV / "viet-vac-v6.png").convert("L").crop(cat)
    m = VIET.crop(cat)
    ImageDraw.Draw(m).polygon([(215, 0), (320, 0), (320, 300), (215, 215)], fill=0)  # bỏ thùng
    k = 1000 / g.width
    cao = round(g.height * k)
    co = (1000 * S, cao * S)
    g, m = g.resize(co, Image.LANCZOS), m.resize(co, Image.LANCZOS)
    hai = Image.composite(Image.new("RGB", co, (176, 172, 190)), Image.new("RGB", co, XAM), g.point(lambda v: 255 if v > 135 else 0))
    to.paste(hai, (0, (1500 - cao) * S), m)
    x0, x1, tren, duoi = 495, 745, 215, 1470
    muc = duoi - (duoi - tren) / 3
    lop, ld = moi()
    ld.ellipse(p((260, 200), (720, 660)), fill=(196, 193, 208))  # mũ
    ld.ellipse(p((330, 295), (650, 565)), fill=(10, 9, 24))
    ld.arc(p((360, 320), (620, 540)), 195, 265, fill=KEM, width=14 * S)
    ld.polygon(p((330, 780), (670, 780), (800, 900), (840, 1500), (160, 1500), (200, 900)), fill=(150, 146, 168))
    ld.rectangle(p((300, 750), (700, 810)), fill=XAM)
    ld.rectangle(p((0, muc), (1000, 1500)), fill=CAM)
    mat = Image.new("L", to.size)
    ImageDraw.Draw(mat).rounded_rectangle(p((x0, tren), (x1, duoi)), 40 * S, fill=255)
    to.paste(lop, (0, 0), mat)
    d.rounded_rectangle(p((x0, tren), (x1, duoi)), 40 * S, outline=KEM, width=8 * S)
    for i in range(1, 12):
        y = tren + i * (duoi - tren) / 12
        d.line(p((x1 - 34, y), (x1, y)), fill=KEM, width=5 * S)
    y = muc + 45
    for ten in ("THE", "NO", "VENT"):
        m = logo(ten, x1 - x0 - 30)
        dan(to, NEN, m, (x0 + x1) / 2, y + m.height / S / 2)
        y += m.height / S + 36
    for i, s in enumerate(CAU):
        viet_chu(to, 500, 45 + i * 66, s, 54, KEM)
    d.rounded_rectangle(p((x1 + 14, muc - 42), (x1 + 190, muc + 24)), 16 * S, fill=NEN)
    viet_chu(to, x1 + 102, muc - 9, "O₂ 1/3", 40, CAM, "mm")
    return to


def c():
    to, d = moi()
    n = [(150, 1150), (185, 880), (170, 860), (245, 190), (330, 215), (425, 185), (610, 620), (640, 640), (665, 240), (700, 215), (880, 160),
         (850, 560), (868, 585), (820, 1090), (740, 1075), (615, 1120), (430, 700), (405, 690), (355, 1165), (260, 1135)]
    d.polygon(p(*n), fill=TIM)
    d.polygon(p((300, 300), (380, 290), (760, 1000), (730, 1010), (690, 1000)), fill=(160, 139, 232))
    for duong in (((0, 420), (190, 700)), ((0, 990), (160, 1115)), ((330, 215), (300, 0)), ((640, 640), (720, 0)),
                  ((868, 585), (1000, 520)), ((740, 1075), (1000, 1330)), ((355, 1165), (560, 1500)), ((405, 690), (355, 1165))):
        d.line(p(*duong), fill=XAM2, width=7 * S)
    for tam in ((110, 250), (930, 330), (910, 1150), (90, 830), (500, 130)):
        for j in range(3):
            d.ellipse(p((tam[0] + j * 26, tam[1] + j * 8), (tam[0] + j * 26 + 9, tam[1] + j * 8 + 9)), fill=XAM)
    nguoi = []
    for m, cao, x, y, goc in ((VIET, 150, 468, 560, 24), (NIAMH, 130, 700, 880, -30)):
        g = m.crop(m.getbbox())
        if m is VIET:
            g = m.crop((100, 150, 962, 1283))  # bỏ thùng dưới chân
            g = g.crop(g.getbbox())
        k = cao / g.height
        dan(to, NEN, g.resize((round(g.width * k * S), round(cao * S)), Image.LANCZOS), x, y, goc)
        nguoi.append((x, y))
    (xa, ya), (xb, yb) = nguoi
    d.line(p(*[(xa + (xb - xa) * t, ya + (yb - ya) * t + 110 * 4 * t * (1 - t)) for t in np.linspace(0, 1, 40)]), fill=NEN, width=4 * S)
    goc = 7
    dan(to, KEM, logo("THE", 260), 205, 1240, goc)
    dan(to, KEM, logo("NOVENT", 660), 395, 1350, goc)
    for i, s in enumerate(CAU):
        viet_chu(to, 50, 45 + i * 44, s, 36, KEM, "la")
    return to


def d_():
    to, d = moi()
    w, h = 1180, 720
    nhan = Image.new("RGBA", (w * S, h * S), KEM + (255,))
    n = ImageDraw.Draw(nhan)
    for x in range(-60, w, 80):
        n.polygon(p((x, 0), (x + 40, 0), (x + 10, 46), (x - 30, 46)), fill=HONG)
        n.polygon(p((x, h - 46), (x + 40, h - 46), (x + 10, h), (x - 30, h)), fill=HONG)
    dan(nhan, HONG, chu("DỄ VỠ", 560, 165, SL), 440, 150)
    viet_chu(nhan, 160, 560, "THÙNG NV-07 / 0412", 46, NEN, "la")
    viet_chu(nhan, 160, 615, "NƠI NHẬN: TRẠM NOVENT", 34, NEN, "la")
    x = 800
    for i, r in enumerate((10, 4, 16, 6, 6, 20, 4, 12, 8, 4, 18, 6, 10, 14)):
        if i % 2 == 0 or r > 8:
            n.rectangle(p((x, 535), (x + r, 645)), fill=NEN)
        x += r + 8
    # chỗ rách: mép giấy trắng, lỗ hình mũ phi hành gia
    vom = [(590 + 130 * np.cos(g), 390 + 130 * np.sin(g)) for g in np.linspace(np.pi * .95, np.pi * 2.05, 30)]
    rach = [(0, 410), (130, 380), (230, 420), (340, 385), *vom, (850, 380), (960, 425), (1070, 390), (1180, 415),
            (1180, 470), (1060, 450), (950, 485), (850, 445), (760, 470), (715, 485), (750, 530), (610, 515), (430, 530), (465, 485),
            (420, 468), (320, 445), (220, 480), (120, 440), (0, 470)]
    n.line(p(*rach, rach[0]), fill=(255, 255, 255, 255), width=26 * S, joint="curve")
    n.polygon(p(*rach), fill=(0, 0, 0, 0))
    n.ellipse(p((505, 320), (675, 450)), fill=(255, 255, 255, 255))
    n.ellipse(p((520, 335), (660, 435)), fill=NEN + (255,))
    n.arc(p((535, 348), (645, 422)), 195, 265, fill=HONG, width=11 * S)
    xoay = nhan.rotate(13, expand=True, resample=Image.BICUBIC)
    to.paste(xoay, (500 * S - xoay.width // 2, 655 * S - xoay.height // 2), xoay)
    for i, s in enumerate(CAU):
        viet_chu(to, 500, 55 + i * 70, s, 58, KEM)
    dan(to, KEM, logo("THE", 320), 220, 1215)
    dan(to, KEM, logo("NOVENT", 920), 500, 1365)
    return to


def e():
    to, d = moi()

    def manh(ten, x, y, h, goc, nut):
        m = logo(ten, h=h)
        ImageDraw.Draw(m).line([(q[0] * m.width, q[1] * m.height) for q in nut], fill=0, width=5 * S, joint="curve")
        dan(to, KEM, m, x, y, goc)

    for i, (ten, x, goc, dy) in enumerate((("T", 225, 7, 12), ("H", 495, -4, -6), ("E", 755, 5, 10))):
        manh(ten, x, 170 + dy, 215, goc, ((0, .3 + .2 * i), (.45, .5), (.6, .4), (1, .7 - .15 * i)))
    manh("N", 366, 425, 220, 0, ((0, .55), (.4, .4), (.55, .55), (1, .3)))
    for i, (ten, x, goc, dy) in enumerate((("V", 180, -6, 8), ("E2", 420, 4, -8), ("NT", 738, -3, 4))):
        manh(ten, x, 675 + dy, 185, goc, ((0, .7 - .15 * i), (.4, .45), (.55, .6), (1, .25 + .15 * i)))

    o = logo("O", h=220)
    vien = np.array(o) > 110
    vien = ndimage.binary_closing(np.pad(vien, 20), iterations=7)  # lấp vết sờn để viền liền
    vien = ndimage.binary_dilation(vien, iterations=5 * S) & ~ndimage.binary_erosion(vien, iterations=2 * S)
    yy, xx = np.indices(vien.shape)
    goc_ = np.degrees(np.arctan2(yy - vien.shape[0] / 2, xx - vien.shape[1] / 2))
    vien &= (goc_ % 14) < 8
    dan(to, CAM, Image.fromarray((vien * 255).astype(np.uint8)), 601, 425)

    g = VIET.copy()
    v = ImageDraw.Draw(g)
    v.rectangle((0, 1283, 392, 1536), fill=0)
    v.rectangle((578, 140, 970, 335), fill=0)  # bỏ thùng, giữ bàn tay đỡ
    v.rectangle((578, 335, 855, 415), fill=0)
    g = g.crop((56, 90, 975, 1500))
    cao, x0, y0 = 480, 70, 930
    k = cao / g.height
    dan(to, CAM, g.resize((round(g.width * k * S), cao * S), Image.LANCZOS), x0 + g.width * k / 2, y0 + cao / 2)
    dan(to, KEM, o, x0 + (950 - 56) * k, y0 + 45)

    g = NIAMH.crop(NIAMH.getbbox())
    k = 450 / g.height
    nx, ny = 815, 1170
    dan(to, HONG, g.resize((round(g.width * k * S), 450 * S), Image.LANCZOS), nx, ny, -14)
    manh_vo = logo("H", h=130)
    ImageDraw.Draw(manh_vo).polygon([(0, manh_vo.height * .55), (manh_vo.width, manh_vo.height * .3),
                                     (manh_vo.width, manh_vo.height), (0, manh_vo.height)], fill=0)
    dan(to, KEM, manh_vo, 640, 900, 24)
    d.line(p((665, 915), (740, 1070), (nx - 15, ny - 45)), fill=HONG, width=6 * S, joint="curve")
    viet_chu(to, 500, 1450, " ".join(CAU), 40, KEM, "mm")
    return to


TO = (("A", "Chữ trong bóng người", a), ("B", "Dải oxy", b), ("C", "Khe trống chữ N", c), ("D", "Nhãn hàng bị xé", d_), ("E", "Lắp lại chữ", e))
ca = Image.new("RGB", (5 * 667 + 6 * 24, 1100), (232, 230, 225))
for i, (m, ten, ve) in enumerate(TO):
    h = ve().resize((1000, 1500), Image.LANCZOS)
    h.save(O / f"phac-{m.lower()}.png")
    x = 24 + i * 691
    ca.paste(h.resize((667, 1000), Image.LANCZOS), (x, 24))
    ImageDraw.Draw(ca).text((x + 333, 1038), f"{m}. {ten}", font=ImageFont.truetype("C:/Windows/Fonts/" + SL, 34), fill=NEN, anchor="ma")
ca.save(O / "nam-phac.png")
