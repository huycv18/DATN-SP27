"""Khung khối phòng Cảng KH07 ở cỡ thật 108 px mỗi u trên khung 1920x1080, tọa độ màn (s ngang, t sâu) của ember_hinh.py.
Trục cảng chạy ngang màn nên mọi khối chỉ thấy mặt gần và mặt trên. python -X utf8 khung_cang.py -> khung/cang.png, khung/cang-den.png, khung/cang-o-nho.png"""
from math import cos, pi, sin
from pathlib import Path
from PIL import Image, ImageDraw
from ember_hinh import DOCK, MAY

C = Path(__file__).resolve().parent
NAVY, TR, TRB, TH, THB, TOI, SAN, CAM, DO, XANH = (38, 42, 79), (243, 239, 230), (206, 198, 222), (150, 142, 186), (120, 112, 158), (46, 50, 92), (134, 128, 176), (242, 107, 29), (214, 48, 48), (120, 214, 220)
U, OX, OY = 108, 960 - 18.95 * 108, 556
W, TUONG, BEN, THAP = .35, 2, 1, .45


class Ve:
    def __init__(s, co=(1920, 1080), nen=NAVY, o=(OX, OY)): s.k = 2; s.o = o; s.im = Image.new("RGB", (co[0] * 2, co[1] * 2), nen); s.d = ImageDraw.Draw(s.im); s.co = co
    def p(s, a, t, z=0): return s.o[0] + a * U, s.o[1] - (t + z) * .7071 * U
    def da(s, q, m, net=2):
        q = [tuple(2 * v for v in s.p(*i)) for i in q]; s.d.polygon(q, fill=m)
        if net: s.d.line(q + q[:2], fill=NAVY, width=net * 2, joint="curve")
    def hop(s, a0, t0, a1, t1, z0, z1, tren=TR, gan=TRB): s.da([(a0, t0, z0), (a1, t0, z0), (a1, t0, z1), (a0, t0, z1)], gan); s.da([(a0, t0, z1), (a1, t0, z1), (a1, t1, z1), (a0, t1, z1)], tren)
    def vong(s, a, t, z, ra, rz, m, net=2, g=(0, 2)):
        """Hình tròn trên mặt đứng quay về camera."""
        s.da([(a + ra * cos(pi * (g[0] + (g[1] - g[0]) * i / 40)), t, z + rz * sin(pi * (g[0] + (g[1] - g[0]) * i / 40))) for i in range(41)], m, net)
    def dia(s, a, t, z, r, m, net=2): s.da([(a + r * cos(pi * i / 20), t + r * sin(pi * i / 20), z) for i in range(40)], m, net)
    def tru(s, a, t, r, z0, z1, m, tren): s.da([(a + r * cos(pi * (1 + i / 20)), t + r * sin(pi * (1 + i / 20)), z0) for i in range(21)] + [(a + r * cos(pi * (2 - i / 20)), t + r * sin(pi * (2 - i / 20)), z1) for i in range(21)], m); s.dia(a, t, z1, r, tren)
    def ra(s, ten): s.im.resize((1672, round(1672 * s.co[1] / s.co[0])), Image.LANCZOS).save(C / f"khung/{ten}.png")


def van(v, a, t):
    """Van làm mát: cột ống đứng cao, tay quay tròn thật to. Dáng: que và bánh xe."""
    v.hop(a - .6, t - .5, a + .6, t + .5, 0, .25, TH, THB); v.tru(a, t + .1, .26, .25, 2.15, TH, TR); v.hop(a - .6, t, a + .6, t + .2, 1.95, 2.2, TR, TRB)
    v.vong(a, t - .3, 1.45, .62, .82, TR); v.vong(a, t - .3, 1.45, .44, .6, THB)
    for g in (.25, .75, 1.25, 1.75): v.da([(a + .06 * cos(pi * (g + .5)), t - .3, 1.45 + .08 * sin(pi * (g + .5))), (a + .5 * cos(pi * g), t - .3, 1.45 + .68 * sin(pi * g)), (a - .06 * cos(pi * (g + .5)), t - .3, 1.45 - .08 * sin(pi * (g + .5)))], TR)
    v.vong(a, t - .3, 1.45, .14, .19, CAM)


