"""Khung khối C1 theo tọa độ GDD, dùng lại cách chiếu và nét của khung_c6_v2. python -X utf8 khung_c1_v2.py -> khung/c1-v2.png
Phòng 8 x 12 u, gốc (0, 0) là góc tây nam. 76 px mỗi u trên khung 1920x1080."""
from PIL import Image
import khung_c6_v2 as k
from khung_c6_v2 import C, CAO, DAY, NAVY, SAN, SANG, THAP, TOI, VUA, Ve, ch

U1 = 76
k.U, k.OX, k.OY = U1, 960 + 2 * .7071 * U1, 1006     # ch() đọc các số này nên phải đặt trước khi vẽ
BEACON, KHI, C2 = (4, 4), (4, 8), (4, 8)             # Y của hai cửa là đề xuất, GDD chưa ghi
TU = (1.3, 5.3)                                      # tủ đồ sát tường bắc, X
THEP, TOIH = (120, 112, 150), (52, 50, 84)


def ve():
    v, h = Ve(), DAY
    v.da([(0, 0, 0), (8, 0, 0), (8, 12, 0), (0, 12, 0)], SAN)
    # tường bắc và đông cao, thấy mặt trong
    for i in range(4): v.da([(i * 2, 12, 0), (i * 2 + 2, 12, 0), (i * 2 + 2, 12, CAO), (i * 2, 12, CAO)], VUA)
    for a, b in ((-h, 1.6), (1.6, 3.4), (3.4, 8.6), (8.6, 10.3), (10.3, 12)): v.da([(8, a, 0), (8, b, 0), (8, b, CAO), (8, a, CAO)], TOI)
    v.da([(-h, 12, CAO), (8 + h, 12, CAO), (8 + h, 12 + h, CAO), (-h, 12 + h, CAO)], SANG)
    v.da([(8, -h, CAO), (8 + h, -h, CAO), (8 + h, 12, CAO), (8, 12, CAO)], SANG)
    v.da([(8, -h, 0), (8 + h, -h, 0), (8 + h, -h, CAO), (8, -h, CAO)], TOI)
    v.da([(-h, 12, 0), (-h, 12 + h, 0), (-h, 12 + h, CAO), (-h, 12, CAO)], VUA)
    v.da([(-h, 12, 0), (0, 12, 0), (0, 12, CAO), (-h, 12, CAO)], TOI)
    # lối sang C2: khung dày nguyên vẹn, nhìn qua thấy sàn hành lang. (y, z) trên mặt tường x = 8
    a, b = C2; P = lambda p, n=0: [(8 - n, y, z) for y, z in p]
    v.da(P([(a - .45, 0), (a - .45, 1.85), (a - .1, 2.25), (b + .1, 2.25), (b + .45, 1.85), (b + .45, 0)], .25), THEP)
    v.da(P([(a, 0), (a, 1.9), (b, 1.9), (b, 0)], .25), TOIH)
    v.da(P([(b, 0), (a, 0), (a, 1.3), (b - .92, 1.3)], .25), (78, 74, 108), 1)     # sàn hành lang sau cửa
    v.da(P([(b, 0), (b - .4, .57), (b - .4, 1.9), (b, 1.9)], .25), VUA)             # độ dày vách, bên bắc
    # tủ đồ: bốn ngăn, một ngăn mở
    x0, x1 = TU; v.hop(x0, 11.1, x1, 11.95, 0, 1.9, SANG, VUA, TOI)
    for i in range(4):
        p, q = x0 + i + .1, x0 + i + .9
        v.da([(p, 11.1, .15), (q, 11.1, .15), (q, 11.1, 1.75), (p, 11.1, 1.75)], TOIH if i == 1 else THEP)
    v.da([(x0 + 1.1, 11.1, .15), (x0 + 1.0, 10.4, .15), (x0 + 1.0, 10.4, 1.75), (x0 + 1.1, 11.1, 1.75)], THEP)
    # tường tây thấp hai bên cửa khí, tường nam thấp
    for a, b in ((8.7, 10.35), (10.35, 12), (-h, 1.4), (1.4, 3.3)):
        v.da([(-h, a, 0), (-h, b, 0), (-h, b, THAP), (-h, a, THAP)], VUA); v.da([(-h, a, THAP), (0, a, THAP), (0, b, THAP), (-h, b, THAP)], SANG)
    for i in range(4):
        a, b = i * 2 - h * (i == 0), i * 2 + 2
        v.da([(a, -h, 0), (b, -h, 0), (b, -h, THAP), (a, -h, THAP)], TOI); v.da([(a, -h, THAP), (b, -h, THAP), (b, 0, THAP), (a, 0, THAP)], SANG)
    # cửa khí hỏng: ngưỡng mẻ, trụ bắc còn cao và một khúc xà gãy, trụ nam gãy ngang
    a, b = KHI
    v.da([(-.75, a, 0), (.1, a, 0), (.1, b, 0), (-.75, b, 0), (-.75, 6.9, 0), (-.5, 6.6, 0), (-.75, 6.2, 0)], THEP)
    v.hop(-.8, b, .15, b + .7, 0, 2.3, SANG, VUA, TOI)
    v.da([(-.8, b, 1.75), (-.8, b - .9, 1.95), (-.8, b - 1.25, 2.3), (-.8, b, 2.3)], VUA); v.da([(-.8, b, 2.3), (-.8, b - 1.25, 2.3), (.15, b - .8, 2.3), (.15, b, 2.3)], SANG)
    v.da([(-.8, a - .7, 0), (-.8, a, 0), (-.8, a, 1.2), (-.8, a - .3, 1.55), (-.8, a - .7, 1.35)], VUA)
    v.da([(-.8, a - .7, 0), (.15, a - .7, 0), (.15, a - .7, 1.5), (-.8, a - .7, 1.35)], TOI)
    v.da([(-.8, a - .7, 1.35), (-.8, a - .3, 1.55), (-.8, a, 1.2), (.15, a, 1.35), (.15, a - .7, 1.5)], SANG)
    # một cánh cửa bung, trôi ngoài vỏ, hai mảnh nhỏ
    e = [(-4.1, 5.2, .5), (-2.7, 4.6, .1), (-2.5, 6.9, .7), (-3.9, 7.5, 1.1)]
    v.da([(x, y, z - .28) for x, y, z in e], TOI); v.da([e[0], e[1], (e[1][0], e[1][1], e[1][2] - .28), (e[0][0], e[0][1], e[0][2] - .28)], TOI); v.da(e, VUA)
    for x, y, r in ((-2.2, 8.6, .22), (-1.9, 3.4, .16)): v.da([(x - r, y, .3), (x, y - r, .2), (x + r, y + .1, .35), (x, y + r, .5)], VUA)
    return v


if __name__ == "__main__":
    g = [ch(*p) for p in ((0, 12), (8, 0), (0, 0), (8, 12))]
    rong, cao = (g[1][0] - g[0][0]) / U1, (g[2][1] - g[3][1]) / U1; print(f"phòng rộng {rong:.2f} u, cao {cao:.2f} u")
    assert abs(rong - 20 * .7071) < .01 and abs(cao - 10) < .01
    ve().ra().resize((1672, 941), Image.LANCZOS).save(C / "khung/c1-v2.png"); print("Beacon ở", ch(*BEACON))
