"""ART-72 (GD-120): phủ thử khối sáng tối, bóng đổ lên ảnh chụp trong game. Tính trong tọa độ sàn (u) nên ánh rơi là bầu dục dẹt và bóng đi đúng từ chân vật.
Tranh x (nền tối x màu tối x góc khuất + từng nguồn x tắt dần x bóng), chỗ tự phát sáng giữ nguyên. python -B -X utf8 anh_sang.py hub-hong"""
import json, sys, numpy as np
from pathlib import Path
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from scipy.spatial import ConvexHull
D = Path(__file__).resolve().parent; RA = D.parent / "21-anh-sang"; THO = RA / "tho"; U, R = 1080 / 11.4, 2 ** -.5; W, H = 1920, 1080
CANH = D.parents[2] / "projects/game-moi/greybox-web/anh/canh"


class Noi:
    """Một khung hình 1920 x 1080. ox, oy: điểm sàn (0; 0) nằm ở đâu trên khung."""
    def __init__(s, anh, ox, oy, u=U): s.a = np.asarray(Image.open(anh).convert("RGB"), np.float32); s.ox, s.oy, s.U = ox, oy, u; s.vat = []; s.giu = np.zeros((H, W), np.float32); s.phat = np.zeros((H, W), np.float32); s.trong = np.ones((H, W), bool); Y, X = np.mgrid[:H, :W].astype(np.float32); s.Y, s.X = Y, X; s.gx, s.gy = s.nguoc(X, Y); s.gh = np.zeros((H, W), np.float32); s.goc_toi = np.ones((H, W), np.float32)
    def can(s, x, y, h=0.): return s.ox + (x - y) * s.U * R, s.oy - (x + y) * s.U / 2 - h * s.U * R
    def nguoc(s, X, Y): d, t = (X - s.ox) / (s.U * R), (s.oy - Y) * 2 / s.U; return (t + d) / 2, (t - d) / 2
    def mat(s, ds):
        m = Image.new("L", (W, H)); d = ImageDraw.Draw(m); [d.polygon([tuple(p) for p in v], fill=255) for v in ds]; return np.asarray(m, np.float32) / 255
    def phong(s, da_giac, tuong=2.6, ca=None):
        """Lòng phòng: điểm trên vách lấy chỗ sàn ngay dưới nó. Góc phòng và chân vách tối thêm."""
        san = s.mat([[s.can(*p) for p in da_giac]]) > .5; s.san = san; xa = nd.distance_transform_edt(san) / s.U; s.goc_toi = np.where(san, .62 + .38 * np.clip(xa / 1.3, 0, 1), 1.)
        co = san.any(0); dinh = np.where(co, san.argmax(0), H)[None]; tren = (s.Y < dinh) & (s.Y > dinh - tuong * s.U * R) & co[None]; tren &= True if ca is None else ca; Yb = np.broadcast_to(dinh, (H, W)).astype(np.float32); bx, by = s.nguoc(s.X, Yb); s.gx = np.where(tren, bx, s.gx); s.gy = np.where(tren, by, s.gy); s.gh = np.where(tren, (Yb - s.Y) / (s.U * R), s.gh); s.trong = san | tren | (False if ca is None else ca); s.goc_toi = np.where(tren, .62 + .38 * np.clip(s.gh / 1.0, 0, 1), s.goc_toi)
    def them(s, chan, h, mat=None, do_bong=True):
        """Vật có chiều cao. chan: đa giác chân tính bằng u. mat: mặt nạ điểm ảnh của nó, để không tự tối vì bóng mình. Mỗi điểm trên vật lấy sáng ở mép chân ngay dưới nó."""
        chan = np.array(chan, float)
        if mat is not None:
            m = mat > .5; f = s.mat([[s.can(*p) for p in chan]]) > .5; co = f.any(0)
            if co.any():
                day = H - 1 - f[::-1].argmax(0); cot = np.nonzero(co)[0]; gan = cot[np.abs(np.arange(W)[:, None] - cot[None]).argmin(1)] if W * len(cot) < 4e6 else np.clip(np.arange(W), cot[0], cot[-1]); Yf = np.broadcast_to(day[gan][None], (H, W)).astype(np.float32); bx, by = s.nguoc(s.X, Yf); cao = np.clip((Yf - s.Y) / (s.U * R), 0, h); s.gx, s.gy, s.gh = (np.where(m, n, c) for n, c in ((bx, s.gx), (by, s.gy), (cao, s.gh))); s.goc_toi = np.where(m, .8 + .2 * np.clip(cao / .5, 0, 1), s.goc_toi)
            s.trong |= m
        s.vat.append((chan, h, mat, do_bong))
    def vach(s, mat, h=2.6):
        """Vách: chân lấy ngay mép dưới hình của nó. Không đổ bóng, vì vách bao quanh phòng."""
        m = mat > .5; co = m.any(0)
        if not co.any(): return
        day = np.where(co, H - 1 - m[::-1].argmax(0), 0)[None]; Yf = np.broadcast_to(day, (H, W)).astype(np.float32); bx, by = s.nguoc(s.X, Yf); s.gh = np.where(m, np.clip((Yf - s.Y) / (s.U * R), 0, h), s.gh); s.gx = np.where(m, bx, s.gx); s.gy = np.where(m, by, s.gy); s.trong |= m
    def bong(s, lx, ly, lz, dai=2.1, huong=None, chi=None, toi_da=3.8):
        """Bóng ngược phía nguồn: bắt đầu từ chân vật, rộng bằng vật, dài bằng dai lần chiều cao, đậm ở chân rồi nhạt và nhòe dần. huong: hướng nắng (dx, dy) ngoài trời. chi: chỉ tính một vật."""
        ra = np.zeros((H, W), np.float32); N = 8
        for g, h, mat, co in (s.vat if chi is None else [s.vat[chi]]):
            if not co: continue
            v = g - (lx, ly) if huong is None else np.tile(huong, (len(g), 1)).astype(float); v = v / np.maximum(np.hypot(*v.T), .3)[:, None]; giua = v.mean(0); giua /= np.hypot(*giua) + 1e-6; v = .6 * v + .4 * giua; L = min(dai * h, toi_da); mot = np.zeros((H, W), np.float32)
            for i in range(1, N + 1): q = np.vstack([g, g + v * L * i / N]); q = q[ConvexHull(q + np.random.default_rng(0).normal(0, 1e-4, q.shape)).vertices]; mot += nd.gaussian_filter(s.mat([[s.can(*e) for e in q]]), 1.2 + .9 * i * min(1.5, h)) / N
            mot = mot ** (.4 if chi is not None else .55)
            if mat is not None: mot = mot * (1 - np.clip(mat, 0, 1))
            ra = 1 - (1 - ra) * (1 - mot)
        return np.where(s.gh > .05, ra * .4, ra)
    def vien(s, mat, lx, ly, mau, manh=.9, day=3.5):
        """Viền sáng mỏng ở phía đèn của người."""
        m = mat > .5; ys, xs = np.nonzero(m); cx, cy = s.can(lx, ly, 1.2); v = np.array([cx - xs.mean(), cy - ys.mean()]); v /= np.hypot(*v); lui = nd.shift(m.astype(np.float32), (-v[1] * day, -v[0] * day), order=1); k = np.clip(m - lui, 0, 1); k = nd.gaussian_filter(k, .7) * m; return k[..., None] * np.array(mau, np.float32) * manh
    def cham(s, m=.55):
        ra = np.ones((H, W), np.float32)
        for g, h, mat, _ in s.vat: c = g.mean(0); v = nd.gaussian_filter(s.mat([[s.can(*(c + (p - c) * (1 + .12 / max(np.hypot(*(p - c)), .1)))) for p in g]]), 7) * m; ra *= 1 - (v if mat is None else v * (1 - np.clip(mat, 0, 1)))
        return ra
    def ra(s, nen, mau_nen, nguon, ngoai=None, tran=2.4, quang=.5, nguoi=None, bong_nguoi=.72):
        """nen: mức tối trong phòng. ngoai: mức tối ngoài vách. nguon: dict(x, y, z, tam, mau, manh, bong=True, huong=(dx, dy, độ mở)) - nguồn đầu là nguồn chính."""
        mau = np.array(mau_nen, np.float32) / max(mau_nen); A = np.where(s.trong, nen * s.goc_toi * np.where(s.san | (s.gh > .05), 1., 1.15), ngoai if ngoai is not None else nen)
        A = nd.gaussian_filter(A.astype(np.float32), 5) * s.cham(); M = A[..., None] * mau; s.sang = np.zeros((H, W), np.float32)
        for n in nguon:
            dx, dy = s.gx - n["x"], s.gy - n["y"]; d = np.sqrt(dx * dx + dy * dy + ((s.gh - n["z"]) * .55) ** 2 * (s.gh > .05)); f = np.clip(1 - (d / n["tam"]) ** 2, 0, 1) ** 2 * n["manh"]
            if n.get("huong"): ax, ay, mo = n["huong"]; c = (dx * ax + dy * ay) / (np.hypot(dx, dy) * np.hypot(ax, ay) + 1e-3); f *= np.clip((c - np.cos(np.radians(mo))) / .22, 0, 1) * .92 + .08
            if n.get("bong"): b = s.bong(n["x"], n["y"], n["z"], n.get("dai", 2.7), n.get("nang"), toi_da=n.get("toi_da", 3.8)); f *= 1 - n["bong"] * b; M *= 1 - n.get("toi_them", .7) * b[..., None]
            f = np.where(s.trong, f, f * .35); s.sang += f; M = M + f[..., None] * np.array(n["mau"], np.float32) / max(n["mau"])
        if nguoi is not None: n = nguon[0]; M *= 1 - bong_nguoi * s.bong(n["x"], n["y"], n["z"], n.get("dai_nguoi", 1.12), n.get("nang"), chi=nguoi)[..., None]      # bóng người luôn rõ
        # màn hình của vách và bàn máy: tự sáng lam nhạt, nét trên màn nổi lên theo
        for mat, m_, manh in getattr(s, "man", []): M = M + mat[..., None] * np.array(m_, np.float32) / 255 * manh; o_ = np.dstack([nd.gaussian_filter(mat, 13)] * 3); M = M + o_ * np.array(m_, np.float32) / 255 * manh * .22
        # đèn dẫn hướng: vệt sáng nhỏ ở mép cửa
        e = s.phat[..., None]; M = M * (1 - e) + np.maximum(M, 1.0) * e; o = s.a * np.minimum(M, tran); o = np.where(o > 190, 190 + 65 * (1 - np.exp(-(o - 190) / 65)), o)      # vai sáng, khỏi cháy
        if quang: q = s.a * e * np.minimum(M, 1.4); o = o + sum(np.dstack([nd.gaussian_filter(q[..., i], g) for i in range(3)]) * w for g, w in ((9, .30), (34, .30))) * quang
        k = s.giu[..., None]; o = o * (1 - k) + s.a * k
        if nguoi is not None: n = nguon[0]; o = o + s.vien(s.vat[nguoi][2], n["x"], n["y"], n["mau"], n.get("vien", .75))
        return np.clip(o, 0, 255), M


