"""Khung Việt vác thùng vai trái, chân phải gác thùng, tay phải chỉ vào ngực. Chạy: python -X utf8 -I khung_vac.py <ảnh soi>
Trái phải tính theo Việt, nên trên ảnh nhìn thẳng thì ngược lại.
"""
import sys
from pathlib import Path

from PIL import Image

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
from khung_dang_chinh import (DA, NAU, NAVY, TRANG, XAM, chan, chi, dau_nguoi, nam_tay, tay_viet, than_viet,  # noqa: E402
                              ve)


def thung(x0, y0, x1, y1):
    g = y0 + (y1 - y0) * .5
    return [(XAM, [(x0, y0, 1), (x1, y0 - 12, 1), (x1 + 8, y1 - 12, 1), (x0 + 8, y1, 1)]),
            (NAVY, [(x0 + 3, g - 22, 1), (x1 + 3, g - 34, 1), (x1 + 5, g + 10, 1), (x0 + 5, g + 22, 1)])]


lop = (
    thung(80, 1285, 345, 1495)
    + chan((540, 850), (600, 1140), (640, 1400), (705, 1480), XAM)
    + chan((440, 840), (215, 990), (235, 1215), (160, 1275), TRANG)
    + than_viet((490, 325), (505, 500, -10), (505, 700), (490, 820, 13))
    + thung(625, 130, 960, 385)
    + tay_viet((745, 440), (905, 560), (945, 365))
    + nam_tay(940, 325, 44)
    + dau_nguoi(470, 248, 48, -9, NAU, (422, 232))
    + tay_viet((270, 445), (115, 640), (350, 590))
    + nam_tay(385, 575, 48)
    + [(DA, chi((395, 555, 20), (440, 495, 16)))]
)

if __name__ == "__main__":
    ve(lop, tl=.95).save(O / "khung" / "viet-vac.png")
    t = Image.new("RGB", (2048, 1536))
    t.paste(ve(lop, tl=.95), (0, 0))
    t.paste(ve(lop, den=True, tl=.95), (1024, 0))
    t.resize((1024, 768)).save(sys.argv[1])
