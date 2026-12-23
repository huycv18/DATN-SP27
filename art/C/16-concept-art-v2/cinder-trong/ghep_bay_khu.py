"""Tờ cả trạm Cinder, bảy khu đúng tọa độ, chỉ ghép bằng code. 2560x1440, S px mỗi u.
python -X utf8 ghep_bay_khu.py -> cinder-bay-khu.png"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import khung_c6_v2 as k
import khung_c1_v2 as k1
from khung_c6_v2 import C, ch
from ghep_c6_v2 import HO, MO, NAVY, TRANG, font
from ghep_c6_v3 import KHO, nen_phong
from ghep_c1_v2 import LAM, ch6, nen_c1, nen_c3, vat
import ghep_c2 as g2
import ghep_c57 as g5
from ghep_c57 import TIM, hop

S, CO, TROI = 28.5, (2560, 1440), g2.TROI
OX, OY = 1280 - 20 * .7071 * S, 1398 - .5 * S                                # điểm (0, 0, 0) của trạm trên tờ
RAN = (76, 72, 108)


def O(x, y, z=0): return OX + (x - y) * .7071 * S, OY - (x + y) * .5 * S - z * .7071 * S


def mat_na(*da):
    """Mặt nạ từ các đa giác tọa độ trạm, vẽ gấp 4 cho mịn mép."""
    q = Image.new("L", (CO[0] * 4, CO[1] * 4)); d = ImageDraw.Draw(q)
    for p in da: d.polygon([tuple(4 * v for v in O(*i)) for i in p], fill=255)
    return q.resize(CO, Image.LANCZOS)


def bao(a, b, c, e):
    """Đường bao một phòng x a tới c, y b tới e: tường xa cao 2,4 u, tường gần thấp."""
    return [(a - .5, b - .5), (c + .5, b - .5), (c + .5, b - .5, 2.4), (c + .5, e + .5, 2.4), (a - .5, e + .5, 2.4), (a - .5, e + .5)]


def dan(to, im, u, goc, m):
    """Dán ảnh phòng u px mỗi u, điểm goc (px trên ảnh) là gốc trạm (0, 0, 0)."""
    f = S / u; n = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS); lop = Image.new("RGB", CO, TROI); lop.paste(n, (round(OX - goc[0] * f), round(OY - goc[1] * f))); to.paste(lop, mask=m)


def dac(to, a, b, c, e):
    """Khu sập, đặc: khối cao bằng tường, mặt trên là mảng vỡ sẫm có gạch chéo. Không lối vào."""
    s = 4; lop = Image.new("RGB", (CO[0] * s, CO[1] * s), NAVY); d = ImageDraw.Draw(lop); q = lambda *p: tuple(s * v for v in O(*p)); z = 2.4; r = np.random.default_rng(int(a + b))
    X, Y = np.linspace(a, c, max(2, round((c - a) / 2.7) + 1)), np.linspace(b, e, 6)
    g = np.array([[(x + r.normal(0, .5) * (a < x < c), y + r.normal(0, .5) * (b < y < e)) for y in Y] for x in X])
    for i in range(len(X) - 1):
        for j in range(len(Y) - 1):
            o = np.array([g[i, j], g[i + 1, j], g[i + 1, j + 1], g[i, j + 1]]); o = o + (o.mean(0) - o) * .05; t = int(r.integers(-7, 8)); d.polygon([q(*v, z) for v in o], fill=tuple(v + t for v in RAN))
            for h in np.arange(.12, 1, .13):                                      # gạch chéo theo từng mảng
                d.line([q(*(o[0] + (o[1] - o[0]) * h), z), q(*(o[3] + (o[2] - o[3]) * h), z)] if (i + j) % 2 else [q(*(o[0] + (o[3] - o[0]) * h), z), q(*(o[1] + (o[2] - o[1]) * h), z)], fill=tuple(v + t - 14 for v in RAN), width=5)
    for m, w in (((98, 92, 130), 15), (NAVY, 5)): d.line([q(*p, z) for p in ((a, b), (c, b), (c, e), (a, e), (a, b))], fill=m, width=w)
    for p, m in (((a, b, a, e), (47, 47, 86)), ((a, b, c, b), (40, 40, 76))): d.polygon([q(p[0], p[1], 0), q(p[2], p[3], 0), q(p[2], p[3], z), q(p[0], p[1], z)], fill=m, outline=NAVY)
    to.paste(lop.resize(CO, Image.LANCZOS), mask=mat_na([(a, b), (c, b), (c, b, z), (c, e, z), (a, e, z), (a, e)]))


def beacon(to, x, y):
    b = vat("gp_recall_beacon", cao=round(1.5 * S)); u, v = O(x, y)
    for rx, ry, mau, dam, mo, cz in ((1.4, .8, (60, 215, 215), 90, 13, 0), (.6, .55, (90, 235, 235), 110, 7, .8), (.55, .3, (18, 16, 40), 150, 2, 0)):
        m = Image.new("L", CO); ImageDraw.Draw(m).ellipse((u - rx * S, v - (cz + ry) * S, u + rx * S, v - (cz - ry) * S), fill=dam); to.paste(mau, mask=m.filter(ImageFilter.GaussianBlur(mo)))
    to.paste(b, (round(u - b.width / 2), round(v + .22 * S - b.height)), b)


def tram():
    to = Image.new("RGB", CO, TROI); r = np.random.default_rng(3); d = ImageDraw.Draw(to)
    for x, y, c in zip(r.integers(0, CO[0], 130), r.integers(130, CO[1], 130), r.integers(110, 210, 130)): d.point((int(x), int(y)), fill=(int(c),) * 3)
    dac(to, 0, 12, 8, 24); dac(to, 40, 12, 56, 24); dac(to, 24, 12, 26, 24)
    k.U, k.OX, k.OY = k1.U1, 960 + 2 * .7071 * k1.U1, 1006
    dan(to, nen_c1(C / "gen/c1-v2-a-1.png"), k1.U1, ch(0, 0), mat_na(bao(0, 0, 8, 12)))
    p = g2.trong_c2(); canh = Image.new("RGB", g2.CO, TROI); canh.paste(p, mask=p.getchannel("A")); g2.vat_the(canh, False)
    dan(to, canh, g2.U, g2.P(0, 0), mat_na(bao(8, 0, 40, 12)))
    dan(to, nen_c3(C / "gen/c3-v2-a-1.png", 3), 60, ch6(-8, -12), mat_na(bao(8, 12, 24, 24)))
    s = g5.phong_c5(False); dan(to, s.im, g5.U, s.p(0, 0), mat_na(bao(26, 12, 40, 24), *(h for h in g5.THEM["c5"] if h[0][1] >= 10.7 or h[0][0] < 26)))
    c6 = nen_phong(); dan(to, c6, 60, ch6(-40, 0), mat_na(bao(40, 0, 56, 12), *C6))
    to.paste(Image.merge("RGB", [c.point(lambda v, h=h: round(v * h)) for c, h in zip(to.split(), (.42, .44, .64))]), mask=mat_na(*D2))      # D2 là cửa thép sẫm như ở tờ C2
    s = g5.phong_c7(False); dan(to, s.im, g5.U, s.p(0, 0), mat_na(bao(56, 0, 64, 24), *g5.THEM["c7"][1:]))
    h = vat("ic_slv112_kho_gia_co", rong=round(1.7 * S)); u, v = O(40 + KHO[0], KHO[1]); to.paste(h, (round(u - h.width / 2), round(v - h.height * .56)), h); beacon(to, 34, 4); return to      # kho đứng trước tường thấp của C7


C6 = [hop(39.3, .6, 40, 2.6, 1.1), hop(39.3, 9.4, 40, 11.4, 1.1), hop(39.3, 2.6, 40, 3, 1.5), hop(39.3, 9, 40, 9.4, 1.5)]
D2 = [hop(39.37, .6, 39.5, 2.6, 1.1), hop(39.37, 9.4, 39.5, 11.4, 1.1), hop(39.3, 2.6, 40.1, 3, 1.5), hop(39.3, 9, 40.1, 9.4, 1.5)]

# mã, tên, dòng phụ, khu, chỗ nhãn, điểm chỉ
PH = (("C1", "Cửa khí hỏng", "8 x 12 u, Beacon B1", 1, (60, 1288), (.9, 3, 0)), ("C2", "Hành lang trục", "32 x 12 u, Beacon B3", 1, (1500, 1010), (24, 1.2, 0)),
      ("C3", "Khoang ngủ đông trái", "16 x 12 u, buồng của Ingrid", 1, (240, 700), (10.5, 22.6, 0)), ("C5", "Khoang ngủ đông phải", "14 x 12 u, buồng của Linh", 2, (560, 450), (28.5, 23, 0)),
      ("C6", "Khoang máy", "16 x 12 u, Scrapmaw", 3, (1960, 820), (46, 1.5, 0)), ("C7", "Khoang lái", "8 x 24 u, Beacon B2", 3, (2190, 200), (62.5, 8.5, 0)))
KHU = {1: ("Khu Ingrid", "C1, C2, C3. Mở từ C1.2", LAM), 2: ("Khu Linh", "C5. Sau C1.5, cắm Bộ kích nguồn để mở D1", HO), 3: ("Khu Scrapmaw", "C6 từ C1.8 qua D2, C7 sau khi hạ Scrapmaw", TIM)}
CUA = (("D1", (30, 10.9)), ("D2", (38.6, 6)), ("C4 vách sập", (22.4, 17.2)), ("C6 sang C7", (53, 10)), ("Khung cửa C2 sang C3", (11.8, 10.2)))


def so(d, x, y, n):
    d.ellipse((x - 19, y - 19, x + 19, y + 19), fill=KHU[n][2]); d.text((x, y - 1), str(n), font=font(24), fill=NAVY, anchor="mm")


def nhan_lon(d, x, y, ten, phu, diem, mau, n=0):
    f1, f2 = font(26), font(22, False); l = 58 if n else 16; w = max(d.textlength(ten, font=f1), d.textlength(phu, font=f2)) + l + 18; X, Y = diem
    a = (x + w if X > x + w else x if X < x else X, y + 40 if not x <= X <= x + w else (y if Y < y else y + 80))
    d.line((*a, X, Y), fill=mau, width=3); d.ellipse((X - 7, Y - 7, X + 7, Y + 7), fill=mau, outline=NAVY, width=2); d.rounded_rectangle((x, y, x + w, y + 80), 10, fill=NAVY, outline=mau, width=3)
    if n: so(d, x + 32, y + 40, n)
    d.text((x + l, y + 6), ten, font=f1, fill=TRANG); d.text((x + l, y + 42), phu, font=f2, fill=MO)


def chu(to):
    d = ImageDraw.Draw(to); d.text((44, 26), "Station Cinder, cả trạm", font=font(44), fill=TRANG); d.text((44, 90), "64 x 24 u, bảy khu và hai khối sập. Tờ bố cục: cửa nào cũng vẽ lúc đã mở, không phải một thời điểm trong game", font=font(23, False), fill=MO)
    d.text((2516, 40), "Ảnh AI, concept, GDM duyệt 2026-12-24", font=font(23, False), fill=MO, anchor="ra")
    for ma, ten, phu, n, (x, y), p in PH: nhan_lon(d, x, y, f"{ma}. {ten}", phu, O(*p), KHU[n][2], n)
    nhan_lon(d, 60, 980, "Khối sập tây", "8 x 12 u, đặc, không vào được", O(3, 19, 2.4), MO); nhan_lon(d, 960, 230, "Khối sập đông", "16 x 12 u, đặc, không vào được", O(47, 22, 2.4), MO)
    for t, p in CUA:
        u, v = O(*p); f = font(20); w = d.textlength(t, font=f) / 2 + 10; d.rounded_rectangle((u - w, v - 16, u + w, v + 16), 7, fill=NAVY, outline=TRANG, width=2); d.text((u, v - 1), t, font=f, fill=TRANG, anchor="mm")
    d.text((1860, 1140), "Thứ tự ba khu mở ra theo truyện", font=font(26), fill=TRANG)
    for n, (a, b, _) in KHU.items(): so(d, 1880, 1140 + 62 * n + 8, n); d.text((1914, 1140 + 62 * n - 14), a, font=font(24), fill=TRANG); d.text((1914, 1140 + 62 * n + 16), b, font=font(21, False), fill=MO)
    x, y = 1862, 1396; d.line((x, y, x + 5 * S, y), fill=TRANG, width=3)
    for i in (0, 5): d.line((x + i * S, y - 8, x + i * S, y + 8), fill=TRANG, width=3)
    d.text((x + 5 * S + 14, y), "5 u theo chiều ngang màn hình", font=font(21, False), fill=MO, anchor="lm")


if __name__ == "__main__":
    to = tram(); chu(to); to.save(sys.argv[1] if len(sys.argv) > 1 else C / "cinder-bay-khu.png")
