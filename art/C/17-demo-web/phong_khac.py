"""Tranh trống của C2, C3, C5, C7: dùng lại hàm ghép đã duyệt trong cinder-trong, bỏ vật do game vẽ (hòm, Beacon, buồng, mảnh trôi), thu về cỡ tranh gốc."""
import numpy as np
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter
from ghep_c1_v2 import bot_vang
from thu_do import chep, mat, thu
from phong_c6 import GIU3, SAN3, XOA3, CIN, K, P6, k, k2, k5, trong
import ghep_c2 as g2
import ghep_c57 as g7
w = lambda q, x0, y0, k_: [(x0 + x / k_, y0 + y / k_) for x, y in q]      # điểm đọc trên ảnh soi phóng k_ lần, cắt từ (x0, y0)


def c2():
    im = g2.trong_c2(); nen = Image.new("RGB", im.size, g2.TROI); nen.paste(im, mask=im.getchannel("A")); f = 52.25 / 108; return nen.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS)


P2 = lambda x, z, h=0: tuple(v * 52.25 / 108 for v in g2.P(x, z, h))
U7 = 55 * K; F7 = U7 / 108


@lru_cache(None)
def do7():
    """C7 đã thu đồ (ART-58): tranh trống và các món rời. Bàn lái thu 0,8 theo nút và màn hình trên mặt bàn, lưng dời sát vách."""
    cu = g7.hom, g7.beacon, g7.Phong.dat; g7.hom = g7.beacon = lambda *a: None; g7.Phong.dat = lambda *a, **b: None
    try: s = g7.phong_c7(False)
    finally: g7.hom, g7.beacon, g7.Phong.dat = cu
    im, mon = thu(s.im, P7, 1 / F7, 108, MON7); return im.resize((round(s.co[0] * F7), round(s.co[1] * F7)), Image.LANCZOS), mon


c7 = lambda: do7()[0]


def P7(x, z, h=0): k5.dat("c7"); f = K; return tuple(v * f for v in k.ch(x, z, h))


P3 = lambda x, z, h=0: P6(x - 8, z - 12, h)
B7, A7 = (0, -8), (560, 250, 4)
MON7 = {
    "ghe-1": dict(ve=w([(845, 510), (880, 485), (950, 520), (950, 570), (975, 575), (1000, 590), (1000, 615), (1090, 640), (1085, 690), (1015, 755), (988, 755), (988, 765), (1028, 780), (1025, 810), (985, 828), (930, 822), (905, 795), (912, 770), (940, 760), (940, 745), (880, 715), (850, 685)], *A7), bong=w([(965, 745), (1060, 725), (1175, 800), (1090, 862), (950, 832)], *A7), f=.53, neo=(560 + 965 / 4, 250 + 788 / 4), toi=(61.85, 13.4), chep=B7),
    "ghe-2": dict(ve=w([(1188, 865), (1220, 838), (1330, 855), (1335, 895), (1368, 925), (1385, 925), (1385, 890), (1405, 878), (1445, 910), (1455, 985), (1420, 1015), (1385, 985), (1362, 990), (1362, 1050), (1270, 1098), (1160, 1115), (1090, 1108), (1048, 1045), (1060, 1010), (1130, 975), (1222, 965), (1228, 895), (1195, 895)], *A7), bong=w([(1070, 1080), (1340, 1000), (1450, 970), (1542, 1035), (1470, 1092), (1370, 1142), (1115, 1128)], *A7), f=.53, neo=(560 + 1270 / 4, 250 + 1040 / 4), toi=(61.2, 11.5), chep=B7),
    "ban-lai": dict(ve=w([(1070, 510), (1198, 348), (1214, 350), (1628, 630), (1634, 783), (1498, 877), (1070, 592)], *A7), bong=w([(1480, 880), (1632, 640), (1662, 730), (1732, 802), (1615, 892)], *A7), f=.8, neo=P7(63.42, 12.91), toi=(63.8, 12.91), chep=B7),
    "be-M3": dict(ve=w([(148, 345), (232, 285), (232, 195), (265, 172), (438, 288), (438, 505), (315, 588), (148, 480)], *A7), bong=w([(300, 575), (425, 430), (562, 520), (470, 602), (380, 612)], *A7), f=.65, neo=P7(59.9, 17.9), toi=(60, 18), chep=(0, -12)),
    "o-V1": dict(ve=w([(580, 1090), (610, 1045), (700, 1020), (790, 1045), (818, 1095), (815, 1165), (780, 1210), (700, 1235), (620, 1210), (586, 1170)], *A7), bong=w([(660, 1235), (780, 1060), (850, 1140), (805, 1205), (720, 1245)], *A7), f=.7, neo=P7(57.94, 12.93), toi=(58, 13), chep=B7, got=4),
}


