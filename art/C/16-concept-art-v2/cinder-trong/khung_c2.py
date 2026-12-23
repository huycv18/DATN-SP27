"""Khung khối C2 theo tọa độ khung 05, cùng cách chiếu và nét với khung_c6_v2. python -X utf8 khung_c2.py -> khung/c2-tay.png, khung/c2-dong.png
Hành lang 32 x 12 u, x từ 8 đến 40, gốc (0, 0) là góc tây nam của cả trạm. Vẽ hai nửa chồng nhau 4 u, ghép ở x = 24."""
from math import cos, pi, sin
from PIL import Image
import khung_c6_v2 as k
from khung_c6_v2 import C, CAO, DAY, NAVY, SAN, SANG, THAP, TOI, VUA, Ve, ch

U2, NOI = 60, 24
NUA = {"tay": (8, 26), "dong": (22, 40)}
C1, C3, D1, D2 = (4, 8), (10, 13), (27, 33), (3, 9)          # C1, D2 theo Y. C3, D1 theo X
THEP, TOIH, KE, CUA = (120, 112, 150), (52, 50, 84), (84, 78, 110), (206, 200, 214)


def dat(ten):
    """Đặt gốc chiếu để nửa phòng nằm giữa khung 1920x1080. ch() đọc các số này."""
    a, b = NUA[ten]; k.U, k.OX, k.OY = U2, 0, 0
    q = [ch(*p) for p in ((a - .5, 12.5, 2.4), (b + .5, -.5), (a - .5, -.5), (b + .5, 12.5, 2.4))]
    k.OX, k.OY = 960 - (q[0][0] + q[1][0]) / 2, 540 - (q[2][1] + q[3][1]) / 2


