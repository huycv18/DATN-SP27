"""Khung khối C3 theo tọa độ GDD, cùng cách chiếu và tỉ lệ 60 px mỗi u với khung_c6_v2. python -X utf8 khung_c3_v2.py -> khung/c3-v2.png
Phòng 16 x 12 u, gốc (0, 0) là góc tây nam."""
from math import cos, pi, sin
from PIL import Image
from khung_c6_v2 import C, CAO, DAY, NAVY, SAN, SANG, THAP, TOI, VUA, Ve, ch

INGRID, TAT, MAY = (8, 3), (12, 3), (4, 8)
HOM = (14, 9.5)                             # SLV-111, map.md 6.5. Lúc sinh ảnh đặt ở (10,5, 11,45), khung đó là khung/c3-v2-luot-1.png
C2, C4 = (2, 5), (3, 9)                      # lối nối trên tường nam (X), đoạn sập trên tường đông (Y, đề xuất)
THEP, TOIH, NGOC, KINH = (120, 112, 150), (52, 50, 84), (90, 235, 225), (150, 178, 200)


def buong(v, x, y, chay):
    """Buồng nằm ngang 2 x 0,9 x 0,8 u, đầu quay về đông."""
    def vien(l, r, z, n=12):                 # hình viên thuốc nằm dọc trục X
        a = [(x + l / 2 - r + r * cos(t), y + r * sin(t), z) for t in (-pi / 2 + pi * i / n for i in range(n + 1))]
        return a + [(x - l / 2 + r + r * cos(t), y + r * sin(t), z) for t in (pi / 2 + pi * i / n for i in range(n + 1))]
    for i in range(11): v.da(vien(2, .45, .1 + .05 * i), (92, 86, 120) if i < 5 else VUA, 2 if i in (0, 10) else 0)
    v.da(vien(1.96, .44, .66), SANG); v.da(vien(1.45, .3, .7), KINH if chay else THEP)
    v.hop(x + .62, y - .2, x + .92, y + .2, .66, .8, SANG, VUA, TOI)
    v.da([(x + .68, y - .13, .81), (x + .84, y - .13, .81), (x + .84, y + .13, .81), (x + .68, y + .13, .81)], NGOC if chay else TOIH)
    if not chay: v.da([(x - .1, y - .13, .72), (x + .3, y - .13, .72), (x + .3, y + .13, .72), (x - .1, y + .13, .72)], SANG)


def ve():
    v, h = Ve(), DAY
    a, b = C2
    v.da([(a, -1.7, 0), (b, -1.7, 0), (b, 0, 0), (a, 0, 0)], (74, 70, 104))                       # đoạn lối nối xuống C2
    v.da([(0, 0, 0), (16, 0, 0), (16, 12, 0), (0, 12, 0)], SAN)
    for i in range(8): v.da([(i * 2, 12, 0), (i * 2 + 2, 12, 0), (i * 2 + 2, 12, CAO), (i * 2, 12, CAO)], VUA)
    for p, q in ((-h, 1.4), (1.4, C4[0]), (C4[1], 10.4), (10.4, 12)): v.da([(16, p, 0), (16, q, 0), (16, q, CAO), (16, p, CAO)], TOI)
    v.da([(-h, 12, CAO), (16 + h, 12, CAO), (16 + h, 12 + h, CAO), (-h, 12 + h, CAO)], SANG)
    for p, q in ((-h, C4[0]), (C4[1], 12)): v.da([(16, p, CAO), (16 + h, p, CAO), (16 + h, q, CAO), (16, q, CAO)], SANG)
    v.da([(16, -h, 0), (16 + h, -h, 0), (16 + h, -h, CAO), (16, -h, CAO)], TOI)
    v.da([(-h, 12, 0), (-h, 12 + h, 0), (-h, 12 + h, CAO), (-h, 12, CAO)], VUA); v.da([(-h, 12, 0), (0, 12, 0), (0, 12, CAO), (-h, 12, CAO)], TOI)
    # C4: ba tấm vách đổ chồng khít vào nhau, dày 2 u ra ngoài, lấp kín đoạn hở. Khe nứt xanh ngọc giữa tấm 1 và 2
    p, q = C4; M = lambda t, n: [(16 - n, y, z) for y, z in t]
    for s0, s1, z in ((6.7, q, 2.3), (4.5, 6.7, 2.55), (p, 4.5, 2.2)):
        v.da([(16, s0, 0), (18, s0, 0), (18, s0, z - .2), (16, s0, z)], TOI); v.da([(16, s0, z), (18, s0, z - .2), (18, s1, z - .35), (16, s1, z - .1)], SANG)
    v.da(M([(q, 0), (p, 0), (p, 2.2), (q, 2.3)], .02), TOIH)
    v.da(M([(q, 0), (6.7, 0), (6.35, 1.2), (6.9, 2.55), (q, 2.3)], .3), VUA)
    v.da(M([(6.55, 0), (4.6, 0), (4.35, 2.05), (6.7, 2.5), (6.15, 1.2)], .45), TOI)
    v.da(M([(4.85, 0), (p, 0), (p, 2.2), (4.2, 2.35)], .25), VUA)
    v.da(M([(6.68, .15), (6.56, .15), (6.17, 1.2), (6.7, 2.4), (6.84, 2.4), (6.33, 1.2)], .46), NGOC, 1)
    # hòm SLV-111 cỡ 1 x 0,7 x 0,6
    x, y = HOM; v.hop(x - .5, y - .35, x + .5, y + .35, 0, .6, (158, 134, 126), (136, 114, 110), (108, 90, 90))
    # bệ máy nhật ký, màn hình tắt đứng ở mép xa, mặt bệ trống để đặt sổ
    x, y = MAY; v.hop(x - .6, y - .4, x + .6, y + .4, 0, .85, SANG, VUA, TOI); v.hop(x - .5, y + .22, x + .5, y + .36, .85, 1.45, THEP, THEP, TOIH)
    buong(v, *TAT, False); buong(v, *INGRID, True)
    for i in range(8):
        s, t = max(0, i * 1.5), i * 1.5 + 1.5
        v.da([(-h, s - h * (i == 0), 0), (-h, t, 0), (-h, t, THAP), (-h, s - h * (i == 0), THAP)], VUA); v.da([(-h, s - h * (i == 0), THAP), (0, s, THAP), (0, t, THAP), (-h, t, THAP)], SANG)
    def nam(s, t, n):
        for i in range(n):
            e, f = s + (t - s) * i / n, s + (t - s) * (i + 1) / n
            v.da([(e, -h, 0), (f, -h, 0), (f, -h, THAP), (e, -h, THAP)], TOI); v.da([(e, -h, THAP), (f, -h, THAP), (f, 0, THAP), (e, 0, THAP)], SANG)
    nam(b + .4, 16, 6); nam(-h, a - .4, 1)
    # khung cửa xuống C2: hai trụ và xà ngang còn nguyên
    v.hop(b, -.65, b + .4, .1, 0, 2, SANG, VUA, TOI); v.hop(a - .4, -.65, a, .1, 0, 2, SANG, VUA, TOI); v.hop(a - .4, -.65, b + .4, .1, 1.72, 2, SANG, VUA, TOI)
    return v


if __name__ == "__main__":
    ve().ra().resize((1672, 941), Image.LANCZOS).save(C / "khung/c3-v2.png")
    for t, p in (("Ingrid", INGRID), ("tắt", TAT), ("máy", MAY), ("hòm", HOM)): print(t, p, [round(k) for k in ch(*p)])
