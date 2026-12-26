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
HAT = {"C3": (2147, 959, 2237, 1019), "C2": (2300, 1500, 2390, 1560), "C5": (1404, 1062, 1494, 1122), "C6": (1833, 1103, 1923, 1163), "C7": (1712, 1116, 1802, 1176)}      # ô sàn trống lấy hạt giấy: dính nét vẽ là hình đó in lặp lại khắp chỗ sàn được vá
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


# Hai đầu vách đông C3 còn đứng, ở hai phía khối sập. px của C3-kin.png
DAU_SAP = [[(2474, 869), (2474, 831), (2498, 819), (2526, 809), (2552, 783), (2572, 763), (2598, 748), (2692, 800), (2701, 823), (2701, 971), (2664, 989), (2628, 963), (2522, 901)],
           [(1804, 203), (1824, 189), (1982, 291), (1980, 314), (1954, 324), (1952, 366), (1968, 402), (1970, 434), (1960, 464), (1964, 528), (1819, 434), (1804, 445)]]
ONG_SAP = [(1924, 154), (2082, 154), (2082, 284), (1989, 289), (1982, 274)]      # ống ngoài vách ngay trên đầu bắc: hình khối sập bắt dính từng khúc
NGOAI_SAP = [(1900, 160), (1900, 330), (1994, 334), (2018, 330), (2104, 349), (2184, 346), (2309, 360), (2350, 414), (2414, 434), (2416, 456), (2384, 472), (2444, 480), (2532, 530), (2594, 589), (2596, 610), (2572, 642), (2600, 664), (2616, 684), (2636, 688), (2675, 655), (2722, 663), (2722, 160)]      # phía ngoài mép trên khối sập: ống và nóc của C3

SUA_N5B = True      # False: đầu bắc khối sập giữ như hình cũ


def hinh_sap(k3, b):
    """Bóng khối sập trong tranh C3."""
    L = b.mean(2); vung = ve_mat(k3, [da_giac(k3, 23.7, 26.1, 13.9, 22.3, 2.9)]); m = vung & (nd.gaussian_filter(L, 1.5) > 44); m = nd.binary_fill_holes(nd.binary_closing(m, iterations=9)) & vung; m = nd.binary_opening(m, iterations=4); l, _ = nd.label(m); c = np.bincount(l.ravel()); c[0] = 0; return l == c.argmax()


def dong_sap(k, a):
    """C5: khối bê tông cũ thay bằng vách sập kim loại chép từ C3, ép thấp còn 0,69 vì nó nằm trước người chơi. Hai đầu vách còn đứng chép đúng cỡ, vì vách C3 ẩn khi người ở C5. Trả mặt nạ khối sập, mặt nạ hai đầu vách."""
    k3 = K.Kho("C3"); b = np.asarray(Image.open(D / "C3-kin.png").convert("RGB"), np.float32); H, W = a.shape[:2]; dau_ = DAU_SAP if SUA_N5B else DAU_SAP[:1]; m = hinh_sap(k3, b) & ~ve_mat(k3, [*dau_, *([ONG_SAP] if SUA_N5B else [])]); l, _ = nd.label(m); c = np.bincount(l.ravel()); c[0] = 0; m = np.isin(l, np.flatnonzero(c > 2000))      # mẩu vụn còn lại sau khi bớt thì bỏ
    o = O_va(k, a, {}, 560, 940, 1490, 1780); d = o.diem(-1233, 767); dau = np.zeros((H, W), bool); dau[o.z] = o.chep(o.mat(*[d(*v) for v in dau_]), -1233, 767, b)      # hai tranh lệch nhau (-1232,6; 767,3) px
    Y, X = np.mgrid[:H, :W].astype(np.float32); X5, _ = k.can(23.6, 18); X3, _ = k3.can(23.95, 18); xs = X - X5 + X3; doc = lambda kk, x0, Xs: kk.oy - (x0 + (x0 - (Xs - kk.ox) / (U * R))) * U / 2      # đáy vách ở cột Xs
    ys = doc(k3, 23.95, xs) - (doc(k, 23.6, X) - Y) / .69; al = nd.map_coordinates(m.astype(np.float32), [ys, xs], order=1, cval=0); al = nd.gaussian_filter(al, .6); v = np.dstack([nd.map_coordinates(b[..., i], [ys, xs], order=3, cval=0) for i in range(3)]); a[:] = a * (1 - al[..., None]) + v * al[..., None]; sap = al > .4
    # mẩu bê tông cũ còn ló sau vách: chép sàn cách đó 180 px đè lên
    vach = ve_mat(k, [da_giac(k, 25.3, 26.3, 12, 15.6, .7), da_giac(k, 25.3, 26.3, 20.9, 24.6, .7)]) | dau; q = ve_mat(k, [da_giac(k, 23.6, 28.2, 14.6, 21.6, 1.4)]) & ~sap & ~vach & (a[..., 0] > 150) & (a[..., 0] > a[..., 2]); q = nd.binary_dilation(nd.binary_fill_holes(nd.binary_closing(q, iterations=8)), iterations=9) & ~sap & ~vach; w = nd.gaussian_filter(q.astype(np.float32), 2)[..., None] * ~(sap | dau)[..., None]; a[:] = a * (1 - w) + np.roll(a, -180, 1) * w; return sap, dau & ~sap

