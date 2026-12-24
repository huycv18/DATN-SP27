"""Khung Ingrid bản 4: cao 0,70 u tới đỉnh búi (1 u = 1510 px toạ độ khung), bề ngang như bản 3, cờ lê quá khổ.
Hai dáng: A vác vai, B cắm đất. Chạy trong chinh/: python -X utf8 khung_v4.py  (ra khung/ingrid-v4-ab.png, khung/soi-v4-ab.png)
"""
import math

from PIL import Image

from khung_v2 import (CHUAN, DA, HERE, NAVY, NEN, THEP, TRANG, VANG, VIEN, XAM, XANH, bong, ingrid, lat, tron, ve)
from ghep_xoay import tach

DINH, GOT = 447, 1504  # đỉnh búi và gót: 1057 px = 0,70 u


def quay(ds, goc, tam):
    c, s = math.cos(math.radians(goc)), math.sin(math.radians(goc))
    return [(tam[0] + (x - tam[0]) * c - (y - tam[1]) * s, tam[1] + (x - tam[0]) * s + (y - tam[1]) * c, *g) for x, y, *g in ds]


def dau(goc, doi=0):
    """Đầu của khung bản 2 thu còn 0,78 quanh cằm (cùng cỡ đầu bản 3), cằm đặt ở y=627, hơi nghiêng hếch."""
    return [(m, quay([(512 + doi + (x - 512) * .78, 627 + (y - 254) * .78, *g) for x, y, *g in ds], goc, (512 + doi, 627)))
            for m, ds in ingrid[-6:]]


def co_le(dau_can, tam_ham, r=135):
    """Cờ lê quá khổ: cán từ đuôi (có lỗ) tới hàm hở, hàm to hơn đầu người."""
    (x0, y0), (x1, y1) = dau_can, tam_ham
    g = math.atan2(y1 - y0, x1 - x0)
    u, v = (math.cos(g), math.sin(g)), (-math.sin(g), math.cos(g))
    p = lambda goc_, doc, ngang: (goc_[0] + u[0] * doc + v[0] * ngang, goc_[1] + u[1] * doc + v[1] * ngang)
    can = [(*p(dau_can, 0, -44), 1), (*p(tam_ham, -r * .7, -52), 1), (*p(tam_ham, -r * .7, 52), 1), (*p(dau_can, 0, 44), 1)]
    ham = [p(tam_ham, -r, 0), p(tam_ham, -r * .6, -r * .85), p(tam_ham, r * .35, -r), (*p(tam_ham, r, -r * .55), 1),
           (*p(tam_ham, -r * .05, -r * .3), 1), (*p(tam_ham, -r * .25, 0), 1), (*p(tam_ham, -r * .05, r * .3), 1),
           (*p(tam_ham, r, r * .55), 1), p(tam_ham, r * .35, r), p(tam_ham, -r * .6, r * .85)]
    return [(THEP, can), (THEP, tron(x0, y0, 66)), (NEN, tron(x0, y0, 24)), (THEP, ham)]


CHAN = [(512, 1100), (268, 1096, 1), (262, 1190), (288, 1290), (300, 1380), (308, 1440), (306, 1470), (356, 1470), (366, 1420), (420, 1340), (480, 1260), (512, 1200, 1)]
GIAY = [(302, 1454), (268, 1480), (262, 1502), (286, 1508), (356, 1506), (366, 1486), (358, 1456)]
CUON = [(VANG, [(266, 992), (178, 980), (150, 1040), (182, 1102), (272, 1090)])]
CHANS = [(XAM, CHAN), (XAM, lat(CHAN)), (NAVY, GIAY), (NAVY, lat(GIAY))]
THAN = [
    # thân: vai rộng sát hàm, ngực và bụng ưỡn, rộng nhất ở bụng
    (TRANG, [(512, 622), (380, 636), (290, 702), (250, 810), (228, 930), (222, 1020), (248, 1110), (330, 1150), (512, 1170), (694, 1150), (776, 1110), (802, 1020), (796, 930), (774, 810), (734, 702), (644, 636)]),
    (XANH, [(420, 694, 1), (512, 684), (604, 694, 1), (642, 800), (750, 930), (746, 1030), (688, 1240, 1), (512, 1266), (336, 1240, 1), (278, 1030), (274, 930), (382, 800)]),
    (NAVY, [(230, 1044, 1), (340, 1092), (512, 1118), (684, 1092), (794, 1044, 1), (788, 1100, 1), (684, 1152), (512, 1180), (340, 1152), (236, 1100, 1)]),
    (NAVY, [(236, 1076, 1), (366, 1110, 1), (362, 1220), (330, 1246), (260, 1232), (234, 1196)]),
    (NAVY, lat([(236, 1076, 1), (366, 1110, 1), (362, 1220), (330, 1246), (260, 1232), (234, 1196)])),
    (THEP, [(276, 1082), (264, 1020), (280, 994), (298, 1028), (314, 994), (332, 1022), (324, 1090)]),
    (VANG, [(728, 1096), (734, 1036), (756, 1036), (752, 1098)]), (THEP, [(706, 1040, 1), (728, 1014), (782, 1016), (802, 1046, 1), (758, 1038)]),
]
CO = [(DA, [(470, 600), (458, 640), (512, 668), (566, 640), (554, 600)])]


