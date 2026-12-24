"""Khu của vành đai ngoài (ART-46). Đọc bảng ../khung-map/README.md, dựng thân tàu bằng xac.py, đặt đá, vật và hazard đúng tọa độ.
python -X utf8 bai.py [mep hazard gan giua xa tong], bỏ trống là tất cả."""
import re, sys
import numpy as np
from math import cos, sin, pi
from PIL import Image, ImageChops, ImageDraw, ImageFilter
import ghep as G
import cache, vien, xac
from ghep import X1, X2, Y0, Y1, GAN, GIUA, D, V2, R, F, May, TROI, MUC, KIT, chu, khung_o, diu, sat, nguoi, vong, hinh, troi, xoay, hop, CAM, HONG

# ---------------------------------------------------------------- bảng tọa độ
so = lambda t: float(t.replace(",", "."))
def bang(muc):
    """Các hàng của một mục trong README khung-map: loai, vat, x, y, và w d do h (xác), r h (đá), doan (hazard)."""
    s = (V2 / "khung-map/README.md").read_text("utf8"); s = s[s.index(f"## {muc}"):]; s = s[:s.find("\n## ", 5)]; ra = []
    for d in s.splitlines():
        o = [c.strip() for c in d.strip("|").split("|")]
        if len(o) != 7 or not re.match(r"-?\d", o[2]): continue
        v = {"loai": o[0], "vat": o[1], "x": so(o[2]), "y": so(o[3]), "px": (so(o[4]), so(o[5]))}; g = o[6]
        if m := re.match(r"([\d,]+) x ([\d,]+) u(?:, xoay (-?[\d,]+) độ)?, cao ([\d,]+) u", g): v |= dict(w=so(m[1]), d=so(m[2]), do=so(m[3] or "0"), h=so(m[4]))
        if m := re.match(r"tròn, bán kính ([\d,]+), cao ([\d,]+) u", g): v |= dict(r=so(m[1]), h=so(m[2]))
        if m := re.match(r"từ x (\S+) y (\S+) tới x (\S+) y (\S+)", g): v["doan"] = [so(q) for q in m.groups()]
        if m := re.match(r"(LM-\w+), x từ (\S+) đến (\S+),", g): v |= dict(ma=m[1], x0=so(m[2]), x1=so(m[3]))
        ra.append(v)
    return ra

# ---------------------------------------------------------------- vật đặt lên map, khối gần camera hơn thì che
class Khu(May):
    sau = s0 = None
    def dan(s, im, px, py):
        x, y = round(px), round(py); a, b, c, d = max(0, x), max(0, y), min(s.co[0], x + im.width), min(s.co[1], y + im.height)
        if a >= c or b >= d: return Image.new("RGBA", s.co)
        im = im.crop((a - x, b - y, c - x, d - y))
        if s.sau is not None and s.s0 is not None: im.putalpha(Image.fromarray((np.asarray(im.getchannel("A")) * (s.sau[b:d, a:c] >= s.s0)).astype("uint8")))
        s.to.alpha_composite(im, (a, b)); lop = Image.new("RGBA", s.co); lop.paste(im, (a, b)); return lop
SLV = {"101": ("ic_slv101_manh_vo_troi", .7), "102": ("ic_slv102_mach_quang", 1.5), "103": ("ic_slv103_tang_bang", 1.4), "104": ("ic_slv104_hom_vo", 1.0), "105": ("ic_slv105_tam_vo", 2.2)}
DA_ = ("da-a", "da-b", "da-c"); _slv = {}
def da(m, x, y, r, k=.62, xa=0):
    """xa: phần chìm vào nền trời, cho đá ngoài rìa."""
    def xl(i, U): a = i.getchannel("A"); o = Image.blend(diu(i, k=k).convert("RGB"), Image.new("RGB", i.size, TROI), xa).convert("RGBA"); o.putalpha(a); return xac.ve_da(o, U, xa)
    m.s0 = x + y - r * .6; m.cum(DA_[int(x * 3 + y * 7) % 3], x, y, xl, k=r / 1.6)
def slv(m, ma, x, y):
    t, c = SLV[ma]; im = _slv.setdefault(ma, sat(V2 / f"icon-vat-pham/{t}.png")); m.s0 = x + y - c * .3; hinh(m, im, x, y, dai=c, h=.1)