KHUAT = {}      # phần khuất sau cánh cửa, tranh gốc không có: tên lớp -> (mặt nạ, ảnh)
VIEN = np.array((26, 18, 40), np.float32)      # màu nét viền
SUA_N6 = True      # ô thông C2 sang C3: ảnh chụp trong game 2026-12-26 thấy rõ mảng tối
MEM_NGOAI = {"C6": .7}      # làm mềm phần ngoài vách, cách phòng quá 1,5 u, cho nhẹ file: độ mềm theo px. Chỗ này game phủ tối
def chan_tai(k, m, x0, rong):
    """Cỡ ghi trong tên món để công cụ xuất đặt cạnh tây của chân đúng x0, đủ xa để vách phòng kế che được món."""
    ys, xs = np.nonzero(m); d, s = (xs.min() - k.ox) / (U * R), (k.oy - ys.max()) / (U / 2); sau = 2 * x0 - d - s; assert .1 < sau < 6, f"chân món lệch: sâu {sau:.2f} u"; return f"[{rong}x{sau:.2f} cao 0,6]".replace(".", ",")


class O_va:
    """Ô tính quanh một chỗ vá, cho nhẹ bộ nhớ: a và ds là khung nhìn vào mảng gốc. Mọi tọa độ đưa vào là px của <phòng>-kin.png."""
    def __init__(s, k, a, ds, x0, y0, x1, y1):
        X_, Y_ = getattr(k, "goc", (0, 0)); s.goc = (x0, y0); s.z = np.s_[y0 - Y_:y1 - Y_, x0 - X_:x1 - X_]; s.k = copy.copy(k); s.k.co = (x1 - x0, y1 - y0); s.k.ox -= x0 - X_; s.k.oy -= y0 - Y_; s.a0, s.a, s.ds = a, a[s.z], {t: m[s.z] for t, m in ds.items()}; s.ds0 = ds; assert s.a.shape[:2] == (y1 - y0, x1 - x0), "ô vá ra ngoài khổ tranh"
    def diem(s, ox, oy, ti=1): return lambda *q: [(ox + x / ti - s.goc[0], oy + y / ti - s.goc[1]) for x, y in q]      # điểm đọc trên ảnh cắt từ (ox, oy), phóng ti lần
    def mat(s, *ds): return ve_mat(s.k, ds)
    def net(s, d, day, rong=1.6):      # nét viền mềm
        m = Image.new("L", (s.k.co[0] * 2, s.k.co[1] * 2)); ImageDraw.Draw(m).line([(x * 2, y * 2) for x, y in d], fill=255, width=round(rong * 2), joint="curve"); return np.asarray(m.resize(s.k.co, Image.BOX), np.float32)[..., None] / 255 * day
    def ke(s, d, day, v=None): v = s.a if v is None else v; w = s.net(d, day); v[:] = v * (1 - w) + VIEN * w
    def khuat(s, ten, m, rgb): M, A = KHUAT.get(ten) or (np.zeros(s.a0.shape[:2], bool), np.zeros(s.a0.shape, np.uint8)); M[s.z] |= m; A[s.z] = np.clip(rgb, 0, 255).round(); KHUAT[ten] = (M, A)      # hai ô cùng một lớp thì không được chồng nhau

    def chep(s, m, dx, dy, tu=None, goc=(0, 0)):
        """Chép vật liệu vào mặt nạ m từ chỗ cách đó (-dx, -dy) px. tu: mảng của tranh phòng khác, goc: góc trái trên của mảng đó trong tranh. Trả m."""
        ys, xs = np.nonzero(m); gx, gy = (s.z[1].start, s.z[0].start) if tu is None else (s.goc[0] - goc[0], s.goc[1] - goc[1]); ys2, xs2 = ys + gy - dy, xs + gx - dx; assert len(ys) and min(ys2.min(), xs2.min()) >= 0, "chỗ chép ra ngoài tranh"; s.a[ys, xs] = (s.a0 if tu is None else tu)[ys2, xs2]; return m
    def chan_thang(s, ten, p, q, sau=70):
        """Chân vách răng cưa: cắt thẳng theo đường p, q rồi kẻ lại nét."""
        duoi = s.mat([p, q, (q[0], q[1] + sau), (p[0], p[1] + sau)]); s.ke([p, q], .9)
        for t in (ten if isinstance(ten, tuple) else (ten,)): s.ds[t] &= ~duoi

    def keo_mau(s, *cap):
        """Kéo mặt vách bị ngả màu về màu một mảng mẫu cùng mặt. cap: (mặt nạ cần sửa, đa giác mẫu)."""
        a = s.a
        for v, m in cap:
            q = (v & (a.mean(2) > 75)).astype(np.float32); tham = np.median(a[s.mat(m) & (a.mean(2) > 55)], 0); n = nd.gaussian_filter(q, 5) + 1e-3; nhe = np.dstack([nd.gaussian_filter(a[..., i] * q, 5) for i in range(3)]) / n[..., None]
            w = (nd.gaussian_filter(v.astype(np.float32), 1.5) * nd.binary_dilation(v, iterations=2) * (n > .05))[..., None]; a += w * (tham - nhe)

    def dau_vach(s, dx, cao, thap, nang=3.6, them=.9):
        """Đầu nam của vách đông: đủ ba mặt, viền lại, rồi nối vách thấp nam sang phòng kế. Điểm đọc trên C6-kin.png, phòng khác cùng dáng thì dời ngang dx px. nang, them: phòng kế vẽ vách thấp cao hơn mấy px."""
        a, gx, gy = s.a, *s.goc; z2, z5 = s.diem(2760 + dx, 880, 6), s.diem(2680 + dx, 1000, 6)
        dinh, truoc, hoi = s.mat(z2((345, 100), (668, 308), (487, 422), (325, 308))), s.mat(z2((345, 330), (478, 432), (478, 1190), (345, 1110))), s.mat(z2((490, 432), (668, 318), (668, 1290), (490, 1400))); dai, mat = s.mat(z5((800, 455), (870, 415), (948, 470), (840, 545))), s.mat(z5((840, 560), (945, 495), (945, 690), (840, 755)))
        s.keo_mau((dinh, z2((0, 0), (230, 0), (330, 100), (290, 270), (0, 75))), (truoc, z2((230, 330), (300, 360), (300, 1050), (230, 1050))), (hoi, z5((250, 1010), (780, 640), (780, 780), (250, 1150))), (dai, z5((300, 850), (700, 500), (800, 560), (400, 860))), (mat, z5((250, 1010), (780, 640), (780, 780), (250, 1150))))
        for d in (z2((495, 188), (668, 308), (668, 1290)), z2((487, 425), (668, 316))): s.ke(d, .9)
        # phòng kế vẽ vách thấp cao hơn vài px: nâng dần cả khúc cuối cho thẳng, không bẻ gãy ở mối nối
        x0, x1 = 2700 + dx, 2838 + dx; Yn, Xn = np.mgrid[1000:1260, x0:x1].astype(np.float32); f = 1174 - .7125 * (Xn - 2705 - dx); len_ = nang * np.clip((Xn - 2705 - dx) / 133, 0, 1) * np.clip(1 - np.maximum(np.maximum(f - 40 - Yn, Yn - f - 33), 0) / 25, 0, 1); a[1000 - gy:1260 - gy, x0 - gx:x1 - gx] = np.dstack([nd.map_coordinates(a[..., i], [Yn - gy + len_, Xn - gx], order=1) for i in range(3)])
        # nối thêm một đoạn dài 0,5 u, chép từ khúc sau mối ghép trước, che gốc cắt của phòng kế
        bx, by = 800 / 6, -570 / 6; noi = s.mat(z5((765, 337), (980, 184), (1152, 288), (1152, 500), (952, 659), (946, 454))); rong = noi | s.mat(z5((952, 649), (1156, 490), (1156, 590), (952, 745))); ys, xs = np.nonzero(rong); lech = nang + them * np.clip((xs.astype(np.float32) - (2838. + dx - gx)) / 32, 0, 1)
        b = np.stack([nd.map_coordinates(a[..., i], [ys - by + lech, xs - bx], order=1) for i in range(3)], 1); a[ys, xs] = b; vien = np.maximum(s.net(z5((765, 341), (948, 451), (952, 661)), .9), s.net(z5((974, 187), (1148, 290), (1148, 520)), .9, 2)); a[:] = a * (1 - vien) + VIEN * vien
        s.ds[thap] |= noi | mat | s.mat([(x + dx - gx, y - gy) for x, y in ((2705, 1128), (2838, 1033), (2838, 1050), (2705, 1140))]); s.ds[cao][:] = (s.ds[cao] | dinh | truoc | hoi) & ~rong

    def khung_cua(s, ten, canh, khung, trai, phai, ma, bau):
        """Cửa mở thì chỉ cánh mất, khung ở lại. ten: lớp (cánh, vách trái, xà, vách phải). canh: đa giác lòng cửa. khung, trai, phai: danh sách đa giác, xà là phần khung còn lại.
        ma: má trong của trụ, dict(ten=lớp, to=đa giác tô, cat=đa giác cắt, x=mép ngoài, rong=bề ngang có dấu, net=các nét). bau: bậu cửa, dict(to=đa giác, net=[(nét, độ đậm)]). Trả (mặt nạ, ảnh) của bậu cửa để người gọi đưa vào lớp nền."""
        ds, a = s.ds, s.a; tc, tt, tx, tp = ten; canh, khung = s.mat(canh), s.mat(*khung); phai, trai = khung & s.mat(*phai), khung & s.mat(*trai)
        s.ds0[tc][:] = False; ds[tc][:] = canh; ds[tp][:] = (ds[tp] | phai) & ~canh; ds[tt][:] = (ds[tt] | trai) & ~canh & ~phai; ds[tx][:] = (ds[tx] | khung) & ~canh & ~phai & ~trai
        hat = nd.gaussian_filter(np.random.default_rng(6).normal(0, 9, a.shape[:2]).astype(np.float32), .9)[..., None]; X = np.arange(a.shape[1], dtype=np.float32)[None]; ti = np.clip((X - (ma["x"] - s.goc[0])) / ma["rong"], 0, 1)[..., None]
        v = np.where(s.mat(ma["to"])[..., None], np.array((70, 57, 92)) * (1 - ti * .35) + hat * .5, a)
        for d in ma["net"]: s.ke(d, .85, v)
        s.khuat(ma["ten"], s.mat(ma["to"]) & s.mat(ma["cat"]), v); m = s.mat(bau["to"]); v = np.where(m[..., None], np.array((94, 80, 114)) + hat * .5, a)
        for d, n in bau["net"]: s.ke(d, n, v)
        return m, v

    def gom(s, ten, san, *ds):
        """Đồ gắn vách nhô ra xa hơn 1 u phải ẩn theo vách. ds: đa giác phác quanh từng món, viền thật tự dò theo chỗ khác màu sàn."""
        m = s.mat(*ds); g = nd.binary_dilation(m, iterations=6); s.ds[ten] |= nd.binary_erosion(m, iterations=2) | nd.binary_opening(nd.binary_fill_holes(nd.binary_closing(~san[s.z] & g, iterations=3)), iterations=1) & g; return m