def fab(v, a, t, nhiet=0):
    """Fabricator: khối vuông to nhất, vai vát, phễu nạp trên nóc, cửa lò ở mặt gần, máng ra bên phải."""
    than, mat = [(TR, TRB), ((248, 206, 140), (240, 170, 96)), ((226, 96, 84), DO)][nhiet]; lo = [TOI, (255, 190, 90), (255, 226, 170)][nhiet]
    v.hop(a + .95, t - .3, a + 1.6, t + .3, .75, .95, TH, THB)
    v.hop(a - 1, t - 1.05, a + 1, t + 1.05, 0, 1.2, than, mat); v.da([(a - 1, t - 1.05, 1.2), (a + 1, t - 1.05, 1.2), (a + .8, t - .7, 1.5), (a - .8, t - .7, 1.5)], than); v.da([(a - .8, t - .7, 1.5), (a + .8, t - .7, 1.5), (a + .8, t + 1, 1.5), (a - .8, t + 1, 1.5)], than)
    v.da([(a - .3, t - .1, 1.5), (a + .3, t - .1, 1.5), (a + .5, t - .2, 1.85), (a - .5, t - .2, 1.85)], TH); v.da([(a - .5, t - .2, 1.85), (a + .5, t - .2, 1.85), (a + .5, t + .5, 1.85), (a - .5, t + .5, 1.85)], TOI)
    v.hop(a - .7, t - 1.06, a + .7, t - 1.05, .62, 1.1, lo, lo); v.hop(a - .8, t - 1.06, a - .74, t - 1.05, .2, 1.1, CAM, CAM)


def nen(v, a, t):
    """Máy nén: bình tròn béo nằm ngang trên hai chân, cần ép ngắn trên lưng. Dáng: con nhộng nằm."""
    for x in (-.45, .45): v.hop(a + x - .12, t - .5, a + x + .12, t + .3, 0, .3, TH, THB)
    q = [(a - .45 + .32 * cos(pi * (.5 + i / 20)), t - .5, .62 + .45 * sin(pi * (.5 + i / 20))) for i in range(21)] + [(a + .45 + .32 * cos(pi * (1.5 + i / 20)), t - .5, .62 + .45 * sin(pi * (1.5 + i / 20))) for i in range(21)]
    v.da(q, TH)
    for x in (-.4, .3): v.da([(a + x, t - .5, .18), (a + x + .12, t - .5, .18), (a + x + .12, t - .5, 1.06), (a + x, t - .5, 1.06)], TR)
    v.hop(a - .14, t - .35, a + .14, t - .15, 1.05, 1.35, TR, TRB); v.hop(a - .3, t - .4, a + .3, t - .1, 1.35, 1.45, CAM, (200, 88, 30))


def quay(v, a, t, w, d):
    """Quầy thành phẩm ba chỗ."""
    v.hop(a - w / 2, t - d / 2, a + w / 2, t + d / 2, 0, .8, TR, TRB)
    for i in (-1, 0, 1): v.da([(a - .32, t + i * 1.08 - .4, .8), (a + .32, t + i * 1.08 - .4, .8), (a + .32, t + i * 1.08 + .4, .8), (a - .32, t + i * 1.08 + .4, .8)], TOI); v.dia(a, t + i * 1.08, .8, .24, XANH)


def kep(v, s, t, huong, mo=.35, dai=1.55, lech=0):
    """Hai càng kẹp vươn ra ngoài tường. huong: 1 lên, -1 xuống, 0 sang phải. mo: độ mở của móng. lech: móng trái kẹt thụt vào."""
    for e in (-1, 1):
        if huong:
            L = dai - lech * (e < 0); t0, t1 = sorted((t, t + huong * L)); v.hop(s + e * 1.35 - .22, t0, s + e * 1.35 + .22, t1, .1, .5, TH, THB)
            t2 = t + huong * L; x = sorted((s + e * (1.5 + mo * .3), s + e * (.75 + mo))); v.hop(x[0], min(t2, t2 + huong * .4), x[1], max(t2, t2 + huong * .4), .1, .65, TR, TRB)
        else:
            v.hop(s, t + e * 1.35 - .22, s + 1.35, t + e * 1.35 + .22, .1, .5, TH, THB); y = sorted((t + e * (1.55 + mo * .3), t + e * (.75 + mo))); v.hop(s + 1.35, y[0], s + 1.75, y[1], .1, .65, TR, TRB)


