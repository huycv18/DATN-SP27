"""ART-56, phần hai của bộ thành phần UI: nút, focus, tab, ô, thanh Cargo, cột Oxy, nhãn phím, thẻ tên, huy hiệu nhỏ. python -B -X utf8 bo2.py
Dùng ve.py và bo.py, không sửa hai file đó. Ra WebP và khai-bao-ui-2.json ở greybox-web/anh/ui/. Tờ kiểm: to_bo2.py."""
import json
import ve, bo as B
from ve import *
RA, KHOI, CAM_NHAN, XANH, DO = B.RA, "#0B0D22", "#E86418", "#1F7F70", "#B3261E"; B.BO.clear(); mon = B.bo      # XANH là màu huy hiệu tram-sua-duoc trong dau.py
XAM, XAM_BONG, NAVY_SANG, VIEN_NAVY = "#ABA8BE", "#9895B0", "#2A3170", "#8C98D0"
class O(To):
    """To có chu kỳ lát dọc Ly nhỏ hơn chu kỳ ngang L, để nút cao 52 đến 80 px vẫn lát tròn ô."""
    def __init__(s, w, h, L, Ly, mam=1):
        super().__init__(w, h, L, mam); s.r[0], s.r[1], s.r[5] = (rung(mam * 10 + i, Ly) for i in (0, 1, 5))
        if L not in ve._hat: n = np.random.default_rng(L).normal(size=(Ly, L)); a, b = gaussian_filter(n, .8, mode="wrap"), gaussian_filter(n, 2.4, mode="wrap"); a = a / a.std() - .5 * b / b.std(); ve._hat[L] = np.tile(a / a.std(), (L // Ly, 1))
    def soc(s, d, p, day, mau, a=1., nguoc=False): u = np.mod(s.X + (-s.Y if nguoc else s.Y), p); s.phu(s.aa(np.maximum(d, (np.abs(u - p / 2) - day / 2) * .707)), mau, a)      # sọc chéo, p chia hết cả hai chu kỳ
    def sang(s, d, sau, mau, a, day=1.6): nx, ny = s.phap(d); s.phu(s.aa(np.abs(d + sau) - day / 2) * (ny < -.6), mau, a)      # vệt sáng dưới mép trên
    def tg(s, P, mau, vien=MUC, day=2.2): d = s.da_giac(P); s.phu(s.aa(d - day), vien); s.phu(s.aa(d), mau)      # tam giác có nét bao
    def khoa(s, x, y, k, mau, nen):
        """Ổ khóa. k: phóng so với cỡ 28."""
        c = np.abs(np.hypot(s.X - x, s.Y - (y - 2.5 * k)) - 5 * k) - 1.5 * k; c = np.where(s.Y > y - 2.5 * k, np.maximum(np.abs(np.abs(s.X - x) - 5 * k) - 1.5 * k, s.Y - y), c); s.phu(s.aa(c), mau); s.phu(s.aa(np.maximum(np.abs(s.X - x) - 8 * k, np.abs(s.Y - (y + 5 * k)) - 5.5 * k)), mau); s.tron(x, y + 4 * k, 1.9 * k, nen); s.phu(s.aa(np.maximum(np.abs(s.X - x) - .9 * k, np.abs(s.Y - (y + 6.4 * k)) - 2 * k)), nen)

# ---------------------------------------------------------------- 1. nút
LN, GN = 10, 24      # lề và góc của nút
def nut(chinh, tt):
    s = O(2 * GN + 192, 2 * GN + 32, 192, 16, 11 if chinh else 13); w, h = s.w, s.h; dy = 3 if tt == "bam" else 0; o = (LN, LN, w - LN, h - LN, 9); d = s.hop(*o, .7, 0, dy)
    nen, bong = (XAM, XAM_BONG) if tt == "khoa" else (CAM, CAM_BONG) if chinh else (NGA, NGA_BONG)
    if tt == "tro": nen = CAM_SANG if chinh else "#FFFDF6"
    if tt == "bam": nen = CAM_NHAN if chinh else "#DDD8DF"
    if tt in ("thuong", "tro"): s.phu(s.aa(s.hop(*o, .7, *((2, 4) if tt == "thuong" else (3, 8)))), "#0C0E24", .5)
    s.phu(s.aa(d), nen, giay=2.2)
    if tt == "bam": nx, ny = s.phap(d); s.phu(s.aa(d) * s.aa(-(d + 5 * np.maximum(0, -.4 * nx - ny))), bong)      # lún: bóng đổ vào trong từ mép trên
    elif tt == "khoa": s.soc(d, 16, 5, XAM_BONG, .75)
    else: s.bong(d, bong, 5); s.sang(d, 4.2, "#FFD9B0" if chinh else "#FFFFFF", .8)
    if tt != "khoa": s.may(d, (GN, GN - 1, w - GN, h - GN + 1), 8, 1.4, MUC, .34, 16, .55)
    s.net(d, 4.6 if tt == "tro" else 2.8, "#55567A" if tt == "khoa" else MUC); return s.xong()
for c, t in ((True, "chinh"), (False, "phu")):
    for tt in ("thuong", "tro", "bam", "khoa"): mon(f"nut-{t}-{tt}", slice=[GN] * 4, outset=LN, min=[96, 48], chu=MUC, dich=[0, {"bam": 3, "tro": -4}.get(tt, 0)], **({"kem": "huy-hieu-khoa"} if tt == "khoa" else {}))(lambda c=c, tt=tt: nut(c, tt))

# ---------------------------------------------------------------- 2. focus: bốn góc ngoặc ngoài khung, lõi trắng kẹp hai nét mực
@mon("focus", slice=[40] * 4, outset=14, min=[56, 40])
def _():
    s = O(96, 96, 16, 16); m = np.full(s.X.shape, 1e9)
    for x, a in ((8, 1), (88, -1)):
        for y, b in ((8, 1), (88, -1)): m = np.minimum(m, s.doan([(x + a * 24, y), (x + a * 5, y), (x, y + b * 5), (x, y + b * 24)]))
    s.phu(s.aa(m - 6.2), MUC); s.phu(s.aa(m - 2.9), "#FFFFFF"); return s.xong()

# ---------------------------------------------------------------- 3. tab, ô vật phẩm, ô dụng cụ
def tab(chon):
    l, h = 46, 66; s = O(l + 192 + 24, h, 192, 16, 17); tren = 6 if chon else 12; d = s.hop(6, tren, s.w - 6, h + 40, 10, .7)
    s.phu(s.aa(d), NGA if chon else NAVY, giay=2.2 if chon else 1.5); s.net(d, 3.6 if chon else 2.4, MUC if chon else KHOI); s.may(d, (l, 0, s.w - 24, h), 8, 1.4, MUC if chon else VIEN_NAVY, .34, 16, .55)
    if chon: s.tg([(20, 28), (20, 48), (34, 38)], CAM)
    else: s.phu(s.aa(np.abs(d + 2.6) - .6), "#6E79B4", .5); s.phu(s.aa(h - 5 - s.Y) * s.aa(d), KHOI, .55)      # tab lùi, chân chìm sau khung
    return s.xong()
mon("tab-thuong", slice=[28, 24, 8, 46], outset=[6, 6, 0, 6], min=[120, 60], chu=CHU, lat="ngang")(lambda: tab(False)); mon("tab-chon", slice=[28, 24, 8, 46], outset=[6, 6, 0, 6], min=[120, 60], chu=MUC, lat="ngang")(lambda: tab(True))
def o_vat(tt):
    g = 26; tren = 48 if tt == "chon" else g; s = To(2 * g + 64, tren + 64 + g, 64, 19); w, h = s.w, s.h; o = (LN, LN, w - LN, h - LN, 9); d = s.hop(*o, .7)      # góc trên của ô chọn cao hơn để tam giác không bị lát lặp
    if tt == "trong":
        s.phu(s.aa(d), NAVY, .3); s.may(d, (0, 0, w, h), 1.5, 5, KHOI, .8, 16, .72); s.may(d, (0, 0, w, h), 1.5, 2.6, "#A9B4E6", 1, 16, .58); return s.xong()
    s.phu(s.aa(s.hop(*o, .7, 2, 3)), "#0C0E24", .45); s.phu(s.aa(d), {"co": NAVY_SANG, "chon": NGA, "khoa": NAVY}[tt], giay=1.5 if tt != "chon" else 2.2); s.bong(d, {"co": NAVY, "chon": NGA_BONG, "khoa": NAVY_BONG}[tt], 4)
    if tt == "co": s.phu(s.aa(np.abs(d + 2.6) - .7), VIEN_NAVY, .7); s.net(d, 2.6, KHOI)
    if tt == "khoa": O.soc(s, d, 16, 5, "#454C86", .75); s.net(d, 2.6, "#6A6F9C")
    if tt == "chon": s.phu(s.aa(np.maximum(d, -(d + 7))), CAM); s.phu(s.aa(np.abs(d + 7) - .9), MUC); s.net(d, 3.4); y = LN + 24; O.tg(s, [(LN - 5, y - 11), (LN - 5, y + 11), (LN + 10, y)], CAM)
    return s.xong()
for tt in ("trong", "co", "khoa"): mon(f"o-vat-pham-{tt}", slice=[26] * 4, outset=LN, min=[64, 64], **({"kem": "huy-hieu-khoa"} if tt == "khoa" else {}))(lambda tt=tt: o_vat(tt))
mon("o-vat-pham-chon", slice=[48, 26, 26, 26], outset=LN, min=[72, 72])(lambda: o_vat("chon"))
def dung_cu(tt):
    c = 112 if tt == "cam" else 96; L = 14; s = To(c + 2 * L, c + 2 * L, 64, 23); w = s.w; o = (L, L, w - L, w - L, 12); d = s.hop(*o, .8)
    if tt == "trong": s.phu(s.aa(d), NAVY, .3); s.may(d, (0, 0, w, w), 1.5, 5, KHOI, .8, 16, .72); s.may(d, (0, 0, w, w), 1.5, 2.6, "#A9B4E6", 1, 16, .58); return s.xong()
    s.phu(s.aa(s.hop(*o, .8, 2, 4 if tt != "cam" else 7)), "#0C0E24", .5); s.phu(s.aa(d), NGA if tt == "cam" else NAVY, giay=2.2 if tt == "cam" else 1.5); s.bong(d, NGA_BONG if tt == "cam" else NAVY_BONG, 5)
    if tt == "khoa": O.soc(s, d, 16, 5, "#454C86", .8)
    if tt == "cam": s.phu(s.aa(np.maximum(d, w - L - 13 - s.Y)), CAM); s.phu(s.aa(np.maximum(d, np.abs(s.Y - (w - L - 13)) - 1)), MUC); s.net(d, 4.4); O.tg(s, [(w / 2 - 12, 3), (w / 2 + 12, 3), (w / 2, 17)], CAM)
    else: s.phu(s.aa(np.abs(d + 2.6) - .6), "#6E79B4", .5); s.net(d, 2.6, KHOI)
    s.may(d, (L + 24, L + 24, w - L - 24, w - L - 24), 8, 1.4, MUC if tt == "cam" else VIEN_NAVY, .34, 12)
    [s.dinh(x, y, 2.4, MUC if tt == "cam" else VIEN_NAVY, .5) for x in (L + 11, w - L - 11) for y in (L + 11, w - L - (22 if tt == "cam" else 11))]
    if tt == "khoa": O.khoa(s, w / 2, w / 2 - 2, 1.7, CHU, NAVY)
    return s.xong()
for tt in ("thuong", "cam", "khoa", "trong"): mon(f"o-dung-cu-{tt}", outset=14, hop=[112 if tt == "cam" else 96] * 2, icon=64)(lambda tt=tt: dung_cu(tt))

# ---------------------------------------------------------------- 4. thanh Cargo, cao 28. Lòng cách mép 5 px
@mon("cargo-vo", slice=[14, 16, 14, 16], outset=4, min=[80, 28], long=5, lat="ngang")
def _():
    s = O(32 + 192, 36, 192, 16, 29); d = s.hop(4, 4, s.w - 4, 32, 7, .5); s.phu(s.aa(d), "#0E1130", .92, 1.); s.phu(s.aa(np.maximum(np.abs(np.mod(s.X - 16, 24) - 12) - .7, np.abs(s.Y - 23) - 4)) * s.aa(d + 4), VIEN_NAVY, .4); s.phu(s.aa(np.abs(d) - 2.4), "#CFD6F2"); s.phu(s.aa(np.abs(d - 2.6) - .8), KHOI, .8); return s.xong()
def day(qua):
    s = O(192, 18, 192, 16, 31); d = np.maximum(-s.Y, s.Y - 18); s.phu(np.ones(s.X.shape), CAM if qua else NGA, giay=2.); s.phu(s.aa(12.5 - s.Y), CAM_BONG if qua else NGA_BONG)
    if qua: s.soc(d, 24, 12, MUC)
    else: s.phu(s.aa(np.abs(s.Y - 3.2) - .8), "#FFFFFF", .8)
    return s.xong()
mon("cargo-day", w1=[192, 18], lat="ngang, repeat-x")(lambda: day(False)); mon("cargo-qua-tai", w1=[192, 18], lat="ngang, repeat-x")(lambda: day(True))

# ---------------------------------------------------------------- 5. cột Oxy 80 x 366. Lòng ống 40 x 320 đặt ở (14, 24), 20 vạch, mỗi vạch 16 px là 5%
LO = 16; ONG = (14, 24, 40, 320)
def vo_oxy(muc):
    s = To(80 + 2 * LO, 366 + 2 * LO, 64, 37); X, Y = s.X - LO, s.Y - LO; o = (LO, LO, LO + 80, LO + 366, 14); d = s.hop(*o, .8)
    if muc == "nguy": q = np.maximum(d - 11, -(d - 3)); s.phu(s.aa(d - 13), KHOI); s.phu(s.aa(q), NGUY); O.soc(s, q, 16, 7, KHOI)
    if muc == "thap": s.phu(s.aa(d - 9), KHOI); s.phu(s.aa(d - 6.5), NGA)
    s.phu(s.aa(s.hop(*o, .8, 3, 4)), "#0C0E24", .45); s.phu(s.aa(d), NAVY, giay=1.5); s.bong(d, NAVY_BONG, 5)
    nap = np.maximum(d, np.minimum(Y - 17, 351 - Y)); s.phu(s.aa(nap), NGA, giay=2.); s.phu(s.aa(np.maximum(d, np.abs(Y - 17) - 1.1)), KHOI); s.phu(s.aa(np.maximum(d, np.abs(Y - 351) - 1.1)), KHOI)      # hai nắp trắng ngà
    x, y, w, h = ONG; k = np.maximum(np.abs(X - x - w / 2) - w / 2, np.abs(Y - y - h / 2) - h / 2); s.phu(s.aa(k - 3.4), KHOI); s.phu(s.aa(np.abs(k - 2.6) - .9), VIEN_NAVY, .8); s.phu(s.aa(k), "#090B1E")
    for i in range(20): s.phu(s.aa(np.maximum(np.abs(X - x - w / 2) - 16, np.abs(Y - (y + i * 16 + 8)) - 5.5)), "#1C2352", .9)      # vạch rỗng
    for p in range(10, 100, 10): s.phu(s.aa(np.maximum(np.abs(X - 61.5) - 2.5, np.abs(Y - (y + h - p * 3.2)) - .8)), VIEN_NAVY, .7)
    for p in (50, 25, 10): s.phu(s.aa(np.maximum(np.abs(X - 66) - 7, np.abs(Y - (y + h - p * 3.2)) - 1.5)), "#FFFFFF")
    s.net(d, 3., KHOI); [s.dinh(LO + a, LO + b, 2.3, MUC, .6) for a in (14, 66) for b in (9, 358)]; return s.xong()
def khi_oxy(muc):
    s = O(40, 320, 16, 16)
    for i in range(20):
        y = i * 16 + 8; d = np.maximum(np.abs(s.X - 20) - 17.5, np.abs(s.Y - y) - 6.5)
        if muc == "du": s.phu(s.aa(d), OXY); s.phu(s.aa(np.maximum(d, y + 2.5 - s.Y)), "#36B4CF"); s.phu(s.aa(np.maximum(np.abs(s.X - 20) - 14, np.abs(s.Y - y + 3.6) - .8)), "#D8FAFF")
        if muc == "thap": s.phu(s.aa(np.maximum(np.maximum(np.abs(s.X - 20) - 17.5, np.abs(s.Y - y) - 6.5), (np.abs(np.mod(s.X + s.Y - y, 11.67) - 5.83) - 3.1) * .707)), OXY); s.phu(s.aa(np.abs(d + 1) - 1), OXY)
        if muc == "nguy": s.phu(s.aa(np.minimum(s.da_giac([(2.5, y - 6.5), (15, y - 6.5), (11, y + 6.5), (2.5, y + 6.5)]), s.da_giac([(24, y - 6.5), (37.5, y - 6.5), (37.5, y + 6.5), (20, y + 6.5)]))), NGUY)
    return s.xong()
MUC_OXY = dict(du="trên 50%", thap="50% trở xuống", nguy="10% trở xuống")
for m in ("du", "thap", "nguy"): mon(f"oxy-vo-{m}", outset=LO, hop=[80, 366], ong=ONG, khi="trên 25%" if m == "du" else "25% trở xuống" if m == "thap" else MUC_OXY[m])(lambda m=m: vo_oxy(m)); mon(f"oxy-khi-{m}", ong=ONG, khi=MUC_OXY[m], keo="cắt từ dưới lên, làm tròn lên bội 16 px (5%)")(lambda m=m: khi_oxy(m))
@mon("oxy-kinh", ong=ONG)
def _(): s = O(40, 320, 16, 16); s.phu(s.aa(np.abs(s.X - 7) - 2.2), "#FFFFFF", .16); s.phu(s.aa(np.abs(s.X - 12.5) - .8), "#FFFFFF", .12); s.phu(s.aa(33 - s.X), "#000010", .16); return s.xong()

# ---------------------------------------------------------------- 6. nhãn phím, thẻ tên, huy hiệu nhỏ
def phim(dai):
    s = O(32 + 64 if dai else 44, 46, 64, 16, 41); d = s.hop(4, 4, s.w - 4, 42, 7, .5); m = s.hop(4, 4, s.w - 4, 36, 7, .5); s.phu(s.aa(d), NGA_BONG, giay=1.5); s.phu(s.aa(m), NGA, giay=2.); s.phu(s.aa(np.maximum(np.abs(m) - .8, d + 1)), MUC, .8); s.net(d, 2.6); return s.xong()
mon("phim-ngan", outset=4, hop=[36, 38], chu=MUC, tamChu=[18, 16])(lambda: phim(False)); mon("phim-dai", slice=[16, 16, 16, 16], outset=4, min=[52, 38], chu=MUC, tamChu=["giữa", 16], lat="ngang")(lambda: phim(True))
@mon("the-ten", slice=[24, 34, 24, 34], outset=8, min=[140, 52], chu=CHU, lat="ngang")
def _():
    s = O(68 + 192, 68, 192, 16, 43); w = s.w; o = (8, 8, w - 8, 60, 6); d = s.hop(*o, .8); s.phu(s.aa(s.hop(*o, .8, 2, 4)), "#0C0E24", .45); s.phu(s.aa(d), NAVY, giay=1.8); s.bong(d, NAVY_BONG, 4); s.may(d, (12, 12, w - 12, 56), 6, 1.8, NGA, .85, 16, .6); s.net(d, 3., KHOI)
    for x in (25, w - 25): s.tron(x, 34, 5.4, KHOI); s.tron(x, 34, 4.2, NGA); s.tron(x + .8, 34.8, 2.2, NGA_BONG)      # hai khuy bấm
    return s.xong()
def hieu(loai):
    s = To(32, 32, 64, 47); c = 16
    if loai == "khoa": s.phu(s.aa(s.hop(2, 2, 30, 30, 7, 0)), NGA); s.phu(s.aa(s.hop(4, 4, 28, 28, 5.5, 0)), MUC); O.khoa(s, c, c - 1.6, .88, NGA, MUC)
    if loai == "sua":      # cờ lê trên thẻ cam vát góc, cùng kiểu huy hiệu trên tranh trạm
        P = [(8, 1.5), (30.5, 1.5), (30.5, 24), (24, 30.5), (1.5, 30.5), (1.5, 8)]; d = s.da_giac(P); s.phu(s.aa(d), NGA); s.phu(s.aa(d + 2), MUC); s.phu(s.aa(d + 3.6), CAM); q = s.doan([(9.5, 22.5), (18.5, 13.5)]) - 2.5; r = np.maximum(np.hypot(s.X - 20.5, s.Y - 11.5) - 5.6, -(s.doan([(21, 11), (28, 4)]) - 2.3)); s.phu(s.aa(np.minimum(q, r)), MUC)
    if loai == "canh": P = [(16, 3), (30, 28.5), (2, 28.5)]; d = s.da_giac(P); s.phu(s.aa(d - 2), MUC); s.phu(s.aa(d), CANH); s.phu(s.aa(s.doan([(16, 12), (16, 19)]) - 1.8), MUC); s.tron(16, 24, 2, MUC)
    if loai == "du": s.tron(c, c, 15, NGA); s.tron(c, c, 13, MUC); s.tron(c, c, 11.6, XANH); s.phu(s.aa(s.doan([(9.8, 16.6), (14.3, 21), (22.4, 11.6)]) - 2.1), "#FFFFFF")      # tròn đặc
    if loai in ("thieu", "thieu-navy"):      # vuông rỗng, khác khối tròn đặc của dấu đủ cả khi đen trắng
        m, n = (DO, NGA) if loai == "thieu" else (NGUY, NAVY); s.phu(s.aa(s.hop(2.5, 2.5, 29.5, 29.5, 4, 0)), m); s.phu(s.aa(s.hop(5.3, 5.3, 26.7, 26.7, 2, 0)), n); s.phu(s.aa(np.minimum(s.doan([(10.8, 10.8), (21.2, 21.2)]), s.doan([(21.2, 10.8), (10.8, 21.2)])) - 2.1), m)
    return s.xong()
for t, l in (("huy-hieu-khoa", "khoa"), ("huy-hieu-can-sua", "sua"), ("huy-hieu-canh-bao", "canh"), ("huy-hieu-du", "du"), ("huy-hieu-thieu", "thieu"), ("huy-hieu-thieu-navy", "thieu-navy")): mon(t, hop=[32, 32])(lambda l=l: hieu(l))

def tp(a, b): L = lambda c: float(np.dot(np.where(rgb(c) / 255 <= .04045, rgb(c) / 255 / 12.92, ((rgb(c) / 255 + .055) / 1.055) ** 2.4), (.2126, .7152, .0722))); x, y = sorted((L(a), L(b))); return (y + .05) / (x + .05)
def ghi(bang="khai-bao-ui-2.json"):
    for a, b in ((MUC, CAM), (MUC, CAM_SANG), (MUC, CAM_NHAN), (MUC, XAM), (MUC, XAM_BONG), (MUC, NGA), (MUC, "#DDD8DF"), (CHU, NAVY), (CHU, NAVY_SANG), (DO, NGA), (NGUY, NAVY), ("#FFFFFF", XANH)): assert tp(a, b) >= 4.5, (a, b, tp(a, b))
    kb = {}; n = 0
    for t, (f, k) in B.BO.items(): im = f(); p = RA / f"{t}.webp"; im.save(p, lossless=True, method=6, exact=True); kb[t] = dict(file=f"ui/{t}.webp", w=im.width, h=im.height, **k); n += p.stat().st_size
    (RA / bang).write_text(json.dumps(dict(ghiChu="px ở 1080p. slice: trên, phải, dưới, trái. outset: phần hình tràn ra ngoài hộp nội dung. hop: cỡ hộp nội dung. chu: màu chữ. dich: dời cả hộp hoặc chữ (x, y). kem: hình đặt chồng. CSS: border-image-repeat round, có fill", images=kb), ensure_ascii=False, indent=1), "utf8"); print(len(kb), "hình", round(n / 1024), "KB"); assert n < 1.5 * 2 ** 20
def kiem_doc():
    """Như bo.kiem nhưng theo chiều dọc, và cho các dải lát repeat-x, repeat-y."""
    for t, (_, k) in B.BO.items():
        im = np.asarray(Image.open(RA / f"{t}.webp").convert("RGBA")).astype(float); T, _, D, _ = k.get("slice", (0,) * 4)
        if "slice" in k and k.get("lat") != "ngang": o = im[T:im.shape[0] - D].transpose(1, 0, 2)
        elif "repeat-x" in k.get("lat", ""): o = im
        elif "repeat-y" in k.get("lat", ""): o = im.transpose(1, 0, 2)
        else: continue
        j = np.abs(o[:, 0] - o[:, -1]).mean(); n = np.abs(np.diff(o, axis=1)).mean((0, 2)); assert j <= n.max() * 1.15 + 1e-9, (t, j, n.max())
if __name__ == "__main__": ghi(); B.kiem(); kiem_doc()
