"""Bốn góc lượt 2: góc trước đặt lại đầu đã duyệt (đúng tuổi), ba góc còn lại nhuộm tóc xám về vàng rơm pha bạc.
Chạy trong chinh/: python -X utf8 sua_dau_xoay_v4.py   (ra gen/v4-xoay-c.png)
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

im = Image.open("gen/v4-xoay-b-1.png").convert("RGB")
duyet = Image.open("gen/v4-ingrid-ab-1.png").convert("RGB")
NEN = im.getpixel((5, 5))

# ---- tóc: điểm ít màu, sáng vừa, trong khung đầu dưới quai kính (không đụng kính, da, cổ áo, nền)
a = np.asarray(im, float)
hsv = np.asarray(im.convert("HSV"), float)
m = Image.new("L", im.size, 0)
d = ImageDraw.Draw(m)
for hop in ((160, 436, 272, 498), (545, 436, 645, 498), (905, 430, 1000, 505), (1270, 462, 1350, 500)):
    d.rectangle(hop, fill=255)
for kinh in ((188, 430, 243, 454), (556, 428, 612, 456), (910, 432, 944, 458)):
    d.ellipse(kinh, fill=0)
xam = (np.asarray(m) > 0) & (hsv[..., 1] < 62) & (hsv[..., 2] > 142) & (np.abs(a - NEN).max(2) > 26)
w = np.asarray(Image.fromarray((xam * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(.7)), float)[..., None] / 255
vang = np.array((234, 190, 134), float)
nhuom = np.clip(vang * (a.mean(2, keepdims=True) / 182), 0, 255)
im = Image.fromarray((a * (1 - .6 * w) + nhuom * .6 * w).round().astype("uint8"))

# ---- góc trước: đầu dáng đã duyệt, xoay cho thẳng, thu theo chiều cao bốn góc
DA_GIAC = [(1075, 210), (1090, 197), (1110, 196), (1133, 203), (1147, 225), (1158, 248), (1160, 258), (1167, 272), (1173, 288),
           (1183, 308), (1180, 318), (1173, 324), (1170, 308), (1169, 322), (1167, 335), (1157, 343), (1143, 346), (1123, 347),
           (1110, 343), (1096, 336), (1083, 342), (1073, 335), (1069, 323), (1067, 307), (1065, 285), (1060, 268), (1056, 247), (1060, 232)]
CAM, DICH, T, NGHIENG = (1125, 346), (215, 504), .64, 7
mn = Image.new("L", (duyet.width * 4, duyet.height * 4), 0)
ImageDraw.Draw(mn).polygon([(x * 4, y * 4) for x, y in DA_GIAC], fill=255)
dau = duyet.convert("RGBA")
dau.putalpha(mn.resize(duyet.size, Image.LANCZOS))
dau = dau.rotate(-NGHIENG, resample=Image.BICUBIC, center=CAM)
# thu quanh cằm rồi dời cằm tới chỗ cằm cũ
dau = dau.transform(im.size, Image.AFFINE, (1 / T, 0, CAM[0] - DICH[0] / T, 0, 1 / T, CAM[1] - DICH[1] / T), Image.BICUBIC)
ImageDraw.Draw(im).rectangle((160, 400, 272, 493), fill=NEN)
im.paste(dau, (0, 0), dau)
im.save("gen/v4-xoay-c.png")