def ghep(ten, truoc, sau, nguon="", soi=None):
    RA.mkdir(exist_ok=True); o = Image.new("RGB", (W * 2 + 12, H)); a, b = (Image.fromarray(np.uint8(v)) for v in (truoc, sau)); o.paste(a, (0, 0)); o.paste(b, (W + 12, 0)); o.save(RA / f"{ten}.png")
    if soi:
        v = Image.new("RGB", (1600, 900 + 276)); v.paste(b.resize((1600, 900), Image.LANCZOS), (0, 0)); [v.paste(i.convert("L").resize((480, 270), Image.LANCZOS).convert("RGB"), (20 + 500 * k, 903)) for k, i in enumerate((a, b))]; v.save(soi, quality=90)


def khop(G, a):
    """Khung chụp nằm ở đâu trên tranh phòng cùng tỉ lệ: so nét, trả góc trái trên."""
    hp = lambda v: v - nd.gaussian_filter(v, 8); t = hp(a.mean(2))[200:900, 300:1600]; g = hp(G.mean(2)); n = np.zeros_like(g); n[:t.shape[0], :t.shape[1]] = t; c = np.fft.irfft2(np.fft.rfft2(g) * np.conj(np.fft.rfft2(n)), g.shape); y, x = np.unravel_index(c.argmax(), c.shape); return x - 300, y - 200


