"""Daskel v5: nâng sáng áo trong, tay áo, ống quần một nấc từ bản A. python -I sang_v5.py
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
vung = trang & (np.array(d) == 1)

# ống quần: tối ở cả hai bản; trong khung chân chỉ lấy điểm sáng hơn lòng áo, giữ mảng liền lớn
q = Image.new("L", a.shape[1::-1])
ve = ImageDraw.Draw(q)
for p in ([(488, 790), (545, 790), (505, 1050), (476, 1300), (452, 1462), (433, 1462), (449, 1300), (469, 1050)],
          [(596, 790), (640, 790), (628, 1050), (634, 1300), (644, 1462), (622, 1462), (612, 1300), (603, 1050)]):
    ve.polygon(p, fill=1)
quan = (np.array(q) == 1) & (ndimage.median_filter(lum, size=3) > np.where(np.arange(a.shape[0]) < 1140, 47, 68)[:, None]) & (lumao < 130)
mong = Image.new("L", a.shape[1::-1])  # đầu móng vuốt đè lên chân trái, giữ tối
ImageDraw.Draw(mong).polygon([(330, 900), (420, 930), (485, 1010), (505, 1085), (470, 1075), (420, 1010), (330, 970)], fill=1)
quan = quan & (np.array(mong) == 0)

m = (vung | quan) & ~((a[..., 1] - a[..., 2] > 20))
# chỉ nâng phần mảng màu: nét mực (rất tối) và viền sáng giữ nguyên, chuyển mềm ở hai đầu
w = np.clip((lum - 20) / 10, 0, 1) * np.clip((110 - lum) / 25, 0, 1)
w = w * ndimage.gaussian_filter(ndimage.binary_dilation(m, iterations=1).astype(float), 0.6)
w[a[..., 1] - a[..., 2] > 20] = 0
t = np.clip((lum - 32) / 16, 0, 1)[..., None]
moi = a + (1 - t) * np.array((23, 24, 36)) + t * np.array((33, 35, 44))
ra = a + (moi - a) * w[..., None]
Image.fromarray(ra.clip(0, 255).astype(np.uint8)).save(G / "daskel-v5-1.png")
x = a[vung & (lum > 25)]
print("màu áo cũ", np.percentile(x, [25, 75], axis=0).astype(int).tolist(), int(vung.sum()), int(quan.sum()))
