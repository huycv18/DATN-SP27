"""ART-68: tách tranh phòng Cinder (C2, C3, C5, C6, C7) thành lớp cho file cảnh, theo đúng tên vách PH-... game đang dùng để ẩn hiện.
python -B -X utf8 tach_cinder.py soi C3 <ra.jpg>  |  dung C3 <ra.pcraft> <thư mục soi> [số hàng mỗi dải, khi thiếu RAM]
Vách và cửa: khối bao từ chân và chiều cao trong khai-bao-D.json. Máy: bóng khối đã dựng ở cinder.py. Cụm giữa phòng: tờ gpt/cum/to*-01.png."""
import copy, json, sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
from scipy.spatial import ConvexHull
import cinder as K, cinder2 as Q, tach_phong as P, tach_c1 as T
from cat_xanh_nhe import cat
D, U, R = K.D, K.U, K.R; KB = json.loads((D.parents[2] / "projects/game-moi/greybox-web/anh/tam-concept/D/khai-bao-D.json").read_text("utf8"))["images"]
CUM = {"C3": ("CUM-103", "CUM-104"), "C5": ("CUM-105",), "C2": ("CUM-99", "CUM-100", "CUM-101", "CUM-102"), "C7": ("CUM-106", "CUM-107"), "C6": ()}
HAT = {"C3": (1500, 1100, 1590, 1160), "C2": (2300, 1500, 2390, 1560), "C5": (1500, 1100, 1590, 1160), "C6": (1500, 1100, 1590, 1160), "C7": (1500, 1100, 1590, 1160)}
BEN = {"C2": [(-60, 7.8, -60, 60), (7, 23.8, 12.6, 60)], "C3": [(-60, 100, -60, 11.4)], "C5": [(-60, 100, -60, 11.4), (-60, 22.0, -60, 60)], "C6": [(-60, 39.6, -60, 60)], "C7": [(-60, 55.6, -60, 12.4)]}      # phía của phòng khác: phòng đó tự vẽ phần ngoài, hai tờ chồng nhau là lộ mép giấy
VACH_XA = {"C3": [(8, 24, 24, 24.5, 2.75)], "C2": [], "C5": [(26, 40, 24, 24.5, 2.45), (40, 40.5, 12, 24.5, 2.45)], "C6": [(40, 56, 12, 12.5, 2.45)], "C7": [(56, 64, 24, 24.5, 2.45), (64, 64.5, 0, 24.5, 2.45)]}      # vách không chung với phòng nào, nằm liền lớp sàn
LO = {"PH-C2_ngang-C3": (10.35, 12.65, 12, 12.5, 1.95), "PH-C3_ngang-C2": (10.35, 12.65, 11.4, 12.1, 1.75), "PH-C5_ngang-C2": (27.4, 32.6, 11.4, 12.1, 1.75)}      # lòng cửa để trống


