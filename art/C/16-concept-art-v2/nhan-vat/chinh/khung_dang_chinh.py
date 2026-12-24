"""Sáu khung dáng chính mới cho Việt và Niamh, kèm tô đen cạnh dáng cũ.
Chạy: python -X utf8 -I khung_dang_chinh.py  (ra khung/<tên>.png 1024x1536 và khung-dang.png)
"""
import math
import sys
from pathlib import Path

from PIL import Image, ImageDraw

O = Path(__file__).resolve().parent
S = O.parents[2] / "05-nhan-vat" / "style-citizen-sleeper"
sys.path.insert(0, str(S))
from dang_moi import CAM, DA, HONG, NAU, NAVY, NEN, TRANG, VIEN, XAM, cong  # noqa: E402
from ghep_to import CHU, cat_nen, font  # noqa: E402

VANG, DEN = (250, 226, 150), (28, 33, 66)


def chi(*kh):
    """Tay chân thuôn: chuỗi (x, y, bán kính), trả về đa giác bao."""
    trai, phai = [], []
    for i, (x, y, r) in enumerate(kh):
        ax, ay, _ = kh[max(i - 1, 0)]
        bx, by, _ = kh[min(i + 1, len(kh) - 1)]
        L = math.hypot(bx - ax, by - ay)
        nx, ny = -(by - ay) / L, (bx - ax) / L
        trai.append((x + nx * r, y + ny * r))
        phai.append((x - nx * r, y - ny * r))
    (x0, y0, r0), (x1, y1, r1), (xa, ya, _), (xb, yb, _) = kh[0], kh[-1], kh[1], kh[-2]
    d0 = math.hypot(x0 - xa, y0 - ya)
    d1 = math.hypot(x1 - xb, y1 - yb)
    dau = (x0 + (x0 - xa) / d0 * r0 * .7, y0 + (y0 - ya) / d0 * r0 * .7)
    cuoi = (x1 + (x1 - xb) / d1 * r1 * .7, y1 + (y1 - yb) / d1 * r1 * .7)
    return [dau] + trai + [cuoi] + phai[::-1]


def bau(x, y, rx, ry=None, goc=0):
    ry = ry or rx
    c, s = math.cos(math.radians(goc)), math.sin(math.radians(goc))
    return [(x + rx * math.cos(t) * c - ry * math.sin(t) * s, y + rx * math.cos(t) * s + ry * math.sin(t) * c)
            for t in (i * math.pi / 4 for i in range(8))]


def dau_nguoi(x, y, r, goc, toc, bui=None):
    """Đầu nhỏ: mặt, mảng tóc, chấm mắt và mũi để đọc hướng nhìn (goc > 0 là cúi sang phải)."""
    c, s = math.cos(math.radians(goc)), math.sin(math.radians(goc))
    p = lambda u, v: (x + (u * c - v * s) * r, y + (u * s + v * c) * r)
    lop = [(toc, bau(*bui, r * .42))] if bui else []
    lop += [(DA, [p(-.8, -.6), p(-.78, .3), p(-.2, 1.05), p(.35, 1.05), p(.85, .45), p(.85, -.7), p(0, -1)]),
            (toc, [p(-.9, .15), p(-1, -.6), p(-.4, -1.15), p(.45, -1.15), p(.98, -.6), p(.8, -.35), p(.2, -.62), p(-.5, -.45)])]
    return lop


def ve(lop, den=False, tl=1.0):
    K = 2
    im = Image.new("RGB", (1024 * K, 1536 * K), NEN)
    d = ImageDraw.Draw(im)
    for mau, ds in lop:
        q = [((512 + (x - 512) * tl) * K, (1500 + (y - 1500) * tl) * K) for x, y in cong(ds)]
        d.polygon(q, fill=DEN if den else mau)
        d.line(q + q[:2], fill=DEN if den else VIEN, width=4 * K, joint="curve")
    return im.resize((1024, 1536), Image.LANCZOS)


def chan(hong, goi, co, mui, mau, to=(74, 40, 17)):
    """Chân và bàn chân nhỏ. co = cổ chân, mui = mũi chân."""
    return [(mau, chi((*hong, to[0]), (*goi, to[1]), (*co, to[2]))),
            (NAVY, chi((co[0], co[1] - 6, 22), ((co[0] + mui[0]) / 2, (co[1] + mui[1]) / 2 + 8, 27), (*mui, 14)))]