def va_c6(k, a, ds):
    """C6: khung cửa D3, đầu vách đông, góc bắc. Điểm đọc trên C6-kin.png, vật liệu lấy từ chính tranh."""
    ds["PH-C6_bac-goc [0,3x0,3]"] = np.zeros_like(ds["PH-C6_D3_dong"]); o = O_va(k, a, ds, 1780, 290, 2960, 1300); o.dau_vach(0, "PH-C6_dong-nam", "PH-C6_nam-dong"); z1, day = o.diem(2000, 420, 4), o.diem(0, 0); goc_ = day((1999, 312), (2010, 315), (2044, 340), (2044, 380), (2016, 425), (1999, 425))
    m, v = o.khung_cua(("PH-C6_D3_dong", "PH-C6_dong-bac", "PH-C6_ngang-cua", "PH-C6_dong-nam"), z1((148, 186), (185, 167), (670, 480), (735, 592), (735, 1020), (148, 636)),
        [z1((-6, -14), (160, -30), (975, 390), (975, 1150), (900, 1085), (825, 1088), (735, 1030), (108, 634), (28, 560), (-6, 535)), goc_], [z1((-10, -40), (150, 40), (185, 165), (148, 186), (148, 660), (-10, 660)), goc_], [z1((680, 455), (800, 380), (900, 330), (980, 385), (980, 1160), (735, 1160), (735, 592), (670, 480))],
        dict(ten="PH-C6_dong-bac", to=z1((140, 180), (290, 200), (290, 545), (140, 645)), cat=z1((140, 180), (286, 200), (286, 545), (140, 648)), x=2035, rong=37, net=(z1((282, 230), (282, 545)), z1((140, 645), (282, 545)))),
        dict(to=z1((96, 612), (735, 1024), (830, 1080), (960, 1090), (127, 492), (96, 512)), net=((z1((96, 614), (735, 1026), (830, 1086)), .9), (z1((110, 540), (931, 1064)), .8), (z1((110, 584), (900, 1086)), .35))))
    # vách bắc sát góc: sàn và vách thấp của C7 phía sau đang vẽ đè lên, nên cho đứng cùng lớp dong-bac. Dải hẹp bac-goc là chỗ chạm đầu vách thấp C7, kéo dài xuống y 545 để công cụ xuất tính chân ở z dưới 13,3
    goc = o.mat(day((1826, 435), (2000, 314), (2000, 540), (1970, 560), (1826, 458))); hep = o.mat(day((1795, 457), (1864, 409), (1864, 545), (1795, 545))); o.ds["PH-C6_dong-bac"] |= goc & ~o.ds["PH-C6_D3_dong"]; o.ds["PH-C6_bac-goc [0,3x0,3]"][:] = hep
    vanh = nd.binary_dilation(goc | hep, iterations=8); o.khuat("C6 nền", m | vanh, np.where(vanh[..., None], a[o.z], v))      # quanh mép lớp, nền giữ tranh gốc chứ không lấp bằng màu sàn
    # V4: đầu tây của vách bắc và đầu vách thấp ngả xám, kéo từng mặt về màu mặt cùng hướng. Điểm đọc trên ảnh soi V4 (phóng 3) và binh-bac (phóng 2)
    o = O_va(k, a, ds, 820, 1000, 1140, 1420); q, r = o.diem(820, 1000, 3), o.diem(880, 1080, 2); tay = r((130, 420), (320, 545), (320, 610), (130, 485))      # mặt hướng tây của vách thấp
    o.keo_mau((o.mat(q((112, 370), (215, 296), (303, 345), (202, 430))), q((330, 250), (430, 180), (480, 215), (380, 290))), (o.mat(q((205, 434), (303, 352), (303, 745), (205, 815))), q((312, 370), (395, 330), (395, 560), (312, 700))), (o.mat(q((110, 374), (197, 434), (197, 930), (110, 880))), tay),
        (o.mat(r((20, 385), (78, 342), (106, 356), (76, 416))), r((120, 370), (330, 510), (330, 535), (110, 385))), (o.mat(r((14, 388), (75, 424), (75, 478), (14, 442))), tay))
    # N3, V8: cụm bình không được giữ phần vách thấp và trụ. Tách hai đầu, đặt lại chân để vách đông C2 che được
    t = next(t for t in ds if t.startswith("Bình ôm")); binh = ds.pop(t); tuong = [t for t in ds if KB.get(t, {}).get("show") == "unless-shared"]
    goc_ = binh.copy()
    for t in tuong: ds[t] = nd.binary_dilation(ds[t], iterations=2); binh &= ~ds[t]
    bac = ve_mat(k, [da_giac(k, 39.4, 43.5, 6, 12.6, 2.6)])
    # bên nam: chân đẩy qua x 40,5. Bên bắc: đứng riêng thì che nhau thành vòng với vách thấp C6 và đầu vách C5, nên theo lớp trụ bắc, lớp này tự ẩn khi người ở C2
    nam = nd.binary_opening(binh & ~bac, iterations=2); ds["PH-C6_tru-bac"] |= goc_ & bac; ds["PH-C6_tay-bac"] &= ~ds["PH-C6_tru-bac"]; ds[f"Bình ôm bên nam cửa {chan_tai(k, nam, 40.55, .3)}"] = nam
    # L5: chân ống của vách đông dính vào dải ống nam, nên còn thò lên vách thấp C7 khi vách đông ẩn. Trả về vách đông
    o = O_va(k, a, ds, 2700, 1020, 2780, 1090); t = next(t for t in ds if t.startswith("Dải ống thấp nam đông")); m = o.ds[t] & o.mat(o.diem(0, 0)((2720, 1034), (2760, 1034), (2763, 1066), (2744, 1055), (2720, 1071))); o.ds[t] &= ~m; o.ds["PH-C6_dong-nam"] |= m