def ve(ten):
    dat(ten); v, h = Ve(), DAY; a, b = NUA[ten]; tay, dong = ten == "tay", ten == "dong"
    B = lambda p, n=0: [(x, 12 - n, z) for x, z in p]          # điểm trên mặt tường bắc, nhô vào phòng n u
    Dg = lambda p, n=0: [(40 - n, y, z) for y, z in p]         # điểm trên mặt tường đông
    if tay: v.da([(6.4, C1[0], 0), (8, C1[0], 0), (8, C1[1], 0), (6.4, C1[1], 0)], (74, 70, 104))      # sàn C1 trước lối vào
    v.da([(a, 0, 0), (b, 0, 0), (b, 12, 0), (a, 12, 0)], SAN)
    for x in range(8, 41, 4):
        if a < x < b: v.da([(x - .03, 0, 0), (x + .03, 0, 0), (x + .03, 12, 0), (x - .03, 12, 0)], KE, 0)
    for y in (4, 8): v.da([(a, y - .03, 0), (b, y - .03, 0), (b, y + .03, 0), (a, y + .03, 0)], KE, 0)
    # tường bắc cao, mỗi tấm 2 u
    for x in range(a, b, 2): v.da(B([(x, 0), (x + 2, 0), (x + 2, CAO), (x, CAO)]), VUA)
    x0, x1 = a - h * tay, b + h * dong
    v.da([(x0, 12, CAO), (x1, 12, CAO), (x1, 12 + h, CAO), (x0, 12 + h, CAO)], SANG)
    if tay:
        v.da([(8 - h, 12, 0), (8 - h, 12 + h, 0), (8 - h, 12 + h, CAO), (8 - h, 12, CAO)], VUA); v.da([(8 - h, 12, 0), (8, 12, 0), (8, 12, CAO), (8 - h, 12, CAO)], TOI)
        # lối sang C3: khung dày còn nguyên, sau khung thấy sàn khoang ngủ đông
        p, q = C3
        v.da(B([(p - .4, 0), (p - .4, 1.8), (p - .05, 2.15), (q + .05, 2.15), (q + .4, 1.8), (q + .4, 0)], .25), THEP)
        v.da(B([(p, 0), (p, 1.8), (q, 1.8), (q, 0)], .25), TOIH); v.da(B([(p, 0), (q, 0), (q, 1.15), (p + .8, 1.15)], .25), KE, 1)
        v.da(B([(p, 0), (p + .35, .5), (p + .35, 1.8), (p, 1.8)], .25), VUA)
    if dong:
        # tường đông cao và D2
        for s, t in ((-h, 1), (1, 3), (3, 9), (9, 11), (11, 12)): v.da(Dg([(s, 0), (t, 0), (t, CAO), (s, CAO)]), TOI)
        v.da([(40, -h, CAO), (40 + h, -h, CAO), (40 + h, 12, CAO), (40, 12, CAO)], SANG); v.da([(40, -h, 0), (40 + h, -h, 0), (40 + h, -h, CAO), (40, -h, CAO)], TOI)
        # D1 cửa khóa nguồn: hai cánh trơn màu sáng, trụ có ổ cắm nguồn tròn đứng bên phải, dải đèn tắt phía trên
        p, q = D1
        v.da(B([(p - .3, 0), (p - .3, 2.25), (q + .3, 2.25), (q + .3, 0)], .15), THEP); v.da(B([(p, 0), (p, 1.75), (q, 1.75), (q, 0)], .12), CUA)
        v.da(B([(p + .3, 1.9), (q - .3, 1.9), (q - .3, 2.1), (p + .3, 2.1)], .16), TOIH)
        for s in (p + .3, 30.75): v.da(B([(s, .25), (s + 1.95, .25), (s + 1.95, 1.5), (s, 1.5)], .13), (190, 184, 204))
        v.da(B([(29.98, 0), (30.02, 0), (30.02, 1.75), (29.98, 1.75)], .14), NAVY, 0)
        v.hop(33.6, 11.4, 34.6, 11.98, 0, 1.45, SANG, VUA, THEP)          # trụ nguồn đứng cạnh cửa, cửa mở thì lòng cửa trống
        v.da([(34.1 + .32 * cos(i * pi / 12), 11.39, .85 + .32 * sin(i * pi / 12)) for i in range(24)], TOIH)
        # D2 cửa khoang máy: vách nặng vát góc, thép sẫm, hai thanh chốt ngang, một chỗ phồng vì bị đập từ trong
        p, q = D2
        v.da(Dg([(p - .4, 0), (p - .4, 1.8), (p + .2, 2.3), (q - .2, 2.3), (q + .4, 1.8), (q + .4, 0)], .4), THEP)
        v.da(Dg([(p, 0), (p, 1.6), (p + .5, 2), (q - .5, 2), (q, 1.6), (q, 0)], .42), (64, 62, 98))
        v.da(Dg([(5.98, 0), (6.02, 0), (6.02, 2), (5.98, 2)], .43), NAVY, 0)
        for z in (.5, 1.35): v.da(Dg([(p + .1, z - .14), (q - .1, z - .14), (q - .1, z + .14), (p + .1, z + .14)], .5), THEP)
        v.da(Dg([(5.55, .3), (6.45, .3), (6.45, 1.55), (5.55, 1.55)], .58), (150, 142, 176)); v.da(Dg([(5.9, .55), (6.1, .55), (6.1, 1.3), (5.9, 1.3)], .62), NAVY, 0)
        v.da(Dg([(7.0, .75), (7.5, .62), (8.05, .8), (7.9, 1.15), (7.3, 1.2)], .55), (92, 88, 128))
    # tường gần thấp
    if tay:
        for s, t in ((C1[1] + .4, 10.2), (10.2, 12), (1.6, C1[0] - .4), (-h, 1.6)):
            v.da([(8 - h, s, 0), (8 - h, t, 0), (8 - h, t, THAP), (8 - h, s, THAP)], VUA); v.da([(8 - h, s, THAP), (8, s, THAP), (8, t, THAP), (8 - h, t, THAP)], SANG)
    for x in range(a, b, 2):
        s, t = x - h * (tay and x == a), x + 2 + h * (dong and x + 2 == b)
        v.da([(s, -h, 0), (t, -h, 0), (t, -h, THAP), (s, -h, THAP)], TOI); v.da([(s, -h, THAP), (t, -h, THAP), (t, 0, THAP), (s, 0, THAP)], SANG)
    if tay:
        v.hop(8 - .65, C1[1], 8.1, C1[1] + .4, 0, 1.5, SANG, VUA, TOI); v.hop(8 - .65, C1[0] - .4, 8.1, C1[0], 0, 1.5, SANG, VUA, TOI)
    return v


if __name__ == "__main__":
    for t in NUA:
        ve(t).ra().resize((1672, 941), Image.LANCZOS).save(C / f"khung/c2-{t}.png")
        assert all(0 < u < 1920 and 0 < w < 1080 for u, w in (ch(NUA[t][0] - .5, 12.5, 2.4), ch(NUA[t][1] + .5, -.5), ch(NUA[t][0] - .5, -.5), ch(NUA[t][1] + .5, 12.5, 2.4)))
