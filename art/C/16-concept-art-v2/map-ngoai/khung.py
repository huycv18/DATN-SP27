"""Khối đúng cỡ (u) của các cụm map ngoài, làm ảnh nền cho GPT đồ nét. Trục và camera như ../tram/iso.py.
python -X utf8 khung.py -> khung/*.png và khung/moc.json (điểm gốc của từng cụm trên ảnh, px mỗi u)"""
import json, sys
from math import cos, sin, pi
from pathlib import Path
D = Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "tram"))
import iso
from iso import Canh3D, hop, vat, TR, TM, NV, CM
iso.K = D / "khung"
LUC, DA, THEP = (120, 200, 120), (132, 134, 160), (142, 146, 178)
TIM_SAN = (118, 116, 158)

def tru_cua(c):
    """Cửa khí: hai trụ thấp và ngưỡng nằm trên sàn bến -2 u, lòng rộng 4 u. Bản vòm cao 2,5 u che kín người vừa ra cửa nên bỏ."""
    c.lang(hop(0, 0, .8, 4.1), -2, -1.85, TM)
    for s in (1, -1):
        c.lang(vat(hop(0, s * 2.35, .8, .7), .15), -2, .35, TR, uu=s * .1)
        c.lang(vat(hop(0, s * 2.35, .6, .5), .1), .35, .75, CM, uu=1 + s * .1)

def tru(c, x, z, r, cao):
    p = iso.tron_p(x, z, r, 12)
    c.lang(p, 0, cao * .55, DA); c.lang(p, cao * .55, cao, DA, uu=.3, thu=.72)

XAM, XAM2, DEN_V, SANG, HP = (190, 185, 206), (158, 152, 182), (44, 46, 84), (255, 244, 220), (240, 172, 84)

def xoay(p, cx, cz, do):
    a = do * pi / 180; return [(cx + (x - cx) * cos(a) - (z - cz) * sin(a), cz + (x - cx) * sin(a) + (z - cz) * cos(a)) for x, z in p]

def khoi(c, x, z, w, d, h, do=0, goc=.6, uu=0, mau=XAM):
    """Khoang trạm: vách đứng rồi vát vào ở nóc, chân đúng cỡ khối va chạm."""
    p = xoay(vat(hop(x, z, w, d), goc), x, z, do); c.lang(p, 0, h * .62, mau, uu=uu); c.lang(p, h * .62, h, mau, uu=uu + .4, thu=.86)

V4_DE = [(-6, 0), (6, 0), (7, 1.2), (7, 9), (-7, 9), (-7, 1.2)]
def cua_cinder(c):
    """AN-CINDER:V4 14 x 9 u cao 1,6 u và cửa khí hỏng rộng 4 u ở mặt nam. Gốc (0, 0) là điểm cửa (100, 56).
    Dáng khớp ../cinder-trong/c1-cua-khi-v2.png nhìn từ ngoài: trụ trái còn cao kèm mẩu xà gãy, trụ phải cụt, cánh cửa có ô kính kẹt lệch bên phải, ngoài lối 4 u."""
    c.lang(V4_DE, 0, 1.6, XAM, uu=-3)
    c.lang(vat(hop(0, 5.6, 6, 3.6), 1), 1.6, 1.85, XAM2, uu=2)
    m = lambda p, mau, uu, z=0: c.mat([(x, y, z) for x, y in p], mau, uu)
    # lòng cửa trên mặt phẳng z = 0: camera 45 độ nên điểm cao y nhìn tới sàn sâu 0,707y, vách phải hiện từ đường (2, 0) tới (0,87, 1,6)
    for y0, y1, mau in ((0, .5, (112, 104, 142)), (.5, 1.05, (196, 180, 176)), (1.05, 1.6, SANG)): m([(-2, y0), (2, y0), (2, y1), (-2, y1)], mau, 5 + y0 / 10)
    m([(2, 0), (2, 1.6), (.87, 1.6)], (206, 190, 184), 5.8); m([(-2, 0), (2, 0), (2, .1), (-2, .1)], (70, 68, 104), 5.4)
    c.lang(hop(-2.22, .08, .44, .66), 0, 2.4, TR, uu=6)
    c.mat([(-2, 2, -.25), (-1.05, 2.1, -.25), (-1.2, 2.25, -.25), (-.95, 2.4, -.25), (-2, 2.4, -.25)], (214, 206, 226), 7); c.mat([(-2.44, 2.4, -.25), (-.95, 2.4, -.25), (-1.1, 2.4, .41), (-2.44, 2.4, .41)], TR, 7.1)
    c.mat([(2, 0, -.25), (2.44, 0, -.25), (2.44, 1.75, -.25), (2.2, 1.5, -.25), (2, 1.65, -.25)], TR, 6); c.mat([(2, 0, -.25), (2, 0, .41), (2, 1.65, .41), (2, 1.65, -.25)], (214, 206, 226), 6); c.mat([(2, 1.65, -.25), (2.2, 1.5, -.25), (2.44, 1.75, -.25), (2.44, 1.75, .41), (2, 1.65, .41)], TM, 6.1)
    canh = lambda w, h, z: [(x, y, z) for x, y in xoay(vat(hop(3.3, 1.12, w, h), .22), 3.3, 1.12, -14)]
    a, b = canh(1.5, 2.1, -.55), canh(1.5, 2.1, -.33)
    for i in range(len(a)): c.mat([a[i-1], a[i], b[i], b[i-1]], TM, 7)
    c.mat(a, (206, 200, 214), 7.5); c.mat(canh(.7, .95, -.56), DEN_V, 7.6)