def va_c2(k, a, ds, san):
    """C2: khung cửa D1, D2, đầu vách đông, đồ gắn vách. Điểm đọc bằng mắt trên khung ghép của soat.py, sai số khoảng 4 px, nên soi trước khi dựng."""
    # N4, V1: đồ gắn vách nhô quá 1 u, gồm cả vệt đèn dưới chân
    o = O_va(k, a, ds, 1200, 330, 3860, 1900); b, c, e = o.diem(1172.2, 1213.7), o.diem(1641.1, 597.9), o.diem(2378, 361.1)
    o.gom("PH-C2_bac-2", san, b((128, 470), (190, 470), (205, 585), (150, 605), (128, 600)), b((190, 465), (325, 385), (345, 470), (350, 490), (270, 580), (255, 570), (200, 545)), b((318, 370), (430, 315), (470, 420), (455, 450), (360, 490), (345, 455)), b((400, 462), (432, 440), (436, 452), (404, 472)),
        b((437, 235), (480, 215), (500, 200), (585, 160), (650, 165), (665, 180), (668, 320), (530, 395), (520, 380), (455, 385), (437, 370)), b((452, 386), (505, 372), (522, 384), (468, 420)), b((503, 385), (660, 322), (662, 336), (568, 392), (505, 392)), b((530, 100), (600, 62), (680, 90), (735, 225), (690, 275), (665, 180)), c((200, 600), (270, 600), (332, 650), (332, 698), (300, 720), (258, 800), (205, 700)), c((340, 560), (405, 535), (410, 690), (345, 712)), c((378, 698), (402, 684), (402, 690), (380, 704)))
    tu = o.gom("PH-C2_bac-3", san, c((402, 500), (435, 472), (465, 490), (465, 640), (412, 668), (402, 655)), c((465, 455), (540, 428), (560, 440), (560, 545), (480, 605), (465, 600)), c((440, 653), (464, 638), (464, 645), (442, 658)), c((536, 582), (558, 567), (558, 573), (538, 588)))
    o.ds["PH-C2_bac-2"] &= ~tu      # hai tủ sát D1 nằm vắt qua x 25: để nguyên món ở một lớp
    o.gom("PH-C2_bac-4", san, c((985, 100), (1000, 90), (1045, 160), (1050, 190), (1000, 275), (972, 264), (972, 245), (985, 248)), e((318, 295), (395, 255), (410, 270), (408, 420), (335, 462), (320, 450)), e((405, 225), (520, 180), (530, 330), (425, 405), (408, 380)), e((533, 190), (635, 130), (650, 145), (648, 255), (555, 302), (533, 290)), e((423, 402), (445, 388), (445, 395), (425, 408)), e((523, 334), (545, 320), (545, 327), (525, 340)))
    o.gom("PH-C2_dong-bac", san, e((700, 85), (722, 72), (838, 145), (838, 275), (822, 282), (700, 215)), e((672, 236), (692, 223), (692, 230), (674, 242)), e((800, 284), (822, 298), (820, 303), (800, 290)))
    o.gom("PH-C2_dong-nam", san, e((1325, 550), (1347, 535), (1450, 600), (1450, 695), (1428, 710), (1325, 640)), e((1296, 642), (1318, 656), (1316, 661), (1296, 648)))
    o.ds["PH-C2_bac-2"] &= ~o.mat(c((314, 745), (350, 730), (405, 762), (402, 800), (350, 806), (314, 778)))      # cụm van rơi trên sàn, không gắn vách
    # V5: góc bắc đông là đường thẳng đứng x 3070, vách nào giữ đúng bên vách đó
    g = 3070 - getattr(k, "goc", (0, 0))[0]; ds["PH-C2_dong-bac"][:, :g - 1] = False; ds["PH-C2_bac-4"][:, g + 1:] = False
    # V6, L4: tranh đã vẽ đủ mặt hồi, chỉ bị cắt mất khi tách lớp. Trả về đúng lớp rồi viền lại mép ngoài
    o = O_va(k, a, ds, 3700, 840, 4060, 1320); q, r = o.diem(3700, 840, 2), o.diem(3840, 980, 8); thap = o.mat(r((350, 548), (525, 416), (800, 588), (800, 868), (575, 1018), (560, 720))); o.ds["PH-C2_nam"] |= thap; o.ds["PH-C2_dong-nam"][:] = (o.ds["PH-C2_dong-nam"] | o.mat(q((300, 45), (489, 182), (491, 412), (412, 385), (412, 215), (250, 110)))) & ~thap
    for v in (r((832, -384), (812, 585)), r((796, 600), (796, 862))): o.ke(v, .75)
    dai = next(t for t in ds if t.startswith("Dải máy vách nam")); ds[dai] &= ~(ve_mat(k, [da_giac(k, 39.95, 40.5, 0, 3, 2.4)]) | nd.binary_dilation(ds["PH-C2_dong-nam"], iterations=4))      # tủ trên vách đông không thuộc dải máy
    # N1: cửa D1 trên vách bắc, má trong thấy được ở trụ phải
    o = O_va(k, a, ds, 2100, 640, 2720, 1240); c = o.diem(1641.1, 597.9)
    m, v = o.khung_cua(("PH-C2_D1_dong", "PH-C2_bac-3", "PH-C2_ngang-D1", "PH-C2_bac-4"), c((561, 430), (967, 149), (970, 284), (566, 545)),
        [c((528, 413), (985, 94), (1003, 82), (1003, 268), (985, 294), (970, 288), (566, 549), (528, 575))], [c((520, 420), (561, 392), (561, 430), (566, 545), (566, 590), (520, 590))], [c((967, 149), (967, 80), (1010, 70), (1010, 300), (970, 300), (970, 284))],
        dict(ten="PH-C2_bac-4", to=c((972, 144), (974, 286), (932, 262), (932, 166)), cat=c((972, 144), (974, 286), (936, 262), (936, 166)), x=971 + 1641.1, rong=-37, net=(c((939, 174), (939, 261)), c((972, 285), (939, 261)))),
        dict(to=c((552, 554), (566, 545), (970, 284), (988, 273), (988, 233), (552, 541)), net=((c((552, 555), (970, 285), (988, 274)), .9), (c((556, 541), (988, 236)), .8), (c((556, 548), (988, 255)), .35)))); o.khuat("C2 nền", m, v)
    # N2: cửa D2 trên vách đông, má trong ở trụ trái như D3
    o = O_va(k, a, ds, 3140, 480, 3800, 1110); e = o.diem(2378, 361.1)
    m, v = o.khung_cua(("PH-C2_D2_dong", "PH-C2_dong-bac", "PH-C2_ngang-D2", "PH-C2_dong-nam"), e((862, 214), (886, 200), (1236, 442), (1268, 492), (1266, 642), (862, 357)),
        [e((834, 203), (852, 180), (885, 174), (1250, 426), (1310, 486), (1308, 644), (1290, 657), (1266, 646), (862, 361), (834, 347))], [e((826, 195), (850, 170), (890, 168), (886, 200), (862, 214), (862, 366), (826, 366))], [e((1236, 442), (1250, 420), (1316, 480), (1316, 665), (1266, 665), (1268, 492))],
        dict(ten="PH-C2_dong-bac", to=e((859, 206), (899, 222), (899, 333), (859, 360)), cat=e((859, 206), (897, 222), (897, 333), (859, 360)), x=862 + 2378, rong=37, net=(e((895, 226), (895, 333)), e((859, 359), (895, 333)))),
        dict(to=e((846, 346), (1266, 643), (1296, 662), (1332, 614), (893, 303), (846, 318)), net=((e((846, 347), (1266, 644), (1296, 664)), .9), (e((870, 330), (1330, 611)), .8), (e((858, 340), (1312, 640)), .35)))); o.khuat("C2 nền", m, v)
    for t in ds:      # lỗ nhỏ trong vách: phòng kế sẽ ló qua
        if "_bac-" in t or "_ngang-D" in t or "_dong-" in t: ds[t] = nd.binary_fill_holes(ds[t]) & ~ds["PH-C2_D1_dong"] & ~ds["PH-C2_D2_dong"]
    if SUA_N6: va_n6(k, a, ds)
    # V7: hai trụ cạnh C1 đang mang mẩu vòm của C1. Trụ bắc của C6 cùng cỡ, cùng dáng, không vướng đồ: chép sang cả hai
    b = np.asarray(Image.open(D / "C6-kin.png").convert("RGB").crop((1000, 1240, 1190, 1510)), np.float32); dang = (1056, 1332), (1100, 1300), (1129, 1320), (1129, 1422), (1083, 1453), (1056, 1433)      # dáng trụ, px của C6-kin.png
    for t, dx, dy, thap, du in (("PH-C2_tru-bac", 67, 805, "PH-C2_tay-bac", ((1190, 2095), (1212, 2105), (1212, 2258), (1186, 2264))), ("PH-C2_tru-nam", 362, 1014, "PH-C2_tay-nam", ((1405, 2322), (1470, 2298), (1506, 2322), (1506, 2415), (1405, 2415)))):
        o = O_va(k, a, ds, 1000 + dx, 1240 + dy, 1190 + dx, 1510 + dy); tru = o.mat(o.diem(dx, dy)(*dang)); cu = o.ds[t].copy(); o.chep(cu | tru, dx, dy, b, (1000, 1240)); o.ds[t][:] = tru
        ho = (nd.binary_dilation(tru, iterations=8) | cu | o.mat(o.diem(0, 0)(*du))) & ~tru & ~o.ds[thap]; o.a[:] = T.lap(o.a, ~nd.binary_dilation(ho | tru | o.ds[thap], iterations=3), ho, np.zeros_like(o.a))      # sàn quanh trụ: xóa mẩu vòm cũ