def cong(v, s, t, cao, den=XANH):
    """Khung cửa neo trên tường ngang: vòm dày, lòng tối, đèn trạng thái trên đỉnh."""
    v.da([(s - 1.05, t, 0), (s - 1.05, t, cao * .72), (s - .75, t, cao), (s + .75, t, cao), (s + 1.05, t, cao * .72), (s + 1.05, t, 0)], TR); v.da([(s - .75, t, 0), (s - .75, t, cao * .62), (s - .55, t, cao * .8), (s + .55, t, cao * .8), (s + .75, t, cao * .62), (s + .75, t, 0)], TOI)
    v.da([(s - .25, t, cao * .85), (s + .25, t, cao * .85), (s + .25, t, cao * .95), (s - .25, t, cao * .95)], den, 1)


def phong(v):
    san = [(11.2, -1.6), (13.6, -4), (23.4, -4), (24.9, -2.5), (24.9, 2.5), (23.4, 4), (12.6, 4), (11.2, 2.6)]
    kep(v, *DOCK[1], 1, dai=2.1)
    v.da([(9.6, -1, 0), (11.2, -1, 0), (11.2, 1, 0), (9.6, 1, 0)], SAN); v.da(san, SAN)
    for s in range(12, 25): v.da([(s - .012, -3.98 if 13.6 <= s <= 23.4 else -2.6 if s > 23 else -(s - 9.6), 0), (s + .012, -3.98 if 13.6 <= s <= 23.4 else -2.6 if s > 23 else -(s - 9.6), 0), (s + .012, 3.98 if s <= 23.4 and s > 12.6 else 2.9, 0), (s - .012, 3.98 if s <= 23.4 and s > 12.6 else 2.9, 0)], (122, 116, 164), 0)
    for t in range(-3, 4): v.da([(max(11.2, 9.6 - t), t - .015, 0), (min(24.9, 27.4 - abs(t)), t - .015, 0), (min(24.9, 27.4 - abs(t)), t + .015, 0), (max(11.2, 9.6 - t), t + .015, 0)], (122, 116, 164), 0)
    for t in (-.92, .86): v.da([(17.6, t, 0), (24, t, 0), (24, t + .06, 0), (17.6, t + .06, 0)], (196, 188, 216), 0)
    # tường xa cao 2 u, đèn trắng ấm
    for a, b in (((11.2, 2.6), (12.6, 4)), ((12.6, 4), (15.6, 4)), ((15.6, 4), (18, 4)), ((18, 4), (20.4, 4)), ((20.4, 4), (23.4, 4)), ((23.4, 4), (24.9, 2.5))):
        v.da([(*a, 0), (*b, 0), (*b, TUONG), (*a, TUONG)], TRB); v.da([(*a, TUONG), (*b, TUONG), (b[0], b[1] + W, TUONG), (a[0], a[1] + W, TUONG)], TR)
    for s in (16.8, 21.8): v.da([(s - .5, 4, 1.35), (s + .5, 4, 1.35), (s + .5, 4, 1.6), (s - .5, 4, 1.6)], (255, 236, 190))
    cong(v, *DOCK[1], 1.8)
    # tường bên cao 1 u, thấy gáy và đầu tường
    v.hop(11.2 - W, 1.15, 11.2, 2.7, 0, BEN); v.hop(24.9, 1.15, 24.9 + W, 2.6, 0, BEN)
    van(v, *MAY["Van làm mát"][:2]); fab(v, *MAY["Fabricator"][:2]); quay(v, *MAY["Quầy"]); nen(v, *MAY["Máy nén"][:2])
    kep(v, 25.25, 0, 0)
    v.hop(24.8, 1, 25.35, 1.3, 0, 1.4); v.hop(24.8, -1.3, 25.35, -1, 0, 1.4); v.hop(24.95, -1, 25.2, 1, 0, .06, TOI, TOI)
    v.hop(11.2 - W, -1.7, 11.2, -1.15, 0, BEN); v.hop(24.9, -2.6, 24.9 + W, -1.3, 0, BEN)
    for y in (1, -1.25): v.hop(10.75, y, 11.3, y + .25, 0, 1.4)
    # tường gần thấp, cửa neo 3 chỉ có hai trụ
    for a, b in (((11.2, -1.6), (13.6, -4)), ((13.6, -4), (15.9, -4)), ((15.9, -4), (18.05, -4)), ((20.35, -4), (23.4, -4)), ((23.4, -4), (24.9, -2.5))):
        v.da([(a[0], a[1] - W, 0), (b[0], b[1] - W, 0), (b[0], b[1] - W, THAP), (a[0], a[1] - W, THAP)], TRB); v.da([(a[0], a[1] - W, THAP), (b[0], b[1] - W, THAP), (*b, THAP), (*a, THAP)], TR)
    v.hop(18.2, -4.3, 20.2, -4, 0, .06, TOI, TOI); kep(v, 19.2, -4.35 - .0, -1)
    for s in (18.0, 20.1): v.hop(s, -4.45, s + .3, -3.95, 0, 1)