# ---------------------------------------------------------------- ba hazard. Màu: trắng, lam nhạt, bụi xám
def lop_fx(m): return Image.new("RGBA", m.co)
def tia(m, x0, y0, x1, y1, h=0, mat=5):
    """H02 gây hại: tia gãy khúc nằm trong dải 0,5 u giữa hai đầu cáp."""
    r = np.random.default_rng(mat); L = ((x1 - x0) ** 2 + (y1 - y0) ** 2) ** .5; n = max(5, round(L * 2.2)); nx, ny = -(y1 - y0) / L, (x1 - x0) / L
    q = [(x0 + (x1 - x0) * i / n + nx * e, y0 + (y1 - y0) * i / n + ny * e) for i, e in enumerate([0, *r.uniform(-.17, .17, n - 1), 0])]; p = [m.p(*c, h) for c in q]
    x0, y0, x1, y1 = (round(f(c[k] for c in p) + e * m.U) for f, k, e in ((min, 0, -1), (min, 1, -1), (max, 0, 1), (max, 1, 1))); K = 3; U = m.U * K; p = [((a - x0) * K, (b - y0) * K) for a, b in p]      # vẽ to 3 lần rồi thu cho nét mịn
    l = Image.new("RGBA", ((x1 - x0) * K, (y1 - y0) * K), (120, 176, 255, 0)); ImageDraw.Draw(l).line(p, fill=(120, 176, 255, 150), width=round(.34 * U), joint="curve"); l = l.filter(ImageFilter.GaussianBlur(.09 * U)); d = ImageDraw.Draw(l)
    d.line(p, fill=(150, 200, 255, 255), width=max(6, round(.12 * U)), joint="curve"); d.line(p, fill=(255, 255, 255, 255), width=max(3, round(.055 * U)), joint="curve")
    for i in range(2, n - 1, 3): a = p[i]; d.line([a, (a[0] + r.uniform(-.2, .2) * U, a[1] - r.uniform(.1, .3) * U)], fill=(205, 228, 255, 255), width=max(3, round(.04 * U)))
    l = l.resize((x1 - x0, y1 - y0), Image.LANCZOS); t = Image.new("RGBA", m.co, (0, 0, 0, 0)); t.paste(l, (x0, y0)); m.to.alpha_composite(t)
def lua(m, x, y, h=0, mat=1):
    """H02 báo trước: tia lửa nhỏ ở đầu cáp."""
    r = np.random.default_rng(mat); X, Y = m.p(x, y, h); U = m.U; G.quang(m, X, Y, .4 * U, (150, 200, 255), 130); d = ImageDraw.Draw(m.to)
    for g in np.linspace(0, 2 * pi, 8)[:-1]: a, b = r.uniform(.1, .16) * U, r.uniform(.24, .42) * U; g += r.uniform(-.3, .3); d.line((X + a * cos(g), Y + a * sin(g), X + b * cos(g), Y + b * sin(g)), fill=(236, 244, 255), width=max(1, round(.035 * U)))
def vet(m, x0, y0, x1, y1, rong, mau, dam, n, mat=2, h=.1, nhoe=.05):
    """Vệt dài song song từ (x0, y0) tới (x1, y1), đậm ở gốc và ở giữa, nhọn dần về hướng thổi. Dùng cho luồng H03, hơi rỉ và bụi H01."""
    r = np.random.default_rng(mat); L = ((x1 - x0) ** 2 + (y1 - y0) ** 2) ** .5; ux, uy = (x1 - x0) / L, (y1 - y0) / L; l = lop_fx(m); d = ImageDraw.Draw(l)
    q = lambda s, t: m.p(x0 + ux * s - uy * t, y0 + uy * s + ux * t, h)
    for _ in range(n):
        t = np.clip(r.normal(0, .23), -.47, .47) * rong; s = r.uniform(0, .72) * L; e = min(L, s + r.uniform(.16, .4) * L); w = r.uniform(.05, .13) * rong / 3 * 2.2; a = dam * (1 - .75 * abs(t) / rong * 2) * (1 - .55 * s / L)
        t0 = t * min(1, .3 + 2.2 * s / L); t1 = t * min(1, .3 + 2.2 * e / L); g = (s + (e - s) * .25); tg = t0 + (t1 - t0) * .25
        d.polygon([q(s, t0), q(g, tg - w / 2), q(e, t1), q(g, tg + w / 2)], fill=mau + (int(a),))
    m.to.alpha_composite(l.filter(ImageFilter.GaussianBlur(nhoe * m.U)))
KHI, BUI = (232, 240, 255), (176, 178, 198)
def nen_khi(m, x0, y0, x1, y1, rong, dam=34):
    L = ((x1 - x0) ** 2 + (y1 - y0) ** 2) ** .5; ux, uy = (x1 - x0) / L * L, (y1 - y0); nx, ny = -(y1 - y0) / L * rong / 2, (x1 - x0) / L * rong / 2; l = lop_fx(m)
    for i in range(12): a, b = i / 12, (i + 1) / 12; ImageDraw.Draw(l).polygon([m.p(x0 + (x1 - x0) * s + nx * e, y0 + (y1 - y0) * s + ny * e, .05) for s, e in ((a, -1), (b, -1), (b, 1), (a, 1))], fill=KHI + (int(dam * (1 - .75 * a)),))
    m.to.alpha_composite(l)
def h01(m, x, y, dx=1, dy=0, bui=True):
    if bui: vet(m, x + dx * 4.6, y + dy * 4.6, x + dx * .9, y + dy * .9, 2, BUI, 170, 26, h=.3)
    m.s0 = x + y - .7; m.cum("manh-troi", x, y, lambda i, U: diu(i, k=.92), h=.0)
