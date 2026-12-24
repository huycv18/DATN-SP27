"""Khung khối C5 (kèm vách sập C4) và C7 theo tọa độ khung 05, gốc ở góc tây nam trạm. Cùng cách chiếu và nét với khung_c6_v2.
python -X utf8 khung_c57.py -> khung/c5.png, khung/c7.png"""
from math import cos, pi, sin
from PIL import Image
import khung_c6_v2 as k
from khung_c6_v2 import C, CAO, DAY, NAVY, SAN, SANG, THAP, TOI, VUA, Ve, ch
from khung_c2 import CUA, KE, THEP, TOIH

PHONG = {"c5": (26, 12, 40, 24, 60), "c7": (56, 0, 64, 24, 55)}          # x0, y0, x1, y1, px mỗi u
D1, C67 = (27, 33), (8.5, 11.5)                                         # D1 theo X trên y = 12, cửa C6 sang C7 theo Y trên x = 56
C4 = (15, 16.5, 18.4, 19, 21)                                        # ba tấm sập theo Y, khe hở giữa 18,4 và 19. Khớp chỗ sập đã vẽ ở C3
BAN, M3, V1 = (62.9, 13), (60, 18), (58, 10)                            # bàn lái ENV-56 cỡ 3 x 1 x 1,1, chỗ đặt là đề xuất
O, HANG = (6, 18), TOIH                                                 # cửa sổ mũi trên tường đông, theo Y


def dat(ten):
    x0, y0, x1, y1, u = PHONG[ten]; k.U, k.OX, k.OY = u, 0, 0
    q = [ch(*p) for p in ((x0 - .5, y1 + .5), (x1 + .5, y0 - .5), (x0 - .5, y0 - .5), (x1 + .5, y1 + .5, CAO))]
    k.OX, k.OY = 960 - (q[0][0] + q[1][0]) / 2, 540 - (q[2][1] + q[3][1]) / 2 - (10 if ten == "c5" else 0)


def vo(v, x0, y0, x1, y1):
    """Sàn có đường nối mỗi 4 u, tường bắc và đông cao."""
    h = DAY; v.da([(x0, y0, 0), (x1, y0, 0), (x1, y1, 0), (x0, y1, 0)], SAN)
    for x in range(x0 - x0 % 4 + 4, x1, 4): v.da([(x - .03, y0, 0), (x + .03, y0, 0), (x + .03, y1, 0), (x - .03, y1, 0)], KE, 0)
    for y in range(y0 + 4, y1, 4): v.da([(x0, y - .03, 0), (x1, y - .03, 0), (x1, y + .03, 0), (x0, y + .03, 0)], KE, 0)
    for x in range(x0, x1, 2): v.da([(x, y1, 0), (x + 2, y1, 0), (x + 2, y1, CAO), (x, y1, CAO)], VUA)
    for y in range(y0, y1, 2): v.da([(x1, y - h * (y == y0), 0), (x1, y + 2, 0), (x1, y + 2, CAO), (x1, y - h * (y == y0), CAO)], TOI)
    v.da([(x0 - h, y1, CAO), (x1 + h, y1, CAO), (x1 + h, y1 + h, CAO), (x0 - h, y1 + h, CAO)], SANG)
    v.da([(x1, y0 - h, CAO), (x1 + h, y0 - h, CAO), (x1 + h, y1, CAO), (x1, y1, CAO)], SANG); v.da([(x1, y0 - h, 0), (x1 + h, y0 - h, 0), (x1 + h, y0 - h, CAO), (x1, y0 - h, CAO)], TOI)
    v.da([(x0 - h, y1, 0), (x0 - h, y1 + h, 0), (x0 - h, y1 + h, CAO), (x0 - h, y1, CAO)], VUA); v.da([(x0 - h, y1, 0), (x0, y1, 0), (x0, y1, CAO), (x0 - h, y1, CAO)], TOI)


