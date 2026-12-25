"""ART-68: tách tranh phòng Cinder (C2, C3, C5, C6, C7) thành lớp cho file cảnh, theo đúng tên vách PH-... game đang dùng để ẩn hiện.
python -B -X utf8 tach_cinder.py soi C3 <ra.jpg>  |  dung C3 <ra.pcraft> <thư mục soi>
Vách và cửa: khối bao từ chân và chiều cao trong khai-bao-D.json. Máy: bóng khối đã dựng ở cinder.py. Cụm giữa phòng: tờ gpt/cum/to*-01.png."""
import json, sys, numpy as np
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
    x0, x1, y0, y1 = K.HOP[k.ma]; g = ve_mat(k, [da_giac(k, x0 + 2, x1 - 2, y0 + 2, y1 - 2, 0, -.01)]); m = np.median(a[g], 0); s = 1.4826 * np.median(np.abs(a[g] - m), 0) + 5; return (np.abs(a - m) < 3.2 * s).all(2)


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


def chuan(ma):
    k = K.Kho(ma); a = np.asarray(Image.open(D / f"{ma}-kin.png").convert("RGB"), np.float32).copy(); san = nen_san(k, a); mon = K.khoi(ma).mon; x0, x1, y0, y1 = K.HOP[ma]; vach = [m for m in mon if getattr(m, "tf", None)]; thap = [m for m in mon if not getattr(m, "tf", None)]
    tr = D / f"gpt/{ma}/kin-truoc.png"; cu = np.asarray(Image.open(tr).convert("RGB"), np.float32) if tr.exists() else a; do_ = nd.binary_opening(~nen_san(k, cu), iterations=2)      # đồ đứng có từ trước khi vẽ dày sàn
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
    c = cum(k, a); ds = {**c, **ds}; het = np.zeros(a.shape[:2], bool); ra = {}
    # xếp gần trước: chân thấp nhất trên màn là gần nhất. Vách xa để sau cùng, cánh cửa đứng trước vách để không bị vách bên giành mất một mảng
    xa_ = lambda t: 0 if t not in KB else 1 if KB[t].get("door") else 2 if min(p[1] for p in KB[t]["foot"]) >= y1 - .1 or min(p[0] for p in KB[t]["foot"]) >= x1 - .1 else 0
    for t in sorted(ds, key=lambda t: (xa_(t), -np.percentile(np.nonzero(ds[t])[0], 97) if ds[t].any() else 0)): m = ds[t] & ~het; het |= m; ra.update({t: m} if m.sum() > 300 else {})
    trong = ve_mat(k, [da_giac(k, x0, x1, y0, y1, 0, -.02), *(da_giac(k, *v) for v in VACH_XA[ma])]) | (bv & ve_mat(k, [da_giac(k, *v) for v in VACH_XA[ma]] or [[(0, 0), (1, 0), (0, 1)]]))
    return k, a, ra, trong


def moc_noi(ma):
    """Nối vào khuôn tach_phong.dung: cùng cách tách đèn, vá sàn, ghi file."""
    k, a, ra, trong = chuan(ma); x0, x1, y0, y1 = K.HOP[ma]; w, h = k.co
    def nap(_): T.CO = (w, h); T.GIAY = tuple(round(v * T.TL) for v in T.CO); T.dac.__defaults__ = (4, T.CO, (0, 0)); T.LE = (0, 0); T.KHUNG_PHONG = (0, 0, T.GIAY[0] / T.TL, T.GIAY[1] / T.TL); return a, k.can, (0, 0)
    # vách chỉ hiện khi đứng trong phòng thì đèn để luôn trong tranh vách, khỏi sót ánh lúc vách ẩn
    P.PHONG[ma] = dict(moc=(round((x0 + x1) / 2), round((y0 + y1) / 2)), no=(0, 0), hat=HAT[ma], mon={t: ("L1", "", []) for t in ra}); P.nap = nap; P.NGUONG = 3; P.THUNG = 1000; P.SAN_RIENG = trong; P.MEP = 110; P.mat_na = lambda *_: dict(ra); P.BO = ve_mat(k, [da_giac(k, *v, 0, -.01) for v in BEN[ma]]) & ~trong; rieng = np.zeros((h, w), bool); [rieng.__ior__(m) for t, m in ra.items() if KB.get(t, {}).get("show") == "own"]; goc_den = T.den_sang; T.den_sang = lambda G: goc_den(G) * ~nd.binary_dilation(rieng, iterations=6); P.E.hinh8 = lambda *_: [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]; Image.fromarray(np.uint8(trong * 255)).save(D / f"gpt/dan-{ma}-phong.png")
if __name__ == "__main__":
    v, ma = sys.argv[1:3]
    if v == "soi":
        k, a, ra, trong = chuan(ma); g = np.random.default_rng(4); o = a * np.where(trong[..., None], 1, .45)
        for t, m in ra.items(): c = g.integers(90, 255, 3); o[m] = o[m] * .55 + c * .45; e = m & ~nd.binary_erosion(m, iterations=2); o[e] = c; print(t, int(m.sum()))
        ys, xs = np.nonzero(trong); im = Image.fromarray(np.uint8(np.clip(o, 0, 255))).crop((max(0, xs.min() - 80), max(0, ys.min() - 80), xs.max() + 80, ys.max() + 80)); im.thumbnail((1600, 1300)); im.save(sys.argv[3], quality=88)
    if v == "dung": moc_noi(ma); P.dung(ma, sys.argv[3], sys.argv[4])
