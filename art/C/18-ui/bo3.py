"""ART-57 nhóm A: thành phần thêm cho các màn U2, và miếng nền cho cụm số trên HUD. python -B -X utf8 bo3.py
Dùng lại bộ vẽ và phép kiểm của bo2.py. Ra WebP và khai-bao-ui-3.json ở greybox-web/anh/ui/. Tờ kiểm: to_bo3.py."""
import bo as B, bo2 as B2
from bo2 import *
B.BO.clear()
XAM_KHOA = "#6A6F9C"
def nen_khoa(s, d): s.phu(s.aa(d), NAVY, giay=1.5); O.soc(s, d, 16, 5, "#454C86", .75)
def nguy_hiem(s, d, a=1.): s.phu(s.aa(d), CANH, a); O.soc(s, d, 16, 7, KHOI, a)      # sọc vàng đen của dải cảnh báo
def bong_do(s, o, run, dx=2, dy=4, a=.48): s.phu(s.aa(s.hop(*o, run, dx, dy)), "#0C0E24", a)

# ================================================================ A1. dùng chung sáu màn
# ---------------------------------------------------------------- dòng danh sách, cao 72 và 88
def dong(tt):
    g = 24; s = O(2 * g + 192, 2 * g + 32, 192, 16, 51); w, h = s.w, s.h; d = s.hop(4, 4, w - 4, h - 4, 7, .6)
    if tt in ("thuong", "tro"):
        s.phu(s.aa(d), NAVY_SANG, .7 if tt == "thuong" else .95, 1.2); s.phu(s.aa(np.maximum(np.abs(s.Y - (h - 10)) - .8, np.abs(np.mod(s.X, 16) - 8) - 4.6)) * s.aa(d + 8), VIEN_NAVY, .5)
        if tt == "tro": s.net(d, 3.4, "#C3C9E6")
    if tt == "chon": s.phu(s.aa(d), NGA, giay=2.2); s.bong(d, NGA_BONG, 4); s.phu(s.aa(np.maximum(d, s.X - 15)), CAM); s.phu(s.aa(np.maximum(d, np.abs(s.X - 15.8) - 1)), MUC); s.net(d, 3.8)
    if tt == "khoa": nen_khoa(s, d); s.net(d, 2.4, XAM_KHOA)
    if tt == "het": s.phu(s.aa(d), "#23264A", .9, 1.); O.soc(s, d, 16, 2.2, "#5C6294", .75); O.soc(s, d, 16, 2.2, "#5C6294", .75, True); s.may(d, (0, 0, w, h), 1.4, 2.6, "#A9B4E6", 1, 16, .55)
    return s.xong()
for tt in ("thuong", "tro", "chon", "khoa", "het"): mon(f"dong-{tt}", slice=[24] * 4, outset=4, min=[96, 60], nen="chỉ đặt trên khung navy", chu=MUC if tt == "chon" else CHU, **({"kem": "dau-chon", "neoKem": "giữa cạnh trái, lùi ra ngoài 9 px"} if tt == "chon" else {"kem": "huy-hieu-khoa"} if tt == "khoa" else {}))(lambda tt=tt: dong(tt))
@mon("dau-chon", hop=[24, 30])
def _(): s = To(24, 30, 64, 53); O.tg(s, [(4, 5), (4, 25), (18, 15)], CAM); return s.xong()

# ---------------------------------------------------------------- thẻ vật phẩm 150 x 170 và thẻ lớn
def the_vat(tt):
    s = To(150 + 2 * LN, 170 + 2 * LN, 64, 55); w, h = s.w, s.h; o = (LN, LN, w - LN, h - LN, 10); d = s.hop(*o, .8); y = LN + 126; bong_do(s, o, .8, 2, 3)
    if tt == "khoa": nen_khoa(s, d); s.net(d, 2.6, XAM_KHOA); return s.xong()
    c = tt == "chon"; s.phu(s.aa(d), NGA if c else NAVY_SANG, giay=2.2 if c else 1.5); s.phu(s.aa(np.maximum(d, y - s.Y)), NGA_BONG if c else NAVY, giay=1.5); s.phu(s.aa(np.maximum(np.abs(s.Y - y) - .8, np.maximum(d + 9, np.abs(np.mod(s.X, 12) - 6) - 3.6))), MUC if c else VIEN_NAVY, .7)
    if c: s.phu(s.aa(np.maximum(d, -(d + 7))), CAM); s.phu(s.aa(np.abs(d + 7) - .9), MUC); s.net(d, 3.6)
    else: s.phu(s.aa(np.abs(d + 3.4) - 1.6 if tt == "tro" else np.abs(d + 2.6) - .7), "#C3C9E6" if tt == "tro" else VIEN_NAVY, .95 if tt == "tro" else .7); s.net(d, 4.4 if tt == "tro" else 2.6, KHOI)
    return s.xong()
