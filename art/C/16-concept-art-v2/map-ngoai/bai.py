"""Khu của vành đai ngoài (ART-46). Đọc bảng ../khung-map/README.md, dựng khối xác từ kit/vo-*, đặt đá, vật và hazard đúng tọa độ.
python -X utf8 bai.py [hazard gan], bỏ trống là cả hai. Khối dựng theo từng px nên hai khối chạm nhau tự liền một thân."""
import re, sys
import numpy as np
from math import cos, sin, pi
from PIL import Image, ImageChops, ImageDraw, ImageFilter
from scipy.ndimage import binary_dilation, gaussian_filter
import ghep as G
from ghep import D, V2, R, F, May, TROI, MUC, KIT, chu, khung_o, diu, sat, nguoi, vong, hinh, troi, xoay, hop, CAM, HONG
VO = {k: np.asarray(Image.open(D / f"kit/vo-{k}.png").convert("RGB")) for k in ("tren-a", "tren-b", "ben-a", "ben-b")}
MUC_NET, GAY = np.array((24, 28, 58)), np.array((172, 166, 190))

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
        ra.append(v)
    return ra

# ---------------------------------------------------------------- khối xác
MEP = ([(-1, 0), (-.7, .6), (.1, .85), (.4, .45), (.8, .5), (1.05, 0)], [(-1.05, 0), (-.85, .35), (-.3, .4), (-.05, .9), (.65, .7), (1, 0)])      # hai dáng mép vỡ, tính từ cạnh nam
def me(ds):
    """Mép gãy: khối cao dài từ 8 u, cạnh nam còn trống thì mẻ một miếng 2 u. Tối đa một miếng mỗi khối, cứ ba khối mẻ một."""
    ra, n = [], 0
    for i, v in enumerate(ds):
        if v.get("do") or v["h"] < 2 or v["w"] < 8 or v["d"] < 2.2: continue
        for e in (.22, -.2, .02):
            x, y = v["x"] + e * v["w"], v["y"] - v["d"] / 2
            if any(o is not v and abs(o["x"] - x) < o["w"] / 2 + 1.2 and abs(o["y"] - y + .5) < o["d"] / 2 + .6 for o in ds): continue
            if n % 3 == 0: ra.append((i, [(x + a, y + b) for a, b in MEP[n // 3 % 2]], v["h"] - .7))
            n += 1; break
    return ra

def ve_xac(m, ds, gay=(), mo=None, sang=(.6, .5, .37), S=2):
    """Trả (ảnh RGBA, độ sâu x + y của mặt đầu tiên mỗi px). Tia nhìn 45 độ: điểm cao h hiện ở đúng px của điểm sàn thấp hơn h x 0,7071 u trên màn,
    nên chỉ cần vẽ bản đồ độ cao trên mặt sàn rồi dò xuống theo cột px. mo(x, y): phần giữ lại của màu, còn lại chìm vào nền trời."""
    U = m.U * S; W, H = m.co[0] * S, m.co[1] * S; b = U * R; hm = max(v["h"] for v in ds); K = int(hm * b) + 1
    cao, ma = Image.new("F", (W, H + K)), Image.new("I", (W, H + K)); dc, dm = ImageDraw.Draw(cao), ImageDraw.Draw(ma); P = lambda x, y: tuple(S * q for q in m.p(x, y))
    for i in sorted(range(len(ds)), key=lambda i: ds[i]["h"]):
        v = ds[i]; q = [P(*c) for c in xoay(hop(v["x"], v["y"], v["w"], v["d"]), v["x"], v["y"], v.get("do", 0))]; dc.polygon(q, fill=v["h"]); dm.polygon(q, fill=i + 1)
    for i, p, h in gay: dc.polygon([P(*c) for c in p], fill=h)
    # nét tay: lệch nhẹ 0,03 u
    n = np.random.default_rng(3).normal(size=((H + K) // 40 + 2, W // 40 + 2)).astype(np.float32); n = np.asarray(Image.fromarray(gaussian_filter(n, 1)).resize((W, H + K), Image.BICUBIC)) * .045 * U
    iy = np.clip(np.arange(H + K)[:, None] + n, 0, H + K - 1).astype(np.int32); ix = np.arange(W); cao, ma = np.asarray(cao)[iy, ix], np.asarray(ma)[iy, ix]
    k_ = np.full((H, W), -1, np.int16); con = np.ones((H, W), bool)
    for k in range(K - 1, -1, -1):
        c = con & (cao[k:k + H] > k / b) ; k_[c] = k; con &= ~c
    Y, X = np.nonzero(k_ >= 0); k = k_[Y, X]; h = cao[Y + k, X]; j = ma[Y + k, X] - 1; z = k / b
    A = (X / S - m.x0) / (m.U * R); B = (m.y0 - (Y + k) / S) * 2 / m.U; x, y = (A + B) / 2, (B - A) / 2
    T = {t: np.array([v.get(t, 0) for v in ds], float)[j] for t in ("x", "y", "w", "d", "do")}; c_, s_ = np.cos(T["do"] * pi / 180), np.sin(T["do"] * pi / 180)
    la, lb = (x - T["x"]) * c_ + (y - T["y"]) * s_, -(x - T["x"]) * s_ + (y - T["y"]) * c_; e1, e2 = np.abs(la + T["w"] / 2), np.abs(lb + T["d"] / 2)
    dinh = h - z <= 1.01 / b; trai = e1 < e2; nut = ~dinh & (np.minimum(e1, e2) > .12)
    # màu: ô vỏ 4 x 4 u theo tọa độ map, mặt bên trải dọc theo khối
    t = 4; lay = lambda a, u, v: a[(v * a.shape[0]).astype(int) % a.shape[0], (u * a.shape[1]).astype(int) % a.shape[1]].astype(np.float32)
    ab = lambda p, q, ten: np.where((((p // t).astype(int) * 7 + (q // t).astype(int) * 13) % 5 < 2)[:, None], lay(VO[ten + "-a"], p / t % 1, q / t % 1), lay(VO[ten + "-b"], p / t % 1, q / t % 1))
    doc = np.where(T["do"] == 0, np.where(trai, y, x), np.where(trai, lb, la)); v_ = np.minimum((h - z) / 2.4, .999)
    mau = np.where(dinh[:, None], ab(x, -y, "tren") * sang[0], np.where((doc // t % 2 == 0)[:, None], lay(VO["ben-a"], doc / t % 1, v_), lay(VO["ben-b"], doc / t % 1, v_)) * (np.where(trai, sang[1], sang[2]) * 1.22 * (1 - .35 * v_))[:, None])
    mau *= (.95, .95, 1.12); mau[nut] = GAY * (.8 * sang[0], .8 * sang[0], .88 * sang[0])      # ngả lam nhẹ cho cùng tông Rạn vụn và Cinder
    # nét mực ở chỗ đổi mặt hoặc đổi độ sâu
    nh = np.zeros((H, W), np.int32); nh[Y, X] = np.where(dinh, 1000 + (h * 100).astype(int), np.where(nut, 3, np.where(trai, 1, 2)) + 4 * (T["do"] != 0)); sd = np.full((H, W), 1e6, np.float32); sd[Y, X] = B
    net = np.zeros((H, W), bool); ng = .35 + 3 / U
    net[:, 1:] |= (nh[:, 1:] != nh[:, :-1]) | (np.abs(sd[:, 1:] - sd[:, :-1]) > ng); net[1:] |= (nh[1:] != nh[:-1]) | (np.abs(sd[1:] - sd[:-1]) > ng)
    day = max(1, round(3 * U / 108 / 2)); net = binary_dilation(net, iterations=day)
    o = np.zeros((H, W, 4), np.float32); o[Y, X, :3] = mau; o[Y, X, 3] = 255; o[net, :3] = MUC_NET; o[net, 3] = 255
    if mo:
        yy, xx = np.nonzero(o[..., 3]); kk = np.maximum(k_[yy, xx], 0); a = (xx / S - m.x0) / (m.U * R); bb = (m.y0 - (yy + kk) / S) * 2 / m.U; o[yy, xx, 3] *= mo((a + bb) / 2, (bb - a) / 2)
    return Image.fromarray(o.astype("uint8")).resize(m.co, Image.BOX), sd[::S, ::S]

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
    def xl(i, U): a = i.getchannel("A"); o = Image.blend(diu(i, k=k).convert("RGB"), Image.new("RGB", i.size, TROI), xa).convert("RGBA"); o.putalpha(a); return o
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
    m.cum("ong" if ux >= uy else "ong-y", x0 - .7 * ux, y0 - .7 * uy, lambda i, U: diu(i, k=.85), h=h)      # shortcut: chỉ có hai hướng +x và +y, chuyến khác cần đủ 8 hướng thì vẽ thêm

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
def ria(y0, y1, x0, x1, mat):
    """Đám mảnh vỡ ngoài rìa bắc và nam: dày sát mép, thưa và chìm dần tới 9 u. Nằm ngoài vùng chơi."""
    r = np.random.default_rng(mat); hop_, da_ = [], []
    for _ in range(int((x1 - x0) * 1.5)):
        x, t = r.uniform(x0, x1), r.exponential(2.2) + .9; y = y0 - t if y1 is None else y1 + t
        if t > 9: continue
        if r.random() < .6: hop_.append(dict(x=x, y=y, w=r.uniform(1.6, 4.2), d=r.uniform(.8, 1.9), do=r.uniform(-32, 32), h=r.uniform(.6, 1.5)))
        else: da_.append((x, y, r.uniform(.45, 1.15), t))
    return hop_, da_

def canh_gan(m, ember=True, ten=False):
    ds = bang("01-khu-gan"); xac = [v for v in ds if v["loai"] == "Vật cản, xác" and not v["vat"].startswith(("AN-EMBER", "LM-"))]
    if ember: G.canh_ember(m)
    else: troi(m)
    n, dn = ria(0, None, 0, 84, 11); b, db = ria(None, 96, 0, 84, 12)
    # khu Giữa nối tiếp từ x = 80: cho chìm dần tới x = 88. Ngoài rìa chìm dần tới 9 u
    ke = [v for v in bang("02-khu-giua") if v["loai"] == "Vật cản, xác" and v["x"] - v["w"] / 2 < 90 and not v["vat"].startswith("AN-CINDER")]
    mo = lambda x, y: np.clip(1 - np.maximum(0, np.maximum(-y - .8, y - 97.2)) / 9, .12, 1) * np.clip(1 - (x - 80) / 8, 0, 1)
    tat = xac + ke + n + b; im, s = ve_xac(m, tat, me(xac), mo); m.s0 = None; m.to.alpha_composite(im); m.sau = s
    for x, y, r, t in dn + db: da(m, x, y, r, .55, min(.8, t / 9))
    hz = [v for v in ds if v["loai"] == "Hazard"]
    for v in ds:
        if "r" in v and not v["vat"].startswith("AN-EMBER"): da(m, v["x"], v["y"], v["r"])
    for v in ds:
        if v["loai"] == "Vật khai thác" and not (24 <= v["y"] <= 48 and v["x"] < 40): slv(m, v["vat"][4:7], v["x"], v["y"])
    for v in hz:
        a = v["doan"]; k = v["vat"][:3]
        if k == "H01": h01(m, v["x"], v["y"])
        if k == "H02": h02(m, *a)
        if k == "H03": h03(m, *a, h=1.2)
    m.s0 = None; return ds, xac

def mep():
    """Hai mép vỡ của bộ kit, dựng từ chính bộ vẽ khối: mỗi ảnh là đoạn vỏ 4 x 2,4 u cao 2 u, mẻ 2 u ở cạnh nam."""
    for k, q in zip("ab", MEP):
        m = Khu(108, (0, 0), (450, 420), (900, 760)); ve_xac(m, [dict(x=0, y=0, w=4, d=2.4, h=2, do=0)], [(0, [(a, b - 1.2) for a, b in q], 1.3)])[0].crop((40, 40, 860, 720)).save(D / f"kit/mep-vo-{k}.png")

def khu_gan():
    m = Khu(20, (36, 48), (1920, 1080), (3840, 2160)); ds, xac = canh_gan(m); lech = max(max(abs(p - q) for p, q in zip(m.p(v["x"], v["y"]), v["px"])) for v in ds); print(f"khu Gần: {len(ds)} hàng, điểm chân lệch bảng README tối đa {lech:.1f} px"); assert lech <= 1; to = m.to.convert("RGB"); d = ImageDraw.Draw(to)
    f = lambda X, Y, t, n, b=True, c="#F3EFE6", neo="la": chu(d, X, Y, t, n, b, c, neo)
    f(60, 44, "Khu Gần, vành đai ngoài", 62); f(60, 128, "Tranh ở 20 px mỗi u, cùng cỡ và cùng chỗ với khung 01. Trong game 108 px mỗi u.", 32, False, "#B9B6D6"); f(60, 172, "Một map ví dụ. Mỗi chuyến ghép khác, chỉ Ember Mooring và Recovery Corridor đứng yên.", 32, False, "#B9B6D6")
    f(3780, 48, "Ảnh AI, concept, chưa duyệt", 36, True, "#FFB98A", "ra")
    for v in ds:
        if v["loai"] == "Hazard": f(*m.p(v["x"] + (2.4 if v["vat"][:3] == "H02" else 0), v["y"] - (.4 if v["vat"][:3] == "H02" else 2.6)), {"H01": "Mảnh trôi", "H02": "Cáp chập", "H03": "Ống xì"}[v["vat"][:3]], 28, True, "#DCEBFF", "la" if v["vat"][:3] == "H02" else "ma")
    for x, y, t in ((29.5, 24, "Ember Mooring"), (-9.5, 68, "Recovery Corridor")): f(*m.p(x, y), t, 30, True, "#DCD9F2", "ma")
    for ma, x, y in (("SLV-102", 16, 16.4), ("SLV-102", 7, 63.2), ("SLV-104", 32.5, 86.8), ("SLV-104", 56, 79.4), ("SLV-105", 61.2, 50.8), ("SLV-101", 22, 30.4)): f(*m.p(x, y, -.2), ma, 24, True, "#DCD9F2", "ma")
    o = Khu(108, (17.3, 18), (470, 330), (940, 660)); canh_gan(o, False); nguoi_o(o, [("viet", 15.4, 20), ("niamh", 19.2, 20.4)])
    X, Y = 2840, 1440; d.rectangle((X - 5, Y - 58, X + 944, Y + 664), fill=G.GIAY); to.paste(o.to.convert("RGB"), (X, Y)); d.text((X + 14, Y - 52), "Cỡ thật trong game: 108 px mỗi u, Việt cao 1 u", font=F(32, True), fill=MUC)
    to.save(D / "khu-gan.png"); return m, xac

if __name__ == "__main__":
    chon = sys.argv[1:] or ["mep", "hazard", "gan"]
    if "mep" in chon: mep()
    if "hazard" in chon: ba_hazard()
    if "gan" in chon: khu_gan()