def phien(c, x, z, w, d, h, nx=0, nz=0, do=0, mau=(98, 108, 146), lech=.35, gay=0):
    """Mảnh vỏ dựng đứng, ngả về (nx, nz), đỉnh xiên: khối của Rạn vụn, khác khối nằm ngang của xác tàu.
    gay = 1 hoặc -1: đầu đó mẻ một miếng, chỗ mẻ lộ hai lớp vỏ và lõi đặc. gay = 2: nguyên góc nhưng cả mép trên lộ lõi."""
    k = [(-.5, 1 + lech / 2), (.5, 1 - lech / 2)]
    if abs(gay) == 1:
        t = lambda s: 1 - lech * s; k = [(-.5, t(-.5)), (.02, t(.02)), (.14, t(.14) * .74), (.33, t(.33) * .7), (.5, t(.5) * .52)]
        if gay < 0: k = [(-.5, t(-.5) * .52), (-.33, t(-.33) * .7), (-.14, t(-.14) * .74), (-.02, t(-.02)), (.5, t(.5))]
    ca, sa = cos(do * pi / 180), sin(do * pi / 180)
    def P(s, t, y):      # s dọc bề rộng, t dọc bề dày, trong khoảng -0,5 đến 0,5. Ngả và thu dần theo chiều cao
        u = y / h; th = 1 - .18 * u; a, b = s * w * th, t * d * th; return (x + a * ca - b * sa + nx * u, y, z + a * sa + b * ca + nz * u)
    toi = lambda nx_, nz_: tuple(int(v * (.86 - .2 * (nx_ - nz_) / 1.4142)) for v in mau); sang = tuple(min(255, int(v * 1.22)) for v in mau); g = -.5 if ca - sa > 0 else .5
    mat = [(s_, y * h) for s_, y in k]
    n = (sa * (1 if g < 0 else -1), -ca * (1 if g < 0 else -1)); c.mat([P(k[0][0], g, 0), P(k[-1][0], g, 0)] + [P(s_, g, y) for s_, y in reversed(mat)], toi(*n), 0)
    for e, (nx_, nz_) in ((mat[0], (-ca, -sa)), (mat[-1], (ca, sa))):
        if nx_ + nz_ < 0: c.mat([P(e[0], -.5, 0), P(e[0], .5, 0), P(e[0], .5, e[1]), P(e[0], -.5, e[1])], toi(nx_, nz_), 0)
    for (s0, y0), (s1, y1) in zip(mat, mat[1:]):
        c.mat([P(s0, -.5, y0), P(s1, -.5, y1), P(s1, .5, y1), P(s0, .5, y0)], sang, .2)
        if gay == 2 or (gay == 1 and s0 > 0) or (gay == -1 and s1 < 0): c.mat([P(s0, -.24, y0 + .02), P(s1, -.24, y1 + .02), P(s1, .24, y1 + .02), P(s0, .24, y0 + .02)], (52, 56, 92), .3)