for tt in ("thuong", "tro", "chon", "khoa"): mon(f"the-vat-{tt}", outset=LN, hop=[150, 170], icon=[27, 16, 96, 96], day=[12, 130, 126, 32], chu=MUC if tt == "chon" else CHU, **({"kem": "dau-chon", "neoKem": "giữa cạnh trái, lùi ra ngoài 9 px"} if tt == "chon" else {"kem": "huy-hieu-khoa"} if tt == "khoa" else {}))(lambda tt=tt: the_vat(tt))
def the_lon(tt):
    g = 28; s = O(2 * g + 192, 2 * g + 64, 192, 16, 57); w, h = s.w, s.h; o = (LN, LN, w - LN, h - LN, 11); d = s.hop(*o, .8); bong_do(s, o, .8, 3, 5)
    if tt == "khoa": nen_khoa(s, d); s.net(d, 3, XAM_KHOA); return s.xong()
    c = tt == "chon"; s.phu(s.aa(d), NGA if c else NAVY, giay=2.2 if c else 1.5); s.bong(d, NGA_BONG if c else NAVY_BONG, 5)
    if c: s.phu(s.aa(np.maximum(d, -(d + 8))), CAM); s.phu(s.aa(np.abs(d + 8) - 1), MUC); s.net(d, 4)
    else: s.phu(s.aa(np.abs(d + 4) - 1.8 if tt == "tro" else np.abs(d + 2.8) - .8), "#C3C9E6" if tt == "tro" else VIEN_NAVY, .95 if tt == "tro" else .6); s.net(d, 5 if tt == "tro" else 3, KHOI)
    return s.xong()
for tt in ("thuong", "tro", "chon", "khoa"): mon(f"the-lon-{tt}", slice=[28] * 4, outset=LN, min=[160, 160], tranh=[14, 14, 392, 292], chuO=[24, 322, 372, 176], chu=MUC if tt == "chon" else CHU, **({"kem": "dau-chon", "neoKem": "giữa cạnh trái, lùi ra ngoài 9 px"} if tt == "chon" else {"kem": "huy-hieu-khoa"} if tt == "khoa" else {}))(lambda tt=tt: the_lon(tt))
@mon("khung-tranh", slice=[36] * 4, outset=6, min=[120, 120])
def _():      # viền đặt đè lên mép tranh trong thẻ lớn: nét mực và bốn góc vải giữ ảnh
    s = To(136, 136, 64, 59); w = 136; d = s.hop(6, 6, w - 6, w - 6, 5, .6); s.phu(s.aa(np.abs(d) - 1.6), KHOI); goc = np.minimum(s.X, w - s.X) + np.minimum(s.Y, w - s.Y); q = np.maximum(s.hop(3, 3, w - 3, w - 3, 5, .4), (goc - 32) * .707); s.phu(s.aa(q), NGA, giay=2.); s.phu(s.aa(np.maximum(np.abs(goc - 27) * .707 - .7, q + 2)), MUC, .4); s.net(q, 2.2); return s.xong()
@mon("gach-mat", hop=[150, 170], kem="huy-hieu-thieu-navy")
def _():      # đè lên thẻ của món sẽ mất: phủ tối và một nét gạch chéo
    s = O(150, 170, 16, 16, 61); d = s.hop(1, 1, 149, 169, 10, .5); s.phu(s.aa(d), KHOI, .52); q = s.doan([(16, 154), (134, 16)]); s.phu(s.aa(np.maximum(q - 6, d)), KHOI); s.phu(s.aa(np.maximum(q - 3.4, d + 2)), NGUY); return s.xong()