def va_n6(k, a, ds):
    """N6: mở hết lòng ô thông C2 sang C3, hai trụ theo vách hai bên, bỏ mẩu tấm hồng của C1 dính dưới chân trụ trái. Tách riêng để bỏ được, tắt bằng SUA_N6. Điểm đọc trên ảnh soi N6."""
    o = O_va(k, a, ds, 1000, 1600, 1360, 2020); q = o.diem(1000, 1600, 2); a = o.a; long_ = o.mat(q((170, 428), (516, 182), (516, 405), (170, 646))); trai = o.mat(q((98, 400), (170, 425), (170, 684), (98, 640))); phai = o.mat(q((517, 180), (560, 145), (598, 85), (600, 430), (560, 456), (517, 432)))
    for t, m in o.ds.items(): m &= ~(long_ | trai | phai)
    o.ds["PH-C2_bac-1"] |= trai; o.ds["PH-C2_ngang-C3"] |= o.mat(q((171, 375), (516, 130), (516, 181), (171, 427))); o.ds["PH-C2_bac-2"] |= phai; tam = o.mat(q((100, 640), (212, 716), (165, 760), (98, 690))) & ~trai; w = nd.gaussian_filter(nd.binary_dilation(tam, iterations=3).astype(np.float32), 1.5)[..., None] * ~trai[..., None]; a[:] = a * (1 - w) + np.roll(a, -60, 1) * w; o.ds["PH-C2_bac-1"] &= ~tam