def nguoc(P, q): o = np.array(P(0, 0)); M = np.linalg.inv(np.array([np.array(P(1, 0)) - o, np.array(P(0, 1)) - o]).T); return tuple(round(float(v), 2) for v in M @ (np.array(q) - o))


# ---------------------------------------------------------------- tủ đồ C1, máy nhật ký C3, bàn máy C6 (ART-58)
U1 = 76 * K; P1 = lambda x, z, h=0: (368.0177 + (x - z + 12) * .7071 * U1, 478.9583 - ((x + z - 12) * .5 + h * .7071) * U1); A1, A3, A6 = (300, 60, 2.5), (540, 470, 4), (340, 380, 4)
MON1 = {"tu-do": dict(ve=w([(313, 718), (785, 382), (892, 458), (892, 692), (636, 880), (636, 1003), (618, 1010), (545, 937), (420, 1032), (313, 953)], *A1), bong=w([(418, 1030), (888, 697), (888, 580), (985, 608), (1084, 688), (702, 960), (756, 1014), (620, 1014)], *A1), f=.8, neo=(300 + 316 / 2.5, 60 + 950 / 2.5))}
MON3 = {"be-nhat-ky": dict(ve=w([(148, 284), (164, 275), (164, 188), (318, 82), (345, 95), (345, 180), (447, 240), (447, 389), (268, 509), (147, 433)], *A3), bong=w([(262, 507), (440, 350), (522, 344), (590, 398), (425, 517), (300, 517)], *A3), f=.6, neo=P3(11.92, 19.93), chep=(4, 0))}
MON6 = {"ban-may": dict(ve=w([(121, 455), (130, 438), (555, 156), (592, 174), (642, 254), (701, 300), (701, 421), (242, 732), (121, 652)], *A6), bong=w([(200, 725), (700, 330), (745, 375), (750, 425), (700, 460), (300, 745), (230, 750)], *A6), f=.72, neo=(340 + 122 / 4, 380 + 650 / 4), chep=(4, 0))}
PL = lambda x, z, h=0: P6(x - 40, z, h)
P5 = lambda x, z, h=0: (k5.dat("c5"), tuple(v * K for v in k.ch(x, z, h)))[1]; A2, A5 = (990, 200, 5), (1050, 530, 5)
MON2 = {"tru-nguon": dict(ve=w([(234, 290), (440, 145), (566, 232), (564, 520), (354, 670), (234, 592)], *A2), bong=w([(354, 668), (560, 410), (640, 410), (768, 498), (590, 645), (470, 648)], *A2), f=.7, neo=(990 + 240 / 5, 200 + 592 / 5))}
MON5 = {"tru-nguon": dict(ve=w([(262, 428), (470, 270), (586, 348), (584, 640), (376, 788), (262, 712)], *A5), bong=[(0, 0)] * 3, f=.7, neo=(1050 + 264 / 5, 530 + 712 / 5))}
for m_, P_ in ((MON2, P2), (MON5, P5), (MON1, P1), (MON3, P3), (MON6, lambda x, z, h=0: P6(x - 40, z, h))): [v.setdefault("toi", nguoc(P_, v["neo"])) for v in m_.values()]


