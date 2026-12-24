"""Daskel v6: hai mức sáng hơn từ bản A. python -X utf8 -I sang_v6.py
Vùng áo = chỗ bản áo chuyển màu còn trắng mà bản A đã tối (cùng hình), cộng đa giác ống quần."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

G = Path(__file__).resolve().parent / "gen"
a = np.array(Image.open(G / "daskel-v4-a-1.png").convert("RGB")).astype(float)
ao = np.array(Image.open(G / "daskel-ao-chuyen-1.png").convert("RGB")).astype(float)
lum, lumao = a.mean(-1), ao.mean(-1)

# mảng trắng liền khối của áo trong (bản áo chuyển màu), loại áo choàng ngoài, mặt nạ, nền
trang = (lumao > 105) & (lum < 110)
d = Image.new("L", a.shape[1::-1])
ve = ImageDraw.Draw(d)
# khung thân và hai tay áo (toạ độ ảnh 1024x1536)
ve.polygon([(462, 262), (600, 262), (640, 330), (600, 470), (575, 560), (590, 760), (525, 1000), (470, 760), (455, 560), (430, 440), (452, 330)], fill=1)
ve.polygon([(392, 300), (462, 300), (430, 420), (330, 640), (290, 725), (232, 742), (262, 640), (296, 545), (345, 420)], fill=1)
ve.polygon([(600, 330), (660, 340), (690, 430), (650, 440)], fill=1)
ve.polygon([(531, 520), (602, 520), (634, 646), (652, 880), (620, 880), (590, 1080), (560, 940), (500, 930), (456, 870), (494, 646)], fill=1)
ve.polygon([(372, 420), (430, 400), (402, 500), (400, 580), (362, 660), (345, 775), (262, 775), (300, 600)], fill=1)
vung = trang & (np.array(d) == 1)

# ống quần: đa giác khít theo nét (đo trên ảnh phóng to), trừ đầu móng đè lên chân trái
q = Image.new("L", a.shape[1::-1])
ve = ImageDraw.Draw(q)
ve.polygon([(500, 735), (556, 735), (535, 860), (518, 960), (505, 1050), (493, 1120), (486, 1170), (476, 1245), (467, 1305), (457, 1367),
            (447, 1456), (436, 1456), (444, 1382), (449, 1330), (455, 1280), (461, 1225), (466, 1170), (470, 1120), (477, 1060), (481, 1010),
            (485, 910), (488, 810)], fill=1)
ve.polygon([(592, 740), (634, 740), (630, 910), (629, 1120), (628, 1270), (631, 1340), (635, 1395), (639, 1455), (627, 1455), (621, 1395),
            (617, 1340), (611, 1270), (608, 1195), (606, 1120), (606, 1060), (604, 998), (599, 935), (594, 860)], fill=1)
ve.polygon([(390, 935), (415, 945), (447, 977), (478, 1018), (496, 1055), (510, 1090), (503, 1090), (480, 1060), (458, 1032),
            (435, 1013), (400, 998)], fill=0)
quan = np.array(q) == 1

xanh = a[..., 1] - a[..., 2]
# bỏ nét trắng mảnh (viền giáp vai) khỏi vùng áo
vung = ndimage.binary_closing(ndimage.binary_opening(vung, iterations=2), iterations=3)
m = ndimage.binary_dilation(vung & (xanh < 20), iterations=2) & (np.array(d) == 1) | quan

# màu gốc của mảng bóng và mảng sáng trên áo bản A
CT, CS = np.array((36, 37, 61.0)), np.array((50, 51, 81.0))
LT, LS = CT.mean(), CS.mean()
t = np.clip((lum - LT) / (LS - LT), 0, 1)[..., None]
# trọng số giảm dần về nét mực, viền sáng và đường lục để mép không răng cưa
w = np.clip((lum - 16) / (LT - 4 - 16), 0, 1) * np.clip((150 - lum) / 70, 0, 1) * np.clip((50 - xanh) / 70, 0, 1)
w = (w * m)[..., None]

g = xanh > 40
vien = np.zeros(g.shape, bool)
vien[262:330, 505:565] = (ndimage.binary_dilation(g, iterations=2) & ~ndimage.binary_dilation(g))[262:330, 505:565]

for muc, bong, sang in ((1, (66, 72, 112), (106, 113, 154)), (2, (92, 99, 140), (143, 150, 188))):
    moi = a + w * ((1 - t) * (np.array(bong) - CT) + t * (np.array(sang) - CS))
    moi[vien] = moi[vien] * 0.3 + np.array((20, 22, 40)) * 0.7
    Image.fromarray(moi.clip(0, 255).astype(np.uint8)).save(G / f"daskel-v6-{muc}.png")