CAO_LOI = .62      # lõi đồng cao 0,62 u trên chân đế: hạ chân xuống để tia nằm đúng tầm bay
def cap(m, x, y): m.s0 = None; m.cum("cap", x, y, lambda i, U: diu(i, k=.92), h=-CAO_LOI)
def h02(m, x0, y0, x1, y1, tt=2):
    for x, y in sorted(((x0, y0), (x1, y1)), key=lambda q: -sum(q)): cap(m, x, y)
    if tt == 2: tia(m, x0, y0, x1, y1)
    if tt: lua(m, x0, y0, mat=1); lua(m, x1, y1, mat=2)
def h03(m, x0, y0, x1, y1, tt=2, h=0):
    """Luồng 12 x 3 u từ (x0, y0). Miệng ống nằm ngay trước gốc luồng, quay theo +x hoặc +y (lật ngang)."""
    L = ((x1 - x0) ** 2 + (y1 - y0) ** 2) ** .5; ux, uy = (x1 - x0) / L, (y1 - y0) / L; m.s0 = None
    if tt == 2: nen_khi(m, x0, y0, x1, y1, 3); vet(m, x0, y0, x1, y1, 3, KHI, 215, 64, nhoe=.03)
    if tt == 1: vet(m, x0, y0, x0 + ux * 2, y0 + uy * 2, 1.1, KHI, 150, 16, h=h + .3, nhoe=.1)
    if ux < 0: G.hinh(m, _slv.setdefault("ong lùi", diu(Image.open(D / "kit/ong.png").convert("RGBA").rotate(180), k=.85)), x0 + .7, y0, dai=Image.open(D / "kit/ong.png").width / G.KIT["ong"]["U"], h=h + .5); return      # shortcut: hướng -x xoay tạm hình +x, chỉ dùng ở tờ map nhỏ, cần cỡ thật thì vẽ riêng
    m.cum("ong" if ux >= uy else "ong-y", x0 - .7 * ux, y0 - .7 * uy, lambda i, U: diu(i, k=.85), h=h)      # shortcut: chưa có hướng -y và hướng chéo