NGUOI_HUB = (-5.2, 4.0)      # chỗ đứng chung của hai bản Trung tâm


def hub(hong):
    import tach_phong as P, tach_c1 as T
    ma = "HUB-hong" if hong else "HUB"; f = "HUBhong" if hong else "HUBsua"; G, can, d = P.nap(ma); X0, Y0 = khop(G, np.asarray(Image.open(THO / f"{f}.png").convert("RGB"), np.float32)); z = np.s_[Y0:Y0 + H, X0:X0 + W]; o = can(0, 0); s = Noi(THO / f"{f}.png", o[0] - X0, o[1] - Y0); g = G[z]
    mo = np.zeros(G.shape[:2], bool); mo[d[1]:d[1] + 1080, d[0]:d[0] + 1920] = np.asarray(Image.open(D / "gpt/dan-HUB-phong.png").convert("L")) > 127; s.phong(P.E.bat_giac(P.E.SAN["HUB"], .1), ca=mo[z]); ms = P.mat_na(ma, G, d); kh = {k.split("|", 2)[2].split("|")[-1].split(" [")[0]: v for k, v in json.loads((CANH / f"{ma if hong else 'HUB-da-sua'}.json").read_text("utf8"))["images"].items() if v.get("foot")}
    man = lambda *ds: [tuple(float(v) for v in s.nguoc(p[0] + 719 - X0, p[1] + 237 - Y0)) for p in ds]; TAY = {"Máy thở của trạm": (man((728, 530), (768, 560), (912, 455), (872, 426)), 1.7), "Bảng khóa cửa đông": (man((1350, 452), (1405, 490), (1460, 445), (1405, 412)), 1.7), "Vách trạng thái": (man((985, 376), (1246, 376), (1246, 350), (985, 350)), 2.4)}      # ba món nằm liền lớp sàn, chân đọc trên khung
    for t, m in ms.items():
        m = nd.gaussian_filter(nd.binary_dilation(m[z], iterations=1).astype(np.float32), .7)
        if m.max() < .5 or "Ống vòng" in t or t == "Holo bãi vỡ": continue
        if "Vách" in t and t != "Vách trạng thái": s.vach(m); continue
        q = TAY.get(t) or ((kh[t]["foot"], kh[t]["h"]) if t in kh else None)
        if q: s.them(*q, m, do_bong="Vách" not in t)
    # người và lớp chơi (nhãn, mũi tên, khóa, nét đứt chỉ đường) giữ nguyên độ sáng
    px, py = NGUOI_HUB; cx, cy = s.can(px, py); Y_, X_ = s.Y, s.X; e = np.abs(s.a - g).max(2) > 20; tam_ng = (np.abs(X_ - cx) < 30) & (Y_ > cy - 106) & (Y_ < cy + 14); n = nd.binary_fill_holes(nd.binary_closing(e, iterations=3)); n = nd.binary_opening(n, iterations=1); l, k = nd.label(n); sang_ = (s.a.min(2) > 185); dem = np.bincount(l.ravel(), weights=sang_.ravel()); co = np.bincount(l.ravel()); giu = (dem > 25) & (dem / np.maximum(co, 1) > .06) & (co < 14000); giu[0] = False; ui = giu[l] & ~tam_ng; net = sang_ & e; ng = nd.binary_fill_holes(nd.binary_closing(e & tam_ng, iterations=3)) & tam_ng; l2, _ = nd.label(ng); c2 = np.bincount(l2.ravel()); c2[0] = 0; ng = l2 == c2.argmax()
    # vạch sàn cạnh chân dính vào mặt nạ: bỏ phần mảnh, dưới bàn chân chỉ giữ bề ngang của ủng
    ng &= nd.binary_dilation(nd.binary_opening(ng, iterations=4), iterations=3); tren = ng & (s.Y < cy - 24); xs = np.nonzero(tren.any(0))[0]; ng &= (s.Y < cy - 24) | ((s.X > xs.min() + 5) & (s.X < xs.max() + 3)); print("chân người", round(cx), round(cy), "bề ngang", xs.min(), xs.max())
    nguoi = nd.gaussian_filter(ng.astype(np.float32), .7); s.giu = np.maximum(nguoi, nd.gaussian_filter((ui | nd.binary_dilation(net, iterations=2)).astype(np.float32), .8))
    s.phat = np.clip(nd.gaussian_filter(T.den_sang(g).astype(np.float32), 1) * 1.3, 0, 1); s.them([(px - .2, py - .16), (px + .2, py - .16), (px + .2, py + .16), (px - .2, py + .16)], .95, nguoi)
    s.cu = lambda X, Y: man((X, Y))[0]      # điểm đọc trên khung chụp đầu tiên
    return s


