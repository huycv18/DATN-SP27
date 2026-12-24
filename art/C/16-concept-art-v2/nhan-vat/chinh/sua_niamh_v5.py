"""Niamh v5: rút chân xa 36 px và cắt đuôi tóc đều, chỉ bằng code.
Chạy: python -I sua_niamh_v5.py  (gen/niamh-cui-v4-1.png ra gen/niamh-cui-v5.png)
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

O = Path(__file__).resolve().parent
goc = Image.open(O / "gen/niamh-cui-v4-1.png").convert("RGB")
nen = goc.getpixel((470, 1515))

# chân gần (đứng trước): giữ nguyên, đè lại sau cùng. Điểm đo trên ảnh phóng 2,886 lần từ (380, 1000)
P = [(528, -20), (735, -20), (722, 200), (655, 500), (628, 800), (636, 935), (634, 1005), (615, 1012), (610, 1100),
     (643, 1230), (642, 1288), (600, 1310), (520, 1358), (450, 1366), (378, 1348), (361, 1308), (383, 1268),
     (440, 1212), (482, 1145), (503, 1050), (511, 1005), (503, 940), (526, 900), (522, 700), (529, 500)]
gan = Image.new("L", goc.size, 0)
ImageDraw.Draw(gan).polygon([(380 + x / 2.886, 1000 + y / 2.886) for x, y in P], fill=255)

vien_gan = gan.filter(ImageFilter.MaxFilter(5))  # ăn trọn nét viền

# chân xa: nén ống chân (1060..1310) để phần dưới lên 36 px
a = np.asarray(Image.composite(Image.new("RGB", goc.size, nen), goc, vien_gan), float)
X0, X1, Y0, Y1, LEN = 418, 590, 1060, 1310, 36
y = np.arange(Y0, goc.height, dtype=float)
src = np.where(y < Y1 - LEN, Y0 + (y - Y0) * (Y1 - Y0) / (Y1 - Y0 - LEN), np.minimum(y + LEN, goc.height - 1))
yy, xx = np.meshgrid(src, np.arange(X0, X1), indexing="ij")
kq = np.asarray(goc).copy()
kq[Y0:, X0:X1] = np.stack([ndimage.map_coordinates(a[..., i], [yy, xx], order=3, mode="nearest")
                           for i in range(3)], -1).clip(0, 255).round()
im = Image.fromarray(kq)
# gót chân xa trước đây bị chân gần che: mượn gót chân gần, dời sang
got = goc.crop((572, 1384, 606, 1458))
khac_nen = np.abs(np.asarray(got, float) - nen).sum(2) > 30
khac_nen = ndimage.binary_fill_holes(ndimage.binary_opening(khac_nen))
im.paste(got, (497, 1361), Image.fromarray((khac_nen * 255).astype("uint8")))
im.paste(goc, (0, 0), vien_gan.filter(ImageFilter.GaussianBlur(.6)))

# đuôi tóc: kéo dài đoạn còn đủ bề rộng (820..940) xuống 900..1140 rồi cắt ngang
dai = goc.crop((296, 820, 446, 940)).resize((150, 270), Image.LANCZOS)
duoi = Image.new("RGB", (150, 270), nen)
cat = Image.new("L", (150, 270), 0)
rng = np.random.default_rng(1)
for x in range(0, 150, 3):
    ImageDraw.Draw(cat).rectangle((x, 0, x + 2, 236 + int(rng.integers(0, 6))), fill=255)
duoi.paste(dai, (0, 0), cat)
doc = np.clip(np.arange(270) / 40, 0, 1)  # hòa 40 px đầu vào tóc gốc
hoa = Image.fromarray((np.repeat(doc[:, None], 150, 1) * 255).astype("uint8"))
im.paste(duoi, (296, 900), hoa)
# dọn vụn nét còn sót quanh cổ chân (tọa độ trên ảnh phóng 4 lần từ (390, 1220))
ve = ImageDraw.Draw(im)
for da_giac in ([(622, 320), (668, 320), (668, 480), (622, 480)],):
    ve.polygon([(390 + x / 4, 1220 + y / 4) for x, y in da_giac], fill=nen)
# khuyết ở lưng cổ giày xa: lấp màu giày rồi kẻ lại nét viền
khuyet = [(390 + x / 3, 1220 + y / 3) for x, y in [(384, 420), (398, 425), (418, 488), (408, 552), (384, 545)]]
ve.polygon(khuyet, fill=im.getpixel((515, 1385)))
ve.line(khuyet[:4], fill=(45, 44, 74), width=2)
im.save(O / "gen/niamh-cui-v5.png")
