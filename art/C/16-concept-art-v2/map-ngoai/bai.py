"""Khu của vành đai ngoài (ART-46, ART-51). Tọa độ lấy từ map-dang-a.json qua dang.py, thân tàu dựng bằng xac.py, bờ đặc bằng bo.py.
python -X utf8 bai.py [mep hazard gan giua xa tong], bỏ trống là tất cả."""
import re, sys
import numpy as np
from math import cos, sin, pi
from PIL import Image, ImageChops, ImageDraw, ImageFilter
import ghep as G
import bo, cache, dang, xac
from chu_map import Chu
from ghep import D, V2, R, F, May, TROI, MUC, KIT, chu, khung_o, diu, sat, nguoi, vong, hinh, troi, xoay, hop, CAM, HONG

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
    if max(ux, uy) < .99:      # shortcut: ngoài +x và +y thì xoay tạm hình +x theo hướng trên màn, chỉ dùng ở tờ map nhỏ, cần cỡ thật thì vẽ riêng
        im = Image.open(D / "kit/ong.png").convert("RGBA"); g = np.degrees(np.arctan2(.5 * (ux + uy), R * (ux - uy)) - np.arctan2(.5, R)); G.hinh(m, diu(im.rotate(float(g), Image.BICUBIC, expand=True), k=.85), x0 - .7 * ux, y0 - .7 * uy, dai=1.5, h=h + .5); return
    m.cum("ong" if ux >= uy else "ong-y", x0 - .7 * ux, y0 - .7 * uy, lambda i, U: diu(i, k=.85), h=h)      # shortcut: chưa có hướng -y và hướng chéo