@lru_cache(None)
def do1():
    """C1: tủ đồ dựa vách bắc. Vách chép nối tiếp từ tấm sạch sát góc đông bắc, theo từng tấm để mạch nối không gãy."""
    im = bot_vang(Image.open(CIN / "gen/c1-v2-a-1.png").convert("RGB")); a = np.asarray(im).astype(float); co = im.size; M = lambda *q: mat(co, w(q, *A1), 1); v = MON1["tu-do"]; s = a.copy(); khong = np.zeros(a.shape[:2], bool)
    vach = lambda x0, x1: mat(co, [P1(x0, 12, -.17), P1(x1, 12, -.17), P1(x1, 12, 2.05), P1(x0, 12, 2.05)], 1)
    for x0, x1, dx in ((4.4, 6.08, 1.77), (3.99, 4.48, .5), (1.92, 4.05, 2.02), (.9, 1.98, 2.02)): s = chep(a, s, khong, vach(x0, x1), np.array(P1(dx, 0)) - P1(0, 0), 1, 0)
    lop = Image.new("L", (co[0] * 4, co[1] * 4)); d = ImageDraw.Draw(lop); [d.line([(4 * x, 4 * y) for x, y in w(q, *A1)], fill=230, width=5) for q in ([(398, 600), (398, 898)], [(635, 430), (635, 735)])]; n = (np.asarray(lop.resize(co, Image.LANCZOS)) / 255.)[..., None]; s = s * (1 - n) + np.array((38, 34, 62.)) * n      # hai mạch nối tấm vách
    o = lambda x0, z0, x1, z1: mat(co, [P1(x0, z0), P1(x1, z0), P1(x1, z1), P1(x0, z1)], 1); nen = M((230, 1010), (1100, 415), (1290, 560), (430, 1160)); xoa = mat(co, v["ve"], 1) | mat(co, v["bong"], 1); xoa = np.asarray(Image.fromarray(xoa).filter(ImageFilter.MaxFilter(7))) & M((305, 958), (1103, 412), (1400, 600), (600, 1160))
    for q, d_ in ((o(.4, 10.2, 7, 12.6), (1, -3.3)), (o(.4, 8.95, 7, 10.25), (1, -1.9))): s = chep(a, s, xoa, xoa & q, np.array(P1(*d_)) - P1(0, 0), 1, 30)
    dai = M((300, 1085), (985, 611), (890, 557), (300, 962)); toi = a[M((905, 565), (1080, 445), (1150, 480), (985, 595))].mean(0) / a[M((1010, 625), (1180, 510), (1210, 540), (1090, 640))].mean(0); s = np.where((dai & xoa)[..., None], s * (1 - gaussian_filter((dai & xoa).astype(float), .6)[..., None] * (1 - toi)), s)      # dải bóng của vách bắc
    return thu(im, P1, 1, U1, MON1, s, M((0, 1290), (985, 611), (1190, 468), (1103, 412), (0, 1160)))


@lru_cache(None)
def do3(): return thu(trong("c3-v2-a-1", XOA3, SAN3, GIU3, False), P3, 1, 52.25, MON3)


@lru_cache(None)
def do6():
    """C6: vách sau bàn máy chép theo từng tấm để mạch nối ở x 1,9 và 3,9 u không gãy, sàn chép cách một ô lưới."""
    im = trong(); a = np.asarray(im).astype(float); v = MON6["ban-may"]; ban = np.asarray(Image.fromarray(mat(im.size, v["ve"], 1) | mat(im.size, v["bong"], 1)).filter(ImageFilter.MaxFilter(7))); s = a.copy(); day = lambda x: (P6(x, 12)[0], P6(x, 12)[1] + 6)
    vach = lambda x0, x1: mat(im.size, [day(x0), day(x1), P6(x1, 12, 2.3), P6(x0, 12, 2.3)], 1); san = ~mat(im.size, [day(0), day(9), P6(9, 12, 3), P6(0, 12, 3)], 1)
    for zone, dx in ((san, 4), (vach(3.905, 5.6), 2.27), (vach(.5, 3.905), 4.3)): s = chep(a, s, 0 * ban, ban & zone, np.array(P6(dx, 0)) - P6(0, 0), 1, 15)
    return thu(im, lambda x, z, h=0: P6(x - 40, z, h), 1, 52.25, MON6, s)