def lech(a, b, nguong=14, to=300):
    """Phần khác nhau của hai ảnh cùng chỗ: mặt nạ người hoặc sinh vật."""
    f = lambda n: np.asarray(Image.open(THO / f"{n}.png").convert("RGB"), np.float32); m = np.abs(f(a) - f(b)).max(2) > nguong; m = nd.binary_fill_holes(nd.binary_closing(m, iterations=4)); m = nd.binary_opening(m, iterations=1); l, _ = nd.label(m); c = np.bincount(l.ravel()); c[0] = 0; return (c > to)[l]


NGUOI_BEN = (4.2, 35.2)


def ben():
    """Bến Ember: có chiều cao từng điểm ảnh (canh-ben/ban-do.npz) nên bóng nắng là bóng thật, tính như bản đồ độ sâu nhìn từ phía nắng."""
    import canh_ben as C
    K = C.K; K.S = 1; cx, cz = 2, 34.5; s = Noi(THO / "BEN.png", 960 - (cx - cz) * U * R, 540 + (cx + cz) * U / 2); X, Y = K.sx(cx, cz, 0); x0, y0 = round(X - 960) - 1, round(Y - 540) - 1; z = np.load(D / "canh-ben/ban-do.npz"); ma, cao = z["ma"], z["cao"]; ten = [str(v) for v in z["ten"]]; h0, w0 = ma.shape; M = np.zeros((H, W), ma.dtype); C_ = np.full((H, W), -3., np.float32); b = min(h0, y0 + H); M[:b - y0] = ma[y0:b, x0:x0 + W]; C_[:b - y0] = cao[y0:b, x0:x0 + W]; co = M > 0
    # điểm 3D của từng điểm ảnh: d = x - z theo cột, tổng x + z trừ phần do chiều cao
    d = (s.X - s.ox) / (s.U * R); t = (s.oy - s.Y - C_ * s.U * R) * 2 / s.U; s.gx, s.gy, s.gh = (t + d) / 2, (t - d) / 2, C_; s.co = co; s.mon = lambda *k: np.isin(M, [i for i, v in enumerate(ten, 1) if v.startswith(k)]); s.trong = co
    s.nguoi = lech("BEN", "BEN0", 14, 700)
    # lòng vòng chân là sàn, vẫn nhận sáng
    f = lambda n: np.asarray(Image.open(THO / f"{n}.png").convert("RGB"), np.float32); that = nd.binary_closing(np.abs(f("BEN") - f("BEN0")).max(2) > 14, iterations=1); s.nguoi &= that | (s.Y < s.can(*NGUOI_BEN)[1] - 26); return s
