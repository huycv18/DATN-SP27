"""Cờ lê khổng lồ vẽ rời: cắt từ dáng B (cùng ảnh đã duyệt dáng A), vá đoạn cán bị tay che bằng đoạn cán sạch phía dưới.
Chạy trong chinh/: python -X utf8 tach_co_le.py   (ra gen/co-le-v4.png, nền trong)
"""
from PIL import Image, ImageDraw
from scipy import ndimage
import numpy as np

import ghep_v3 as v3

gx = v3.gx
im = Image.open("gen/v4-ingrid-ab-1.png").convert("RGB")
NEN = im.getpixel((5, 5))
TRAI, PHAI, TREN, DUOI = 1360, 1457, 290, 860  # hai mép cán và đoạn cán giữa hàm với vòng
sach = im.crop((TRAI, 640, PHAI, 860))
for y in range(TREN, 640, sach.height):
    sach = sach.transpose(Image.FLIP_TOP_BOTTOM)  # lật xen kẽ để mép nối liền
    im.paste(sach.crop((0, 0, sach.width, min(sach.height, 640 - y))), (TRAI, y))
d = ImageDraw.Draw(im)
d.rectangle((0, 0, 1270, 1023), fill=NEN)
d.rectangle((0, TREN, TRAI - 1, DUOI), fill=NEN)
d.rectangle((PHAI, TREN, 1535, DUOI), fill=NEN)
rgba = gx.tach(im)
a = np.asarray(rgba).copy()
nhan, n = ndimage.label(a[..., 3] > 128)
lon = 1 + np.argmax(ndimage.sum(a[..., 3] > 128, nhan, range(1, n + 1)))
a[..., 3] *= ndimage.binary_dilation(nhan == lon, iterations=2)
ra = Image.fromarray(a)
ra = ra.crop(ra.getchannel("A").point(lambda p: 255 * (p > 128)).getbbox())
ra.save("gen/co-le-v4.png")
print(ra.size)
