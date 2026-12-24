"""Khung chân Việt (đùi, ống đo bằng số) và khung cả người Niamh cho đợt sửa sau 13:20."""
import sys
from math import dist
from pathlib import Path

from PIL import Image, ImageDraw

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
from khung_dang_chinh import DA, NAU, NAVY, TRANG, XAM, bau, chi, ve  # noqa: E402

# Việt: hông, gối, cổ chân. Chân trụ đùi = ống; chân gác ống ngắn hơn do phối cảnh.
TRU = [(578, 862), (612, 1130), (642, 1398)]
GAC = [(468, 862), (232, 985), (200, 1212)]
for ten, (h, g, c) in (("trụ", TRU), ("gác", GAC)):
    print(ten, "đùi", round(dist(h, g)), "ống", round(dist(g, c)))

lop = []
for h, g, c in (TRU, GAC):
    lop += [(TRANG, chi((*h, 62), (*g, 33))), (TRANG, chi((*g, 36), (*c, 17))), (XAM, bau(*g, 34))]
lop += [(TRANG, [(430, 800), (600, 805), (628, 880), (525, 925), (420, 880)])]
tren = ve(lop, tl=.95)
im = Image.open(O / "gen/viet-vac-v4-ghep.png").convert("RGB")
nen = im.getpixel((300, 1180))
d = ImageDraw.Draw(im)
d.polygon([(400, 800), (680, 800), (720, 1520), (540, 1520), (500, 1000), (420, 1270), (90, 1270), (140, 900)], fill=nen)
khac = Image.new("L", tren.size, 0)
px, mau = tren.load(), khac.load()
goc = tren.getpixel((5, 5))
for y in range(780, 1420):
    for x in range(tren.width):
        if sum(abs(a - b) for a, b in zip(px[x, y][:3], goc[:3])) > 12:
            mau[x, y] = 255
im.paste(tren, (0, 0), khac)
for x, y in ((200, 1235), (662, 1440)):                        # giày
    d.ellipse((x - 48, y - 28, x + 48, y + 28), fill=(62, 70, 110), outline=(30, 34, 66), width=5)
im.save(O / "khung/viet-chan.png")

# Niamh: cả người, đầu vẽ thẳng cỡ 1/10
hong = [(520, 560), (585, 585), (668, 650), (690, 730), (668, 820), (600, 900), (520, 905), (462, 850), (452, 740), (478, 650), (492, 590)]
lop = [(NAU, [(362, 150), (440, 150), (420, 500), (422, 1120), (320, 1120), (322, 500), (335, 230)])]
for h, g, c in (((508, 800), (505, 1085), (500, 1372)), ((600, 800), (575, 1100), (566, 1400))):   # xa, gần
    lop += [(TRANG, chi((*h, 72), (*g, 25))), (TRANG, chi((*g, 30), ((g[0] + c[0]) / 2, (g[1] * 2 + c[1]) / 3, 31), (*c, 10))),
            (XAM, bau(*g, 27)), (NAVY, chi((c[0], c[1], 13), (c[0] - 22, c[1] + 48, 19)))]
lop += [(TRANG, hong),
        (NAVY, [(350, 355), (440, 325), (525, 340), (545, 430), (525, 500), (575, 580), (505, 615), (470, 540), (385, 470)]),
        (DA, chi((405, 270, 16), (440, 345, 24))),
        (DA, bau(400, 213, 50, 68)),
        (NAU, [(348, 215), (355, 150), (400, 135), (448, 152), (452, 200), (420, 172), (385, 168), (360, 200)]),
        (TRANG, chi((368, 375, 22), (392, 575, 14), (470, 775, 9))), (DA, bau(474, 790, 15, 28)),
        (TRANG, chi((510, 375, 27), (430, 520, 18), (452, 270, 9))), (DA, bau(453, 250, 15, 24))]
ve(lop, tl=.95).save(O / "khung/niamh-v6.png")
