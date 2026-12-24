"""Xóa các món trôi chắn lối bay ở Bãi xác tàu, phần còn lại giữ nguyên. python -X utf8 -I don_loi.py -> n1-bai-xe-v7.png"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageOps
from scipy import ndimage as nd

O = Path(__file__).resolve().parent
v = np.asarray(Image.open(O / "gen/n1-vo-1.png").convert("RGB")).astype(float)
nen = np.median(v[640:700, 830:870].reshape(-1, 3), axis=0)
vat = nd.binary_closing(np.abs(v - nen).max(2) > 12, iterations=3)
nhan, n = nd.label(vat)
# thùng, thanh, ghế, hai xác xa, tấm vỏ, thanh lỗ, đá: một ô bao cho mỗi món (trái, trên, phải, dưới)
BO = [(370, 630, 500, 740), (490, 595, 595, 655), (705, 525, 865, 690), (490, 650, 705, 835), (660, 700, 810, 800), (860, 635, 1080, 785),
      (1163, 361, 1240, 407), (1103, 393, 1202, 477), (1181, 428, 1302, 488), (1296, 480, 1374, 543), (1154, 572, 1282, 628)]  # đợt 2: thanh, thùng, xác nhỏ, đá, khung
xoa = np.zeros(vat.shape, bool)
for i, (a, b, c, d) in enumerate(nd.find_objects(nhan) and [(s[1].start, s[0].start, s[1].stop, s[0].stop) for s in nd.find_objects(nhan)]):
    if any(a >= x0 - 6 and b >= y0 - 6 and c <= x1 + 6 and d <= y1 + 6 for x0, y0, x1, y1 in BO):
        xoa |= nhan == i + 1
day = Image.new("L", vat.shape[::-1])  # dây và màn hình dính liền với sàn nên khoanh tay, cắt ở mép sàn
ImageDraw.Draw(day).polygon([(855, 409), (885, 409), (885, 455), (960, 456), (992, 466), (1016, 500), (1062, 590), (985, 624), (941, 582), (958, 512), (900, 492), (855, 462)], fill=1)
xoa |= vat & (np.asarray(day) > 0)
for x0, y0, x1, y1 in BO:
    print((x0, y0), "xóa", int(xoa[y0:y1, x0:x1].sum()), "còn", int((vat & ~xoa)[y0:y1, x0:x1].sum()))
xoa = nd.binary_dilation(xoa, iterations=7)
giu = nd.binary_dilation(vat & ~xoa, iterations=2)
w = (~(xoa | vat)).astype(float)  # nền quanh đó lan vào chỗ vừa xóa
lan = np.dstack([nd.gaussian_filter(v[..., k] * w, 40) for k in range(3)]) / np.maximum(nd.gaussian_filter(w, 40), 1e-4)[..., None]
rng = np.random.default_rng(2)
lan += rng.normal(0, .7, v.shape[:2])[..., None]
m = nd.gaussian_filter((xoa & ~giu).astype(float), 1.2)[..., None]
v = v * (1 - m) + lan * m
yy, xx = np.mgrid[:v.shape[0], :v.shape[1]]
for x, y, r in [(455, 668, 1.4), (560, 742, 1.2), (668, 700, 1.7), (742, 618, 1.3), (806, 742, 1.2), (930, 690, 1.6), (1010, 726, 1.1), (985, 566, 1.3), (1150, 440, 1.5), (1232, 596, 1.1), (1330, 515, 1.4)]:  # vài sao thưa
    k = np.clip(r + .5 - np.hypot(xx - x, yy - y), 0, 1)[..., None] * .8
    v = v * (1 - k) + np.array((214, 212, 236)) * k
ImageOps.fit(Image.fromarray(np.clip(v, 0, 255).astype(np.uint8)), (1920, 1080), Image.LANCZOS).save(O / "n1-bai-xe-v7.png")
