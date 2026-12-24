"""Tám khung dáng đợt 2: Việt tự tin thoải mái, Niamh duyên dáng kín đáo.
Chạy: python -X utf8 -I khung_phac.py  (ra khung/phac-<ai>.png 1536x1024 làm ảnh dẫn, khung/phac-<ai>-den.png để soi)
"""
import sys
from pathlib import Path

from PIL import Image, ImageChops

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
from khung_dang_chinh import (BUT, CAM, DA, DEN, NAU, NAVY, NEN, TRANG, VANG, XAM, bau, chan, chi, dau_nguoi,  # noqa: E402,F401
                              duoi_toc, nam_tay, tay_niamh, tay_viet, than_niamh, than_viet, ve, xoe)

N = (84, 28, 11)

# ---------------- VIỆT: tự tin, thoải mái ----------------
# 1. Ngả nhẹ ra sau, một tay kéo ve áo, tay kia đút túi, cằm hếch
v1 = (
    chan((555, 850), (640, 1110), (700, 1390), (775, 1470), XAM)
    + chan((450, 850), (455, 1120), (430, 1400), (385, 1485), TRANG)
    + than_viet((455, 315), (470, 500, -10), (515, 700), (505, 825, 10))
    + dau_nguoi(440, 235, 48, -16, NAU, (390, 228))
    + tay_viet((270, 430), (170, 650), (400, 500))
    + nam_tay(420, 480, 44)
    + tay_viet((690, 405), (810, 640), (640, 820))
)
# 2. Ngón cái chỉ vào ngực, vai xoay chéo, tay kia buông
v2 = (
    chan((440, 850), (370, 1120), (300, 1400), (250, 1475), XAM)
    + chan((550, 840), (575, 1110), (585, 1400), (660, 1485), TRANG)
    + than_viet((525, 310), (515, 495, 13), (505, 700), (500, 825, -10))
    + dau_nguoi(545, 228, 48, 9, NAU, (495, 210))
    + tay_viet((300, 400), (190, 630), (215, 850))
    + nam_tay(218, 890, 40)
    + tay_viet((745, 480), (880, 640), (625, 540))
    + nam_tay(600, 525, 48)
    + [(DA, chi((590, 505, 20), (565, 440, 17)))]
)
# 3. Sải bước thẳng tới, vai ngược hông, áo mở bay ra sau
v3 = (
    [(CAM, [(300, 400), (130, 560), (40, 860, 1), (200, 780), (210, 940, 1), (370, 720), (420, 500)]),
     (CAM, [(720, 390), (880, 520), (985, 800, 1), (830, 740), (840, 900, 1), (660, 700), (600, 470)])]
    + chan((550, 840), (650, 1080), (790, 1310), (805, 1400), XAM)
    + chan((455, 850), (430, 1130), (440, 1400), (425, 1500), TRANG)
    + than_viet((510, 310), (510, 500, -12), (505, 700), (505, 825, 13))
    + dau_nguoi(505, 225, 48, 0, NAU, (455, 215))
    + tay_viet((295, 460), (215, 680), (340, 850))
    + nam_tay(350, 885, 42)
    + tay_viet((725, 400), (850, 600), (900, 780))
    + nam_tay(912, 818, 42)
)
# 4. Ngồi ghé thùng hàng, một chân duỗi dài, khuỷu gác gối, tay kia xoay đèn
v4 = (
    [(XAM, [(250, 1130, 1), (560, 1120, 1), (575, 1490, 1), (265, 1500, 1)]),
     (NAVY, [(250, 1250, 1), (565, 1240, 1), (567, 1285, 1), (252, 1297, 1)])]
    + chan((480, 1060), (690, 1230), (875, 1430), (935, 1485), TRANG)
    + chan((420, 1040), (640, 900), (640, 1200), (705, 1240), XAM)
    + than_viet((440, 565), (425, 745, 12), (415, 920), (425, 1040, -8))
    + dau_nguoi(470, 483, 48, 8, NAU, (420, 468))
    + tay_viet((655, 735), (745, 885), (655, 750))
    + nam_tay(650, 718, 42)
    + tay_viet((215, 670), (75, 830), (130, 1010))
    + [(NAVY, chi((130, 1040, 8), (90, 1130, 8), (110, 1190, 8))), (VANG, bau(125, 1235, 55))]
    + nam_tay(132, 1035, 42)
)

