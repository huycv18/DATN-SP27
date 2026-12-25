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
    def bong(s, lx, ly, lz, dai=3.2, huong=None):
        """Bóng từ một nguồn, nhạt và nhòe dần theo khoảng cách. huong: hướng nắng (dx, dy) cho ngoài trời."""
        ra = np.zeros((H, W), np.float32); N = 7
        for g, h, mat, co in s.vat:
            if not co: continue
            v = g - (lx, ly) if huong is None else np.tile(huong, (len(g), 1)).astype(float); k = min(h / max(lz - h, .12), 3.) if huong is None else h; t = v * k; L = np.hypot(*t.T).max(); t = t * min(1, dai * min(1, .45 + h * .6) / max(L, 1e-6)); mot = np.zeros((H, W), np.float32)
            for i in range(1, N + 1): p = np.vstack([g, g + t * i / N]); q = p[ConvexHull(p + np.random.default_rng(0).normal(0, 1e-4, p.shape)).vertices]; mot += nd.gaussian_filter(s.mat([[s.can(*e) for e in q]]), 1.5 + 1.3 * i) / N
            if mat is not None: mot = mot * (1 - np.clip(mat, 0, 1))
            ra = 1 - (1 - ra) * (1 - mot)
        return np.where(s.gh > .05, ra * .4, ra)
    def cham(s, m=.55):
        ra = np.ones((H, W), np.float32)
        for g, h, mat, _ in s.vat: c = g.mean(0); v = nd.gaussian_filter(s.mat([[s.can(*(c + (p - c) * (1 + .12 / max(np.hypot(*(p - c)), .1)))) for p in g]]), 7) * m; ra *= 1 - (v if mat is None else v * (1 - np.clip(mat, 0, 1)))
        return ra
    def ra(s, nen, mau_nen, nguon, ngoai=None, tran=2.4, quang=.5):
        """nen: mức tối trong phòng. ngoai: mức tối ngoài vách. nguon: dict(x, y, z, tam, mau, manh, bong=True, huong=(dx, dy, độ mở)) - nguồn đầu là nguồn chính."""
        mau = np.array(mau_nen, np.float32) / max(mau_nen); A = np.where(s.trong, nen * s.goc_toi, ngoai if ngoai is not None else nen)
        A = nd.gaussian_filter(A.astype(np.float32), 5) * s.cham(); M = A[..., None] * mau; s.sang = np.zeros((H, W), np.float32)
        for n in nguon:
            dx, dy = s.gx - n["x"], s.gy - n["y"]; d = np.sqrt(dx * dx + dy * dy + ((s.gh - n["z"]) * .55) ** 2 * (s.gh > .05)); f = np.clip(1 - (d / n["tam"]) ** 2, 0, 1) ** 2 * n["manh"]
            if n.get("huong"): ax, ay, mo = n["huong"]; c = (dx * ax + dy * ay) / (np.hypot(dx, dy) * np.hypot(ax, ay) + 1e-3); f *= np.clip((c - np.cos(np.radians(mo))) / .22, 0, 1) * .92 + .08
            if n.get("bong"): b = s.bong(n["x"], n["y"], n["z"], n.get("dai", 3.2)); f *= 1 - n["bong"] * b; M *= 1 - .22 * b[..., None] * np.clip(f.max() and 1, 0, 1)
            f = np.where(s.trong, f, f * .35); s.sang += f; M = M + f[..., None] * np.array(n["mau"], np.float32) / max(n["mau"])
        e = s.phat[..., None]; M = M * (1 - e) + np.maximum(M, 1.0) * e; o = s.a * np.minimum(M, tran); o = np.where(o > 190, 190 + 65 * (1 - np.exp(-(o - 190) / 65)), o)      # vai sáng, khỏi cháy
        if quang: q = s.a * e * np.minimum(M, 1.4); o = o + sum(np.dstack([nd.gaussian_filter(q[..., i], g) for i in range(3)]) * w for g, w in ((9, .30), (34, .30))) * quang
        k = s.giu[..., None]; return np.clip(o * (1 - k) + s.a * k, 0, 255), M


def ghep(ten, truoc, sau, nguon="", soi=None):
    RA.mkdir(exist_ok=True); o = Image.new("RGB", (W * 2 + 12, H)); a, b = (Image.fromarray(np.uint8(v)) for v in (truoc, sau)); o.paste(a, (0, 0)); o.paste(b, (W + 12, 0)); o.save(RA / f"{ten}.png")
    if soi:
        v = Image.new("RGB", (1600, 900 + 276)); v.paste(b.resize((1600, 900), Image.LANCZOS), (0, 0)); [v.paste(i.convert("L").resize((480, 270), Image.LANCZOS).convert("RGB"), (20 + 500 * k, 903)) for k, i in enumerate((a, b))]; v.save(soi, quality=90)