def nang(s, huong, cao=1.75, buoc=.045):
    """Bóng nắng: huong (dx, dz) là hướng nắng đi trên sàn, cao là độ dốc xuống. Trả 0 tới 1, mềm mép."""
    v = np.array([huong[0], huong[1], -cao], float); v /= np.linalg.norm(v); a = np.cross(v, (0, 0, 1.)); a /= np.linalg.norm(a); b = np.cross(v, a); P = np.stack([s.gx, s.gy, s.gh], -1); A, B, T = P @ a, P @ b, P @ v; q = s.co; i, j = ((A - A[q].min()) / buoc).astype(int), ((B - B[q].min()) / buoc).astype(int); n, m = i[q].max() + 5, j[q].max() + 5; D_ = np.full((n, m), 1e6, np.float32); np.minimum.at(D_, (i[q], j[q]), T[q]); D_ = nd.grey_opening(nd.grey_erosion(D_, size=3), size=3); i, j = np.clip(i, 0, n - 1), np.clip(j, 0, m - 1); b_ = (T > D_[i, j] + .3) & q; b_ = nd.binary_opening(b_, iterations=1); return nd.gaussian_filter(b_.astype(np.float32), 3.0)
def c6():
    cx, cz = 49.8, 6.8; s = Noi(THO / "C6.png", 960 - (cx - cz) * U * R, 540 + (cx + cz) * U / 2); s.phong([(40, 0), (56, 0), (56, 12), (40, 12)], tuong=2.45); s.nguoi = lech("C6", "C60", 14, 700); s.quai = lech("C60", "C6trong", 16, 900)
    # vách đông và món ở mép trên đổi theo trạng thái phòng chứ không phải thân Scrapmaw
    s.quai &= ~((s.X > 1190) & (s.Y < 600)) & (s.Y > 70)
    # bỏ quầng bóng cũ dưới chân người: chỗ tối đi đều mà không dính vòng màu hay ủng
    f = np.asarray(Image.open(THO / "C60.png").convert("RGB"), np.float32).mean(2); X0, Y0 = s.can(44.4, 6.2); toi = (s.a.mean(2) < f + 6) & (s.Y > Y0 - 22); s.nguoi &= ~nd.binary_opening(toi, iterations=2) & (np.abs(s.X - X0) < 90) & (np.abs(s.Y - Y0) < 130); return s