def dut(m, p, mau=(220, 226, 246), kin=True):
    """Đường đứt đo vùng gây hại."""
    d = ImageDraw.Draw(m.to); q = [m.p(*c) for c in p] + ([m.p(*p[0])] if kin else [])
    for a, b in zip(q, q[1:]):
        L = max(1, ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2) ** .5); n = max(1, int(L // 9))
        for i in range(0, n, 2): d.line((a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, a[0] + (b[0] - a[0]) * (i + 1) / n, a[1] + (b[1] - a[1]) * (i + 1) / n), fill=mau, width=2)
def nguoi_o(m, ng):
    for a, x, y in ng: vong(m, x, y, CAM if a == "viet" else HONG); m.s0 = None; hinh(m, nguoi(a), x, y, cao=1 if a == "viet" else .8, h=.05, chan=True)

# ---------------------------------------------------------------- tờ ba hazard
def nhan(to, x, y, t, n=20, b=True, mau="#F3EFE6", neo="la"): chu(ImageDraw.Draw(to), x, y, t, n, b, mau, neo)
def ba_hazard():
    to = Image.new("RGB", (1920, 1080), TROI); U = 34; G.dau(to, "Ba hazard của vành đai ngoài", "Chín ô ở 34 px mỗi u. Dải dưới ở 108 px mỗi u, đúng cỡ trong game. Nét đứt là vùng gây hại, trong game không vẽ.")
    w = 606; hang = (("H01", "Mảnh trôi", 185), ("H02", "Cáp chập", 185), ("H03", "Ống xì", 285)); Y = 134
    ghi = {("H01", 0): "Chưa vào màn, lối bay trống", ("H01", 1): "Bụi 1,5 giây, mũi tên mép màn 1 giây", ("H01", 2): "Tròn r 1 u, trôi 2 u/s",
           ("H02", 0): "Tắt, bay qua được", ("H02", 1): "Tia lửa ở hai đầu cáp, 1 giây", ("H02", 2): "Dải rộng 0,5 u, dài 4 đến 8 u, phóng 1,5 giây",
           ("H03", 0): "Nghỉ 3 giây", ("H03", 1): "Hơi rỉ ở miệng ống, 1 giây", ("H03", 2): "Luồng 12 x 3 u, đẩy theo chiều vệt nhọn, 3 giây"}
    for i, t in enumerate(("Nghỉ", "Báo trước", "Gây hại")): nhan(to, 40 + i * (w + 14) + w / 2, 102, t, 20, neo="ma")
    for r, (ma, ten, h) in enumerate(hang):
        for c in range(3):
            o = Khu(U, (0, 0), (w / 2 + 40, h / 2 + 10), (w, h)); troi(o, 3 * r + c + 2)
            if ma == "H01":
                if c == 1:
                    vet(o, 1.4, 0, -2.9, 0, 2, BUI, 190, 34, h=.3); X, Y0 = o.p(-3.5, 0); d = ImageDraw.Draw(o.to); g, ux, uy = 22, .816, -.577
                    d.polygon([(X + ux * g, Y0 + uy * g), (X - ux * 10 - uy * 10, Y0 - uy * 10 + ux * 10), (X - ux * 3, Y0 - uy * 3), (X - ux * 10 + uy * 10, Y0 - uy * 10 - ux * 10)], fill="#EAF2FF")
                if c == 2: h01(o, -1.6, 0); [dut(o, [(-1.6 + 1.06 * cos(k * pi / 12 + e), 1.06 * sin(k * pi / 12 + e)) for e in (0, .15)], kin=False) for k in range(24)]
                nguoi_o(o, [("viet", 2.2, -2.6)])
            if ma == "H02":
                h02(o, -2.6, 0, 3, 0, c); nguoi_o(o, [("viet", .8, -3)])
                if c == 2: dut(o, [(-2.6, -.25), (3, -.25), (3, .25), (-2.6, .25)])
            if ma == "H03":
                h03(o, -5.4, 0, 6.6, 0, c, -.5); nguoi_o(o, [("viet", .6, -3.6)])
                if c == 2: dut(o, [(-5.4, -1.5), (6.6, -1.5), (6.6, 1.5), (-5.4, 1.5)])
            if c == 0: nhan(o.to, 14, 8, f"{ma} {ten}", 19)
            nhan(o.to, 14, 36 if c == 0 else 10, ghi[ma, c], 16, False, "#DCD9F2"); X = 40 + c * (w + 14); to.paste(o.to.convert("RGB"), (X, Y)); ImageDraw.Draw(to).rectangle((X - 1, Y - 1, X + w, Y + h), outline="#4A4F7C")
        Y += h + 10
    # dải cỡ thật
    o = Khu(108, (0, 0), (0, 0), (1846, 250)); troi(o, 4); q = lambda X, Y: ((X - o.x0) / (108 * R) / 2 + (o.y0 - Y) / 108, (o.y0 - Y) / 108 - (X - o.x0) / (108 * R) / 2)
    h01(o, *q(430, 118), bui=False); cap(o, *q(740, 130)); lua(o, *q(740, 130)); x, y = q(1050, 96); h03(o, x, y, x + 12, y, 1, -.5); x, y = q(1310, 130); h02(o, x, y, x + 2.83, y - 2.83, 2); nguoi_o(o, [("viet", *q(150, 160))])
    for X, t in ((150, "Việt, 1 u"), (430, "Mảnh trôi, 2 u"), (740, "Đầu cáp, 0,8 u"), (1020, "Miệng ống, 1,4 u"), (1526, "Tia điện dài 4 u")): nhan(o.to, X, 224, t, 16, False, "#DCD9F2", "ma")
    to.paste(o.to.convert("RGB"), (40, Y)); ImageDraw.Draw(to).rectangle((39, Y - 1, 40 + 1846, Y + 250), outline="#E8E6E1", width=2); to.save(D / "ba-hazard.png")

# ---------------------------------------------------------------- khu
def khu_cua(x): return int(x >= GAN) + int(x >= GIUA)      # 0 Gần, 1 Giữa, 2 Xa
def ria(v, mat, bo=None, day=.5, khe=(10, 26), xa=9):
    """Mảnh vỡ ngoài viền v (vien.Vien), chạy dọc mọi cạnh, kể cả góc lõm, ngách và vòng lỗ: từng cụm ngắn cách nhau khe u, thưa và chìm dần tới xa u.
    Chỗ hẹp quá, mảnh không nằm gọn ngoài vùng chơi được thì bỏ. day: số mảnh mỗi u trong cụm. bo(x, y): đoạn viền không rải. Trả (khối, đá), đá là (x, y, r, cách viền)."""
    r = np.random.default_rng(mat); hop_, da_ = [], []
    for canh_ in v.di_doc():
        moc = np.cumsum([0] + [c[3] for c in canh_]); s0 = r.uniform(4, 14)
        while s0 < moc[-1] - 4:
            dai = r.uniform(7, 17)
            for _ in range(round(dai * day)):
                q = r.uniform(s0, min(moc[-1], s0 + dai)); (ax, ay), u, n, _ = canh_[min(len(canh_) - 1, int(np.searchsorted(moc, q, "right")) - 1)]; q -= moc[min(len(canh_) - 1, int(np.searchsorted(moc, q, "right")) - 1)]; x, y = ax + u[0] * q, ay + u[1] * q
                la_vo = r.random() > (.5, .2, .9)[khu_cua(x)]; t = min(xa, r.exponential(2) + .9); w, d, h, c, g = r.uniform(1.6, 4.2), r.uniform(.8, 1.9), r.uniform(.6, 1.5), r.uniform(.45, 1.3), float(np.degrees(np.arctan2(u[1], u[0]))) + r.uniform(-32, 32)
                if bo and bo(x, y): continue
                while t <= xa + 3:      # đẩy dần ra xa tới khi cả mảnh nằm ngoài vùng chơi, đo tới mọi cạnh nên góc lõm cũng đúng
                    X, Y = x + n[0] * t, y + n[1] * t; ho = v.cach(*vien.bien(xac.xoay([(-w / 2, -d / 2), (w / 2, -d / 2), (w / 2, d / 2), (-w / 2, d / 2)], X, Y, g)).T).min() if la_vo else v.cach([X], [Y])[0] - c
                    if ho >= .1: break
                    t += max(.1, .1 - ho)
                else: continue
                if la_vo: hop_.append(dict(x=X, y=Y, w=w, d=d, do=g, h=h))
                else: da_.append((X, Y, c, float(ho + c)))
            s0 += dai + r.uniform(*khe)
    return hop_, da_
def mo_ngoai(v, xa=9):
    """Phần màu giữ lại theo khoảng cách ra ngoài viền: trong vùng chơi đủ màu, ra xa thì chìm vào nền trời."""
    return lambda x, y: np.clip(1 - np.maximum(0, v.cach_nhanh(x, y) - .8) / xa, .12, 1)
def nen_xa(mat=21):
    """Nền L3 theo khu (do-sau-thi-giac.md mục 5), vẽ rất mờ dưới lớp chơi: Gần gần như trống, Giữa là bóng thân tàu dài, Xa là đá trôi thành cụm. Phủ thưa hơn số trong GDD để giữ nền trống."""
    r = np.random.default_rng(mat); tau, da_ = [], []; v = _nho["vien"]
    def cho(x0, x1, n, cach):
        q = []
        for _ in range(4000):
            c = r.uniform(x0, x1), r.uniform(v.y0 + 12, v.y1 - 12)
            if len(q) < n and v.cach([c[0]], [c[1]])[0] < 0 and all(abs(c[0] - a) + abs(c[1] - b) > cach for a, b in q): q.append(c)
        return q
    for x, y in cho(12, GAN - 12, 3, 60): tau.append(dict(x=x, y=y, w=r.uniform(3, 5), d=r.uniform(1.6, 2.4), do=r.uniform(-30, 30), h=1.2, ria=1))
    for x, y in cho(GAN + 24, GIUA - 24, 9, 62): tau += [dict(x=x, y=y, w=r.uniform(26, 40), d=r.uniform(4.5, 7), do=0, h=2.4)]
    for x, y in cho(GIUA + 14, X1 - 14, 20, 36):
        for _ in range(r.integers(5, 10)): a, b = r.normal(0, 7), r.normal(0, 5); da_.append((x + a, y + b, 1.2 + 3.6 * r.random() ** 2))
    return tau, da_

KHUC = ("01-khu-gan", "02-khu-giua", "03-khu-xa")
_nho = {}
def gon_cum(than, ds):
    """Thân của cụm mốc sáng hơn 10% và gãy khỏi hàng xóm ở ranh cụm, để thân tàu dài đọc ra một con tàu riêng."""
    ma = tuple(c["ma"] for c in ds if c["loai"] == "Cụm mốc"); return [v | {"noi": 1.1} if v["vat"].startswith(ma) else v for v in than]
def the_gioi():
    """Dữ liệu cả map và hình thân tàu, dựng một lần để mọi tờ và ô cỡ thật cùng một hình."""
    if not _nho:
        ds = [v for t in KHUC for v in bang(t)]; than = [v for v in ds if v["loai"] == "Vật cản, xác" and not v["vat"].startswith(("AN-", "LM-AIRLOCK"))]
        v = _nho["vien"] = vien.Vien([(0, Y0), (X1, Y0), (X1, Y1), (0, Y1)])      # map có viền riêng thì chỉ thay dòng này
        n, dn = ria(v, 11, bo=lambda x, y: x < .1 or x > X1 - .1); tau, da_ = nen_xa()      # bỏ mép Recovery Corridor và Rạn vụn
        _nho.update(ds=ds, than=than, hinh=xac.dung(gon_cum(than, ds) + [v | {"ria": 1} for v in n]), da=dn, khoi_ria=n, tau=[t for t in xac.dung(tau) if t["loai"] != "moc"], da_xa=da_)
    return _nho
def bai_da(m, v):
    """Đống đá chữ nhật của khung-map: đá to nhỏ r 1,1 tới 2 u, lệch hàng, không viên nào lọt ra ngoài chân."""
    g = np.random.default_rng(int(v["x"] * 10)); w, d = v["w"], v["d"]; o = []
    a, b = (np.linspace(-1, 1, max(1, 1 + round((e - 2.6) / 2.1))) for e in (w, d))
    for q in b:
        for p in a:
            r = min(g.uniform(1.1, 2), w / 2, d / 2); lech = g.uniform(-.55, .55, 2) * (abs(p) < 1, abs(q) < 1); o.append((np.clip(v["x"] + p * (w / 2 - r) + lech[0], v["x"] - w / 2 + r, v["x"] + w / 2 - r), np.clip(v["y"] + q * (d / 2 - r) + lech[1], v["y"] - d / 2 + r, v["y"] + d / 2 - r), r))
    for x, y, r in sorted(o, key=lambda t: -t[0] - t[1]): da(m, x, y, r)
def mo_hinh(m, ten, x, y, cao, mau=None):
    if mau: G.quang(m, *m.p(x, y, cao * .8), 1.5 * m.U, mau, 90)
    m.s0 = x + y - .4; hinh(m, _slv.setdefault(ten, sat(V2 / f"icon-vat-pham/{ten}.png")), x, y, cao=cao, h=-.05, chan=True)
def canh(m, x0, x1, ember=True, dut=True, gon=False):
    """Dựng cảnh cho x từ x0 tới x1. Khu bên cạnh chìm dần trong 8 u, rìa bắc và nam chìm dần trong 9 u. gon: tờ nhỏ, bỏ vật khai thác, Beacon và bình Oxy vẽ gấp đôi."""
    g = the_gioi(); ember = ember and x0 == 0; to = 2 if gon else 1
    if ember: G.canh_ember(m, nho=not gon)
    else: troi(m)
    ben = lambda x: (np.clip(1 - (x0 - x) / 8, 0, 1) if x0 else 1) * (np.clip(1 - (x - x1) / 8, 0, 1) if x1 < X1 else 1)
    nen = m.to; m.to = Image.new("RGBA", m.co)      # nền L3 vẽ ra lớp riêng rồi hạ mờ
    for x, y, r in g["da_xa"]:
        if x0 <= x <= x1: da(m, x, y, r, .55)
    m.s0 = None; m.to.alpha_composite(xac.ve(m, g["tau"], lambda x, y: ben(x), dut=False)[0]); m.to = m.to.filter(ImageFilter.GaussianBlur(3 * m.U / 108)); a = np.array(m.to); a[..., 3] = (a[..., 3] * .28).astype("uint8"); m.to = nen; m.to.alpha_composite(Image.fromarray(a))
    if x1 >= X1: G.ran_vun(m, Y0, Y1)
    ngoai = mo_ngoai(g["vien"]); mo = lambda x, y: ngoai(x, y) * ben(x)
    im, s = xac.ve(m, [t for t in g["hinh"] if not gon or t["loai"] != "moc" or t["sang"] > 1], mo, dut=dut)      # tờ nhỏ: chỉ cụm mốc còn nắp hầm và bệ
    m.s0 = None; m.to.alpha_composite(im); m.sau = s; viec = []
    for x, y, r, t in g["da"]:
        if x0 - 2 < x < x1 + (8 if x1 >= X1 else 2): da(m, x, y, r, .55, min(.8, t / 9))
    for v in g["ds"]:
        l, x, y = v["loai"], v["x"], v["y"]
        if not x0 <= x <= x1: continue
        o_ember = x < 40 and 24 <= y <= 48      # AN-EMBER do canh_ember vẽ
        if l == "Vật cản, đá" and not o_ember: viec.append((x + y, bai_da if "w" in v else lambda m, v: da(m, v["x"], v["y"], v["r"]), v))
        if l == "Vật khai thác" and not gon and not (o_ember and ember): viec.append((x + y, lambda m, v: slv(m, v["vat"][4:7], v["x"], v["y"]), v))
        if l == "Bình nạp": viec.append((x + y, lambda m, v: (setattr(m, "s0", v["x"] + v["y"] - .4), cache.dat(m, "con", v["x"], v["y"], k=to)), v))
        if l == "Beacon": viec.append((x + y, lambda m, v: mo_hinh(m, "gp_recall_beacon", v["x"], v["y"], 2 * to, (90, 220, 235)), v))
    if x0 < 120 and x1 > 80:
        def tram(m, v): m.s0 = None; G.canh_cinder(m, nen=False)
        viec.append((160, tram, None))
    for _, f, v in sorted(viec, key=lambda q: -q[0]): f(m, v)
    for v in g["ds"]:
        if v["loai"] != "Hazard" or not x0 <= v["x"] <= x1: continue
        a, k = v["doan"], v["vat"][:3]
        if k == "H01": h01(m, v["x"], v["y"], float(np.sign(a[2] - a[0])))
        if k == "H02": h02(m, *a)
        if k == "H03":
            L = ((a[2] - a[0]) ** 2 + (a[3] - a[1]) ** 2) ** .5; x, y = a[0] - .7 * (a[2] - a[0]) / L, a[1] - .7 * (a[3] - a[1]) / L
            h03(m, *a, h=max([o["h"] for o in g["than"] if abs(o["x"] - x) < o["w"] / 2 and abs(o["y"] - y) < o["d"] / 2], default=0))      # ống đặt trên nóc khối dưới chân nó
    m.s0 = None

def mep():
    """Mẫu đầu gãy, nắp hầm, gân và bệ của bộ kit, dựng từ chính bộ vẽ thân tàu."""
    for ten, ds in (("mep-vo-a", [dict(x=0, y=0, w=8, d=3, do=0, h=2.4)]), ("mep-vo-b", [dict(x=0, y=0, w=12, d=2.4, do=0, h=1.6)]), ("than-be", [dict(x=0, y=0, w=14, d=6, do=0, h=2.4)])):
        m = Khu(64, (0, 0), (600, 450), (1200, 900)); im = xac.ve(m, xac.dung(ds))[0]; im.crop(im.getbbox()).save(D / f"kit/{ten}.png")


class Nhan:
    """Đặt nhãn cạnh vật, tự tránh vật và nhãn khác."""
    def __init__(s, to, vat, cam=()): s.d = ImageDraw.Draw(to); s.o = [(x - r, y - r, x + r, y + r) for x, y, r in vat] + list(cam)
    def dat(s, X, Y, t, n, r, mau="#DCD9F2"):
        w, h = s.d.textlength(t, font=F(n, True)), n * 1.25; tot = None
        for i, (dx, dy) in enumerate(((0, r + h / 2), (r + w / 2, 0), (0, -r - h / 2), (-r - w / 2, 0), (r * .7 + w / 2, r * .7 + h / 2), (-r * .7 - w / 2, r * .7 + h / 2), (r * .7 + w / 2, -r * .7 - h / 2), (-r * .7 - w / 2, -r * .7 - h / 2))):
            b = (X + dx - w / 2 - 4, Y + dy - h / 2, X + dx + w / 2 + 4, Y + dy + h / 2); de = sum(max(0, min(b[2], c[2]) - max(b[0], c[0])) * max(0, min(b[3], c[3]) - max(b[1], c[1])) for c in s.o)
            if tot is None or de < tot[0] - 1: tot = (de, i, b)
        b = tot[2]; s.o.append(b); chu(s.d, (b[0] + b[2]) / 2, (b[1] + b[3]) / 2, t, n, True, mau, "mm")

TEN_SLV = {"101": "Mảnh vỡ trôi", "102": "Mạch quặng sắt", "103": "Tảng băng trôi", "104": "Hòm kỹ thuật vỡ", "105": "Tấm vỏ lớn"}
def chu_giai(to, X, Y, co):
    """Chú giải nhỏ thay cho nhãn trên từng vật, chỉ ghi thứ có trên tờ (co). Y âm là canh đáy."""
    ds = [(t, 30 / SLV[k][1] * 1.8, lambda m, k=k: slv(m, k, 0, 0)) for k, t in TEN_SLV.items()]
    ds += [("Recall Beacon", 27, lambda m: mo_hinh(m, "gp_recall_beacon", -.7, -.7, 2)), ("Oxygen Cache", 44, lambda m: cache.dat(m, "con", -.35, -.35, False)), ("Mảnh trôi", 20, lambda m: h01(m, -.6, 0)), ("Cáp chập", 13, lambda m: h02(m, -2.6, 0, 2.6, 0)), ("Ống xì", 7.5, lambda m: h03(m, -5, 0, 7, 0))]
    d = ImageDraw.Draw(to); ds = [q for q in ds if any(q[0] in c for c in co)]; Y = Y if Y > 0 else 2160 + Y - 68 * len(ds)
    for i, (t, U, f) in enumerate(ds): m = Khu(U, (0, 0), (60, 32), (120, 64)); f(m); y = Y + i * 68; to.paste(m.to.convert("RGB"), (X, y)); chu(d, X + 140, y + 32, t, 32, False, "#DCD9F2", "lm")
CHUA = "Ảnh AI, concept, chưa duyệt"
def to_khu(tep, muc, ten, goc, x0, x1, U, giai, o_goc=None, o_cho=(2870, 1484), ng=(), moc=(), phu=""):
    gon = U < 10; m = Khu(U, goc, (1920, 1080), (3840, 2160)); ds = bang(muc); lech = max(max(abs(p - q) for p, q in zip(m.p(v["x"], v["y"]), v["px"])) for v in ds); print(f"{ten}: {len(ds)} hàng, điểm chân lệch bảng README tối đa {lech:.1f} px"); assert lech <= 1
    canh(m, x0, x1, dut=U > 10, gon=gon); to = m.to.convert("RGB"); d = ImageDraw.Draw(to); f = lambda X, Y, t, n, b=True, c="#F3EFE6", neo="la": chu(d, X, Y, t, n, b, c, neo)
    f(60, 44, ten, 62); f(60, 128, f"Tranh ở {str(U).replace('.', ',')} px mỗi u, cùng cỡ và cùng chỗ với khung {muc[:2]}. Trong game 108 px mỗi u.", 32, False, "#B9B6D6")
    for i, t in enumerate(phu.split("\n")): f(60, 172 + 44 * i, t, 32, False, "#B9B6D6")
    f(3780, 48, CHUA, 36, True, "#FFB98A", "ra")
    diem = [v for v in the_gioi()["ds"] if x0 <= v["x"] <= x1 and v["loai"] in ("Bình nạp", "Beacon", "Hazard") + (() if gon else ("Vật khai thác",))]; chu_giai(to, *giai, {v["vat"] for v in diem}); nh = Nhan(to, [(*m.p(v["x"], v["y"], .3), .8 * U) for v in diem], [(o_cho[0] - 5, o_cho[1] - 58, o_cho[0] + 945, o_cho[1] + 665)] if o_goc else ())
    for t, x, y in moc: nh.dat(*m.p(x, y), t, 44 if t.startswith("Khu ") else 36, 0, "#F3EFE6" if t.startswith("Khu ") else "#DCD9F2")
    if gon:
        for x in (GAN, GIUA): dut_(d, m.p(x, Y0 - 4), m.p(x, Y0 - 22))
    else:
        for v in diem:
            if v["loai"] in ("Beacon", "Bình nạp"): nh.dat(*m.p(v["x"], v["y"], .6), v["vat"], 32, 1.6 * U, "#BDF0F2")
    if o_goc:
        o = Khu(108, o_goc, (470, 330), (940, 660)); canh(o, x0, x1, False); nguoi_o(o, ng); X, Y = o_cho; d.rectangle((X - 5, Y - 58, X + 944, Y + 664), fill=G.GIAY); to.paste(o.to.convert("RGB"), (X, Y)); d.text((X + 14, Y - 52), "Cỡ thật trong game: 108 px mỗi u, Việt cao 1 u", font=F(32, True), fill=MUC)
    to.save(D / f"{tep}.png")
def dut_(d, a, b, n=9):
    """Vạch đứt ngắn đánh dấu ranh khu ở ngoài rìa."""
    for i in range(0, n, 2): d.line([tuple(p + (q - p) * k / n for p, q in zip(a, b)) for k in (i, i + 1)], fill="#B9B6D6", width=3)

MOI = "Một map ví dụ, mỗi chuyến ghép khác."
TO = {"gan": lambda: to_khu("khu-gan", KHUC[0], "Khu Gần, vành đai ngoài", (16, 64), 0, GAN, 14, (3330, 170), (24.5, 79), (80, 1440), [("viet", 27.5, 79), ("niamh", 26.8, 77)], (("Ember Mooring", 17.9, 25), ("Recovery Corridor", -14, 96), ("Tháp đôi", 40, 76)), MOI + " Chỉ Ember Mooring và Recovery Corridor đứng yên."),
      "giua": lambda: to_khu("khu-giua", KHUC[1], "Khu Giữa, vành đai ngoài", (183, 45), GAN, GIUA, 10, (60, -50), (186, 37.5), ng=[("viet", 188, 37), ("niamh", 187, 35.5)], moc=(("Lối vào Station Cinder", 102, 46), ("Thân tàu dài", 176, 35), ("Bãi tàu vỡ", 120, 106)), phu=MOI + " Chỉ lối vào Station Cinder đứng yên."),
      "xa": lambda: to_khu("khu-xa", KHUC[2], "Khu Xa, vành đai ngoài", (385, 45), GIUA, X1, 10, (60, -50), (450.3, -15.3), ng=[("viet", 453.8, -16.3), ("niamh", 452.6, -16.4)], moc=(("Rạn vụn", 502, 48), ("Vương miện đá", 440, -38), ("Kho lạnh", 400, 114)), phu=MOI + " Chỉ Rạn vụn đứng yên."),
      "tong": lambda: to_khu("tong-the-chuong-1", "04-tong-the-chuong-1", "Map chương 1, vành đai ngoài", (241, 48), 0, X1, 5.6, (3060, 1500), moc=(("Khu Gần", GAN / 2, Y0 - 30), ("Khu Giữa", (GAN + GIUA) / 2, Y0 - 30), ("Khu Xa", (GIUA + X1) / 2, Y0 - 30), ("Station Ember", -62, 62), ("Ember Mooring", 24, 24), ("Recovery Corridor", -36, 116), ("Lối vào Station Cinder", 102, 44), ("Rạn vụn", 512, 48), ("Tháp đôi", 40, 73), ("Thân tàu dài", 196, 27), ("Bãi tàu vỡ", 120, 105), ("Vương miện đá", 440, -40), ("Kho lạnh", 400, 113)),
                                 phu=MOI + " Đứng yên: Ember Mooring, Recovery Corridor, lối vào Station Cinder và Rạn vụn.\nRecall Beacon và Oxygen Cache vẽ to gấp đôi cho dễ thấy. Vật khai thác xem ở ba tờ khu.")}
if __name__ == "__main__":
    for k in sys.argv[1:] or ["mep", "hazard", *TO]: {"mep": mep, "hazard": ba_hazard, **TO}[k]()
