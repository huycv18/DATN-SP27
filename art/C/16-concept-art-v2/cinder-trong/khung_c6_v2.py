"""Khung khối C6 theo tọa độ GDD, chỉ cần Pillow. python -X utf8 khung_c6_v2.py -> khung/c6-v2.png
Gốc (0, 0) là góc tây nam. X về đông, Y về bắc, Z là cao, đơn vị u. 60 px mỗi u trên khung 1920x1080."""
from math import cos, hypot, pi, sin
from pathlib import Path
from PIL import Image, ImageDraw

C = Path(__file__).resolve().parent
U, OX, OY, S = 60, 960 - 2 * .7071 * 60, 1012, 2     # (0, 0, 0) nằm ở (OX, OY)
LOI, NEO = (8, 6), {"bắc": (8, 12), "nam": (8, 0), "đông": (16, 6)}
CAP, D2, C7, KHO = ((4, 10), (12, 2)), (3, 9), (8.7, 11.3), (14.7, 1.35)
# tâm vành neo: bắc và đông trên mặt trong tường, nam nằm trên mép tường thấp
VANH = {"bắc": (8, 11.9, 1.25), "đông": (15.9, 6, 1.25), "nam": (8, -.1, .78)}
CAO, THAP, DAY = 2.4, .55, .5
NEN, NAVY, SAN = (38, 42, 79), (30, 34, 66), (96, 90, 122)
SANG, VUA, TOI = (243, 239, 230), (176, 168, 208), (148, 140, 184)
TIM, TIMT, GIAP, THIT, BANG = (104, 92, 134), (74, 66, 102), (170, 152, 138), (150, 84, 88), (206, 228, 255)


def ch(x, y, z=0):
    return OX + (x - y) * .7071 * U, OY - (x + y) * .5 * U - z * .7071 * U