def ke_mach(s, q, o_, mau, day=5):
    """Kẻ lại mạch nối, cạnh khung bị đồ cũ che. q: các đường theo điểm đọc trên ảnh soi o_."""
    c = s.shape[1], s.shape[0]; l = Image.new("L", (c[0] * 4, c[1] * 4)); d = ImageDraw.Draw(l); [d.line([(4 * x, 4 * y) for x, y in w(p, *o_)], fill=230, width=day) for p in q]; n = (np.asarray(l.resize(c, Image.LANCZOS)) / 255.)[..., None]; return s * (1 - n) + np.array(mau, float) * n


def dat_che(co, v): return np.asarray(Image.fromarray(mat(co, v["ve"], 1) | mat(co, v["bong"], 1)).filter(ImageFilter.MaxFilter(7)))


@lru_cache(None)
def do2():
    """C2: trụ nguồn cạnh D1. Vách chép từ đoạn sạch bên phải, sàn chép cách một ô lưới."""
    im = c2(); a = np.asarray(im).astype(float); v = MON2["tru-nguon"]; ban = dat_che(im.size, v); M = lambda *q: mat(im.size, w(q, *A2), 1); vach = M((200, 638), (1000, 128), (1000, -300), (200, 100)); s = a; cot = (np.arange(im.width)[None] - 990) * 5
    for zone, d in ((~vach, np.array(P2(0, -4)) - P2(0, 0)), (vach & (cot > 236), np.array(P2(1.786, 0)) - P2(0, 0)), (vach & (cot <= 242), np.array(P2(.3, 0)) - P2(0, 0))): s = chep(a, s, 0 * ban, ban & zone, d, 1, 25)
    return thu(im, P2, 1, 52.25, MON2, ke_mach(s, [[(551, 170), (551, 412)]], A2, (52, 46, 78), 4))


@lru_cache(None)
def do5():
    """C5: cũng trụ nguồn đó nhìn từ trong. Cánh D1 sau trụ chép nối từng đoạn, vì mọi nét ở đây chạy dọc trục x."""
    im = Image.open(CIN / "gen/c5-a-1.png").convert("RGB"); a = np.asarray(im).astype(float); ban = dat_che(im.size, MON5["tru-nguon"]); s = a
    for x0, x1, dx in ((540, 610, .3), (440, 545, .52), (340, 445, .52), (240, 345, .52), (200, 245, .52)): s = chep(a, s, 0 * ban, ban & mat(im.size, w([(x0, -200), (x1, -200), (x1, 900), (x0, 900)], *A5), 1), np.array(P5(dx, 0)) - P5(0, 0), 1, 0)
    return thu(im, P5, 1, 52.25, MON5, s)


def chan_moi(P, mon, cu, h):
    """Chân đế và chiều cao sau khi thu, từ số cũ. -> khai cho lop."""
    p0, p1 = np.array(P(0, 0)), None; M = np.linalg.inv(np.array([np.array(P(1, 0)) - p0, np.array(P(0, 1)) - p0]).T); a, b = M @ (np.array(mon["neo"]) - p0); x, z = mon["toi"]; f = mon["f"]
    return dict(foot=tuple(round(float(v), 2) for v in (x + (cu[0] - a) * f, z + (cu[1] - b) * f, x + (cu[2] - a) * f, z + (cu[3] - b) * f)), h=round(h * f, 2), at=mon["toi"])

