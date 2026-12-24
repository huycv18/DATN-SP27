"""Khung Niamh cúi từ hông, một tay chống đùi, một tay vén tóc thả. Chạy: python -X utf8 -I khung_cui.py  (ra khung/niamh-cui.png)"""
import math
import sys
from pathlib import Path

from PIL import Image

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
from khung_dang_chinh import (DA, DEN, HONG, NAU, NAVY, TRANG, XAM, bau, chan, chi, dau_nguoi, tay_niamh,  # noqa: E402
                              ve)

TAM = (575, 660)  # khớp hông


def quay(lop, goc, tam=TAM):
    c, s = math.cos(math.radians(goc)), math.sin(math.radians(goc))
    return [(m, [(tam[0] + (p[0] - tam[0]) * c - (p[1] - tam[1]) * s, tam[1] + (p[0] - tam[0]) * s + (p[1] - tam[1]) * c,
                  *p[2:]) for p in ds]) for m, ds in lop]


# thân dựng thẳng quanh TAM rồi quay nghiêng cả khối
than = [(NAVY, [(515, 285), (470, 320), (468, 420), (505, 470), (525, 530), (505, 590), (650, 590), (630, 530),
                (645, 470), (685, 420), (680, 320), (635, 285)]),
        (DA, chi((575, 275, 24), (575, 320, 27))), (HONG, bau(575, 300, 40, 20))]
hong = [(TRANG, [(510, 575), (455, 660), (475, 750), (540, 800), (625, 790), (682, 720), (690, 645), (645, 575)])]
N = (80, 28, 11)
lop = (
    [(NAU, chi((295, 250, 45), (200, 300, 58), (170, 440, 55), (185, 590, 38), (150, 700, 6)))]
    + chan((600, 690), (625, 1070), (610, 1390), (545, 1452), XAM, N)
    + quay(hong, -10)
    + chan((540, 710), (548, 1085), (528, 1405), (460, 1478), TRANG, N)
    + quay(than, -42)
    + tay_niamh((405, 420), (425, 610), (500, 765))
    + [(DA, chi((500, 765, 17), (535, 815, 9))), (DA, chi((350, 395, 24), (300, 340, 22)))]
    + dau_nguoi(275, 315, 58, -28, NAU)
    + tay_niamh((335, 455), (275, 565), (320, 395))
    + [(DA, chi((335, 385, 15), (305, 330, 9)))]
)

if __name__ == "__main__":
    ve(lop).save(O / "khung" / "niamh-cui.png")
    a, b = ve(lop), ve(lop, den=True)
    t = Image.new("RGB", (2048, 1536))
    t.paste(a, (0, 0))
    t.paste(b, (1024, 0))
    t.resize((1024, 768)).save(sys.argv[1])