def dut(m, p, mau=(220, 226, 246), kin=True):
    """Đường đứt đo vùng gây hại."""
    d = ImageDraw.Draw(m.to); q = [m.p(*c) for c in p] + ([m.p(*p[0])] if kin else [])
    for a, b in zip(q, q[1:]):
        L = max(1, ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2) ** .5); n = max(1, int(L // 9))
        for i in range(0, n, 2): d.line((a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, a[0] + (b[0] - a[0]) * (i + 1) / n, a[1] + (b[1] - a[1]) * (i + 1) / n), fill=mau, width=2)
def nguoi_o(m, ng):
    for a, x, y in ng: vong(m, x, y, CAM if a == "viet" else HONG); m.s0 = None; hinh(m, nguoi(a), x, y, cao=1 if a == "viet" else .94, h=.05, chan=True)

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
_nho = {}
def the_gioi():
    """Khối dựng một lần để mọi tờ và ô cỡ thật cùng một hình. bo_dac và vien_mo không vẽ từng món, bo.py gộp thành mảng lớn."""
    if not _nho:
        noi = {"cum_moc": 1.1, "bo_lon": .6, "song_tau": 1.02}; than = [v | ({"noi": noi[v["nhom"]]} if v["nhom"] in noi else {}) | ({"lon": 3.2} if v["nhom"] == "song_tau" else {"mau": (.9, .94, 1.12)} if v["nhom"] == "bo_lon" else {}) for v in dang.VAT if "w" in v and v["nhom"] not in ("bo_dac", "ember", "cinder")]
        S = dang.SONG; cua = []
        for a, b, w, d in ((-50, 11, 7, 5), (-36, -13, 5, 7), (44, 13, 7, 5)): cua.append(dict(loai="moc", sang=1.02, vat=.3, ha=.16, p=xac.xoay([(S["x"] + x, S["y"] + y) for x, y in xac.bat_giac(a, b, w, d, 1.1)], 0, 0, 0), h=S["h"] + .45, day=S["h"]))
        for t in cua: t["p"] = [(S["x"] + x, S["y"] + y) for x, y in xac.xoay([(x - S["x"], y - S["y"]) for x, y in t["p"]], 0, 0, S["do"])]      # cửa sập xoay theo thân
        _nho.update(than=than, hinh=xac.dung(than) + cua, bo=xac.dung([{"noi": .8} | v | {"mau": (.9, .92, 1.12)} for v in bo.manh()[0]]), khoet=[(*xac.cat_hop(p, S), S["h"]) for p in [dang.LONG] + [xac.xoay([(a + k * x, b + k * y) for x, y in ((-1.5, -.4), (-.5, -1), (.7, -.8), (1.6, .1), (.8, .9), (-.7, .7))], S["x"], S["y"], S["do"]) for a, b, k in ((-28, 14, 1.7), (-46, -4, 1.2), (36, -13, 1.9), (53, 4, 1.4))]])      # lòng ngách 4 và vài lỗ thủng nhỏ
    return _nho
def mo_hinh(m, ten, x, y, cao, mau=None):
    if mau: G.quang(m, *m.p(x, y, cao * .8), 1.5 * m.U, mau, 90)
    m.s0 = x + y - .4; hinh(m, _slv.setdefault(ten, sat(V2 / f"icon-vat-pham/{ten}.png")), x, y, cao=cao, h=-.05, chan=True)
HP, NHAT = (240, 172, 84), (206, 214, 255)      # hổ phách của đèn xác tàu, trắng lam của tia chập và ánh rò
def den(m, x, y, h=0, k=1, mau=HP, dam=150): X, Y = m.p(x, y, h); gan = m.U > 30; e = max(1.6, (.08 if gan else .16) * m.U * k); G.quang(m, X, Y, (1.1 if gan else 1.5) * m.U * k, mau, round(dam * .6) if gan else dam); ImageDraw.Draw(m.to).ellipse((X - e, Y - e, X + e, Y + e), fill=(255, 212, 160) if mau == HP else tuple(min(255, c + 50) for c in mau))      # lõi đèn ngả cam nhạt, không ra vàng
def quat(m, a, b, ra, rb, mau, dam):
    """Luồng sáng hắt từ a (rộng ra) tới b (rộng rb), nhạt dần."""
    L = np.hypot(b[0] - a[0], b[1] - a[1]); n = (-(b[1] - a[1]) / L, (b[0] - a[0]) / L); l = Image.new("L", m.co); d = ImageDraw.Draw(l)
    for i in range(16):
        q = []
        for t, dau in ((i / 16, -1), ((i + 1) / 16, -1), ((i + 1) / 16, 1), (i / 16, 1)): w = (ra + (rb - ra) * t) / 2 * dau; q.append(m.p(a[0] + (b[0] - a[0]) * t + n[0] * w, a[1] + (b[1] - a[1]) * t + n[1] * w))
        d.polygon(q, fill=round(dam * (1 - i / 16) ** 1.3))
    o = Image.new("RGBA", m.co, mau + (255,)); o.putalpha(l.filter(ImageFilter.GaussianBlur(.35 * m.U))); m.to.alpha_composite(o)
def net(m, ds, day, mau):
    """Thanh dày có viền mực, cho cột ăng ten và dây đèn."""
    d = ImageDraw.Draw(m.to); w = max(2, round(day * m.U)); q = [[m.p(*c) for c in p] for p in ds]
    for p in q: d.line(p, fill=(22, 24, 50), width=w + max(2, round(.12 * m.U)), joint="curve")
    for p in q: d.line(p, fill=mau, width=w, joint="curve")
def khoi_le(m, ds):
    """Vài khối dựng thêm ở bờ, không có va chạm trong vùng chơi."""
    im, _ = xac.ve(m, ds, dut=m.U > 10); m.to.alpha_composite(im)
def dau_ngach(m, trong_khung, k=1):
    """Dấu hiệu ở miệng mười ngách theo ngach[].dau_hieu. Đặt trên bờ hai bên miệng, không chắn lối."""
    for g in dang.NGACH:
        a, b = np.array([g["mieng"][0]["x"], g["mieng"][0]["y"]], float), np.array([g["mieng"][1]["x"], g["mieng"][1]["y"]], float); t = (b - a) / np.hypot(*(b - a)); s = np.array((-t[1], t[0])); w = g["mieng"][0]["rong"] / 2; so = g["so"]
        if not trong_khung(*a): continue
        q = lambda dt, ds: a + t * dt + s * ds; m.s0 = None
        def be(dt, e, sau=1.2):      # đi ngang từ giữa lối ra tới khi lên bờ sau u
            for u in np.arange(0, 24, .25):
                if dang.VIEN.cach(*[[c] for c in q(dt, e * u)])[0] > sau: return q(dt, e * u)
            return q(dt, e * w)
        if so == 1:
            for e in (-1, 1):
                for dt in (1, 6): c = be(dt, e, .1); m.cum("corridor-phao", *c, k=.75 * k, h=-.5); den(m, *c, .1, k)
        if so == 2:
            do = float(np.degrees(np.arctan2(*t[::-1]))) + 14; son = dict(vat=.3, ha=.2, loai="than", sang=1, mau=(1.36, .92, .62))      # cam cũ, nhạt hơn cam của Việt
            khoi_le(m, [son | dict(p=xac.xoay([(-7, -3), (5, -1.8), (8, .2), (5, 1.8), (-7, 2.6)], *be(4, 1, 3.4), do), h=1.6, do=do), son | dict(p=xac.xoay([(-3, -1.3), (2.6, -.9), (3, 1), (-2.8, 1.3)], *be(5, -1, 1.8), do - 30), h=1.1, do=do - 30)])
        if so == 3:
            quat(m, b, a - t * 7, 3.4, 13, (255, 200, 140), 105); do = float(np.degrees(np.arctan2(*s[::-1])))
            khoi_le(m, [dict(p=xac.xoay([(-2.6, -.7), (2.6, -.7), (2.6, .7), (-2.6, .7)], *(b + s * e * 4.1 - t * .3), do + g_), h=2.6, vat=.2, ha=.16, loai="than", sang=1.25, do=do + g_) for e, g_ in ((-1, 0), (1, 26))]); den(m, *b, .4, k, (255, 214, 142))
        if so == 4:
            for c, h in ((a, t), (b, -t)):
                n = np.array((-h[1], h[0]))
                len_ = lambda dt, e: next((c + h * dt + n * e * u for u in np.arange(0, 7, .25) if dang.VIEN.cach(*[[z] for z in c + h * dt + n * e * u])[0] > .3), None)
                dau_ = next(dt for dt in np.arange(-4, 30, .5) if len_(dt, -1) is not None and len_(dt, 1) is not None)      # chỗ lối bắt đầu có bờ cả hai bên
                for dt in (0, 6, 12):
                    for e in (-1, 1):
                        c_ = len_(dau_ + dt, e)
                        if c_ is not None: den(m, *c_, 0, k * (1.2 if dt == 0 else .9))
            for u in np.linspace(.2, .8, 4): den(m, *(a + (b - a) * u), .2, k * .7, dam=70)      # đèn thưa trong lòng để thấy sàn và vách
        if so == 5:
            d0, d1 = be(0, -1), be(12, -1); day = [(*(d0 + (d1 - d0) * u), 3 - 1.8 * np.sin(np.pi * min(1, u * 1.25)) - 2.6 * max(0, u - .8) * 5) for u in np.linspace(0, 1, 15)]; net(m, [[(*d0, 0), day[0]], day], .16, (150, 146, 176))
            for u in (1, 4, 7, 10): den(m, *day[u], k * .8)
            for dt in (1, 5, 9): den(m, *be(dt, 1, .6), .2, k * .6)
        if so == 6:
            c = be(3, 1, 3); dinh = c - t * 7 + s * 2; tr = lambda u: (*(c + (dinh - c) * u), 15 * u); ng = lambda u, r_: [(*(np.array(tr(u)[:2]) + s * r_), tr(u)[2]), (*(np.array(tr(u)[:2]) - s * r_), tr(u)[2])]
            net(m, [[tr(0), tr(1)], ng(.42, 3.4), ng(.62, 2.7), ng(.82, 1.8)], .7, (168, 160, 192)); den(m, *tr(1), k); khoi_le(m, [dict(p=xac.bat_giac(*c, 4.4, 4.4, 1.2), h=1.2, vat=.2, ha=.2, loai="than", sang=1.1, do=0)]); [den(m, *be(dt, -1, .6), .2, k * .7) for dt in (3, 9)]
        if so == 7:
            for e, dt in ((-1, 3), (-1, 8), (1, 5), (1, 11)):
                X, Y = m.p(*be(dt, e, .9), .2); G.quang(m, X, Y, 1.8 * m.U * k, (196, 180, 255), 130); d = ImageDraw.Draw(m.to)
                for x, h, n in ((-.6, 1.2, .34), (.1, 1.9, .42), (.75, 1, .3)): u = m.U * k; d.polygon([(X + (x - n) * u, Y), (X + x * u, Y - h * u), (X + (x + n) * u, Y), (X + x * u, Y + .25 * u)], fill=(226, 218, 255), outline=(98, 88, 150))
        if so == 8:
            for c, r_, dam in (((g["phong"][0]["x"], g["phong"][0]["y"]), 13, 70), ((g["phong"][1]["x"], g["phong"][1]["y"]), 9, 60), (tuple(a + t * 14), 7, 90), (tuple(a + t * 5), 6, 70), (tuple(a - t * 3), 6, 40)): G.quang(m, *m.p(*c), r_ * m.U, (84, 124, 255), dam)
        if so == 9:
            for e in (-1, 1): c0, c1 = be(4, e, .7), be(9, e, .7); tia(m, *c0, *c1, mat=8 + e); lua(m, *c0, mat=3); G.quang(m, *m.p(*c0), 2.2 * m.U * k, (150, 200, 255), 110)
        if so == 10:
            c = np.array((dang.RAN_X[0] - .5, a[1] + 1.5)); quat(m, c, a - (3, 0), 3, 11, (176, 204, 255), 120); G.quang(m, *m.p(*c, 1), 3.5 * m.U, (196, 216, 255), 150)
    m.s0 = None
def canh(m, khu=None, dut=True, gon=False):
    """Dựng cả cảnh, khu khác khu đang vẽ thì chìm dần trong 10 u. gon: tờ nhỏ, bỏ vật khai thác và đá vụn. Beacon và bình Oxy vẽ gấp đôi ở mọi tờ map, trừ ô cỡ thật."""
    g = the_gioi(); to = 2 if m.U < 30 else 1; W, H = m.co; U = m.U; troi(m); sao = m.to.copy(); dk = bo.ve_nen(m); mo = np.ones((H, W), np.float32)
    if khu is not None:      # Sống Tàu và khoảng đặc quanh nó thuộc trọn khu Giữa
        l = Image.new("L", m.co); q = ImageDraw.Draw(l); [q.polygon([m.p(*c) for c in p], fill=255) for p in dang.VIEN.vong[1:] + [bo.hop(dang.SONG)]]; l = np.asarray(l.filter(ImageFilter.GaussianBlur(.8 * U))) / 255.; mo = np.clip(1 - dang.lac(khu, dk) / 10, 0, 1); mo = np.maximum(mo, np.clip(l * 2, 0, 1)) if khu == 1 else mo * (1 - l) + np.clip(1 - dk[khu] / 10, 0, 1) * l
    ben = lambda X, Y: mo[min(H - 1, max(0, int(Y))), min(W - 1, max(0, int(X)))] > 0
    def trong_khung(x, y, le=12): X, Y = m.p(x, y); return -le * U < X < W + le * U and -le * U < Y < H + le * U and ben(X, Y)
    def cham_khung(p):      # thân dài có thể chạy ngang khung mà mọi góc đều ở ngoài
        q = np.array([m.p(*c) for c in p]); (a, b), (c, d) = q.min(0), q.max(0); return a < W + 4 * U and c > -4 * U and b < H + 4 * U and d > -4 * U and (ben(*q.mean(0)) or any(ben(*c) for c in q))
    # bờ: vẽ trước, phủ màu nền cho lùi về sau
    tam, da_bo, nho = bo.manh(); nen = m.to; m.to = Image.new("RGBA", m.co); hien = [t for t in g["bo"] if t["loai"] != "moc" and cham_khung(t["p"])]; m.s0 = None
    for v in sorted(nho, key=lambda v: -v["x"] - v["y"]):
        if trong_khung(v["x"], v["y"]): da(m, v["x"], v["y"], v["r"], .5, .45)
    if hien: m.to.alpha_composite(xac.ve(m, hien, dut=False)[0])
    for v in sorted(da_bo, key=lambda v: -v["x"] - v["y"]):
        if trong_khung(v["x"], v["y"]): da(m, v["x"], v["y"], v["r"], .44, .12)
    a = np.array(m.to).astype(np.float32); a[..., :3] = a[..., :3] * .8 + np.array(TROI) * .2; nen.alpha_composite(Image.fromarray(a.astype("uint8"))); m.to = nen
    if khu in (None, 0) and trong_khung(-10, 36, 60): nen = m.to; m.to = Image.new("RGBA", m.co); troi_ = G.troi; G.troi = lambda *a: None; G.canh_ember(m, nho=not gon); G.troi = troi_; nen.alpha_composite(m.to); m.to = nen
    if khu in (None, 2) and trong_khung(484, 48, 110): G.ran_vun(m, *dang.RAN_Y)
    hien = [t for t in g["hinh"] if (not gon or t["loai"] != "moc" or t["sang"] > 1) and cham_khung(t["p"])]      # tờ nhỏ: chỉ cụm mốc và Sống Tàu còn nắp hầm
    if hien: im, m.sau = xac.ve(m, hien, dut=dut, khoet=g["khoet"]); m.to.alpha_composite(im)
    m.s0 = None; viec = []
    for v in dang.VAT:
        if "r" in v and v["nhom"] in ("cum_da", "cum_moc") and trong_khung(v["x"], v["y"]) and not (gon and v["r"] < 1.25): viec.append((v["x"] + v["y"], lambda m, v: da(m, v["x"], v["y"], v["r"]), v))
    for v in dang.J["tai_nguyen"]:
        if not gon and trong_khung(v["x"], v["y"]) and v.get("cum") != "ember": viec.append((v["x"] + v["y"], lambda m, v: slv(m, v["loai"][4:7], v["x"], v["y"]), v))
    for v in dang.J["oxygen_cache"]:
        if trong_khung(v["x"], v["y"]): viec.append((v["x"] + v["y"], lambda m, v: (setattr(m, "s0", v["x"] + v["y"] - .4), cache.dat(m, "con", v["x"], v["y"], k=to)), v))
    for v in dang.J["beacon"]:
        if trong_khung(v["x"], v["y"]): viec.append((v["x"] + v["y"], lambda m, v: mo_hinh(m, "gp_recall_beacon", v["x"], v["y"], 2 * to, (90, 220, 235)), v))
    if trong_khung(100, 62, 30): viec.append((160, lambda m, v: (setattr(m, "s0", None), G.canh_cinder(m, nen=False)), None))
    for _, f, v in sorted(viec, key=lambda q: -q[0]): f(m, v)
    m.s0 = None
    for v in dang.J["hazard"]:
        (x0, y0), (x1, y1) = v["tu"], v["toi"]; L = np.hypot(x1 - x0, y1 - y0); ux, uy = (x1 - x0) / L, (y1 - y0) / L
        if not trong_khung((x0 + x1) / 2, (y0 + y1) / 2): continue
        if v["loai"] == "H01": h01(m, (x0 + x1) / 2, (y0 + y1) / 2, ux, uy)
        if v["loai"] == "H02": h02(m, x0, y0, x1, y1)
        if v["loai"] == "H03": h03(m, x0, y0, x1, y1, h=max([o["h"] for o in g["than"] if all(abs(a) < c / 2 for a, c in zip(xac.xoay([(x0 - .7 * ux - o["x"], y0 - .7 * uy - o["y"])], 0, 0, -o["do"])[0], (o["w"], o["d"])))], default=0))      # ống đặt trên nóc khối dưới chân nó
    dau_ngach(m, trong_khung, 1.6 if gon else 1); m.s0 = None
    if khu is not None:      # ngoài khu là khoảng không, tối như ngoài bờ
        sao = sao.convert("RGB").point(lambda v: round(v * .8)); nen = Image.composite(m.to.convert("RGB"), sao.convert("RGB"), Image.fromarray((mo * 255).astype("uint8"))); m.to = nen.convert("RGBA")

def mep():
    """Mẫu đầu gãy, nắp hầm, gân và bệ của bộ kit, dựng từ chính bộ vẽ thân tàu."""
    for ten, ds in (("mep-vo-a", [dict(x=0, y=0, w=8, d=3, do=0, h=2.4)]), ("mep-vo-b", [dict(x=0, y=0, w=12, d=2.4, do=0, h=1.6)]), ("than-be", [dict(x=0, y=0, w=14, d=6, do=0, h=2.4)])):
        m = Khu(64, (0, 0), (600, 450), (1200, 900)); im = xac.ve(m, xac.dung(ds))[0]; im.crop(im.getbbox()).save(D / f"kit/{ten}.png")


TEN_SLV = {"101": "Mảnh vỡ trôi", "102": "Mạch quặng sắt", "103": "Tảng băng trôi", "104": "Hòm kỹ thuật vỡ", "105": "Tấm vỏ lớn"}
def chu_giai(c, X, Y, co):
    """Chú giải nhỏ thay cho nhãn trên từng vật, chỉ ghi thứ có trên tờ (co). Y âm là canh đáy."""
    ds = [(k, dang.TEN[t], 30 / SLV[k][1] * 1.8, lambda m, k=k: slv(m, k, 0, 0)) for k, t in TEN_SLV.items()]
    ds += [("beacon", dang.TEN["Recall Beacon"], 27, lambda m: mo_hinh(m, "gp_recall_beacon", -.7, -.7, 2)), ("oxygen_cache", dang.TEN["Oxygen Cache"], 44, lambda m: cache.dat(m, "con", -.35, -.35, False)), ("H01", dang.TEN["Drifting Debris"], 20, lambda m: h01(m, -.6, 0)), ("H02", dang.TEN["Live Cable"], 13, lambda m: h02(m, -2.6, 0, 2.6, 0)), ("H03", dang.TEN["Vent Jet"], 7.5, lambda m: h03(m, -5, 0, 7, 0))]
    ds = [q for q in ds if q[0] in co]; cao = lambda mo_: 48 + 27 * len(c.ngat(mo_)); y = Y if Y > 0 else 2160 + Y - sum(cao(q[1][1]) for q in ds)
    for _, (t, mo_), U, f in ds:
        m = Khu(U, (0, 0), (60, 29), (120, 58)); m.to = Image.new("RGBA", m.co, (0, 0, 0, 0)); f(m); k = y + (cao(mo_) - 10 - 58) // 2; c.to.paste(m.to, (X, k), m.to); c.chan("hình chú giải", (X, k, X + 120, k + 58)); y += c.hang(X + 134, y, t, mo_)
def dau(c, X, Y, t, vuong=False):
    """Dấu nhỏ: tròn có số cho ngách, thoi có chữ cho hẻm."""
    d, e = c.d, 21; d.polygon([(X, Y - e - 5), (X + e + 5, Y), (X, Y + e + 5), (X - e - 5, Y)], fill="#1B2350", outline="#DCD9F2", width=3) if vuong else d.ellipse((X - e, Y - e, X + e, Y + e), fill="#1B2350", outline="#DCD9F2", width=3); d.text((X, Y), t, font=F(26, True), fill="#F3EFE6", anchor="mm"); c.chan(f"dấu {t}", (X - e - 5, Y - e - 5, X + e + 5, Y + e + 5))
CO_DINH = (("Station Ember", 0), ("Recovery Corridor", 0), ("Ember Mooring", 0), ("Station Cinder", 1), ("Shatterline", 2))
def bang_ten(c, X, Y, phan, khu=None):
    """Bảng tên kèm mô tả. phan: các mục cần ghi, (tên mục, từ hàng, tới hàng)."""
    y = Y; o_khu = lambda k: khu is None or (dang.TEN_KHU[k] if isinstance(k, str) else k) == khu
    muc = {"Hẻm": [(h["ten"], "ABCD"[i], 1) for i, h in enumerate(dang.J["hem"]) if o_khu(h["khu"])], "Ngách": [(g["ten"], str(g["so"]), 0) for g in dang.NGACH if o_khu(g["khu"])],
           "Cụm mốc": [(v["ten"], "", 0) for v in dang.J["cum_moc"] if o_khu(v["khu"])], "Chỗ cố định": [(t, "", 0) for t, k in CO_DINH if o_khu(k)]}
    for ten_muc, tu, toi in ((*q, None, None)[:3] if isinstance(q, tuple) else (q, None, None) for q in phan):
        ds = muc[ten_muc][tu:toi]
        if not ds: continue
        if not tu: c.khoi(ten_muc, [(X, y + 20, ten_muc, 32, True, "#F3EFE6", "lm")])
        y += 52
        for t, k, v in ds:
            if k: dau(c, X + 24, y + 30, k, v)
            y += c.hang(X + (66 if k else 0), y, *dang.TEN[t])
        y += 10
def to_khu(tep, muc, ten_to, khu, giai, bang_, moc, vung, o_goc=None, o_cho=None, ng=(), phu=""):
    U, goc = dang.KHUNG[muc]; gon = khu is None; m = Khu(U, goc, (1920, 1080), (3840, 2160)); ds = bang(muc); lech = max(max(abs(p - q) for p, q in zip(m.p(v["x"], v["y"]), v["px"])) for v in ds); print(f"{ten_to}: {len(ds)} hàng, điểm chân lệch bảng README tối đa {lech:.1f} px"); assert lech <= 1
    canh(m, khu, dut=U > 10, gon=gon); c = Chu(m.to.convert("RGB")); o_khu = lambda v: khu is None or dang.TEN_KHU[v["khu"]] == khu; q = ImageDraw.Draw(c.cam)
    # chỗ tên trên tranh không được đè: cụm mốc, The Keel, vỏ Cinder, trạm, miệng ngách
    for v in dang.VAT:
        if v["nhom"] in ("cum_moc", "song_tau", "cinder"):
            for h in (0, v["h"]): q.polygon([m.p(*e, h) for e in (bo.hop(v) if "w" in v else bo.chu_vi(v))], fill=255)
    q.polygon([m.p(*e) for e in ((-44, 10), (-2, 10), (-2, 50), (-44, 50))], fill=255)
    for g in dang.NGACH: a = g["mieng"][0]; X, Y = m.p(a["x"], a["y"]); e = (a["rong"] / 2 + 1) * U; q.ellipse((X - e, Y - e * .8, X + e, Y + e * .8), fill=255)
    if o_goc:
        o = Khu(108, o_goc, (470, 330), (940, 660)); canh(o, khu); nguoi_o(o, ng); X, Y = o_cho; c.d.rectangle((X - 5, Y - 58, X + 944, Y + 664), fill=G.GIAY); c.to.paste(o.to.convert("RGB"), (X, Y)); c.d.text((X + 14, Y - 52), "Cỡ thật trong game: 108 px mỗi u, Việt cao 1 u", font=F(32, True), fill=MUC); c.chan("ô cỡ thật", (X - 5, Y - 58, X + 944, Y + 664))
    c.khoi("tiêu đề", [(60, 44, ten_to, 62, True, "#F3EFE6", "la"), (60, 128, f"Tranh ở {str(U).replace('.', ',')} px mỗi u, cùng cỡ và cùng chỗ với khung {muc[:2]}. Trong game 108 px mỗi u.", 32, False, "#B9B6D6", "la")] + [(60, 172 + 44 * i, t, 32, False, "#B9B6D6", "la") for i, t in enumerate(phu.split("\n"))]); c.khoi("nhãn duyệt", [(3780, 48, G.NHAN, 36, True, "#FFB98A", "ra")])
    co = {k for k in ("beacon", "oxygen_cache") if any(map(o_khu, dang.J[k]))} | {v["loai"] for v in dang.J["hazard"] if o_khu(v)} | ({v["loai"][4:7] for v in dang.J["tai_nguyen"] if o_khu(v)} if not gon else set()); chu_giai(c, *giai, co); [bang_ten(c, *q, khu) for q in bang_]
    for i, h in enumerate(dang.J["hem"]):
        if o_khu(h): dau(c, *m.p(*h["duong"][1]), "ABCD"[i], True)
    for g in dang.NGACH:
        if o_khu(g): p = g.get("phong", [{"x": 230, "y": 32}])[0]; dau(c, *m.p(p["x"], p["y"]), str(g["so"]))
    for t, X, Y in vung: en, vi = dang.TEN[t]; c.ten(X * 2, Y * 2, en, 46 if gon else 52, vi)      # điểm mong muốn tính theo px của ảnh 1920 x 1080
    for t, X, Y in moc: en, vi = dang.TEN[t]; c.ten(X * 2, Y * 2, en, 32 if gon else 36, vi if t == "The Keel" else "", 300)
    c.xong(); c.kiem(); c.to.save(D / f"{tep}.png")

MOI = "Một map ví dụ. Hình dáng, cụm mốc và tên vùng giữ nguyên, đồ và hazard đổi mỗi chuyến.\nRecall Beacon và Oxygen Cache vẽ to gấp đôi cho dễ thấy."
TO = {"tong": lambda: to_khu("tong-the-chuong-1", "04-tong-the-chuong-1", "Map chương 1, vành đai ngoài", None, (60, -60), ((60, 290, ("Hẻm", ("Ngách", 0, 5))), (560, 290, (("Ngách", 5, None),)), (2950, 1500, ("Cụm mốc",)), (3400, 1500, ("Chỗ cố định",))),
          (("Station Ember", 502, 960), ("Ember Mooring", 624, 818), ("Recovery Corridor", 386, 838), ("Station Cinder", 762, 640), ("Shatterline", 1514, 182), ("Tháp Đôi", 632, 772), ("Thân Tàu Dài", 1216, 676), ("Bãi Tàu Vỡ", 832, 464), ("Vương Miện Đá", 1216, 324), ("Kho Lạnh", 1424, 410), ("The Keel", 1106, 530)),
          (("Vũng Neo", 522, 690), ("Vịnh Cinder", 868, 712), ("Bãi Xẻ", 736, 356), ("Lạch Dài", 1194, 732), ("Vực Trống", 1250, 408), ("Ngón Bắc", 1090, 194), ("Mũi Đông", 1404, 298), ("Móc Nam", 1540, 490)), phu=MOI + " Vật khai thác xem ở ba tờ khu."),
      "gan": lambda: to_khu("khu-gan", "01-khu-gan", "Khu Gần, vành đai ngoài", 0, (3310, 170), ((60, 290, ("Ngách", "Cụm mốc", "Chỗ cố định")),),
          (("Station Ember", 800, 795), ("Ember Mooring", 1018, 622), ("Recovery Corridor", 622, 588), ("Tháp Đôi", 1122, 436)), (("Vũng Neo", 985, 366),), (33, 129), (80, 1440), [("viet", 33.6, 127.4), ("niamh", 31.6, 128.4)], MOI.split("\n")[0]),
      "giua": lambda: to_khu("khu-giua", "02-khu-giua", "Khu Giữa, vành đai ngoài", 1, (60, -40), ((60, 290, ("Hẻm", "Ngách")), (3330, 1640, ("Cụm mốc", "Chỗ cố định"))),
          (("The Keel", 1258, 522), ("Bãi Tàu Vỡ", 905, 354), ("Thân Tàu Dài", 1442, 688), ("Station Cinder", 640, 778)), (("Bãi Xẻ", 690, 376), ("Vịnh Cinder", 788, 640), ("Lạch Dài", 1385, 768)), (100.6, 55.2), (2870, 200), [("viet", 101.3, 53.6), ("niamh", 99.1, 53)], MOI),
      "xa": lambda: to_khu("khu-xa", "03-khu-xa", "Khu Xa, vành đai ngoài", 2, (60, -40), ((60, 290, ("Ngách", "Cụm mốc", "Chỗ cố định")),),
          (("Shatterline", 1482, 268), ("Vương Miện Đá", 1082, 372), ("Kho Lạnh", 1295, 702)), (("Ngón Bắc", 970, 232), ("Mũi Đông", 1340, 456), ("Vực Trống", 1130, 640), ("Móc Nam", 1638, 856)), (395.6, 64.2), (850, 1450), [("viet", 394.6, 62.8), ("niamh", 396.4, 61.9)], MOI)}
if __name__ == "__main__":
    for k in sys.argv[1:] or ["mep", "hazard", *TO]: {"mep": mep, "hazard": ba_hazard, **TO}[k]()