def nam_hong(ben):
    """Tay chống hông, khuỷu chìa ngang."""
    ao = [(372, 648), (264, 660), (172, 722), (112, 820), (96, 920, 1), (180, 962), (256, 900), (284, 800), (330, 740)]
    da = [(100, 912), (104, 960), (150, 1010), (252, 1036), (300, 1026), (294, 972), (216, 950), (180, 920)]
    gang = tron(312, 1002, 50)
    lop = [(TRANG, ao), (DA, da), (NAVY, gang)]
    return lop if ben == "trai" else [(m, lat(ds)) for m, ds in lop]


# A: tay phải cô (trái tranh) nắm cán trước ngực, cờ lê đè vai, hàm chếch lên cao hơn đầu; tay trái chống hông
TAY_A = [
    (TRANG, [(372, 648), (254, 660), (170, 732), (130, 830), (142, 930, 1), (230, 954), (300, 890), (310, 780), (340, 720)]),
    (DA, [(146, 934), (118, 860), (138, 780), (190, 752), (236, 772), (240, 850), (232, 946)]),
    (NAVY, tron(196, 750, 58)),
]
A = CUON + co_le((76, 800), (905, 452)) + CHANS + THAN + nam_hong("phai") + TAY_A + CO + dau(-5)
# B: cờ lê cắm đất bên trái cô (phải tranh), cao hơn đầu; tay trái khoác lên cán, người ngả vào; tay phải chống hông
TAY_B = [
    (TRANG, [(652, 650), (770, 662), (860, 712), (916, 790, 1), (850, 860), (776, 800), (700, 740)]),
    (DA, [(912, 782), (972, 830), (990, 900), (956, 942), (920, 920), (906, 868), (850, 852)]),
    (NAVY, tron(962, 946, 52)),
]
B = CUON + CHANS + THAN + nam_hong("trai") + co_le((940, 1438), (940, 420)) + TAY_B + CO + dau(6, 14)


def main():
    ve([A, B], 1536, 1024, [(392, 990), (1100, 990)], .74).save(HERE / "khung/ingrid-v4-ab.png")

    def den(lop):
        im = ve([[(VIEN, ds) for m, ds in lop if m and m != NEN]], 1300, 1536, [(600, GOT)])
        a = im.convert("L").point(lambda v: 255 if v < 128 else 0)
        b = a.crop(a.getbbox())
        return b, b.height / (GOT - DINH) * .70

    mo = lambda f: bong(tach(Image.open(f).convert("RGB"), 7))
    hinh = [(mo(CHUAN / "viet-trong-d5-mau.png"), 1.0), (mo(CHUAN / "niamh-trong-d6-mau.png"), .8), den(A), den(B)]
    to = Image.new("RGB", (1500, 560), NEN)
    for n, (a, u) in enumerate(hinh):
        cao = round(500 * u)
        a = a.resize((round(a.width * cao / a.height), cao), Image.LANCZOS)
        to.paste(VIEN, ((170, 470, 800, 1210)[n] - a.width // 2, 540 - cao), a)
    to.save(HERE / "khung/soi-v4-ab.png")


if __name__ == "__main__":
    main()