def va_c3(k, a, ds):
    """C3: vách đông không ôm mảng ống tối phía sau (V2), màu góc tây bắc (L2)."""
    dau = np.zeros(a.shape[:2], bool); o = O_va(k, a, ds, 1780, 160, 2800, 1020); day = o.diem(0, 0); dau[o.z] = o.mat(*[day(*v) for v in DAU_SAP], day((2636, 688), (2675, 655), (2687, 664), (2686, 679), (2640, 708))); m = np.maximum.accumulate(nd.binary_dilation(hinh_sap(k, a) | dau, iterations=2), 0); m[o.z] &= ~o.mat(day(*NGOAI_SAP)) | nd.binary_dilation(dau, iterations=2)[o.z]; m[o.z] &= ~o.mat(day((2610, 745), (2688, 663), (2722, 663), (2722, 819), (2692, 799), (2600, 747))); ds["PH-C3_dong"] &= m
    # L2: điểm đọc trên ảnh lỗi L2.webp
    o = O_va(k, a, ds, 640, 900, 880, 1280); q = o.diem(634.2, 927.4); tay = q((100, 238), (182, 294), (182, 306), (100, 250))
    o.keo_mau((o.mat(q((50, 70), (62, 52), (112, 20), (122, 40), (90, 80), (80, 90))), q((125, 20), (165, -5), (185, 2), (128, 42))), (o.mat(q((85, 92), (118, 62), (120, 192), (90, 210))), q((124, 62), (180, 30), (184, 170), (126, 192))), (o.mat(q((50, 78), (84, 94), (84, 243), (50, 220))), tay),
        (o.mat(q((88, 210), (118, 190), (132, 200), (100, 222))), q((130, 212), (205, 262), (190, 274), (115, 222))), (o.mat(q((86, 216), (100, 226), (100, 254), (86, 244))), tay))