def tay(v, x, a, b):
    """Tường tây thấp từ y = a tới b."""
    n = max(1, round((b - a) / 2)); h = DAY
    for i in reversed(range(n)):
        p, q = a + (b - a) * i / n, a + (b - a) * (i + 1) / n
        v.da([(x - h, p, 0), (x - h, q, 0), (x - h, q, THAP), (x - h, p, THAP)], VUA); v.da([(x - h, p, THAP), (x, p, THAP), (x, q, THAP), (x - h, q, THAP)], SANG)


def nam(v, y, a, b):
    """Tường nam thấp từ x = a tới b."""
    n = max(1, round((b - a) / 2)); h = DAY
    for i in range(n):
        p, q = a + (b - a) * i / n, a + (b - a) * (i + 1) / n
        v.da([(p, y - h, 0), (q, y - h, 0), (q, y - h, THAP), (p, y - h, THAP)], TOI); v.da([(p, y - h, THAP), (q, y - h, THAP), (q, y, THAP), (p, y, THAP)], SANG)


def c5():
    dat("c5"); v = Ve(); a, b = D1
    v.da([(a, 10.4, 0), (b, 10.4, 0), (b, 12, 0), (a, 12, 0)], (74, 70, 104)); vo(v, 26, 12, 40, 24)
    tay(v, 26, C4[4], 24)
    # C4: ba tấm vách đổ, dày 2 u ra phía C3, thấp để không che phòng, một khe hẹp nhìn xuyên sang sàn C3
    p0, p1, e0, e1, p2 = C4
    v.da([(24, e0, 0), (26.3, e0, 0), (26.3, e1, 0), (24, e1, 0)], (110, 104, 138), 1)
    for s, t, z, w, n in ((e1, p2, .95, 1.2, .1), (p1, e0, 1.35, .2, .35), (p0, p1, .75, 1.0, .15)):          # w: cao ở đầu bắc, tấm giữa dốc xuống khe
        v.da([(24, s, 0), (24, t, 0), (24, t, w), (24, s, z)], VUA); v.da([(24, s, 0), (26 + n, s, 0), (26 + n, s, z - .2), (24, s, z)], TOI)
        v.da([(24, s, z), (26 + n, s, z - .2), (26 + n, t, max(.1, w - .15)), (24, t, w)], SANG)
    tay(v, 26, 11.5, p0)
    # D1 từ phía trong, đang mở: hai trụ mảnh, ray trong sàn, hai cánh sáng màu trượt nép ngoài tường, trụ nguồn bên phải
    nam(v, 12, b + .3, 40.5); nam(v, 12, 25.5, a - .3)
    for y in (11.62, 11.78): v.da([(a, y, .01), (b, y, .01), (b, y + .07, .01), (a, y + .07, .01)], NAVY, 0)
    for s, t in ((25.5, a - .3), (b + .3, b + 3.1)):
        v.hop(s, 11.36, t, 11.48, 0, 1.1, SANG, CUA, CUA)
        if t - s > 2: v.da([(s + 1.45, 11.35, .2), (t - .25, 11.35, .2), (t - .25, 11.35, .9), (s + 1.45, 11.35, .9)], (190, 184, 204), 1)
    for s in (a - .3, b): v.hop(s, 11.3, s + .3, 12.1, 0, 1.5, (150, 142, 176), THEP, THEP)
    v.hop(33.6, 10.7, 34.6, 11.3, 0, 1.45, SANG, VUA, THEP); v.da([(34.1 + .32 * cos(i * pi / 12), 10.69, .85 + .32 * sin(i * pi / 12)) for i in range(24)], TOIH)
    return v


def ghe(v, x, y, do=False):
    """Ghế lái quay mặt về đông. do: đổ nằm nghiêng."""
    if do:
        v.hop(x - .55, y - .3, x + .25, y + .3, 0, .22, VUA, (120, 112, 150), THEP); v.hop(x + .05, y - .3, x + .25, y + .3, .22, .8, SANG, VUA, THEP); v.hop(x + .25, y - .08, x + .7, y + .08, .3, .45, THEP, THEP, TOIH); return
    v.hop(x - .22, y - .22, x + .22, y + .22, 0, .12, THEP, THEP, TOIH); v.hop(x - .08, y - .08, x + .08, y + .08, .12, .4, THEP, THEP, TOIH)
    v.hop(x - .3, y - .32, x + .35, y + .32, .4, .58, SANG, VUA, THEP); v.hop(x - .42, y - .3, x - .22, y + .3, .5, 1.25, SANG, VUA, THEP)