def o_nho():
    """Sáu ô: hàng trên kẹp dock mở, đóng, kẹt. Hàng dưới Fabricator nguội, nóng, quá nhiệt."""
    v = Ve(o=(0, 0))
    for i, den in enumerate((XANH, XANH, DO)):
        s = (320 + 640 * i) / U; v.o = (0, 150)
        v.da([(s - 2.1, 0, 0), (s + 2.1, 0, 0), (s + 2.1, 1.2, 0), (s - 2.1, 1.2, 0)], SAN)
        for a, b in ((s - 2.1, s - 1.2), (s + 1.2, s + 2.1)): v.hop(a, -W, b, 0, 0, THAP)
        v.hop(s - .9, -.3, s + .9, 0, 0, .06, TOI, TOI)
        if i == 1: v.hop(s - .6, -2.6, s + .6, -.32, .05, .6, (120, 150, 196), (92, 116, 166))               # cổ nối của tàu đang đậu
        kep(v, s, -.35, -1, (.5, -.12, .05)[i], lech=.45 * (i == 2))
        for e in (-1, 1): v.hop(s + e * 1.05 - .15, -.45, s + e * 1.05 + .15, .05, 0, 1); v.da([(s + e * 1.05 - .09, -.45, .55), (s + e * 1.05 + .09, -.45, .55), (s + e * 1.05 + .09, -.45, .85), (s + e * 1.05 - .09, -.45, .85)], den, 1)
        if i == 2:                                                                   # ổ khóa đỏ trên thanh chắn
            v.hop(s - .9, -.42, s + .9, -.36, .3, .5, TH, THB); v.vong(s, -.43, .62, .17, .26, DO); v.vong(s, -.43, .62, .09, .15, NAVY); v.hop(s - .26, -.44, s + .26, -.43, .1, .6, DO, DO); v.vong(s, -.45, .36, .06, .08, NAVY)
        v.o = (0, 930); fab(v, s, 0, i)
    return v


if __name__ == "__main__":
    v = Ve(); phong(v); v.ra("cang"); o_nho().ra("cang-o-nho")
    d = Ve(nen=(236, 232, 240)); g = Image.new("L", d.im.size)
    for f, k in ((van, "Van làm mát"), (fab, "Fabricator"), (nen, "Máy nén")):           # kiểm dáng: tô đen, tách ngang cho khỏi chồng
        q = Ve(nen=(255, 0, 255)); f(q, *MAY[k][:2]); g.paste(255, ({"Van làm mát": -500, "Fabricator": 0, "Máy nén": 560}[k], 0), Image.eval(Image.composite(Image.new("L", g.size, 0), Image.new("L", g.size, 255), Image.fromarray(__import__("numpy").all(__import__("numpy").asarray(q.im) == (255, 0, 255), 2))), lambda z: z))
    d.im.paste(NAVY, mask=g); d.ra("cang-den")