if __name__ == "__main__":
    S = "C:/Users/AHy/AppData/Local/Temp/claude/s/932826934893/scratchpad/a68/x.jpg"
    if sys.argv[1] == "hub-hong":
        s = hub(True); at = s.cu; AM, LAM = (255, 158, 74), (92, 142, 255); giua = np.array(at(1090, 690))
        def cua(X, Y, manh, tam=2.7): x, y = at(X, Y); h = giua - (x, y); return dict(x=x, y=y, z=.9, tam=tam, mau=AM, manh=manh, huong=(*h, 56))
        x, y = at(707, 545); vx, vy = at(1115, 392)
        # khung người đứng cố định nên điểm dưới đây đọc thẳng trên ảnh chụp
        XANH = (127, 180, 255); poly = lambda *ds: nd.gaussian_filter(s.mat(ds).astype(np.float32), 1.0)
        s.man = [(poly([(1586, 244), (1652, 276), (1648, 320), (1583, 282)], [(1579, 288), (1620, 313), (1610, 329), (1567, 303)]), XANH, .95), (poly([(1521, 731), (1619, 665), (1639, 699), (1539, 767)]), XANH, .95), (poly([(1209, 80), (1443, 80), (1443, 195), (1209, 195)], [(1228, 207), (1427, 207), (1427, 235), (1228, 235)]), XANH, .5)]
        den = np.zeros((H, W), np.float32); den[482:512, 1799:1805] = 1; den = nd.gaussian_filter(den, .8); s.a0 = s.a; mm = sum(m for m, *_ in s.man)[..., None] * .5; s.a = s.a * (1 - mm) + (s.a @ (.299, .587, .114))[..., None] * np.array((1.15, 1.35, 1.5)) * mm; s.a = s.a * (1 - den[..., None]) + np.array((255, 190, 112), np.float32) * den[..., None]; s.phat = np.maximum(s.phat, den)
        lam = [dict(x=vx, y=vy, z=1.4, tam=3.0, mau=LAM, manh=.55)] + [dict(x=a, y=b, z=.8, tam=2.8, mau=XANH, manh=.5) for a, b in (map(float, s.nguoc(1572, 412)), map(float, s.nguoc(1545, 800)))]      # một nhóm: vách và hai bàn máy
        cx, cy = map(float, s.nguoc(1800, 556)); print("đèn Cảng ở", round(cx, 2), round(cy, 2), "bàn máy", [(round(d["x"], 1), round(d["y"], 1)) for d in lam])
        nguon = [dict(x=x, y=y, z=1.35, tam=7.4, mau=AM, manh=1.75, bong=.92, dai=4.6, toi_da=4.2), cua(1302, 322, 1.0), dict(x=cx, y=cy, z=.6, tam=2.6, mau=AM, manh=.9), cua(1505, 462, .6)] + lam
        o, M = s.ra(.58, (128, 146, 205), nguon, ngoai=.62, nguoi=len(s.vat) - 1); ghep("trung-tam-hong", s.a0, o, soi=S); L = lambda v: v @ (.299, .587, .114); t = s.san & (s.giu < .1); q = L(o)[t] / np.maximum(L(s.a)[t], 1); print("sàn so với tranh hỏng: tối nhất 5%", np.percentile(q, 5).round(2), "sáng nhất 95%", np.percentile(q, 95).round(2), "| độ sáng trung bình sàn", L(o)[t].mean().round(1), "ngoài vách", L(o)[~s.trong].mean().round(1), "nguồn chính ở", round(x, 2), round(y, 2))
    if sys.argv[1] == "hub-sua":
        s = hub(False); at = s.cu; AM, HOLO, LAM = (255, 196, 138), (96, 176, 255), (120, 168, 255); hx, hy = at(1085, 640); bx, by = at(1100, 560)
        nguon = [dict(x=hx, y=hy, z=2.2, tam=7.6, mau=AM, manh=.72, bong=.75, toi_them=.32), dict(x=hx, y=hy, z=.9, tam=3.1, mau=HOLO, manh=.42), dict(x=at(1115, 392)[0], y=at(1115, 392)[1], z=1.4, tam=2.8, mau=LAM, manh=.3)]; giua = np.array(at(1090, 690))
        for X, Y in ((620, 500), (1505, 462)): x, y = at(X, Y); nguon.append(dict(x=x, y=y, z=.9, tam=2.7, mau=(255, 170, 92), manh=.4, huong=(*(giua - (x, y)), 58)))
        o, M = s.ra(.70, (196, 176, 214), nguon, ngoai=.55, quang=.35, nguoi=len(s.vat) - 1, bong_nguoi=.5); ghep("trung-tam-da-sua", s.a, o, soi=S); t = s.san & (s.giu < .1); L = lambda v: v @ (.299, .587, .114); q = L(o)[t] / np.maximum(L(s.a)[t], 1); print("sàn: tối nhất 5%", np.percentile(q, 5).round(2), "sáng nhất 95%", np.percentile(q, 95).round(2), "độ sáng trung bình sàn", L(o)[t].mean().round(1))
    if sys.argv[1] == "ben":
        s = ben(); L = lambda v: v @ (.299, .587, .114); AM, LAM, HP = (255, 176, 96), (112, 172, 255), (255, 150, 66); huong = (.86, -.5); b = nang(s, huong); lum = L(s.a); sat = s.a.max(2) - s.a.min(2); phat = np.clip((lum - 150) / 50, 0, 1) * (sat > 28); s.phat = nd.gaussian_filter(phat.astype(np.float32), 1)
        # người và vật nhặt giữ sáng: vật nhặt nằm trên sàn bến, trắng ngà hoặc xanh ngọc, cùng nhãn của nó
        nhat = np.zeros((H, W), bool)
        for X, Y in ((1228, 88), (1462, 205), (1196, 305)): nhat[Y - 48:Y + 48, X - 44:X + 124] = True
        nhat &= nd.binary_fill_holes(nd.binary_closing((s.a.min(2) > 118) | (s.a[..., 1] > s.a[..., 0] + 14), iterations=3)); phao = np.zeros((H, W), bool)
        for X, Y in ((96, 140), (149, 668), (551, 952), (1301, 990)): phao[Y - 32:Y + 34, X - 16:X + 16] = True
        nguoi = nd.gaussian_filter(s.nguoi.astype(np.float32), .7); s.giu = np.maximum(nguoi, nd.gaussian_filter(nhat.astype(np.float32), .7)); s.phat = np.maximum(s.phat, phao * np.clip((lum - 90) / 60, 0, 1))
        xa = np.hypot(np.maximum(0, np.abs(s.gx - 3.5) - 8), np.maximum(0, np.abs(s.gy - 35.5) - 5)); be = s.mon("Sàn", "Vòng", "Đường", "Cụm", "Trụ", "Ngưỡng", "Cọc", "Tay"); nen = np.where(be, .38, .30) * np.clip(1 - xa / 26, .5, 1); nen = nd.gaussian_filter(nen.astype(np.float32), 4); Mx = nen[..., None] * np.array((128, 150, 215)) / 215 + ((1 - .92 * b) * .22 * np.clip(1 - xa / 30, .4, 1))[..., None] * np.array((190, 205, 255)) / 255
        den = [(3.4, 36.0, -1.6, 6.2, LAM, .95), (.2, 36.0, .9, 6.0, AM, 1.3), (6.1, 31.8, 2.7, 4.2, HP, .6), (2.7, 31.4, -.9, 3.0, LAM, .5), (-7.6, 36.4, .5, 4.2, AM, .55), (-9, 25.5, 2.2, 4.6, AM, .35)] + [(*map(float, s.nguoc(X, Y)), 0., 2.8, (255, 206, 140), .42) for X, Y in ((96, 160), (149, 690), (551, 975), (1301, 1010))]
        for x, y, z, t, mau, manh in den: k = np.sqrt((s.gx - x) ** 2 + (s.gy - y) ** 2 + (.8 * (s.gh - z)) ** 2); Mx = Mx + (np.clip(1 - (k / t) ** 2, 0, 1) ** 2 * manh * (1 - .35 * b))[..., None] * np.array(mau) / 255
        # bóng người rơi thẳng xuống sàn bến thấp hơn 2 u, không dời theo nắng (luật 4.3: cỡ 75%, đậm 40%, nhòe 3 px)
        X0, Y0 = s.can(*NGUOI_BEN, -2.); bn = np.exp(-(((s.X - X0) / 30) ** 2 + ((s.Y - Y0) / 19) ** 2) ** 2) * s.mon("Sàn", "Vòng", "Đường") * .62; Mx = Mx * (1 - nd.gaussian_filter(bn, 3))[..., None]
        e = s.phat[..., None]; Mx = Mx * (1 - e) + np.maximum(Mx, 1.05) * e; o = s.a * np.minimum(Mx, 2.2); q = s.a * e; o = o + sum(np.dstack([nd.gaussian_filter(q[..., i], g) for i in range(3)]) * w for g, w in ((8, .22), (30, .22))) * .6; g = s.giu[..., None]; o = o * (1 - g) + s.a * g; vx = nguoi; s.vat = [(np.array([NGUOI_BEN]), 1, nguoi, True)]; o = np.clip(o + s.vien(nguoi, -3, 36.5, AM, .5), 0, 255); ghep("ben-ember", s.a, o, soi=S); print("sáng trung bình: bến", L(o)[be].mean().round(1), "so với trước", (L(o)[be].mean() / lum[be].mean()).round(2), "ngoài bến", (L(o)[~be].mean() / lum[~be].mean()).round(2))
    if sys.argv[1] == "c6":
        s = c6(); L = lambda v: v @ (.299, .587, .114); HP, LAM = (255, 176, 84), (120, 190, 255); lum = L(s.a); tx, ty = 48., 6.; dx, dy = s.gx - tx, s.gy - ty; r_ = np.hypot(dx, dy); goc = np.arctan2(dy, dx)
        # Scrapmaw quấn quanh trụ: ánh hổ phách lọt qua kẽ, thân và chi che thành những ngón bóng dài nhọn dần
        ngon = [(-2.62, 7.6, .30), (-2.02, 5.6, .20), (-1.5, 6.4, .25), (-.98, 4.6, .19), (-.42, 6.6, .24), (.22, 5.2, .22), (.8, 6.0, .26), (1.5, 4.8, .24), (2.15, 6.2, .26), (2.86, 8.2, .30), (3.45, 6.4, .22)]; b = np.zeros((H, W), np.float32); g0 = np.random.default_rng(3)
        for a, dai, rong in ngon:
            t = np.clip((r_ - 1.5) / dai, 0, 1); cong = .16 * np.sin(t * 2.4 + a * 3); lech_ = np.abs(np.angle(np.exp(1j * (goc - a - cong)))) * np.maximum(r_, .8); be_ = rong * 1.9 * (1 - t) ** .75 * (1 + .18 * np.sin(r_ * 5 + a * 7)); b = np.maximum(b, np.clip((be_ - lech_) / (.05 + .22 * t) + .5, 0, 1) * (1 - .45 * t) * (r_ > 1.2) * (t < 1))
        b = np.maximum(b, np.clip((2.25 - r_) / .35, 0, 1)); b = nd.gaussian_filter(b, 2.2); b = np.where(s.gh > .05, b * .8, b)
        neo = [(48, 11.6, 1.5, .55), (48, .3, 1.5, 1.0), (55.6, 6, 1.5, 0.)]      # bắc rạn, nam nguyên, đông vỡ
        nen = np.where(s.trong, .40 * s.goc_toi, .30); M = nd.gaussian_filter(nen.astype(np.float32), 4)[..., None] * np.array((150, 128, 214)) / 214
        f = np.clip(1 - (r_ / 9.2) ** 2, 0, 1) ** 1.7 * 1.55; M = M * (1 - .5 * b[..., None]) + (f * (1 - .97 * b))[..., None] * np.where(s.trong, 1, .3)[..., None] * np.array(HP) / 255
        for x, y, z, manh in neo: k = np.sqrt((s.gx - x) ** 2 + (s.gy - y) ** 2 + ((s.gh - z) * .5) ** 2 * (s.gh > .05)); M = M + (np.clip(1 - (k / 2.9) ** 2, 0, 1) ** 2 * manh)[..., None] * np.array(LAM) / 255
        # người: bóng ngược phía trụ
        px, py = 44.4, 6.2; ng = nd.gaussian_filter(s.nguoi.astype(np.float32), .7); s.them([(px - .2, py - .16), (px + .2, py - .16), (px + .2, py + .16), (px - .2, py + .16)], .95, ng); M = M * (1 - .72 * s.bong(tx, ty, 1.5, 1.5, chi=len(s.vat) - 1))[..., None] * s.cham(.5)[..., None]
        quai = nd.gaussian_filter(s.quai.astype(np.float32), .8); hop = np.zeros((H, W), bool); hop[378:478, 1436:1556] = True; hop &= nd.binary_fill_holes(nd.binary_closing((s.a[..., 1] > s.a[..., 0] * .97) & (s.a[..., 1] > 88), iterations=5)); s.giu = np.maximum(np.maximum(ng, quai), nd.gaussian_filter(hop.astype(np.float32), .7))
        hp = quai * np.clip((s.a[..., 0] - s.a[..., 2] - 90) / 50, 0, 1) * (s.a[..., 0] > 190) * (np.abs(s.X - s.can(tx, ty)[0]) < 120); den = np.clip((lum - 150) / 50, 0, 1) * (s.a[..., 2] - s.a[..., 0] > 30)
        am = np.clip(f / 1.1, 0, 1)[..., None] * .62; goc_ = s.a * (1 - am) + (lum[..., None] * np.array((1.0, 1.04, 1.12))) * am; o = goc_ * np.minimum(M, 2.3); g = s.giu[..., None]; o = o * (1 - g) + s.a * g
        # mặt Scrapmaw giữ sáng, chỉ thêm viền hổ phách từ dưới lên và hạ rất nhẹ phần lưng
        q = s.a * hp[..., None]; o = o + sum(np.dstack([nd.gaussian_filter(q[..., i], z) for i in range(3)]) * w for z, w in ((14, .55), (46, .85), (110, .55))); q = s.a * den[..., None]; o = o + np.dstack([nd.gaussian_filter(q[..., i], 12) for i in range(3)]) * .5
        o = o + s.vien(ng, tx, ty, HP, .8); o = np.where(o > 200, 200 + 55 * (1 - np.exp(-(o - 200) / 55)), o); ghep("phong-scrapmaw", s.a, np.clip(o, 0, 255), soi=S); t = s.san & (s.giu < .1); u = L(o)[t] / np.maximum(lum[t], 1); print("sàn: tối nhất 5%", np.percentile(u, 5).round(2), "sáng nhất 95%", np.percentile(u, 95).round(2))