def c7():
    dat("c7"); v = Ve(); a, b = C67
    v.da([(54.4, a, 0), (56, a, 0), (56, b, 0), (54.4, b, 0)], (74, 70, 104)); vo(v, 56, 0, 64, 24)
    # cửa sổ mũi: bốn ô kính chết nối nhau trên tường đông, một ô nứt
    E = lambda p, n=0: [(64 - n, y, z) for y, z in p]; s, t = O
    v.da(E([(s - .3, .95), (s - .3, 1.85), (s + .1, 2.2), (t - .1, 2.2), (t + .3, 1.85), (t + .3, .95)], .12), THEP)
    for i in range(4): p, q = s + 3 * i + .1, s + 3 * i + 2.9; v.da(E([(p, 1.1), (p, 2.05), (q, 2.05), (q, 1.1)], .14), (30, 34, 70))
    # bàn lái chữ nhật vát, ba màn hình chết, sát dưới cửa sổ
    x, y = BAN; v.hop(x - .5, y - 1.5, x + .5, y + 1.5, 0, .75, SANG, VUA, TOI); v.da([(x - .5, y - 1.5, .75), (x - .5, y + 1.5, .75), (x + .3, y + 1.5, 1.1), (x + .3, y - 1.5, 1.1)], (190, 184, 204))
    v.da([(x - .5, y - 1.5, .75), (x + .3, y - 1.5, 1.1), (x + .5, y - 1.5, 1.1), (x + .5, y - 1.5, .75)], TOI)
    for i in range(3):
        p, q = y - 1.35 + .93 * i, y - 1.35 + .93 * i + .82; G = lambda u, w: (x - .5 + .8 * u, w, .76 + .35 * u); v.da([G(.3, p), G(.3, q), G(.9, q), G(.9, p)], TOIH, 1)
    # M3: máy liên lạc, tủ đứng thấp, mặt trên trống để đặt bản tin. V1: đế lõi dẫn đường, vành tròn thấp
    x, y = M3; v.hop(x - .4, y - .55, x + .4, y + .55, 0, .85, SANG, VUA, TOI); v.hop(x + .2, y - .55, x + .4, y + .55, .85, 1.35, THEP, TOIH, THEP)
    ghe(v, 61.2, 14); x, y = V1; v.tru(x, y, .5, 0, .28, VUA, SANG); v.dia(x, y, .29, .32, TOIH); ghe(v, 60.9, 11.6, True)
    # tường tây thấp, cửa từ C6 đang mở: trụ thép sẫm vát, ray, hai cánh sẫm trượt nép ngoài tường
    tay(v, 56, b + .4, 24); tay(v, 56, -.5, a - .4)
    for d in (.34, .5): v.da([(56 - d, a, .01), (56 - d + .08, a, .01), (56 - d + .08, b, .01), (56 - d, b, .01)], NAVY, 0)
    for s, t in ((b + .4, b + 1.8), (a - 1.8, a - .4)):
        v.hop(55.38, s, 55.5, t, 0, 1.1, THEP, (64, 62, 98), TOIH)
        for z in (.3, .75): v.da([(55.37, s + .08, z), (55.37, t - .08, z), (55.37, t - .08, z + .13), (55.37, s + .08, z + .13)], THEP, 1)
    for s in (b, a - .4): v.hop(55.3, s, 56.1, s + .4, 0, 1.5, (150, 142, 176), THEP, (84, 80, 116))
    nam(v, 0, 55.5, 64.5); return v


if __name__ == "__main__":
    for t, f in (("c5", c5), ("c7", c7)): f().ra().resize((1672, 941), Image.LANCZOS).save(C / f"khung/{t}.png")