def va_c5(k, a, ds):
    """C5: hai bên cửa D1 và góc giáp C6. Điểm đọc trên các ảnh lỗi trong vung/soat-cinder/."""
    # V10: trụ tây rộng hơn khối khai, viền của nó ở lại trên sàn khi trụ ẩn. V2, N5a: nối vách thấp tây tới đầu vách C3 (x 24,5), chép từ khúc vách thấp cách đó 14,4 u
    o = O_va(k, a, ds, 1420, 1440, 1680, 1760); o.ds["PH-C5_tru-tay"] |= o.mat(o.diem(1259.4, 1390.5)((319, 110), (353, 87), (390, 113), (390, 226), (364, 244), (319, 214)))
    m = o.chep(o.mat(o.diem(0, 0)((1462, 1641), (1496, 1617), (1529, 1641), (1529, 1678), (1462, 1727))), -965, 682)
    for v in o.ds.values(): v &= ~m
    o.ds["PH-C5_nam-tay"] |= m
    # V3, L8: trụ nguồn trong tranh chỉ thò phần chân và một chấm đèn dưới tấm vách, đèn này còn sáng sang cả C2, C6. Bỏ phần đó, lấp bằng nóc bên dưới (nằm khuất sau sàn C2)
    o = O_va(k, a, ds, 2040, 760, 2580, 1480); day = o.diem(0, 0); o.chep(o.mat(day((2100, 1285), (2170, 1235), (2170, 1340), (2100, 1340))), 0, -110); t = "PH-C5_tru-nguon"; o.chan_thang((t, "PH-C5_nam-dong"), *day((2063, 1310), (2253, 1174))); o.ds["PH-C5_tru-dong"] &= ~o.ds[t]      # lớp trụ nguồn còn phần trên tấm vách, để che mẩu vách C2 khi người ở phòng khác
    # V4: phần khối khai cao hơn đỉnh vách thấp đang ôm chân vách đông, vẽ đè lên góc C6
    o.ds["PH-C5_nam-dong"] &= ~o.mat(day((2262, 1066), (2501, 899), (2540, 925), (2560, 925), (2560, 780), (2262, 780))) | o.mat(o.diem(2359, 827, 4)((188, 600), (188, 440), (205, 408), (290, 368), (352, 326), (372, 311), (402, 315), (427, 342), (431, 370), (431, 432)))      # trừ đoạn ống băng: nền C6 vẽ sau sàn C5 nên ống phải nằm ở lớp vách thấp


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
        sap, dau = dong_sap(k, a); da = [t for t in ds if "_da-" in t]; tam = {t: np.nonzero(ds[t])[1].mean() for t in da}; cot = np.arange(a.shape[1])[None]; gan = np.argmin([np.abs(cot - tam[t]) for t in da], 0)
        for i, t in enumerate(da): ds[t] = (sap | dau) & (gan == i)
        for t in ds: ds[t] = ds[t] if t in da else ds[t] & ~dau
        va_c5(k, a, ds)
    if ma == "C3": va_c3(k, a, ds)
    if ma == "C6": va_c6(k, a, ds)
    if ma == "C2": va_c2(k, a, ds, san)
    if ma == "C7":      # V9: dải máy khí gồm hai nhánh rời, nhánh sát vách tây tách riêng và đẩy chân qua x 56,5 để vách đông C6 che được. Góc trên trái tấm chắn trả về đúng lớp tấm chắn, khỏi thò lên vách C6. Vách thấp và ống sau nó giữ nguyên
        t = next(t for t in ds if t.startswith("Dải máy khí góc nam")); m = ds[t].copy(); m[:, 2390 - getattr(k, "goc", (0, 0))[0]:] = False; ds[t] &= ~m; ds[f"Dải máy khí góc tây {chan_tai(k, m, 56.55, .3)}"] = m; X_, Y_ = getattr(k, "goc", (0, 0)); ds["PH-C7_canh-bac"] |= ve_mat(k, [[(x - X_, y - Y_) for x, y in ((1421, 1114), (1428, 1109), (1428, 1096), (1448, 1096), (1516, 1148), (1516, 1200), (1421, 1196))]])
        o = O_va(k, a, ds, 1740, 1400, 1900, 1580); o.chan_thang("PH-C7_canh-nam", *o.diem(1713, 1254.7)((48, 178), (163, 253)), sau=60)      # L7
    gan_ = ds["PH-C3_tay"] if ma == "C3" else None; cu = a[gan_].copy() if ma == "C3" else None; c = cum(k, a); ds = {**c, **ds}
    if ma == "C3": a[gan_] = cu      # L3: vách thấp tây đứng trước bàn trực, không để bàn vẽ lên mặt vách
    het = np.zeros(a.shape[:2], bool); ra = {}
    # xếp gần trước: chân thấp nhất trên màn là gần nhất. Vách xa để sau cùng, cánh cửa đứng trước vách để không bị vách bên giành mất một mảng
    xa_ = lambda t: 0 if t not in KB else 1 if KB[t].get("door") else 2 if min(p[1] for p in KB[t]["foot"]) >= y1 - .1 or min(p[0] for p in KB[t]["foot"]) >= x1 - .1 else 0
    for t in sorted(ds, key=lambda t: (xa_(t), -np.percentile(np.nonzero(ds[t])[0], 97) if ds[t].any() else 0)): m = ds.pop(t) & ~het; giu = m.sum() > 300; het |= m & giu; ra.update({t: m} if giu else {})
    trong = ve_mat(k, [da_giac(k, x0, x1, y0, y1, 0, -.02), *(da_giac(k, *v) for v in VACH_XA[ma])]) | (bv & ve_mat(k, [da_giac(k, *v) for v in VACH_XA[ma]] or [[(0, 0), (1, 0), (0, 1)]]))
    if ma in MEM_NGOAI:
        w = np.clip((nd.distance_transform_edt(~(trong | het)) - 100) / 60, 0, 1).astype(np.float32)
        for i in range(3): a[..., i] += w * (nd.gaussian_filter(a[..., i], MEM_NGOAI[ma]) - a[..., i])
    return k, np.uint8(np.clip(a, 0, 255).round()), ra, trong