def tay_viet(vai, khuyu, co, mau=TRANG):
    """Bắp tay rất to, cẳng tay phồng rồi thuôn về cổ tay nhỏ."""
    giua = lambda a, b, t: (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
    return [(mau, chi((*vai, 112), (*giua(vai, khuyu, .55), 96), (*khuyu, 50))),
            (DA, chi((*khuyu, 44), (*giua(khuyu, co, .3), 56), (*co, 22)))]


def tay_niamh(vai, khuyu, co):
    return [(TRANG, chi((*vai, 34), (*khuyu, 21), (*co, 13)))]


def nam_tay(x, y, r=42):
    return [(DA, bau(x, y, r, r * .9))]


def xoe(x, y, goc, r=30):
    """Bàn tay xòe 5 ngón, goc là hướng ngón giữa (độ, 0 = sang phải)."""
    lop = [(DA, bau(x, y, r))]
    for i, (lech, dai) in enumerate(((-75, 1.5), (-28, 2.2), (0, 2.4), (28, 2.2), (55, 1.9))):
        a = math.radians(goc + lech)
        lop.append((DA, chi((x, y, r * .3), (x + math.cos(a) * r * dai, y + math.sin(a) * r * dai, r * .22))))
    return lop


def than_viet(co, nguc, eo, hong, mo=True):
    """co, nguc: tâm (x, y). nguc kèm góc vai, hong kèm góc đai, vai và đai nghiêng ngược nhau."""
    (cx, cy), (nx, ny, gv), (ex, ey), (hx, hy, gh) = co, nguc, eo, hong
    def p(x, y, g, u, v):
        c, s = math.cos(math.radians(g)), math.sin(math.radians(g))
        return (x + u * c - v * s, y + u * s + v * c)
    than = [p(nx, ny, gv, -110, -180), p(nx, ny, gv, -325, -110), p(nx, ny, gv, -300, 50), p(nx, ny, gv, -150, 110),
            (ex - 88, ey), p(hx, hy, gh, -118, -20), p(hx, hy, gh, -130, 40), p(hx, hy, gh, -40, 80),
            p(hx, hy, gh, 40, 80), p(hx, hy, gh, 130, 40), p(hx, hy, gh, 118, -20), (ex + 88, ey),
            p(nx, ny, gv, 150, 110), p(nx, ny, gv, 300, 50), p(nx, ny, gv, 325, -110), p(nx, ny, gv, 110, -180)]
    lop = [(TRANG, than), (DA, chi((*co, 50), (nx, ny - 130, 66)))]
    if mo:
        lop.append((NAVY, [p(nx, ny, gv, -75, -130), p(nx, ny, gv, 75, -130), p(nx, ny, gv, 110, 40),
                           (ex + 70, ey - 10), (ex - 70, ey - 10), p(nx, ny, gv, -110, 40)]))
    lop.append((TRANG, chi((*p(hx, hy, gh, -125, -15), 34), (*p(hx, hy, gh, 0, 5), 44), (*p(hx, hy, gh, 125, -15), 34))))
    lop.append((CAM, chi((*p(hx, hy, gh, 5, 30), 30), (*p(hx, hy, gh, -20, 170), 22))))
    return lop


def than_niamh(co, nguc, eo, hong):
    (cx, cy), (nx, ny, gv), (ex, ey), (hx, hy, gh) = co, nguc, eo, hong
    def p(x, y, g, u, v):
        c, s = math.cos(math.radians(g)), math.sin(math.radians(g))
        return (x + u * c - v * s, y + u * s + v * c)
    return [
        (TRANG, [p(hx, hy, gh, -72, -100), p(hx, hy, gh, -165, 0), p(hx, hy, gh, -140, 80), p(hx, hy, gh, -88, 190), p(hx, hy, gh, -40, 150), p(hx, hy, gh, 0, 95),
                 p(hx, hy, gh, 40, 150), p(hx, hy, gh, 88, 190), p(hx, hy, gh, 140, 80), p(hx, hy, gh, 165, 0), p(hx, hy, gh, 72, -100)]),
        (NAVY, [p(nx, ny, gv, -60, -95), p(nx, ny, gv, -112, -60), p(nx, ny, gv, -115, 40), p(nx, ny, gv, -70, 85),
                (ex - 52, ey), (hx - 70, hy - 85), (hx + 70, hy - 85), (ex + 52, ey), p(nx, ny, gv, 70, 85),
                p(nx, ny, gv, 115, 40), p(nx, ny, gv, 112, -60), p(nx, ny, gv, 60, -95)]),
        (DA, chi((*co, 25), (nx, ny - 75, 28))),
        (HONG, bau(nx, ny - 88, 40, 20, gv)),
    ]


def duoi_toc(*kh):
    return [(NAU, chi(*kh))]


HOP, BUT = XAM, HONG


def hop(x, y, goc, mo=False):
    lop = [(HOP, [(*q, 1) for q in _cn(x, y, 110, 140, goc)])]
    if mo:
        lop.append((TRANG, [(*q, 1) for q in _cn(x - 70, y - 25, 80, 130, goc - 30)]))
    return lop


def _cn(x, y, w, h, goc):
    c, s = math.cos(math.radians(goc)), math.sin(math.radians(goc))
    return [(x + u * c - v * s, y + u * s + v * c) for u, v in ((-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2))]


# ---------------- VIỆT ----------------
# 1. Đấm nắm tay vào lòng bàn tay, đổ về trước, chân phải hình bước lên
viet1 = (
    chan((400, 850), (320, 1100), (215, 1390), (265, 1480), XAM)
    + tay_viet((335, 405), (215, 610), (640, 660))
    + chan((520, 850), (700, 1045), (690, 1380), (795, 1480), TRANG)
    + than_viet((600, 325), (525, 500, 20), (480, 700), (465, 820, -14))
    + dau_nguoi(655, 250, 48, 8, NAU, (585, 215))
    + [(DA, chi((650, 660, 28), (790, 640, 24), (870, 600, 20))), (DA, chi((850, 610, 30), (930, 560, 40), (985, 500, 16)))]
    + tay_viet((770, 505), (930, 700), (900, 560))
    + nam_tay(890, 535, 55)
)
# 2. Giơ cao đèn, tay kia vẫy ra sau, áo khoác bay, đầu ngoái lại rủ đi
viet2 = (
    [(CAM, [(330, 380), (170, 520), (60, 760, 1), (190, 730), (170, 900, 1), (330, 760), (420, 620)]),
     (TRANG, [(350, 420), (210, 620), (130, 800), (300, 700), (390, 600)])]
    + chan((420, 850), (330, 1120), (175, 1345), (185, 1455), XAM)
    + chan((540, 840), (590, 1120), (600, 1400), (690, 1480), TRANG)
    + than_viet((500, 320), (520, 500, -18), (520, 690), (485, 815, 12))
    + tay_viet((280, 445), (135, 600), (105, 455))
    + xoe(95, 420, -105, 32)
    + tay_viet((750, 370), (890, 260), (830, 125))
    + [(NAVY, chi((830, 100, 8), (905, 190, 8), (895, 270, 8))), (VANG, bau(890, 305, 58))]
    + nam_tay(825, 100, 46)
    + dau_nguoi(470, 245, 48, -14, NAU, (540, 212))
)
# 3. Xoay khớp vai, chân gác lên thùng hàng, ngẩng nhìn xa
viet3 = (
    [(XAM, [(600, 1270, 1), (900, 1250, 1), (915, 1490, 1), (615, 1500, 1)]),
     (NAVY, [(600, 1340, 1), (905, 1322, 1), (906, 1362, 1), (601, 1380, 1)])]
    + chan((390, 850), (355, 1130), (330, 1400), (270, 1485), TRANG)
    + chan((505, 830), (725, 975), (715, 1210), (810, 1262), XAM)
    + than_viet((465, 300), (445, 485, -16), (455, 690), (440, 815, 13))
    + dau_nguoi(495, 215, 48, -26, NAU, (425, 225))
    + tay_viet((200, 455), (60, 285), (300, 270))
    + nam_tay(330, 285, 44)
    + tay_viet((720, 385), (865, 610), (760, 850))
    + nam_tay(748, 890, 46)
)

# ---------------- NIAMH ----------------
# 1. Lưng hơi co, một tay lật hộp kiểm, tay kia cầm bút chạm cằm, mắt liếc
niamh1 = (
    duoi_toc((530, 140, 30), (420, 190, 45), (355, 320, 52), (380, 480, 42), (320, 640, 10))
    + chan((440, 690), (525, 960), (430, 1320), (380, 1425), XAM, (78, 26, 11))
    + tay_niamh((465, 325), (330, 470), (230, 600))
    + chan((590, 690), (585, 1000), (575, 1400), (650, 1480), TRANG, (84, 28, 11))
    + than_niamh((585, 255), (540, 370, 12), (485, 525), (525, 650, -13))
    + dau_nguoi(615, 180, 65, 18, NAU)
    + hop(170, 640, -18, mo=True)
    + nam_tay(232, 602, 22)
    + tay_niamh((625, 355), (790, 485), (690, 300))
    + nam_tay(682, 278, 25)
    + [(BUT, chi((715, 325, 9), (630, 222, 9)))]
)
# 2. Gãi gáy, một vai nhô, mắt nhìn xuống, ôm hộp kiểm vào người, gối chụm
niamh2 = (
    duoi_toc((430, 150, 30), (335, 230, 42), (300, 380, 45), (270, 520, 36), (300, 650, 9))
    + chan((550, 690), (505, 990), (620, 1370), (560, 1465), XAM, (78, 26, 11))
    + chan((440, 690), (470, 980), (425, 1400), (370, 1480), TRANG, (84, 28, 11))
    + than_niamh((500, 265), (500, 380, -15), (530, 525), (490, 645, 13))
    + tay_niamh((585, 310), (770, 220), (560, 140))
    + nam_tay(545, 150, 25)
    + dau_nguoi(470, 205, 65, -24, NAU)
    + tay_niamh((415, 395), (290, 520), (450, 455))
    + hop(485, 420, 16)
    + nam_tay(445, 462, 23)
)
# 3. Đang bước thì khựng lại, ngoái nhìn sau, đuôi tóc văng theo
niamh3 = (
    chan((540, 685), (640, 960), (770, 1250), (750, 1375), XAM, (78, 27, 11))
    + tay_niamh((545, 330), (690, 450), (840, 500))
    + xoe(858, 505, 8, 19)
    + chan((440, 690), (350, 990), (315, 1405), (225, 1480), TRANG, (84, 28, 11))
    + than_niamh((455, 265), (460, 380, 14), (505, 525), (480, 645, -12))
    + tay_niamh((370, 345), (235, 450), (170, 330))
    + hop(140, 310, -28)
    + nam_tay(172, 335, 22)
    + dau_nguoi(495, 180, 65, 10, NAU)
    + duoi_toc((440, 135, 32), (320, 90, 50), (190, 125, 55), (110, 210, 38), (45, 200, 8))
)

DANG = {
    "viet-1": ("1. Đấm tay, đổ về trước", viet1), "viet-2": ("2. Giơ đèn, vẫy rủ đi", viet2),
    "viet-3": ("3. Xoay vai, gác thùng", viet3), "niamh-1": ("1. Lật hộp kiểm, bút chạm cằm", niamh1),
    "niamh-2": ("2. Gãi gáy, ôm hộp", niamh2), "niamh-3": ("3. Khựng bước, ngoái lại", niamh3),
}
CU = {"viet": S / "viet-trong-d5-mau.png", "niamh": S / "niamh-trong-d6-mau.png"}

if __name__ == "__main__":
    (O / "khung").mkdir(exist_ok=True)
    to = Image.new("RGB", (1920, 1400), NEN)
    d = ImageDraw.Draw(to)
    d.text((30, 14), "Khung dáng chính mới, chưa sinh ảnh. Hàng trên: khung phẳng. Hàng dưới: tô đen. Cột đầu: dáng cũ", font=font(26), fill=CHU)
    for hang, ai in enumerate(("viet", "niamh")):
        y = 60 + hang * 670
        cu = cat_nen(CU[ai])
        cao = 380
        nho = cu.resize((round(cu.width * cao / cu.height), cao), Image.LANCZOS)
        to.paste(nho, (240 - nho.width // 2, y + 10), nho)
        bong = Image.new("RGB", nho.size, DEN)
        bong_nho = nho.getchannel("A").point(lambda v: 255 if v > 128 else 0).resize((round(nho.width * .62), round(cao * .62)))
        to.paste(DEN, (240 - bong_nho.width // 2, y + 400), bong_nho)
        d.text((150, y + 640), ("Việt" if ai == "viet" else "Niamh") + ", dáng cũ", font=font(20), fill=CHU)
        for i in range(3):
            ten, lop = DANG[f"{ai}-{i + 1}"]
            ve(lop).save(O / "khung" / f"{ai}-{i + 1}.png")
            x = 480 + i * 480
            to.paste(ve(lop).resize((260, 390), Image.LANCZOS), (x + 20, y))
            to.paste(ve(lop, den=True).resize((165, 248), Image.LANCZOS), (x + 70, y + 392))
            d.text((x + 40, y + 640), ten, font=font(20), fill=CHU)
    to.save(O / "khung-dang.png")