def da_giac(k, x0, x1, y0, y1, h, day=0.):
    p = np.array([k.can(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (day, h)]); return [tuple(p[i]) for i in ConvexHull(p).vertices]
def ve_mat(k, ds): m = Image.new("L", k.co); d = ImageDraw.Draw(m); [d.polygon(v, fill=255) for v in ds]; return np.asarray(m) > 0
def bong(k, mon):
    m = Image.new("RGBA", k.co); [k.mon(m, v) for v in mon]; return np.asarray(m)[..., 3] > 60
def nen_san(k, a):
    x0, x1, y0, y1 = K.HOP[k.ma]; g = ve_mat(k, [da_giac(k, x0 + 2, x1 - 2, y0 + 2, y1 - 2, 0, -.01)]); m = np.median(a[g], 0); s = 1.4826 * np.median(np.abs(a[g] - m), 0) + 5; return np.logical_and.reduce([np.abs(a[..., i].astype(np.float32) - m[i]) < 3.2 * s[i] for i in range(3)])


def cum(k, a):
    """Đặt cụm lên tranh, trả mặt nạ từng cụm. Chân đúng tâm trong cinder2.CUM."""
    ra = {}
    for ten in CUM[k.ma]:
        i, j = next((i, t.index(ten)) for i, t in enumerate(Q.TO, 1) if ten in t); im = cat(D / f"gpt/cum/to{i}-01.png"); s = im.width / 1920; gx, gy = Q.GOC_TO[j]; x, y, dx, dy, _ = Q.CUM[ten]; x += 0; b = [round(v * s) for v in (gx - 310, 0, gx + 310, 1080)]; q = im.crop(b); kk = U / Q.PXT / s; q = q.resize((round(q.width * kk), round(q.height * kk)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1, 60, 2)); X, Y = k.can(x, y); X0, Y0 = round(X - 310 * s * kk), round(Y - gy * s * kk); al = np.asarray(q.getchannel("A"), np.float32) / 255
        bg = Image.new("L", k.co); ImageDraw.Draw(bg).polygon([k.can(*p) for p in ((x - dx / 2 - .1, y - dy / 2 - .2), (x + dx / 2 + .05, y - dy / 2 - .2), (x + dx / 2 + .05, y + dy / 2), (x - dx / 2 - .1, y + dy / 2))], fill=150); a *= 1 - np.asarray(bg.filter(ImageFilter.GaussianBlur(7)), np.float32)[..., None] / 255 * .75
        v = np.asarray(q.convert("RGB"), np.float32) * np.array((.8, .76, .9)); z = np.s_[Y0:Y0 + q.height, X0:X0 + q.width]; a[z] = a[z] * (1 - al[..., None]) + v * al[..., None]; m = np.zeros(a.shape[:2], bool); m[z] = al > .5; h = max(.4, round((np.nonzero(al.max(1) > .5)[0].ptp() if hasattr(np.ndarray, "ptp") else np.ptp(np.nonzero(al.max(1) > .5)[0])) / U / R - (dx + dy) * R / 2, 1)); ra[f"{ten} [{dx}x{dy} cao {h}]".replace(".", ",")] = m
    return ra


def dong_sap(k, a):
    """C5: khối bê tông cũ thay bằng vách sập kim loại chép từ C3, ép thấp còn 0,69 vì nó nằm trước người chơi. Trả mặt nạ."""
    k3 = K.Kho("C3"); b = np.asarray(Image.open(D / "C3-kin.png").convert("RGB"), np.float32); H, W = a.shape[:2]; L = b.mean(2); vung = ve_mat(k3, [da_giac(k3, 23.7, 26.1, 13.9, 22.3, 2.9)]); m = vung & (nd.gaussian_filter(L, 1.5) > 44); m = nd.binary_fill_holes(nd.binary_closing(m, iterations=9)) & vung; m = nd.binary_opening(m, iterations=4); l, _ = nd.label(m); c = np.bincount(l.ravel()); c[0] = 0; m = l == c.argmax()
    Y, X = np.mgrid[:H, :W].astype(np.float32); X5, _ = k.can(23.6, 18); X3, _ = k3.can(23.95, 18); xs = X - X5 + X3; doc = lambda kk, x0, Xs: kk.oy - (x0 + (x0 - (Xs - kk.ox) / (U * R))) * U / 2      # đáy vách ở cột Xs
    ys = doc(k3, 23.95, xs) - (doc(k, 23.6, X) - Y) / .69; al = nd.map_coordinates(m.astype(np.float32), [ys, xs], order=1, cval=0); al = nd.gaussian_filter(al, .6); v = np.dstack([nd.map_coordinates(b[..., i], [ys, xs], order=3, cval=0) for i in range(3)]); a[:] = a * (1 - al[..., None]) + v * al[..., None]; sap = al > .4
    # mẩu bê tông cũ còn ló sau vách: chép sàn cách đó 180 px đè lên
    vach = ve_mat(k, [da_giac(k, 25.3, 26.3, 12, 15.6, .7), da_giac(k, 25.3, 26.3, 20.9, 24.6, .7)]); q = ve_mat(k, [da_giac(k, 23.6, 28.2, 14.6, 21.6, 1.4)]) & ~sap & ~vach & (a[..., 0] > 150) & (a[..., 0] > a[..., 2]); q = nd.binary_dilation(nd.binary_fill_holes(nd.binary_closing(q, iterations=8)), iterations=9) & ~sap & ~vach; w = nd.gaussian_filter(q.astype(np.float32), 2)[..., None] * ~sap[..., None]; a[:] = a * (1 - w) + np.roll(a, -180, 1) * w; return sap

KHUAT = {}      # phần khuất sau cánh cửa, tranh gốc không có: tên lớp -> (mặt nạ, ảnh)


def va_c6(k0, a0, ds0):
    """C6: cửa D3 mở thì chỉ cánh cửa mất, khung cửa và tủ ở lại. Đầu vách đông có đủ mặt hồi, vách thấp nối liền sang C7. Mọi điểm đọc trên C6-kin.png, vật liệu lấy từ chính tranh."""
    X_, Y_ = getattr(k0, "goc", (0, 0)); OX, OY = 1780 - X_, 290 - Y_; z = np.s_[OY:1300 - Y_, OX:2960 - X_]; k = copy.copy(k0); k.co = (1180, 1010); k.ox -= OX; k.oy -= OY; a = a0[z]; day = lambda *q: [(x - 1780, y - 290) for x, y in q]      # chỉ tính trong ô quanh hai chỗ sửa cho nhẹ bộ nhớ, a và ds là khung nhìn vào mảng gốc
    ds0["PH-C6_D3_dong"][:] = False; ds0["PH-C6_bac-goc [0,3x0,3]"] = np.zeros_like(ds0["PH-C6_D3_dong"]); ds = {t: m[z] for t, m in ds0.items()}
    def khuat(ten, m, rgb): M = np.zeros(a0.shape[:2], bool); A = np.zeros(a0.shape, np.uint8); M[z] = m; A[z] = np.clip(rgb, 0, 255).round(); KHUAT[ten] = (M, A)
    z1, z2, z5 = [lambda *q, o=o, s=s: day(*[(o[0] + x / s, o[1] + y / s) for x, y in q]) for o, s in (((2000, 420), 4), ((2760, 880), 6), ((2680, 1000), 6))]
    def net(d, day, rong=1.6):      # nét viền mềm
        m = Image.new("L", (k.co[0] * 2, k.co[1] * 2)); ImageDraw.Draw(m).line([(x * 2, y * 2) for x, y in d], fill=255, width=round(rong * 2), joint="curve"); w = np.asarray(m.resize(k.co, Image.BOX), np.float32)[..., None] / 255 * day; return w
    VIEN = np.array((26, 18, 40), np.float32)
    # 1. đầu vách đông: ba mặt đang ngả xám, kéo về màu phần vách bên cạnh rồi viền lại mép
    dinh = ve_mat(k, [z2((345, 100), (668, 308), (487, 422), (325, 308))]); truoc = ve_mat(k, [z2((345, 330), (478, 432), (478, 1190), (345, 1110))]); hoi = ve_mat(k, [z2((490, 432), (668, 318), (668, 1290), (490, 1400))])
    dai = ve_mat(k, [z5((800, 455), (870, 415), (948, 470), (840, 545))]); mat = ve_mat(k, [z5((840, 560), (945, 495), (945, 690), (840, 755))])
    for v, m in ((dinh, z2((0, 0), (230, 0), (330, 100), (290, 270), (0, 75))), (truoc, z2((230, 330), (300, 360), (300, 1050), (230, 1050))), (hoi, z5((250, 1010), (780, 640), (780, 780), (250, 1150))), (dai, z5((300, 850), (700, 500), (800, 560), (400, 860))), (mat, z5((250, 1010), (780, 640), (780, 780), (250, 1150)))):
        q = (v & (a.mean(2) > 75)).astype(np.float32); tham = np.median(a[ve_mat(k, [m]) & (a.mean(2) > 55)], 0); n = nd.gaussian_filter(q, 5) + 1e-3; nhe = np.dstack([nd.gaussian_filter(a[..., i] * q, 5) for i in range(3)]) / n[..., None]
        w = (nd.gaussian_filter(v.astype(np.float32), 1.5) * nd.binary_dilation(v, iterations=2) * (n > .05))[..., None]; a += w * (tham - nhe)
    for d in (z2((495, 188), (668, 308), (668, 1290)), z2((487, 425), (668, 316))): w = net(d, .9); a[:] = a * (1 - w) + VIEN * w
    # C7 vẽ vách thấp cao hơn 4,5 px: nâng dần cả khúc cuối cho thẳng, không bẻ gãy ở mối nối
    Yn, Xn = np.mgrid[1000:1260, 2700:2838].astype(np.float32); o = np.s_[710:970, 920:1058]; f = 1174 - .7125 * (Xn - 2705); nang = 3.6 * np.clip((Xn - 2705) / 133, 0, 1) * np.clip(1 - np.maximum(np.maximum(f - 40 - Yn, Yn - f - 33), 0) / 25, 0, 1); a[o] = np.dstack([nd.map_coordinates(a[..., i], [Yn - 290 + nang, Xn - 1780], order=1) for i in range(3)])
    # 2. vách thấp nam: nối thêm một đoạn cho tới x 56,5, chép từ khúc sau mối ghép trước, che gốc cắt của C7
    dx, dy = 800 / 6, -570 / 6; noi = ve_mat(k, [z5((765, 337), (980, 184), (1152, 288), (1152, 500), (952, 659), (946, 454))]); rong = noi | ve_mat(k, [z5((952, 649), (1156, 490), (1156, 590), (952, 745))]); Y, X = np.mgrid[:a.shape[0], :a.shape[1]].astype(np.float32); X0 = 2838. - 1780; ys, xs = np.nonzero(rong); lech = 3.6 + .9 * np.clip((X[ys, xs] - X0) / 32, 0, 1)
    b = np.stack([nd.map_coordinates(a[..., i], [ys - dy + lech, xs - dx], order=1) for i in range(3)], 1); a[ys, xs] = b; vien = np.maximum(net(z5((765, 341), (948, 451), (952, 661)), .9), net(z5((974, 187), (1148, 290), (1148, 520)), .9, 2)); a[:] = a * (1 - vien) + VIEN * vien
    ds["PH-C6_nam-dong"] |= noi | mat; tren = ve_mat(k, [day((2705, 1128), (2838, 1033), (2838, 1050), (2705, 1140))]); ds["PH-C6_nam-dong"] |= tren
    # 3. khung cửa: cánh chỉ là phần trong lòng, trụ phải theo vách nam, trụ trái theo vách bắc, xà ở lại lanh tô
    canh = ve_mat(k, [z1((148, 186), (185, 167), (670, 480), (735, 592), (735, 1020), (148, 636))]); khung = ve_mat(k, [z1((-6, -14), (160, -30), (975, 390), (975, 1150), (900, 1085), (825, 1088), (735, 1030), (108, 634), (28, 560), (-6, 535)), day((1999, 312), (2010, 315), (2044, 340), (2044, 380), (2016, 425), (1999, 425))])
    phai = khung & ve_mat(k, [z1((680, 455), (800, 380), (900, 330), (980, 385), (980, 1160), (735, 1160), (735, 592), (670, 480))]); trai = khung & ve_mat(k, [z1((-10, -40), (150, 40), (185, 165), (148, 186), (148, 660), (-10, 660)), day((1999, 312), (2010, 315), (2044, 340), (2044, 380), (2016, 425), (1999, 425))])
    ds["PH-C6_D3_dong"][:] = canh; ds["PH-C6_dong-nam"][:] = (ds["PH-C6_dong-nam"] | phai | dinh | truoc | hoi) & ~canh & ~rong; ds["PH-C6_dong-bac"][:] = (ds["PH-C6_dong-bac"] | trai) & ~canh & ~phai; ds["PH-C6_ngang-cua"][:] = (ds["PH-C6_ngang-cua"] | khung) & ~canh & ~phai & ~trai
    # 4. sau cánh cửa: má trong của trụ trái và bậu cửa, để mở ra không thấy sàn loang
    v = a.copy(); ma_ = ve_mat(k, [z1((140, 180), (290, 200), (290, 545), (140, 645))]); ti = np.clip((X - 255) / 37, 0, 1)[..., None]; hat = nd.gaussian_filter(np.random.default_rng(6).normal(0, 9, a.shape[:2]).astype(np.float32), .9)[..., None]; v = np.where(ma_[..., None], np.array((70, 57, 92)) * (1 - ti * .35) + hat * .5, v)
    for d in (z1((282, 230), (282, 545)), z1((140, 645), (282, 545))): w = net(d, .85); v = v * (1 - w) + VIEN * w
    ma_ &= ve_mat(k, [z1((140, 180), (286, 200), (286, 545), (140, 648))]); khuat("PH-C6_dong-bac", ma_, v)
    bau = ve_mat(k, [z1((96, 612), (735, 1024), (830, 1080), (960, 1090), (127, 492), (96, 512))]); v = np.where(bau[..., None], np.array((94, 80, 114)) + hat * .5, a)
    for d, n in ((z1((96, 614), (735, 1026), (830, 1086)), .9), (z1((110, 540), (931, 1064)), .8), (z1((110, 584), (900, 1086)), .35)): w = net(d, n); v = v * (1 - w) + VIEN * w
    # 5. vách bắc sát góc: sàn và vách thấp của C7 phía sau đang vẽ đè lên, nên cho đứng cùng lớp dong-bac. Dải hẹp bac-goc là chỗ chạm đầu vách thấp C7, kéo dài xuống y 545 để công cụ xuất tính chân ở z dưới 13,3
    goc = ve_mat(k, [day((1826, 435), (2000, 314), (2000, 540), (1970, 560), (1826, 458))]); hep = ve_mat(k, [day((1795, 457), (1864, 409), (1887, 392), (1887, 407), (1864, 424), (1864, 545), (1795, 545))]); ds["PH-C6_dong-bac"] |= goc & ~canh; ds["PH-C6_bac-goc [0,3x0,3]"][:] = hep
    vanh = nd.binary_dilation(goc | hep, iterations=8); khuat("C6 nền", bau | vanh, np.where(vanh[..., None], a, v))      # quanh mép lớp, nền giữ tranh gốc chứ không lấp bằng màu sàn


def chuan(ma):
    k = K.Kho(ma); a = np.asarray(Image.open(D / f"{ma}-kin.png").convert("RGB"), np.float32).copy(); san = nen_san(k, a); mon = K.khoi(ma).mon; x0, x1, y0, y1 = K.HOP[ma]; vach = [m for m in mon if getattr(m, "tf", None)]; thap = [m for m in mon if not getattr(m, "tf", None)]
    tr = D / f"gpt/{ma}/kin-truoc.png"; do_ = nd.binary_opening(~(nen_san(k, np.asarray(Image.open(tr).convert("RGB"))) if tr.exists() else san), iterations=2)      # đồ đứng có từ trước khi vẽ dày sàn
    bv = nd.binary_dilation(bong(k, vach), iterations=8) & ~san | do_ & ve_mat(k, [da_giac(k, x0, x1, y1 - .9, y1, 2.3, .06), da_giac(k, x1 - .9, x1, y0, y1, 2.3, .06)]); ds = {}
    for ten, v in KB.items():      # vách, cửa, bệ: theo khai báo cũ
        if not ten.startswith(f"PH-{ma}_") or not v.get("foot"): continue
        f = np.array(v["foot"]); a0, a1, b0, b1 = f[:, 0].min(), f[:, 0].max(), f[:, 1].min(), f[:, 1].max(); h = v["h"]; m = ve_mat(k, [da_giac(k, a0, a1, b0, b1, h + .03)])
        if v.get('door'):      # chân cánh cửa trong tranh lấn vào phòng khoảng nửa u: mở cửa phải mất theo
            m |= ve_mat(k, [da_giac(k, a0 + .1, a1 - .1, b0 - .62, b1, h)]) if b1 - b0 < 1 else ve_mat(k, [da_giac(k, a0 - .62, a1, b0 + .1, b1 - .1, h)])
        o_cua = v.get('door') or '_ngang-' in ten      # cửa mở là lớp này mất hoặc đứng riêng, đừng kéo theo đồ sát vách
        if b0 >= y1 - .1 and not o_cua: m |= bv & ve_mat(k, [da_giac(k, a0, a1, b0 - 1.0, b1, 2.75)])
        if a0 >= x1 - .1 and not o_cua: m |= bv & ve_mat(k, [da_giac(k, a0 - 1.0, a1, b0, b1, 2.75)])
        if ten in LO: p = LO[ten]; m &= ~(ve_mat(k, [da_giac(k, p[0], p[1], p[2], p[2] + .01, p[4], -.1)]) & ve_mat(k, [da_giac(k, p[0], p[1], p[3], p[3] + .01, p[4], -.1)]))
        if ten in LO and v.get('show') == 'unless-shared': m &= nd.binary_dilation(nd.binary_opening((a[..., 0] > 112) & (a[..., 0] > a[..., 2] - 4), iterations=3), iterations=8)      # khung cửa sáng hồng, sàn sau nó thì tối
        ds[ten] = m
    if ma == "C2":      # cả dải máy sát vách nam gom một món
        ds[f"Dải máy vách nam [{x1 - x0:.1f}x0,6 cao 0,6]".replace(".", ",")] = nd.binary_fill_holes(do_ & ve_mat(k, [da_giac(k, x0 + .3, x1, y0, y0 + .75, 1.15)])); thap = []
    for m in thap: n = m.nen[0]; b = nd.binary_fill_holes(nd.binary_closing(nd.binary_dilation(bong(k, [m]), iterations=6) & ~san, iterations=4)); ds[f"{m.ten} [{n[1] - n[0]:.1f}x{n[3] - n[2]:.1f} cao .6]".replace(" .", " 0.").replace(".", ",")] = nd.binary_opening(b, iterations=3)
    if ma == "C5":
        sap = dong_sap(k, a); da = [t for t in ds if "_da-" in t]; tam = {t: np.nonzero(ds[t])[1].mean() for t in da}; cot = np.arange(a.shape[1])[None]; gan = np.argmin([np.abs(cot - tam[t]) for t in da], 0)
        for i, t in enumerate(da): ds[t] = sap & (gan == i)
    if ma == "C6": va_c6(k, a, ds)
    c = cum(k, a); ds = {**c, **ds}; het = np.zeros(a.shape[:2], bool); ra = {}
    # xếp gần trước: chân thấp nhất trên màn là gần nhất. Vách xa để sau cùng, cánh cửa đứng trước vách để không bị vách bên giành mất một mảng
    xa_ = lambda t: 0 if t not in KB else 1 if KB[t].get("door") else 2 if min(p[1] for p in KB[t]["foot"]) >= y1 - .1 or min(p[0] for p in KB[t]["foot"]) >= x1 - .1 else 0
    for t in sorted(ds, key=lambda t: (xa_(t), -np.percentile(np.nonzero(ds[t])[0], 97) if ds[t].any() else 0)): m = ds[t] & ~het; het |= m; ra.update({t: m} if m.sum() > 300 else {})
    trong = ve_mat(k, [da_giac(k, x0, x1, y0, y1, 0, -.02), *(da_giac(k, *v) for v in VACH_XA[ma])]) | (bv & ve_mat(k, [da_giac(k, *v) for v in VACH_XA[ma]] or [[(0, 0), (1, 0), (0, 1)]]))
    return k, np.uint8(np.clip(a, 0, 255).round()), ra, trong


def moc_noi(ma):
    """Nối vào khuôn tach_phong.dung: cùng cách tách đèn, vá sàn, ghi file."""
    k, a, ra, trong = chuan(ma); x0, x1, y0, y1 = K.HOP[ma]; w, h = k.co
    def nap(_): T.CO = (w, h); T.GIAY = tuple(round(v * T.TL) for v in T.CO); T.dac.__defaults__ = (4, T.CO, (0, 0)); T.LE = (0, 0); T.KHUNG_PHONG = (0, 0, T.GIAY[0] / T.TL, T.GIAY[1] / T.TL); return a, k.can, (0, 0)
    # vách chỉ hiện khi đứng trong phòng thì đèn để luôn trong tranh vách, khỏi sót ánh lúc vách ẩn
    P.PHONG[ma] = dict(moc=(round((x0 + x1) / 2), round((y0 + y1) / 2)), no=(0, 0), hat=HAT[ma], mon={t: ("L1", "", []) for t in ra}); P.nap = nap; P.NGUONG = 3; P.THUNG = 1000; P.SAN_RIENG = trong; P.MEP = 110; P.KHUAT = KHUAT; P.mat_na = lambda *_: {t: ra.pop(t) for t in list(ra)}; P.BO = ve_mat(k, [da_giac(k, *v, 0, -.01) for v in BEN[ma]]) & ~trong; rieng = np.zeros((h, w), bool); [rieng.__ior__(m) for t, m in ra.items() if KB.get(t, {}).get("show") == "own"]; goc_den = T.den_sang; T.den_sang = lambda G: goc_den(G) * ~nd.binary_dilation(rieng, iterations=6); P.E.hinh8 = lambda *_: [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]; Image.fromarray(np.uint8(trong * 255)).save(D / f"gpt/dan-{ma}-phong.png")
if __name__ == "__main__":
    v, ma = sys.argv[1:3]
    if v == "soi":
        k, a, ra, trong = chuan(ma); g = np.random.default_rng(4); o = a * np.where(trong[..., None], 1, .45)
        for t, m in ra.items(): c = g.integers(90, 255, 3); o[m] = o[m] * .55 + c * .45; e = m & ~nd.binary_erosion(m, iterations=2); o[e] = c; print(t, int(m.sum()))
        ys, xs = np.nonzero(trong); im = Image.fromarray(np.uint8(np.clip(o, 0, 255))).crop((max(0, xs.min() - 80), max(0, ys.min() - 80), xs.max() + 80, ys.max() + 80)); im.thumbnail((1600, 1300)); im.save(sys.argv[3], quality=88)
    if v == "dung": T.DAI = int(sys.argv[5]) if len(sys.argv) > 5 else 0; moc_noi(ma); P.dung(ma, sys.argv[3], sys.argv[4])