class Ve:
    def __init__(s, nen=NEN):
        s.im = Image.new("RGB", (1920 * S, 1080 * S), nen); s.d = ImageDraw.Draw(s.im)

    def da(s, p, mau, net=2):
        q = [tuple(v * S for v in ch(*a)) for a in p]
        s.d.polygon(q, fill=mau)
        if net: s.d.line(q + q[:2], fill=NAVY, width=net * S, joint="curve")

    def hop(s, x0, y0, x1, y1, z0, z1, dinh, tay, nam):
        """Hộp, camera thấy mặt trên, mặt tây (trái) và mặt nam (phải)."""
        s.da([(x0, y0, z0), (x0, y1, z0), (x0, y1, z1), (x0, y0, z1)], tay)
        s.da([(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)], nam)
        s.da([(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], dinh)

    def ong(s, p, mau, toi):
        """Ống tròn qua các điểm (x, y, z, r): viền, thân, mảng bóng dưới phải."""
        q = []
        for a, b in zip(p, p[1:]):
            n = max(2, int(hypot(*(b[i] - a[i] for i in range(3))) * 14))
            q += [tuple(a[i] + (b[i] - a[i]) * k / n for i in range(4)) for k in range(n)]
        q.append(p[-1])
        for them, m, dx, dy, co in ((2.5, NAVY, 0, 0, 1), (0, toi, 0, 0, 1), (0, mau, -.14, -.16, .8)):
            for x, y, z, r in q:
                u, v = ch(x, y, z); R = r * U * co + them; u += dx * r * U; v += dy * r * U
                s.d.ellipse([(u - R) * S, (v - R) * S, (u + R) * S, (v + R) * S], fill=m)

    def dia(s, x, y, z, r, mau, net=2):
        s.da([(x + r * cos(i * pi / 24), y + r * sin(i * pi / 24), z) for i in range(48)], mau, net)

    def tru(s, x, y, r, z0, z1, mau, dinh):
        (u, v0), (_, v1) = ch(x, y, z0), ch(x, y, z1); R, r2 = r * U, r * U * .7071
        s.d.ellipse([(u - R) * S, (v0 - r2) * S, (u + R) * S, (v0 + r2) * S], fill=mau, outline=NAVY, width=2 * S)
        s.d.rectangle([(u - R) * S, v1 * S, (u + R) * S, v0 * S], fill=mau)
        for k in (-R, R): s.d.line([(u + k) * S, v1 * S, (u + k) * S, v0 * S], fill=NAVY, width=2 * S)
        s.d.ellipse([(u - R) * S, (v1 - r2) * S, (u + R) * S, (v1 + r2) * S], fill=dinh, outline=NAVY, width=2 * S)

    def ra(s): return s.im.resize((1920, 1080), Image.LANCZOS)


def neo(v, ten):
    """Tấm bám, vành thịt, 8 giác hút lam băng. Tấm nam nghiêng, trùm mép tường thấp."""
    x, y, z = VANH[ten]
    if ten == "bắc": f = lambda a, b, n=0: (x + a, y - n, z + b)
    elif ten == "đông": f = lambda a, b, n=0: (x - n, y - a, z + b)
    else: f = lambda a, b, n=0: (x + a, y + b * .9, z + b * .28 + n)
    P = [(-.85, -.9), (.55, -.9), (.7, -.7), (.9, -.7), (.9, .75), (.6, .95), (-.7, .95), (-.9, .7)]
    v.da([f(a, b) for a, b in P], (112, 98, 96)); v.da([f(a, b, .12) for a, b in P], GIAP)
    v.da([f(.64 * cos(i * pi / 16), .64 * sin(i * pi / 16), .14) for i in range(32)], THIT)
    for k in range(8):
        a = (k + .5) * pi / 4; cx, cy = .47 * cos(a), .47 * sin(a)
        v.da([f(cx + .13 * cos(i * pi / 8), cy + .13 * sin(i * pi / 8), .16) for i in range(16)], BANG, 1)


def phong(v):
    h = DAY
    v.da([(-1.6, D2[0], 0), (0, D2[0], 0), (0, D2[1], 0), (-1.6, D2[1], 0)], (74, 70, 104))     # đoạn hành lang trước D2
    v.da([(0, 0, 0), (16, 0, 0), (16, 12, 0), (0, 12, 0)], SAN)
    # tường bắc và đông cao, thấy mặt trong
    for i in range(8): v.da([(i * 2, 12, 0), (i * 2 + 2, 12, 0), (i * 2 + 2, 12, CAO), (i * 2, 12, CAO)], VUA)
    for a, b in ((-h, 2), (2, 4.4), (4.4, 6.6), (6.6, 8.4), (8.4, 11.6), (11.6, 12)):
        v.da([(16, a, 0), (16, b, 0), (16, b, CAO), (16, a, CAO)], TOI)
    v.da([(-h, 12, CAO), (16 + h, 12, CAO), (16 + h, 12 + h, CAO), (-h, 12 + h, CAO)], SANG)
    v.da([(16, -h, CAO), (16 + h, -h, CAO), (16 + h, 12, CAO), (16, 12, CAO)], SANG)
    v.da([(16, -h, 0), (16 + h, -h, 0), (16 + h, -h, CAO), (16, -h, CAO)], TOI)                  # đầu hồi
    v.da([(-h, 12, 0), (-h, 12 + h, 0), (-h, 12 + h, CAO), (-h, 12, CAO)], VUA)
    v.da([(-h, 12, 0), (0, 12, 0), (0, 12, CAO), (-h, 12, CAO)], TOI)
    # C7: vách nặng, vát góc, đóng kín, dày ra trong phòng
    a, b = C7; K = lambda p, n: [(16 - n, y, z) for y, z in p]
    khung = [(a, 0), (a, 1.75), (a + .4, 2.2), (b - .4, 2.2), (b, 1.75), (b, 0)]
    canh = [(a + .35, .15), (a + .35, 1.6), (a + .6, 1.9), (b - .6, 1.9), (b - .35, 1.6), (b - .35, .15)]
    v.da(K(khung, .02), NAVY); v.da(K(khung, .28), (120, 112, 150)); v.da(K(canh, .3), (64, 62, 98))
    v.da([(15.7, 10, .15), (15.7, 10, 1.9)], NAVY, 4)
    for z in (.55, 1.45): v.da([(15.68, a + .5, z - .12), (15.68, b - .5, z - .12), (15.68, b - .5, z + .12), (15.68, a + .5, z + .12)], (120, 112, 150))
    v.da([(15.66, 10 + .33 * cos(i * pi / 12), 1 + .33 * sin(i * pi / 12)) for i in range(24)], (150, 140, 170))
    # bảng điều khiển tắt, ít đồ
    v.hop(1.6, 11.1, 4.4, 11.9, 0, .9, VUA, TOI, (120, 112, 150))
    # hai cáp đứt, chạy từ chân tường tới đúng điểm GDD
    v.ong([(6, 11.95, .15, .15), (5.4, 10.7, .15, .15), (4.15, 10.05, .15, .15)], (70, 70, 108), NAVY)
    v.ong([(10.2, .2, .15, .15), (10.8, 1.2, .15, .15), (11.85, 1.9, .15, .15)], (70, 70, 108), NAVY)
    x, y = KHO; v.hop(x - .85, y - .65, x + .85, y + .65, 0, 1, (158, 134, 126), (136, 114, 110), (108, 90, 90))


def tuong_gan(v):
    h = DAY
    def tay(a, b):
        for i in range(n := max(1, round((b - a) / 1.5))):
            p, q = a + (b - a) * i / n, a + (b - a) * (i + 1) / n
            v.da([(-h, p, 0), (-h, q, 0), (-h, q, THAP), (-h, p, THAP)], VUA); v.da([(-h, p, THAP), (0, p, THAP), (0, q, THAP), (-h, q, THAP)], SANG)
    tay(D2[1] + .4, 12); tay(-h, D2[0] - .4)
    for i in range(8):
        a, b = i * 2, i * 2 + 2
        v.da([(a, -h, 0), (b, -h, 0), (b, -h, THAP), (a, -h, THAP)], TOI); v.da([(a, -h, THAP), (b, -h, THAP), (b, 0, THAP), (a, 0, THAP)], SANG)
    # D2: hai trụ khung, ray trượt dưới sàn, cánh cửa đã trượt nép sau tường
    for y in (.34, .5): v.da([(-y, D2[0], .01), (-y + .08, D2[0], .01), (-y + .08, D2[1], .01), (-y, D2[1], .01)], NAVY, 0)
    v.hop(-.62, D2[1] + .4, -.5, D2[1] + 2.4, 0, 1.1, SANG, (196, 188, 214), TOI)
    v.hop(-.62, D2[0] - 2.4, -.5, D2[0] - .4, 0, 1.1, SANG, (196, 188, 214), TOI)
    v.hop(-.7, D2[1], .1, D2[1] + .4, 0, 1.5, SANG, VUA, TOI); v.hop(-.7, D2[0] - .4, .1, D2[0], 0, 1.5, SANG, VUA, TOI)


def quai(v):
    """Thân quấn hai vòng quanh trụ lõi, bán kính ngoài 2,3 u, cao 3 u."""
    x, y = LOI; R, r = 1.75, .54
    vong = lambda f0, f1, z0, z1: [(x + R * cos(f0 + (f1 - f0) * i / 16), y + R * sin(f0 + (f1 - f0) * i / 16), z0 + (z1 - z0) * i / 16, r) for i in range(17)]
    v.dia(x, y, .01, 2.6, (70, 64, 96), 0)
    dut = lambda p, z, r1: [(p[0], p[1], z, .4), (p[0] + (p[2] - p[0]) * .5, p[1] + (p[3] - p[1]) * .5, z + .1, .3), (p[2], p[3], r1, .2)]
    q = pi / 4      # hướng xa camera là 45 độ (đông bắc)
    v.ong(dut((x, y + 1.6, 8, 11.75), 1.5, 1.25), TIM, TIMT); v.ong(dut((x + 1.6, y, 15.75, 6), 1.5, 1.25), TIM, TIMT)
    v.ong(vong(q - pi / 2, q + pi / 2, .6, .6), TIMT, TIMT); v.ong(vong(q - pi / 2, q + pi / 2, 1.2, 2), TIMT, TIMT)
    v.tru(x, y, .98, 0, .35, (110, 94, 96), (134, 116, 114)); v.tru(x, y, .78, .35, 2.4, (247, 184, 62), (134, 116, 114))
    for z in (1.0, 1.75): v.d.arc([(ch(x, y)[0] - .8 * U) * S, (ch(x, y, z)[1] - .57 * U) * S, (ch(x, y)[0] + .8 * U) * S, (ch(x, y, z)[1] + .57 * U) * S], 0, 180, fill=(110, 94, 96), width=9 * S)
    v.ong(vong(q + pi / 2, q + 3 * pi / 2, .5, .95), TIM, TIMT)
    dau = [(x - 1.2, y + 1.25, 2, .54), (x - .7, y + 1.3, 2.5, .62), (x + .15, y + .75, 2.75, .72), (x + .75, y - .1, 2.6, .78)]
    v.ong(dau, TIM, TIMT)
    u, w = ch(x + .8, y - .45, 2.45)
    for k, m in ((.84, THIT), (.62, (70, 34, 48))): v.d.ellipse([(u - k * U) * S, (w - k * U) * S, (u + k * U) * S, (w + k * U) * S], fill=m, outline=NAVY, width=2 * S)
    v.ong([(x + .1, y - 1.9, 1.0, .4), (x, y - 3.6, 1.15, .32), (x, y - 5.3, 1.25, .24), (8, -.05, .9, .2)], TIM, TIMT)


def do():
    """Đo ngược từ pixel ra u, khoảng cách neo tới lõi phải đúng 6, 6, 8."""
    nguoc = lambda u, v: (((OY - v) / (.5 * U) + (u - OX) / (.7071 * U)) / 2, ((OY - v) / (.5 * U) - (u - OX) / (.7071 * U)) / 2)
    l = nguoc(*ch(*LOI))
    for k, can in (("bắc", 6), ("nam", 6), ("đông", 8)):
        n = nguoc(*ch(*NEO[k])); g = hypot(n[0] - l[0], n[1] - l[1]); u, w = ch(*VANH[k])
        print(f"neo {k}: chân tường {n[0]:.2f}, {n[1]:.2f}, cách lõi {g:.2f} u, tâm vành trên hình ({u:.0f}, {w:.0f})"); assert abs(g - can) < .01
    g = [ch(*p) for p in ((0, 12), (16, 0), (0, 0), (16, 12))]
    print("phòng rộng", round((g[1][0] - g[0][0]) / U, 1), "u, cao", round((g[2][1] - g[3][1]) / U, 1), "u")


if __name__ == "__main__":
    do(); v = Ve(); phong(v); neo(v, "bắc"); neo(v, "đông")
    # vẽ tường gần trước quái, xúc tu nam gác lên tường
    tuong_gan(v); neo(v, "nam"); quai(v)
    v.ra().resize((1672, 941), Image.LANCZOS).save(C / "khung/c6-v2.png")