# ---------------------------------------------------------------- nút nhỏ 56 x 56: trừ, cộng, mũi tên trái phải
HINH = {"tru": [[(-9, 0), (9, 0)]], "cong": [[(-9, 0), (9, 0)], [(0, -9), (0, 9)]], "trai": [[(5, -9), (-5, 0), (5, 9)]], "phai": [[(-5, -9), (5, 0), (-5, 9)]]}
def nut_nho(k, tt):
    s = To(56 + 2 * LN, 56 + 2 * LN, 64, 63); w = s.w; dy = 3 if tt == "bam" else 0; o = (LN, LN, w - LN, w - LN, 10); d = s.hop(*o, .7, 0, dy); nen = {"thuong": NGA, "tro": "#FFFDF6", "bam": "#DDD8DF", "khoa": XAM}[tt]
    if tt in ("thuong", "tro"): bong_do(s, o, .7, 2 if tt == "thuong" else 3, 4 if tt == "thuong" else 8)
    s.phu(s.aa(d), nen, giay=2.2)
    if tt == "khoa": O.soc(s, d, 16, 5, XAM_BONG, .75)
    elif tt == "bam": nx, ny = s.phap(d); s.phu(s.aa(d) * s.aa(-(d + 5 * np.maximum(0, -.4 * nx - ny))), NGA_BONG)
    else: s.bong(d, NGA_BONG, 5)
    s.net(d, 4.6 if tt == "tro" else 2.8, "#55567A" if tt == "khoa" else MUC); m = np.min([s.doan([(w / 2 + x, w / 2 + dy + y) for x, y in P]) for P in HINH[k]], 0); s.phu(s.aa(m - 2.7), "#55567A" if tt == "khoa" else MUC); return s.xong()
for k in HINH:
    for tt in ("thuong", "tro", "bam", "khoa"): mon(f"nut-{k}-{tt}", outset=LN, hop=[56, 56], dich=[0, -4 if tt == "tro" else 0])(lambda k=k, tt=tt: nut_nho(k, tt))

# ---------------------------------------------------------------- chấm cấp, sao, ghim, mũi tên số
SAO = [((11.2 if i % 2 == 0 else 5) * np.sin(i * np.pi / 5), -(11.2 if i % 2 == 0 else 5) * np.cos(i * np.pi / 5)) for i in range(10)]
def dau_nho(l):
    s = To(28, 28, 64, 65); c = 14
    if l == "cap-dac": s.tron(c, c, 12.6, NGA); s.tron(c, c, 11, MUC); s.tron(c, c, 8.8, CAM); s.tron(c - 2.6, c - 2.8, 2, "#FFD9B0")
    if l == "cap-rong": s.tron(c, c, 12.6, NGA); s.tron(c, c, 11, MUC); s.tron(c, c, 8.4, "#C3C9E6"); s.tron(c, c, 6.8, NAVY)
    if l[:3] == "sao":
        d = s.da_giac([(c + x, c + 1 + y) for x, y in SAO]); s.phu(s.aa(d - 2.6), NGA); s.phu(s.aa(d - 1.2), MUC); s.phu(s.aa(d + .8), CAM if l == "sao-dac" else "#C3C9E6")
        if l == "sao-rong": s.phu(s.aa(d + 2.5), NAVY)
    return s.xong()
for l in ("cap-rong", "cap-dac", "sao-rong", "sao-dac"): mon(l, hop=[28, 28])(lambda l=l: dau_nho(l))
@mon("ghim", hop=[32, 32], dung="món đang cần cho mục tiêu, món tiến trình")
def _():
    s = To(32, 32, 64, 67); kim = s.doan([(13, 19), (5.5, 26.5)]); mu = s.da_giac([(17.5, 3.5), (28.5, 14.5), (25, 17), (22.5, 16), (18.5, 20), (18.5, 24), (16, 25.5), (6.5, 16), (8, 13.5), (12, 13.5), (16, 9.5), (15, 7)])
    m = np.minimum(kim - 1.6, mu); s.phu(s.aa(m - 2.4), NGA); s.phu(s.aa(m - .9), MUC); s.phu(s.aa(mu + 1.2), CAM); s.phu(s.aa(np.maximum(s.doan([(12, 13.5), (18.5, 20)]) - .9, mu + 1)), MUC); return s.xong()