# Rạn vụn: một đoạn 8 x 12 u, x' từ 0 đến 8, z' từ 0 đến 12, bệ kín bên dưới. Mỗi tấm: x, z, rộng, dày, cao, ngả x, ngả z, xoay, độ xiên đỉnh, chỗ gãy (xem phien)
RAN_DE = [(1, .2), (7, 0), (8, 1.4), (7.7, 6), (8, 10.8), (6.8, 12), (1.2, 11.8), (0, 10.4), (.4, 6), (0, 1.6)]
RAN = {"ran-a": [(5.6, 10.6, 4.6, 1.5, 3.6, .5, .6, -30, .5), (2.4, 9.6, 5.2, 1.6, 5.0, -.7, .5, -58, -.45, 1), (5.9, 7.2, 5.0, 1.6, 4.6, .8, .3, -38, .55), (2.2, 5.6, 4.4, 1.5, 3.4, -.5, .2, -50, .5), (5.4, 3.9, 5.4, 1.7, 5.0, .4, .6, -62, -.5, -1), (2.6, 1.7, 4.6, 1.5, 3.6, -.6, -.2, -34, .5, 2)],
       "ran-b": [(5.4, 10.4, 5.2, 1.6, 4.4, .4, .5, -56, .3, 2), (2.2, 9.9, 4.2, 1.5, 3.2, -.5, .4, -36, -.5), (5.8, 6.6, 4.4, 1.5, 3.4, .6, .3, -48, -.5), (2.6, 6.2, 5.6, 1.7, 5.2, -.6, .5, -32, .5, 1), (5.6, 3.0, 5.0, 1.6, 4.2, .7, .2, -40, .5), (2.2, 2.0, 4.6, 1.6, 4.0, -.4, .3, -60, -.45, -1)]}