def hub(hong):
    import tach_phong as P, tach_c1 as T
    ma = "HUB-hong" if hong else "HUB"; f = "HUBhong" if hong else "HUBsua"; G, can, d = P.nap(ma); X0, Y0 = np.load(THO / f"{f}.npy"); z = np.s_[Y0:Y0 + H, X0:X0 + W]; o = can(0, 0); s = Noi(THO / f"{f}.png", o[0] - X0, o[1] - Y0); g = G[z]
    mo = np.zeros(G.shape[:2], bool); mo[d[1]:d[1] + 1080, d[0]:d[0] + 1920] = np.asarray(Image.open(D / "gpt/dan-HUB-phong.png").convert("L")) > 127; s.phong(P.E.bat_giac(P.E.SAN["HUB"], .1), ca=mo[z]); ms = P.mat_na(ma, G, d); kh = {k.split("|", 2)[2].split("|")[-1].split(" [")[0]: v for k, v in json.loads((CANH / f"{ma if hong else 'HUB-da-sua'}.json").read_text("utf8"))["images"].items() if v.get("foot")}
    man = lambda *ds: [tuple(float(v) for v in s.nguoc(*p)) for p in ds]; TAY = {"Máy thở của trạm": (man((728, 530), (768, 560), (912, 455), (872, 426)), 1.7), "Bảng khóa cửa đông": (man((1350, 452), (1405, 490), (1460, 445), (1405, 412)), 1.7), "Vách trạng thái": (man((985, 376), (1246, 376), (1246, 350), (985, 350)), 2.4)}      # ba món nằm liền lớp sàn, chân đọc trên khung
    for t, m in ms.items():
        m = nd.gaussian_filter(nd.binary_dilation(m[z], iterations=1).astype(np.float32), .7)
        if m.max() < .5 or "Ống vòng" in t or t == "Holo bãi vỡ": continue
        q = TAY.get(t) or ((kh[t]["foot"], kh[t]["h"]) if t in kh else None)
        if q: s.them(*q, m, do_bong="Vách" not in t)
    # người và lớp chơi (nhãn, mũi tên, khóa, nét đứt chỉ đường) giữ nguyên độ sáng
    e = np.abs(s.a - g).max(2) > 22; hop = np.zeros((H, W), bool)
    for x0, y0, x1, y1 in ((1028, 458, 1082, 566), (700, 228, 754, 282), (1410, 400, 1560, 514), (1806, 896, 1858, 948), (750, 1040, 802, 1080)): hop[y0:y1, x0:x1] = True
    n = nd.binary_fill_holes(nd.binary_closing(e & hop, iterations=3)) & hop; n = nd.binary_opening(n, iterations=1); net = (s.a.min(2) > 175) & e & (s.Y < 230) & (s.X > 1262) & (s.X < 1700); s.giu = nd.gaussian_filter((n | nd.binary_dilation(net, iterations=2)).astype(np.float32), .8)
    s.phat = np.clip(nd.gaussian_filter(T.den_sang(g).astype(np.float32), 1) * 1.3, 0, 1); px, py = -2.2, 3.6; nguoi = np.zeros((H, W), np.float32); nguoi[458:566, 1028:1082] = s.giu[458:566, 1028:1082]; s.them([(px - .2, py - .16), (px + .2, py - .16), (px + .2, py + .16), (px - .2, py + .16)], .95, nguoi)
    return s


if __name__ == "__main__":
    S = "C:/Users/AHy/AppData/Local/Temp/claude/s/932826934893/scratchpad/a68/x.jpg"
    if sys.argv[1] == "hub-hong":
        s = hub(True); at = lambda X, Y: tuple(float(v) for v in s.nguoc(X, Y)); AM, LAM = (255, 158, 74), (92, 142, 255); giua = np.array(at(1090, 690))
        def cua(X, Y, manh, tam=2.7): x, y = at(X, Y); h = giua - (x, y); return dict(x=x, y=y, z=.9, tam=tam, mau=AM, manh=manh, huong=(*h, 56))
        x, y = at(707, 545); vx, vy = at(1115, 392)
        nguon = [dict(x=x, y=y, z=1.35, tam=6.6, mau=AM, manh=1.7, bong=.9, dai=3.4), cua(1302, 322, .85), cua(1505, 462, .85), cua(545, 680, .5, 2.), dict(x=vx, y=vy, z=1.4, tam=3.0, mau=LAM, manh=.48)]
        o, M = s.ra(.58, (128, 146, 205), nguon, ngoai=.54); ghep("trung-tam-hong", s.a, o, soi=S); L = lambda v: v @ (.299, .587, .114); t = s.san & (s.giu < .1); q = L(o)[t] / np.maximum(L(s.a)[t], 1); print("sàn so với tranh hỏng: tối nhất 5%", np.percentile(q, 5).round(2), "sáng nhất 95%", np.percentile(q, 95).round(2), "| độ sáng trung bình sàn", L(o)[t].mean().round(1), "ngoài vách", L(o)[~s.trong].mean().round(1), "nguồn chính ở", round(x, 2), round(y, 2))