@mon("mui-ten-so", hop=[72, 40], dung="từ số trước sang số sau")
def _(): s = To(72, 40, 64, 69); d = s.da_giac([(6, 14), (40, 14), (40, 5), (65, 20), (40, 35), (40, 26), (6, 26)]); s.phu(s.aa(d - 3), NGA); s.phu(s.aa(d - 1.2), MUC); s.phu(s.aa(d + 1.2), CAM); s.phu(s.aa(np.maximum(d + 1.2, 23 - s.Y)), CAM_BONG); return s.xong()

# ================================================================ A2. miếng nền cụm số HUD: navy mờ dần ở mép, không viền
@mon("nen-so", slice=[28] * 4, outset=16, min=[48, 48], dung="sau số Oxy và Cargo. Một miếng cho cả cụm: x 184 đến 440, y 866 đến 1030, vẽ trước cột Oxy")
def _(): s = To(72, 72, 16, 71); d = s.hop(2, 2, 70, 70, 24, 0); k = np.clip(-d / 18, 0, 1); s.phu(k * k * (3 - 2 * k), "#10143A", .8); return s.xong()

# ================================================================ A3. cảnh báo, thanh cuộn
@mon("dai-canh-bao", slice=[20, 20, 20, 20], outset=6, min=[160, 56], kem="huy-hieu-canh-bao", chu=CHU, lat="ngang")
def _():
    s = O(40 + 192, 68, 192, 16, 73); d = s.hop(6, 6, s.w - 6, 62, 6, .6); bong_do(s, (6, 6, s.w - 6, 62, 6), .6, 2, 3); s.phu(s.aa(d), NAVY, giay=1.5); q = np.maximum(d, 25 - np.abs(s.Y - 34)); q = np.maximum(d, 21 - np.abs(s.Y - 34)); nguy_hiem(s, q); s.phu(s.aa(np.maximum(d, np.abs(np.abs(s.Y - 34) - 21) - 1)), KHOI); s.net(d, 2.8, KHOI); return s.xong()
@mon("khung-canh-bao", slice=[44] * 4, outset=6, min=[150, 150], chu=CHU)
def _():      # một hàng tam giác khâu chạy quanh mép
    g = 44; s = To(2 * g + 128, 2 * g + 128, 128, 75); w = s.w; o = (6, 6, w - 6, w - 6, 11); d = s.hop(*o, .9); bong_do(s, o, .9, 3, 4); s.phu(s.aa(d), NAVY, giay=1.5); s.bong(d, NAVY_BONG, 5); nx, ny = s.phap(d); u = np.where(np.abs(ny) > np.abs(nx), s.X, s.Y) - g; trong = (u > -.5) & (u < w - 2 * g + .5); sau = -d - 9
    s.phu(s.aa(np.maximum((np.abs(np.mod(u, 32) - 16) - sau * .62) * .85, sau - 14)) * trong, CANH); s.phu(s.aa(np.abs(d + 27.5) - .8) * trong, VIEN_NAVY, .6); s.net(d, 3, KHOI)
    for x in (24, w - 24):
        for y in (24, w - 24): O.tg(s, [(x, y - 9), (x + 10, y + 8), (x - 10, y + 8)], CANH, KHOI, 1.6); s.phu(s.aa(s.doan([(x, y - 2), (x, y + 2)]) - 1.1), KHOI); s.tron(x, y + 5.4, 1.2, KHOI)
    return s.xong()
def nut_cb(tt):
    s = O(2 * GN + 192, 2 * GN + 32, 192, 16, 77); w, h = s.w, s.h; dy = 3 if tt == "bam" else 0; o = (LN, LN, w - LN, h - LN, 9); d = s.hop(*o, .7, 0, dy)
    if tt != "bam": bong_do(s, o, .7, 2 if tt == "thuong" else 3, 4 if tt == "thuong" else 8)
    nguy_hiem(s, d); s.phu(s.aa(d + 6.5), KHOI); s.phu(s.aa(d + 8.3), {"thuong": NGA, "tro": "#FFFDF6", "bam": "#DDD8DF"}[tt], giay=2.2); s.net(d, 4.6 if tt == "tro" else 2.8); return s.xong()
