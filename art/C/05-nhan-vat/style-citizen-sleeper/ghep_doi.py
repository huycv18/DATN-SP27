"""Việt và Niamh đứng cạnh nhau trong một tấm, cùng đường chân, đúng chênh lệch chiều cao.
Chạy: python -X utf8 ghep_doi.py tram viet.png niamh.png ra.png   (tram hoặc ngoai)
"""
import sys

from PIL import Image, ImageDraw, ImageFilter
from ghep_to import CAO, NEN, cat_nen

LE, KHE = 90, 24  # lề và khe giữa hai người, px

bo, viet, niamh, ra = sys.argv[1:5]
kv, kn = {"tram": ("vt", "nt"), "ngoai": ("vn", "nn")}[bo]
v, n = cat_nen(viet), cat_nen(niamh)
cao = round(v.height * CAO[kn] / CAO[kv])
n = n.resize((round(n.width * cao / n.height), cao), Image.LANCZOS)
to = Image.new("RGB", (v.width + n.width + KHE + 2 * LE, v.height + 2 * LE), NEN)
chan = LE + v.height
cho = [(v, LE), (n, LE + v.width + KHE)]
bong = Image.new("L", to.size)
for im, x in cho:  # bóng dưới đúng chỗ bàn chân
    b = im.getchannel("A").crop((0, round(im.height * 0.95), im.width, im.height)).getbbox()
    ImageDraw.Draw(bong).ellipse((x + b[0] - 40, chan - 34, x + b[2] + 40, chan + 20), fill=90)
to.paste((40, 42, 76), mask=bong.filter(ImageFilter.GaussianBlur(9)))
for im, x in cho:
    to.paste(im, (x, chan - im.height), im)
to.save(ra)
print(ra, to.size)