if __name__ == "__main__":
    moc = {}
    # A: sàn bến LM-AIRLOCK 16 x 10 u tâm (4, 36) và cầu nối về vỏ trạm. Gốc tính từ (0, 36), mặt sàn ở -2 u
    c = Canh3D(); U = 45
    c.lang(vat(hop(4, 0, 16, 10), 1.2), -2.5, -2, TIM_SAN)
    c.lang(hop(-8.25, 0, 8.5, 3), -2.5, -2.1, TIM_SAN, uu=-1)
    ox, oy = 836, 470; c.ve("ember-san", U, ox, oy, nen=LUC); moc["ember-san"] = {"U": U, "san": [ox, oy]}
    c = Canh3D(); U = 165; ox, oy = 836, 403; tru_cua(c); c.ve("ember-cua", U, ox, oy, nen=LUC); moc["ember-cua"] = {"U": U, "cua": [round(ox - .4 * U * .5 ** .5), round(oy + .4 * U / 2)]}      # neo là điểm ra vào (0, 36), tâm hai trụ ở x 0,4 (map.md 2.11)
    # B: hai cọc neo V1 V2, hai thiên thạch V3 V4
    c = Canh3D(); U = 118; dat = {"V1": (790, 250), "V2": (790, 700), "V3": (1290, 260), "V4": (1290, 710)}
    ox, oy = 0, 0; tam = {}
    for k, (px, py) in dat.items():
        s, t = px / U, -py / U / .7071; tam[k] = iso.xz(s, t); x, z = tam[k]
        if k in ("V1", "V2"):
            c.lang(vat(hop(x, z, 3, 1.4), .25), 0, .7, THEP)
            for e in (-.95, .95): c.lang(vat(hop(x + e, z, .7, .9), .18), .7, 1.2, THEP, uu=.6)
        else: tru(c, x, z, *((1.4, 1.54) if k == "V3" else (1.2, 1.32)))
    c.ve("ember-vat", U, 0, 0, nen=LUC); moc["ember-vat"] = {"U": U, **dat}
    # Cinder: V4 kèm cửa, rồi thân V1 V2 V3 với V5 V6 tách riêng ở góc trống
    c = Canh3D(); U = 66; ox, oy = 1046, 668; cua_cinder(c); c.ve("cinder-cua", U, ox, oy, nen=LUC); moc["cinder-cua"] = {"U": U, "cua": [ox, oy]}
    c = Canh3D(); U = 33; ox, oy = 893, 760; T = lambda px, py: iso.xz((px - ox) / U, (oy - py) / U / .7071)
    khoi(c, 0, 12.75, 32, 8.5, 2.4, goc=1.2); khoi(c, -18, 14.5, 4, 5, 2.4, uu=-.2, mau=XAM2); khoi(c, 18, 15, 4, 4, 2.4, uu=-.5, mau=XAM2)
    c.lang(vat(hop(-8, 12.75, 11, 5.4), 1.4), 2.4, 2.75, XAM2, uu=6); c.chao(9, 4.4, 12.75, 1.9, XAM)      # chảo gãy, để nhận ra từ xa
    moc["cinder-than"] = {"U": U, "goc": [ox, oy]}
    for k, (px, py), do in (("V5", (1230, 830), 25), ("V6", (1500, 740), -25)): x, z = T(px, py); khoi(c, x, z, 6, 3, 1.6, do, .4); moc["cinder-than"][k] = [px, py]
    c.ve("cinder-than", U, ox, oy, nen=LUC)
    # Đèn: phao dẫn Corridor, đèn vách Cinder còn cháy, đèn vách đã tắt, thanh đèn hiệu gãy LM-CINDER 3 x 1 u
    c = Canh3D(); U = 330; ox, oy = 0, 0; T = lambda px, py: iso.xz(px / U, -py / U / .7071); m = {"U": U}
    x, z = T(330, 640); c.lang(iso.tron_p(x, z, .36, 12), 0, .32, TR); c.lang(iso.tron_p(x, z, .37, 12), .32, .42, CM, uu=1); c.lang(iso.tron_p(x, z, .24, 12), .42, .95, (255, 255, 255), uu=2); c.lang(iso.tron_p(x, z, .3, 12), .95, 1.05, TR, uu=3); m["phao"] = [330, 640]
    for k, px, mau in (("vach-sang", 860, HP), ("vach-tat", 1340, DEN_V)):
        x, z = T(px, 330); c.lang(xoay(hop(x, z, .7, .45), x, z, 8), 0, .16, XAM2); c.lang(xoay(hop(x, z, .5, .3), x, z, 8), .16, .42, mau, uu=1); m[k] = [px, 330]
    x, z = T(1100, 720); m["hieu"] = [1100, 720]; c.lang(hop(x, z, 1.5, .3), 0, .12, XAM2)
    for i, mau in ((-1, DEN_V), (0, HP), (1, DEN_V)): c.lang(iso.tron_p(x + i * .5, z, .13, 10), .12, .36, mau, uu=1)
    c.ve("den", U, 0, 0, nen=LUC); moc["den"] = m      # thanh đèn hiệu vẽ một nửa cỡ: ghép thì nhân đôi
    for k, ds in RAN.items():
        c = Canh3D(); U = 64; ox, oy = 960, 850
        c.lang(RAN_DE, 0, 1.3, (82, 88, 126), uu=-6, thu=.9)
        for v in ds: phien(c, *v[:8], lech=v[8], gay=v[9] if len(v) > 9 else 0)
        c.ve(k, U, ox, oy, nen=LUC); moc[k] = {"U": U, "goc": [ox, oy]}
    # ART-46. Mặt vỏ phẳng nhìn thẳng: hai ô mặt trên 4 x 4 u, hai dải mặt bên 4 x 2,4 u, 135 px mỗi u
    from PIL import Image, ImageDraw
    im = Image.new("RGB", (1672, 941), LUC); d = ImageDraw.Draw(im); o = {"tren-a": (200, 15, 740, 555), "tren-b": (930, 15, 1470, 555), "ben-a": (200, 597, 740, 921), "ben-b": (930, 597, 1470, 921)}
    for k, b in o.items(): d.rectangle(b, fill=XAM if "tren" in k else XAM2)
    im.save(D / "khung/vo.png"); moc["vo"] = {"U": 135, **o}
    # ba thiên thạch bán kính 1,6 u, cao 1,76 u: a tròn đặc, b vuông vai, c dẹt đỉnh lệch trái. Hai miếng vỏ có mép gãy: cạnh nam và cạnh tây
    c = Canh3D(); U = 130; m = {"U": U}; T = lambda px, py: iso.xz(px / U, -py / U / .7071)
    for k, px, n, th, xo, cao, le in (("da-a", 290, 9, .66, 10, 1.76, (0, 0)), ("da-b", 836, 7, .8, 24, 1.76, (0, 0)), ("da-c", 1382, 8, .58, 5, 1.3, (-.35, .35))):
        x, z = T(px, 300); q = xoay(iso.tron_p(x, z, 1.6, n), x, z, xo); m[k] = [px, 300]
        q = [(x + (a - x) * g, z + (b - z) * g) for (a, b), g in zip(q, (1, .9, 1, .84, .97, 1, .88, 1, .93))]; c.lang([(x + (a - x) * .86, z + (b - z) * .86) for a, b in q], 0, cao * .34, DA, thu=1 / .86)      # vành lồi lõm, chân thót
        t = [(x + (a - x) * th * g + le[0], z + (b - z) * th * g + le[1]) for (a, b), g in zip(q, (.8, 1, .7, .95, .85, 1, .75, .9, 1))]
        for i in range(n):
            a, b, e, f = q[i-1], q[i], t[i], t[i-1]; nx, nz = b[1] - a[1], a[0] - b[0]; L = (nx * nx + nz * nz) ** .5; g = (nx - nz) / 1.4142 / L; c.mat([(a[0], cao * .34, a[1]), (b[0], cao * .34, b[1]), (e[0], cao, e[1]), (f[0], cao, f[1])], tuple(int(v * (.98 - .16 * g)) for v in DA), .1)
        c.mat([(a, cao, b) for a, b in t], tuple(int(v * 1.2) for v in DA), .5)
    c.ve("da", U, 0, 0, nen=LUC); moc["da"] = m
    # hazard: đầu cáp H02 (r 0,35, cao 0,8) và miệng ống H03 dài 1,4 u, loe về +x
    c = Canh3D(); U = 330; T = lambda px, py: iso.xz(px / U, -py / U / .7071); x, z = T(420, 640)
    c.lang(iso.tron_p(x, z, .35, 8), 0, .14, XAM2); c.lang(iso.tron_p(x, z, .15, 10), .14, .55, NV, uu=1)
    for i in range(3): a = 2.1 * i + .4; c.mat([(x + .13 * cos(a - .6), .5, z + .13 * sin(a - .6)), (x + .13 * cos(a + .6), .5, z + .13 * sin(a + .6)), (x + .34 * cos(a), .68, z + .34 * sin(a))], (70, 74, 116), 1.4 - i * .1)
    c.lang(iso.tron_p(x, z, .075, 8), .55, .86, (214, 224, 255), uu=2); moc["hazard"] = {"U": U, "cap": [420, 640]}
    x, z = T(1180, 640); moc["hazard"]["ong"] = [1180, 640]; c.lang(vat(hop(x - .1, z, 1, 1.1), .15), 0, .14, XAM2)
    for x0, x1, r0, r1, mau, uu in ((-.7, .4, .34, .34, XAM, 2), (-.62, -.46, .39, .39, XAM2, 2.6), (.2, .36, .39, .39, XAM2, 2.6), (.4, .7, .34, .5, TR, 2.4)):
        n = len(c.m); c.loa(x + x0, x + x1, .5, z, r0, r1, mau, uu=uu); q = c.m.pop(n)      # bỏ nắp tối của loa(), ống đóng kín đầu gần
        if x0 == -.7: c.m.append((q[0], XAM2, 2.7))
    c.ve("hazard", U, 0, 0, nen=LUC, net=0)
    (D / "khung/moc.json").write_text(json.dumps(moc, indent=1), "utf8")