for tt in ("thuong", "tro", "bam"): mon(f"nut-canh-bao-{tt}", slice=[GN] * 4, outset=LN, min=[96, 48], chu=MUC, dich=[0, {"bam": 3, "tro": -4}.get(tt, 0)], khoa="nut-phu-khoa")(lambda tt=tt: nut_cb(tt))
def cuon(tay):
    s = To(24, 96, 64, 79); d = s.hop(4, 4, 20, 92, 7, .35); s.phu(s.aa(d), NGA if tay else "#0E1130", 1 if tay else .85, 1.5)
    if tay: s.phu(s.aa(np.maximum(d, s.X * -1 + 15)), NGA_BONG); s.net(d, 2.4)
    else: s.phu(s.aa(np.abs(d) - 1), VIEN_NAVY, .8)
    return s.xong()
mon("cuon-ranh", slice=[16, 8, 16, 8], outset=4, min=[16, 40], lat="dọc")(lambda: cuon(False)); mon("cuon-tay", slice=[16, 8, 16, 8], outset=4, min=[16, 48], lat="dọc")(lambda: cuon(True))

# ================================================================ A4. HUD cảng
@mon("kien-nhan-vo", slice=[15, 14, 15, 14], outset=4, min=[72, 22], long=4, lat="ngang")
def _(): s = O(28 + 64, 30, 64, 16, 81); d = s.hop(4, 4, s.w - 4, 26, 6, .35); s.phu(s.aa(d - 2.8), KHOI, .8); s.phu(s.aa(d), "#0E1130", .95); s.phu(s.aa(np.abs(d) - 1.6), "#CFD6F2"); return s.xong()
def kien_nhan(m):
    s = O(64, 14, 64, 16, 83); x = np.mod(s.X, 16) - 8; y = s.Y - 7; o = np.maximum(np.abs(x) - 6.4, np.abs(y) - 5.6)
    if m == "du": s.phu(s.aa(o), NGA); s.phu(s.aa(np.maximum(o, 1.8 - y)), NGA_BONG)
    if m == "thap": s.phu(s.aa(np.maximum(o, (np.abs(np.mod(x + y, 8) - 4) - 2.1) * .707)), CANH)
    if m == "nguy": s.phu(s.aa(np.maximum(o, 1.5 - np.abs(x + .5 * y) * .9)), NGUY)
    return s.xong()
KN = dict(du="trên 50%", thap="50% trở xuống", nguy="25% trở xuống, thêm huy-hieu-canh-bao")
for m in KN: mon(f"kien-nhan-{m}", w1=[64, 14], lat="ngang, repeat-x, cắt theo bội 16 px", khi=KN[m] + " (mốc do gd-quan quyết)", **({"kem": "huy-hieu-canh-bao"} if m == "nguy" else {}))(lambda m=m: kien_nhan(m))
@mon("doc-vo", slice=[16, 16, 16, 16], outset=4, min=[40, 80], long=5, lat="dọc")
def _(): s = To(48, 96, 64, 85); d = s.hop(4, 4, 44, 92, 8, .5); s.phu(s.aa(d - 2.8), KHOI, .8); s.phu(s.aa(d), "#0E1130", .95); s.phu(s.aa(np.abs(d) - 2), "#CFD6F2"); return s.xong()
def doc(l):
    s = O(30, 64, 64, 16, 87); m = np.ones(s.X.shape)
    if l == "chat-thai":      # bùn đặc lổn nhổn
        s.phu(m, "#8C89AB")
        for x, y, r in ((6, 6, 3.4), (20, 12, 4.6), (11, 24, 4.2), (25, 31, 3.2), (5, 40, 4), (18, 46, 4.8), (27, 58, 3), (9, 57, 3.4)): [s.tron(x, y + k, r, "#4B4870") or s.tron(x - .9, y + k - .9, r * .5, "#B9B6D2") for k in (-64, 0, 64)]
    if l == "nhiet": s.phu(m, CAM); s.phu(s.aa((np.abs(np.mod(s.Y - np.abs(s.X - 15) * .7, 16) - 8) - 3) * .8), CAM_BONG)      # mũi tên bốc lên
    if l == "qua": s.phu(m, CANH); s.soc(-m, 16, 8, KHOI)
    return s.xong()
