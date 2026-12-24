"""Khung Việt vác thùng bản 2: tách rõ cầu vai, bắp tay trên, khuỷu, cẳng tay, khung chậu, đùi, gối, cẳng chân."""
import sys
from pathlib import Path

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
from khung_dang_chinh import CAM, DA, NAU, NAVY, TRANG, XAM, bau, chan, chi, dau_nguoi, nam_tay, ve  # noqa: E402
from khung_vac import thung  # noqa: E402


def tay(vai, khuyu, co):
    return [(TRANG, chi((*vai, 78), (*khuyu, 50))),          # bắp tay trên
            (XAM, bau(*vai, 100, 94)),                       # cầu vai
            (DA, chi((*khuyu, 52), ((khuyu[0] * 2 + co[0]) / 3, (khuyu[1] * 2 + co[1]) / 3, 56), (*co, 24))),
            (XAM, bau(*khuyu, 44))]                          # khớp khuỷu


lop = (
    thung(80, 1285, 345, 1495)
    + [(XAM, chi((575, 850, 62), (615, 1130, 34))), (TRANG, chi((615, 1130, 40), (650, 1400, 17))), (NAVY, chi((648, 1400, 22), (710, 1478, 16))),
       (XAM, bau(615, 1130, 34))]
    + [(TRANG, chi((465, 840, 66), (215, 990, 38))), (TRANG, chi((215, 990, 40), (205, 1215, 18))), (NAVY, chi((205, 1215, 22), (160, 1278, 16))),
       (XAM, bau(215, 990, 40))]
    + [(TRANG, [(415, 770), (600, 778), (630, 860), (515, 900), (405, 850)]),                                  # khung chậu
       (TRANG, [(440, 320), (320, 420), (355, 590), (445, 720), (425, 790), (600, 795), (585, 720), (650, 580), (695, 405), (560, 320)]),
       (NAVY, [(455, 360), (420, 470), (455, 700), (565, 700), (600, 470), (550, 355)]),                       # áo trong
       (CAM, chi((510, 790, 28), (485, 930, 18))), (CAM, chi((530, 790, 28), (560, 925, 18))),
       (XAM, chi((415, 775, 30), (510, 795, 38), (600, 782, 30))),                                             # tay áo buộc hông
       (DA, chi((470, 300, 40), (500, 380, 55)))]
    + dau_nguoi(470, 248, 48, -9, NAU, (422, 232))
    + tay((710, 460), (895, 610), (935, 385))
    + thung(610, 135, 950, 385)
    + nam_tay(935, 350, 42)
    + tay((300, 465), (155, 655), (355, 600))
    + nam_tay(385, 585, 46) + [(DA, chi((398, 562, 19), (445, 500, 15)))]
)
ve(lop, tl=.95).save(O / "khung" / "viet-vac2.png")