# ---------------- NIAMH: duyên dáng, kín đáo ----------------
# 1. Vén tóc sau tai, mắt nhìn xuống, tay kia giữ khuỷu, chân bắt chéo
n1 = (
    duoi_toc((470, 140, 28), (385, 220, 42), (350, 380, 48), (385, 540, 38), (350, 680, 8))
    + chan((465, 690), (545, 1000), (610, 1390), (665, 1470), XAM, N)
    + chan((570, 690), (525, 1010), (455, 1400), (405, 1475), TRANG, N)
    + than_niamh((520, 265), (505, 380, 7), (480, 525), (510, 650, -9))
    + dau_nguoi(545, 195, 65, 20, NAU)
    + tay_niamh((580, 345), (655, 500), (625, 215))
    + nam_tay(610, 195, 22)
    + tay_niamh((440, 330), (400, 500), (610, 500))
    + nam_tay(632, 497, 22)
)
# 2. Lưng ba phần tư, ngoái qua vai, đuôi tóc vắt một bên, tay đặt nhẹ lên hộp ở đai
n2 = (
    chan((470, 690), (455, 1000), (440, 1400), (390, 1465), XAM, N)
    + chan((540, 690), (575, 990), (615, 1390), (565, 1475), TRANG, N)
    + than_niamh((500, 265), (490, 380, -8), (490, 525), (510, 650, 9))
    + tay_niamh((420, 330), (355, 500), (400, 640))
    + nam_tay(408, 655, 22)
    + [(XAM, [(370, 640, 1), (435, 645, 1), (430, 735, 1), (365, 730, 1)])]
    + dau_nguoi(535, 180, 65, 8, NAU)
    + duoi_toc((555, 135, 30), (640, 210, 42), (655, 360, 45), (620, 500, 34), (650, 620, 8))
    + tay_niamh((570, 325), (610, 480), (600, 640))
    + nam_tay(598, 668, 20)
)
# 3. Hai tay đan sau lưng, đầu nghiêng, một mũi chân chạm đất
n3 = (
    duoi_toc((520, 140, 28), (620, 200, 40), (660, 350, 46), (625, 520, 36), (665, 660, 8))
    + chan((550, 690), (560, 1000), (575, 1405), (630, 1480), TRANG, N)
    + chan((450, 690), (430, 990), (505, 1340), (500, 1465), XAM, N)
    + tay_niamh((430, 330), (340, 500), (455, 610))
    + tay_niamh((570, 340), (650, 500), (545, 620))
    + than_niamh((500, 270), (500, 385, -6), (510, 525), (500, 650, 8))
    + dau_nguoi(465, 200, 65, -17, NAU)
)
# 4. Bước chậm, một tay chạm cổ áo, tay kia buông mềm cổ tay, mắt liếc bên
n4 = (
    duoi_toc((460, 135, 28), (360, 200, 42), (300, 340, 46), (300, 500, 36), (230, 610, 8))
    + chan((470, 690), (395, 990), (320, 1370), (300, 1455), XAM, N)
    + chan((545, 690), (565, 1000), (560, 1400), (625, 1485), TRANG, N)
    + than_niamh((515, 265), (515, 380, 8), (500, 525), (510, 650, -10))
    + dau_nguoi(525, 180, 65, 6, NAU)
    + tay_niamh((590, 345), (650, 480), (545, 290))
    + nam_tay(530, 278, 22)
    + tay_niamh((440, 325), (385, 490), (330, 620))
    + [(DA, chi((330, 620, 15), (300, 650, 13), (262, 648, 6)))]
)

DANG = {"viet": [v1, v2, v3, v4], "niamh": [n1, n2, n3, n4]}

if __name__ == "__main__":
    for ai, ds in DANG.items():
        for den, duoi in ((False, ""), (True, "-den")):
            to = Image.new("RGB", (1536, 1024), NEN)
            for i, lop in enumerate(ds):
                r, y = (.43, 210) if ai == "viet" else (.594, 60)
                im = ve(lop, den=den).resize((round(1024 * r), round(1536 * r)), Image.LANCZOS)
                nen = Image.new("RGB", im.size, NEN)
                # chỉ dán phần hình, khung rộng hơn cột nên các cột chồng mép nhau
                mn = ImageChops.difference(im, nen).convert("L").point(lambda v: 255 if v > 4 else 0)
                to.paste(im, (i * 384 + 192 - im.width // 2, y), mn)
            to.save(O / "khung" / f"phac-{ai}{duoi}.png")