for l, k in (("chat-thai", "dưới ngưỡng"), ("nhiet", "dưới ngưỡng"), ("qua", "từ ngưỡng trở lên, cả hai thanh, thêm huy-hieu-canh-bao")): mon(f"doc-{l}", h1=[30, 64], lat="dọc, repeat-y, cắt từ dưới lên", khi=k)(lambda l=l: doc(l))
@mon("doc-nguong", hop=[64, 16], dung="đặt ngang thanh dọc tại mức ngưỡng, tâm trùng tâm thanh")
def _(): s = To(64, 16, 64, 89); s.phu(s.aa(np.maximum(np.abs(s.Y - 8) - 2.4, np.abs(s.X - 32) - 18)), KHOI); s.phu(s.aa(np.maximum(np.abs(s.Y - 8) - 1.1, np.maximum(np.abs(s.X - 32) - 17, np.abs(np.mod(s.X, 8) - 4) - 2.6))), "#FFFFFF"); O.tg(s, [(3, 3), (3, 13), (11, 8)], "#FFFFFF", KHOI, 1.6); O.tg(s, [(61, 3), (61, 13), (53, 8)], "#FFFFFF", KHOI, 1.6); return s.xong()
@mon("ic-chat-thai", hop=[36, 36])
def _():
    s = To(36, 36, 64, 91); d = s.hop(7, 6, 29, 31, 4, 0); s.phu(s.aa(d - 2.6), NGA); s.phu(s.aa(d - 1.2), MUC); s.phu(s.aa(d + 1), "#8C89AB"); [s.phu(s.aa(np.maximum(np.abs(s.Y - y) - 1.1, np.abs(s.X - 18) - 12)), MUC) for y in (13, 24)]; g = np.minimum(np.hypot(s.X - 18, s.Y - 20) - 3.6, s.da_giac([(18, 12.5), (21.2, 18.6), (14.8, 18.6)])); s.phu(s.aa(g - 1.4), MUC); s.phu(s.aa(g), NGA); return s.xong()
@mon("ic-nhiet", hop=[36, 36])
def _():
    s = To(36, 36, 64, 93); v = np.minimum(s.doan([(15, 8), (15, 24)]) - 4.6, np.hypot(s.X - 15, s.Y - 26.5) - 7); s.phu(s.aa(v - 2.4), NGA); s.phu(s.aa(v - 1), MUC); s.phu(s.aa(v + 1), NGA); s.phu(s.aa(np.minimum(s.doan([(15, 14), (15, 25)]) - 1.7, np.hypot(s.X - 15, s.Y - 26.5) - 4.2)), CAM)
    for y in (9, 15, 21): q = np.maximum(np.abs(s.X - 27.5) - 3.5, np.abs(s.Y - y) - 1.2); s.phu(s.aa(q - 1.6), NGA); s.phu(s.aa(q), MUC)
    return s.xong()
if __name__ == "__main__":
    toi = "#3D405C"; assert all(tp(c, toi) >= 4.5 for c in ("#FFFFFF", CHU, OXY))      # miếng nền HUD đặt trên vỏ trạm trắng ngà, trường hợp sáng nhất
    ghi("khai-bao-ui-3.json"); tat = dict(B.BO); [B.BO.pop(t) for t, (_, k) in tat.items() if k.get("lat") == "dọc"]; B.kiem(); B.BO.update(tat); kiem_doc()      # hình chỉ lát dọc giữ nguyên bề ngang nên không cần kiểm mạch ngang
    n = sum(p.stat().st_size for p in RA.rglob("*") if p.is_file()); print("cả thư mục ui:", round(n / 1024), "KB"); assert n < 2 * 2 ** 20