def moc_noi(ma):
    """Nối vào khuôn tach_phong.dung: cùng cách tách đèn, vá sàn, ghi file."""
    k, a, ra, trong = chuan(ma); x0, x1, y0, y1 = K.HOP[ma]; w, h = k.co
    def nap(_): T.CO = (w, h); T.GIAY = tuple(round(v * T.TL) for v in T.CO); T.dac.__defaults__ = (4, T.CO, (0, 0)); T.LE = (0, 0); T.KHUNG_PHONG = (0, 0, T.GIAY[0] / T.TL, T.GIAY[1] / T.TL); return a, k.can, (0, 0)
    # vách chỉ hiện khi đứng trong phòng thì đèn để luôn trong tranh vách, khỏi sót ánh lúc vách ẩn
    P.PHONG[ma] = dict(moc=(round((x0 + x1) / 2), round((y0 + y1) / 2)), no=(0, 0), hat=HAT[ma], mon={t: ("L1", "", []) for t in ra}); P.nap = nap; P.NGUONG = 3; P.THUNG = 1000; P.SAN_RIENG = trong; P.MEP = 110; P.KHUAT = KHUAT; P.HAT_MEM = 5 if ma == "C2" else 0; P.mat_na = lambda *_: {t: ra.pop(t) for t in list(ra)}; P.BO = ve_mat(k, [da_giac(k, *v, 0, -.01) for v in BEN[ma]]) & ~trong; rieng = np.zeros((h, w), bool); [rieng.__ior__(m) for t, m in ra.items() if KB.get(t, {}).get("show") == "own"]; goc_den = T.den_sang; T.den_sang = lambda G: goc_den(G) * ~nd.binary_dilation(rieng, iterations=6); P.E.hinh8 = lambda *_: [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]; Image.fromarray(np.uint8(trong * 255)).save(D / f"gpt/dan-{ma}-phong.png")
if __name__ == "__main__":
    v, ma = sys.argv[1:3]
    if v == "soi":
        k, a, ra, trong = chuan(ma); g = np.random.default_rng(4); o = a * np.where(trong[..., None], 1, .45)
        for t, m in ra.items(): c = g.integers(90, 255, 3); o[m] = o[m] * .55 + c * .45; e = m & ~nd.binary_erosion(m, iterations=2); o[e] = c; print(t, int(m.sum()))
        ys, xs = np.nonzero(trong); im = Image.fromarray(np.uint8(np.clip(o, 0, 255))).crop((max(0, xs.min() - 80), max(0, ys.min() - 80), xs.max() + 80, ys.max() + 80)); im.thumbnail((1600, 1300)); im.save(sys.argv[3], quality=88)
    if v == "dung": T.DAI = int(sys.argv[5]) if len(sys.argv) > 5 else 0; moc_noi(ma); P.dung(ma, sys.argv[3], sys.argv[4])
