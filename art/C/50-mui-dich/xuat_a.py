"""Xuất kiểu A cho Dev (GD-213): hai hình nằm trên mặt phẳng, chỉ +x, cạnh 80 px ở màn 750x260, mật độ 3. python -B -X utf8 xuat_a.py -> xuat/, to-xuat-a.png (vẽ lại bằng đúng phép đặt của Dev, tám hướng)"""
import math, pathlib
from PIL import Image
import ve_mui as m
D = pathlib.Path(__file__).resolve().parent; C = 80; m_bep = m.BEP; m.BEP = 1      # vẽ phẳng, Dev bẹp lúc đặt
MAT = [([(27, 0), (-5, -12.5), (-5, 0)], m.KEM), ([(27, 0), (-5, 12.5), (-5, 0)], m.KEM2), ([(-5, -12.5), (-5, 0), (-10, 0), (-20, -8.5)], m.CAM), ([(-5, 12.5), (-5, 0), (-10, 0), (-20, 8.5)], m.CAM2)]
v = m.Ve(0, C); [v.da(P, c) for P, c in MAT]; v.vien(); v.da(m.tron(4.6, -4), m.VIEN); v.da(m.tron(3, -4), "#FFD27A"); v.da([(27, 0), (14, 5), (14, -5)], "#FFFFFF"); mat = v.xong()
v = m.Ve(0, C); [v.da(P, m.CHAM) for P, _ in MAT]; v.vien(); v.quang(); de = v.xong()
for i, t in ((mat, "kim-mat"), (de, "kim-de")): i.save(D / f"xuat/{t}.webp", quality=92, alpha_quality=95, method=6)
def dat(o, i, x, y, goc):      # đúng phép đặt trong README: dời, bẹp dọc, xoay, lật khi chỉ sang trái
    a = math.atan2(math.sin(goc) / m_bep, math.cos(goc)); f = -1 if math.cos(goc) < -1e-6 else 1; c, s = math.cos(a), math.sin(a); n = i.width; A, B, E, G = c, -s * f, s * m_bep, c * f * m_bep; det = A * G - B * E; j = i.transform((n, n), Image.AFFINE, (G / det, -B / det, n / 2 - (G - B) / det * n / 2, -E / det, A / det, n / 2 - (A - E) / det * n / 2), Image.BICUBIC); o.paste(j, (round(x - n / 2), round(y - n / 2)), j)
o = Image.new("RGB", (8 * 210, 220), "#2A2750")
for k in range(8): [dat(o, i, k * 210 + 105, 110 - h * 3, math.radians(k * 45)) for i, h in ((de, 0), (mat, 2.4))]
o.save(D / "to-xuat-a.png")
