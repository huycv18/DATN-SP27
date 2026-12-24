"""ART-68: khối xám C1 và nửa đầu C2, theo bảng cụm ở ban-giao/art/boi-canh-tung-noi.md mục 3.2. Lõi vẽ khối chép từ khoi_ben.py.
python -B -X utf8 khoi_phong.py [C1] [C2] [--file]   -> khoi-C1.png, khoi-C2.png (1920 x 1080, camera 5,7). --dan: chỉ ra gpt/dan-*.png làm hình dẫn cho GPT. --file: ghi thêm file-craft/PhotoCraft/canh-khoi/<mã>-khoi.pcraft
Tọa độ u trên map: x đông, y bắc, sàn cao 0. Mỗi cụm một sắc xám, đường nối giữa cụm màu cam. Máy tự kiểm chỗ trống, chu vi, bậc cao, số đường nối."""
import io, json, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
D = Path(__file__).resolve().parent; GOC = D.parents[2]; sys.dont_write_bytecode = True; sys.path[:0] = [str(D), str(GOC / "art/tools/file-ve")]
import file_ve as FV                                                                                      # noqa: E402
PX, S, R, CAM = 108, 2, 2 ** -.5, (240, 140, 40); KG = GOC / "projects/game-moi/greybox-web/anh"; RA = GOC / "file-craft/PhotoCraft/canh-khoi"; KB = json.loads((KG / "tam-concept/D/khai-bao-D.json").read_text("utf8")); COP = PX / (1080 / 11.4)
chieu = lambda x, y, h=0.: (PX * R * (x - y), -PX * .5 * (x + y) - PX * R * h)      # px so với mốc (0; 0)
F = lambda s: ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", s)
DONG = lambda b, a: (b - 4, a)      # vách đông: khai báo như vách bắc, a chạy theo y, b là khoảng tới vách


class To:
    def __init__(s, w, h, sx): s.sx, s.w, s.h = sx, w * S, h * S; s.a = np.full((s.h, s.w, 3), 34, np.uint8); s.z = np.full((s.h, s.w), -1e9, np.float32)
    def mat(s, P, mau, vien=True, dz=0.):
        """Một mặt phẳng: tô, kẻ viền, so độ sâu từng điểm ảnh."""
        q = np.array([s.sx(*p) for p in P]); d = np.array([-(x + y) / 2 + h * R for x, y, h in P]); x0, y0 = np.maximum(np.floor(q.min(0)).astype(int) - 2, 0); x1, y1 = np.minimum(np.ceil(q.max(0)).astype(int) + 3, (s.w, s.h))
        if x1 <= x0 or y1 <= y0: return
        k = np.linalg.lstsq(np.c_[q, np.ones(len(q))], d, rcond=None)[0]; im = Image.new("L", (int(x1 - x0), int(y1 - y0))); v = [(a - x0, b - y0) for a, b in q]; g = ImageDraw.Draw(im); g.polygon(v, fill=1)
        if vien: g.line(v + v[:2], fill=2, width=2)
        m = np.asarray(im); Y, X = np.mgrid[y0:y1, x0:x1]; z = k[0] * X + k[1] * Y + k[2] + dz; r = (m > 0) & (z > s.z[y0:y1, x0:x1] - 1e-3); s.a[y0:y1, x0:x1][r & (m == 1)] = mau; s.a[y0:y1, x0:x1][r & (m == 2)] = tuple(int(c * .4) for c in mau); s.z[y0:y1, x0:x1][r] = z[r]
SANG = lambda n: .62 + .38 * max(0, n[2]) + .16 * max(0, -n[0]) - .1 * max(0, -n[1])


class Cum:
    def __init__(s, ten, g): s.ten, s.g, s.m, s.nen, s.bac, s.noi = ten, g, [], [], [], False
    def mau(s, k): return CAM if s.noi else (min(255, int(s.g * k)),) * 3
    def khoi(s, V, F, k=1.):
        V = np.array(V, float); t = V.mean(0)
        for f in F:
            p = V[f]; n = np.cross(p[1] - p[0], p[2] - p[0]); n /= np.linalg.norm(n) + 1e-9; n = n if n @ (p.mean(0) - t) > 0 else -n
            if n @ (-.5, -.5, R) > 1e-6: s.m.append((p, tuple(min(255, int(c * SANG(n))) for c in s.mau(k))))
    def hop(s, x0, x1, y0, y1, a, b, k=1., bac=None):
        """Hộp theo trục, a tới b là độ cao trên mặt sàn bến."""
        s.khoi([(x, y, h - 2) for h in (a, b) for y in (y0, y1) for x in (x0, x1)], [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]], k); s.nen.append((x0, x1, y0, y1)); s.bac.append(b if bac is None else bac)
    def ong(s, A, B, r, k=1., n=8):
        """Trụ hoặc ống từ A tới B, độ cao tính trên mặt sàn."""
        A, B = (np.array((p[0], p[1], p[2] - 2.)) for p in (A, B)); t = (B - A) / np.linalg.norm(B - A); u = np.cross(t, (0, 0, 1) if abs(t[2]) < .9 else (1, 0, 0)); u /= np.linalg.norm(u); v = np.cross(t, u); c = [(u * np.cos(g) + v * np.sin(g)) * r for g in (np.arange(n) + .5) * 2 * np.pi / n]; s.khoi([A + i for i in c] + [B + i for i in c], [list(range(n)), list(range(n, 2 * n))] + [[i, (i + 1) % n, n + (i + 1) % n, n + i] for i in range(n)], k); s.nen.append((min(A[0], B[0]) - r, max(A[0], B[0]) + r, min(A[1], B[1]) - r, max(A[1], B[1]) + r)); s.bac.append(max(A[2], B[2]) + 2)
    def be(s, x0, x1, y0, y1): s.hop(x0, x1, y0, y1, 0, .16, .72)
    def tu(s, x, y, w, d, h):
        s.hop(x, x + w, y, y + d, .16, h); s.hop(x + .06, x + w - .06, y + .08, y + d - .08, h, h + .1, .85)
        for i in range(max(1, int(w / .5))): s.hop(x + .08 + i * .5, x + .42 + i * .5, y - .04, y, h * .55, h - .12, .55, .3); s.hop(x + .08 + i * .5, x + .42 + i * .5, y - .04, y, .3, h * .45, .8, .3)
    def thung(s, x, y, a=.16, w=.95, d=.75, h=.6): s.hop(x, x + w, y, y + d, a, a + h); s.hop(x - .03, x + w + .03, y - .03, y + d + .03, a + h - .14, a + h - .04, .75, .3)


class Mon(Cum):
    """Một món trong cụm: một lớp riêng để kéo được. dong=True thì khai báo như vách bắc rồi lật sang vách đông."""
    def __init__(s, cum, ten, g, dong=False): super().__init__(ten, g); s.cum, s.dong = cum, dong
    def khoi(s, V, F_, k=1.): super().khoi([(*DONG(v[1], v[0]), v[2]) for v in V] if s.dong else V, F_, k)
    def tam(s, P, day=.05, k=1.):
        """Tấm phẳng bốn góc, dày `day` theo trục cao."""
        s.khoi([(x, y, h - 2) for x, y, h in P] + [(x, y, h - 2 + day) for x, y, h in P], [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]], k); s.nen.append((min(p[0] for p in P), max(p[0] for p in P), min(p[1] for p in P), max(p[1] for p in P))); s.bac.append(max(p[2] for p in P))
    def van(s, x, y, h, r=.17): s.ong((x, y, h), (x, y - .06, h), r, 1.25, 12); s.ong((x, y - .06, h), (x, y - .1, h), r * .4, .5)
    def quat(s, x, y, h, r): s.ong((x, y, h), (x, y - .1, h), r, 1.15, 16); s.ong((x, y - .1, h), (x, y - .12, h), r * .82, .42, 16); s.ong((x, y - .12, h), (x, y - .16, h), r * .25, 1.1, 10); [s.hop(x - r * .8, x + r * .8, y - .15, y - .13, h + a - .015, h + a + .015, .95, .3) for a in (-r * .5, 0, r * .5)]
    def quat_nam(s, x, y, h, r): s.ong((x, y, h), (x, y, h + .06), r, 1.15, 16); s.ong((x, y, h + .06), (x, y, h + .07), r * .8, .42, 16); s.ong((x, y, h + .07), (x, y, h + .11), r * .25, 1.1, 10)
    def mu(s, x, y, h, r=.17):
        """Mũ: vành cổ, chỏm tròn, kính tối quay ra phòng."""
        s.ong((x, y, h), (x, y, h + .06), r * .8, .7, 14); [s.ong((x, y, h + a), (x, y, h + b), r * q, 1.35, 14) for a, b, q in ((.06, .2, 1.), (.2, .29, .82), (.29, .35, .5))]; s.hop(x - r * .6, x + r * .6, y - r * 1.12, y - r * .7, h + .1, h + .22, .4, .3)
    def giuong(s, x0, x1, y0, y1, h, a=0.):
        """Giường gấp lật nghiêng dựa vách: khung, nệm tuột, gối, chân chĩa lên."""
        s.tam([(x0, y0, a), (x1, y0, a), (x1, y1, h), (x0, y1, h)], .07, .8); d = lambda t, l=0.: (y0 + (y1 - y0) * t - l * .05, a + (h - a) * t + .08 + l * .05)
        P = [(x0 + .12, *d(.08)), (x1 - .1, *d(.08)), (x1 - .1, *d(.8)), (x0 + .12, *d(.8))]; s.tam(P, .1, 1.3); P = [(x0 + .16, *d(.14, 2)), (x0 + .42, *d(.14, 2)), (x0 + .42, *d(.72, 2)), (x0 + .16, *d(.72, 2))]; s.tam(P, .08, 1.5)
        for x in (x0 + .05, x1 - .05): s.ong((x, y1, h + .04), (x, y1 - .22, h + .3), .035, .6); s.ong((x, y0 + .04, a + .06), (x, y0 - .08, a + .4), .035, .6)
    def drone(s, x, y):
        s.ong((x, y, .05), (x, y, .24), .17, 1.2, 14); s.hop(x - .08, x + .08, y - .2, y - .16, .1, .2, .4, .3)
        for i, j in ((-1, -1), (-1, 1), (1, -1), (1, 1)): s.ong((x + i * .1, y + j * .1, .2), (x + i * .27, y + j * .27, .24), .03, .8); s.ong((x + i * .27, y + j * .27, .24), (x + i * .27, y + j * .27, .27), .12, 1.0, 12)
    def do_treo(s, x, y, k=1.35):
        """Bộ đồ ngoài treo: vai rộng, hai tay, hai ống chân, mũ tròn."""
        s.hop(x - .2, x + .2, y - .13, y + .1, .98, 1.5, k); [s.hop(x + a, x + a + .13, y - .1, y + .08, .85, 1.46, k * .9) for a in (-.34, .21)]; [s.hop(x + a, x + a + .16, y - .1, y + .08, .42, .98, k * .92) for a in (-.18, .02)]; s.ong((x, y, 1.52), (x, y, 1.8), .17, k, 12); s.hop(x - .11, x + .11, y - .19, y - .16, 1.58, 1.74, .45, .3)
    def ve(s):
        """Lớp RGBA cỡ 108 px mỗi u, cắt sát, trả (ảnh, x, y) so với mốc."""
        q = np.array([chieu(p[0], p[1], p[2] + 2) for P, _ in s.m for p in P]); x0, y0 = np.floor(q.min(0)).astype(int) - 3; x1, y1 = np.ceil(q.max(0)).astype(int) + 3
        w, h_ = int(x1 - x0), int(y1 - y0); t = To(w, h_, lambda x, y, h: ((PX * R * (x - y) - x0) * S, (-PX * .5 * (x + y) - PX * R * (h + 2) - y0) * S)); [t.mat(P, m) for P, m in s.m]
        a = np.dstack([t.a, np.uint8(t.z > -1e8) * 255]); a[a[..., 3] == 0] = 0; return Image.fromarray(a).convert("RGBa").resize((w, h_), Image.BOX).convert("RGBA"), int(x0), int(y0)


class Canh:
    def __init__(s): s.mon, s.noi, s.san, s.cum, s.dem = [], [], [], {}, {}
    def cum_(s, ma, ten, g, vach): s.cum[ma] = dict(ten=f"{ma} {ten}", g=g, vach=vach); return lambda t, dong=False, k=1.: (s.mon.append(Mon(ma, t, g * k, dong)), s.mon[-1])[1]
    def noi_(s, ten, giua, *doan, r=.07):
        """Đường nối thật giữa hai cụm: các đoạn ống liền nhau."""
        m = Mon("noi", f"{ten} {giua[0]} tới {giua[1]}", 0); m.noi = True; s.noi.append(m); s.dem.setdefault(tuple(sorted(giua)), []).append(ten)
        for d in doan: [m.ong(p, q, r) for p, q in zip(d, d[1:])]
    def vach_(s, ten, g, *P): m = Mon("san", ten, g); [m.tam([(x, y, .005) for x, y in p], .012) for p in P]; s.san.append(m)
hcn = lambda x0, x1, y0, y1: [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]


def vong(m, x0, x1, y, h, ry, rh, day, n=18, g0=-22, chon=lambda i: 1.):
    """Vòng cửa: các đốt nối tiếp quanh lòng cửa, đáy phẳng ăn vào sàn."""
    t = np.radians(np.linspace(g0, 180 - g0, n + 1))
    for i in range(n):
        V = [(x, y + (ry + d) * np.cos(a), max(0, h + (rh + d) * np.sin(a)) - 2) for x in (x0, x1) for d in (0, day) for a in (t[i], t[i + 1])]; m.khoi(V, [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]], chon(i))
    m.nen.append((x0, x1, y - ry - day, y + ry + day)); m.bac.append(h + rh + day)


def c1():
    c = Canh()
    # CUM-08: tủ đồ có sẵn trong hình phòng, thêm khung, LED, đồ treo, kệ mũ
    a = c.cum_("CUM-08", "Tủ mặc đồ", 178, [("bac", .6, 4.6), ("tay", 10, 11.9)]); m = a("Bệ trước tủ"); m.be(.55, 4.7, 10.98, 11.2); m = a("Khung và ray trên tủ"); [m.hop(x, x + .1, 11.85, 11.97, .1, 2.35, .85) for x in (.55, 1.05, 4.55)]; m.hop(.55, 4.65, 11.8, 11.97, 2.2, 2.35, .85)
    m = a("Đồ ngoài còn treo"); m.hop(.12, 1.1, 11.72, 11.78, 1.86, 1.93, .7); m.do_treo(.42, 11.62); m.do_treo(.88, 11.62, 1.2)
    m = a("Hộc trên nóc tủ"); [m.hop(1.2 + i * .82, 1.2 + i * .82 + .78, 11.5, 11.95, 1.66, 2.1, .9 + .1 * (i % 2)) for i in range(4)]; [m.hop(1.28 + i * .82, 1.9 + i * .82, 11.46, 11.5, 1.72, 1.78, 1.42, .3) for i in range(4)]
    m = a("Giá mũ vách tây"); m.be(.04, .5, 9.95, 11.5); [m.hop(.04, .1, y, y + .08, .16, 1.15, .8) for y in (9.97, 10.7, 11.4)]; m.hop(.04, .42, 9.97, 11.48, .42, .48, 1.05); m.hop(.04, .12, 9.97, 11.48, 1.07, 1.15, .8); [m.mu(.25, y, .48, .16) for y in (10.22, 10.6, 10.98, 11.3)]; [m.hop(.1, .4, y, y + .24, .16, .34, .9) for y in (10.1, 10.5, 10.9)]
    # CUM-09
    a = c.cum_("CUM-09", "Trạm kiểm đồ", 205, [("bac", 4.8, 7.8)]); m = a("Bệ chung"); m.be(4.72, 7.95, 11.12, 11.98)
    m = a("Tủ máy chủ [0,8x0,5 cao 1,6]"); m.tu(5.6, 11.3, .8, .55, 1.6)
    m = a("Bàn điều khiển"); m.hop(4.8, 5.55, 11.68, 11.95, .1, 1.0, .85); m.tam([(4.8, 11.62, .95), (5.55, 11.62, .95), (5.55, 11.9, 1.25), (4.8, 11.9, 1.25)], .05, 1.4)
    m = a("Cụm ba màn hình"); m.hop(5.42, 5.5, 11.88, 11.96, 1.0, 2.5, .7); [m.hop(*v, 1.5) for v in ((4.78, 5.36, 11.8, 11.88, 1.45, 1.95), (4.78, 5.36, 11.8, 11.88, 2.02, 2.42), (5.44, 6.5, 11.74, 11.84, 1.78, 2.5))]
    m = a("Cổng quét đồ ngoài [1,3x0,3 cao 2,5]"); [m.hop(x, x + .18, 11.6, 11.97, .1, 2.35) for x in (6.6, 7.72)]; m.hop(6.6, 7.9, 11.6, 11.97, 2.3, 2.55, 1.05); m.hop(6.78, 7.72, 11.93, 11.97, .1, 2.3, .5); [m.hop(x, x + .04, 11.56, 11.6, .5, 2.1, 1.45, .3) for x in (6.67, 7.79)]; m.do_treo(7.25, 11.8)
    # Vòng cửa: vật chính
    a = c.cum_("Vòng cửa", "khí trong DEC-091", 252, []); m = a("Vòng cửa [0,4x4,8 cao 3]"); vong(m, 7.6, 8.06, 6, .8, 2.16, 1.98, .5, chon=lambda i: 1. if i % 3 else .78); vong(m, 7.53, 7.6, 6, .8, 2.28, 2.1, .14, chon=lambda i: 1.05 if i < 6 else .45)
    m = a("Đèn báo xoay"); [(m.ong((7.86, y, h), (7.86, y, h + .1), .15, .6, 12), m.ong((7.86, y, h + .1), (7.86, y, h + .3), .11, 1.1, 12)) for y, h in ((4.45, 2.82), (7.55, 2.82))]
    # CUM-10: cụm chính, vách đông
    a = c.cum_("CUM-10", "Máy áp suất", 206, [("dong", 8.2, 11.8)]); m = a("Bệ chung", True); m.be(8.45, 11.85, 11.05, 11.98)
    m = a("Thân máy, hai lồng quạt [0,7x2 cao 2]", True); m.hop(9.2, 11.2, 11.12, 11.95, .16, 1.75); m.hop(9.1, 11.3, 11.05, 11.97, 1.75, 1.95, 1.08); m.quat(9.72, 11.12, .98, .43); m.quat(10.68, 11.12, .98, .43); [m.hop(9.25 + i * .24, 9.4 + i * .24, 11.08, 11.12, .24, .38, 1.4 if i in (1, 5) else .5, .3) for i in range(8)]
    m = a("Hai bình nén trên nóc", True); [(m.ong((y, 11.5, 1.95), (y, 11.5, 2.72), .33, 1., 14), m.ong((y, 11.5, 2.72), (y, 11.5, 2.92), .2, .85, 12), m.ong((y, 11.5, 2.2), (y, 11.5, 2.28), .36, .6, 14)) for y in (9.72, 10.68)]; m.ong((9.72, 11.5, 2.98), (10.68, 11.5, 2.98), .08, .85)
    m = a("Màn áp suất", True); m.hop(8.5, 9.1, 11.7, 11.95, .16, 1.1, .85); m.hop(8.42, 9.14, 11.62, 11.72, 1.18, 1.95, 1.06); [m.ong((8.62 + i * .3, 11.68, .8), (8.62 + i * .3, 11.62, .8), .11, 1.05, 12) for i in range(2)]
    m = a("Cột lọc góc", True); m.hop(11.36, 11.84, 11.4, 11.95, .16, 2.2, .85); [m.hop(11.4, 11.8, 11.36, 11.4, h, h + .3, .5, .3) for h in (.3, .75, 1.2, 1.65)]
    # CUM-11
    a = c.cum_("CUM-11", "Bảng van", 150, [("dong", .3, 3.8)]); m = a("Bệ và khung", True); m.be(.3, 3.6, 11.45, 11.98); [m.hop(y, y + .1, 11.84, 11.97, .1, 2.45, .8) for y in (.3, 1.9, 3.45)]; m.hop(.3, 3.55, 11.84, 11.97, 2.33, 2.45, .8)
    m = a("Dàn ống đứng và ba van", True); [m.ong((y, 11.86, .16), (y, 11.86, 2.35), .1, 1.1) for y in (.6, 1.0, 1.4)]; [m.van(y, 11.76, h) for y, h in ((.6, 1.55), (1.0, 1.1), (1.4, 1.55))]; m.ong((.5, 11.84, .55), (1.75, 11.84, .55), .12, 1.)
    m = a("Bảng điều khiển vách", True); m.hop(2.1, 3.35, 11.72, 11.95, .16, 2.05, .95); [m.hop(*v, 1.6, .3) for v in ((2.2, 2.75, 11.67, 11.72, 1.35, 1.8), (2.85, 3.25, 11.67, 11.72, 1.45, 1.8))]; [m.hop(2.22 + i * .2, 2.34 + i * .2, 11.67, 11.72, 1.0, 1.14, .5 if i % 3 else 1.5, .3) for i in range(5)]; m.hop(2.2, 3.25, 11.68, 11.72, .3, .85, .55, .3)
    m = a("Ống gãy", True); m.ong((1.75, 11.84, .55), (1.75, 11.62, .95), .12, 1.15); m.ong((2.02, 11.78, .3), (2.05, 11.86, .16), .12, 1.15)
    # CUM-12
    a = c.cum_("CUM-12", "Bơm hút khí", 192, [("nam", 3.4, 7.6)]); m = a("Bệ và khung máy thấp"); m.be(3.3, 7.6, .04, .92); [m.hop(x, x + .08, .82, .9, .16, .66, .8) for x in (3.4, 5.25, 7.45)]; m.hop(3.3, 7.55, .8, .92, .62, .72, 1.05)
    m = a("Bơm [1,6x0,6 cao 1,1]"); m.hop(3.6, 5.2, .2, .8, .16, .62); m.ong((3.72, .5, .8), (4.75, .5, .8), .28, 1.08, 14); m.ong((4.75, .5, .8), (5.12, .5, .8), .2, .7, 12); [m.ong((x, .5, .8), (x + .05, .5, .8), .31, .6, 14) for x in (3.9, 4.25, 4.6)]
    m = a("Hộc điện thấp"); m.hop(5.3, 5.8, .04, .34, .16, 1.0, .9); m.hop(5.36, 5.74, .34, .37, .5, .9, 1.4, .3);
    m = a("Đống đổ đè đầu bơm [1,2x0,7 cao 0,9]"); m.tam([(5.9, .2, .16), (6.7, .2, .16), (6.95, .85, .8), (6.15, .85, .8)], .09, 1.1); m.tam([(6.35, .22, .16), (7.1, .25, .16), (6.95, .8, .5), (6.2, .8, .5)], .08, .85); m.ong((5.85, .3, .2), (7.1, .7, .75), .06, .7)
    # CUM-13
    a = c.cum_("CUM-13", "Bình khí", 165, [("nam", .4, 3.2), ("tay", .4, 3.6)]); m = a("Bệ góc và khung máy thấp"); m.be(.04, 3.3, .04, .92); m.be(.04, .5, .92, 3.6); [m.hop(x, x + .08, .82, .9, .16, .66, .8) for x in (.95, 2.4)]; m.hop(.5, 3.3, .8, .92, .62, .72, 1.05)
    m = a("Cặp bình áp suất [1x0,6 cao 1,1]"); [(m.ong((x, .5, .16), (x, .5, .92), .25, 1.1, 14), m.ong((x, .5, .92), (x, .5, 1.08), .14, .85, 12), m.ong((x, .5, .5), (x, .5, .58), .27, .6, 14)) for x in (1.42, 1.98)]; m.ong((1.42, .5, 1.1), (1.98, .5, 1.1), .06, .9); m.ong((1.98, .5, 1.1), (2.5, .5, 1.1), .06, .9)
    m = a("Hộp điện hở"); m.hop(2.42, 3.05, .04, .34, .16, 1.0, .9); m.hop(2.48, 2.99, .34, .37, .3, .92, .5, .3);
    m = a("Dàn ống thấp vách tây"); [m.ong((.2, .5, h), (.2, 3.55, h), .1, 1.05) for h in (.35, .68)]; [m.hop(.04, .36, y, y + .1, .1, .95, .8) for y in (.95, 2.1, 3.3)]; m.hop(.04, .4, 1.25, 1.95, .1, 1.0, .95); m.hop(.04, .4, 2.4, 3.1, .1, .82, .85)
    a = c.cum_("Đồ rơi", "kể chuyện DEC-072", 205, []); m = a("Mũ, găng, túi rơi"); m.mu(1.75, 10.45, 0, .18); m.hop(1.25, 1.65, 10.1, 10.38, 0, .24, 1.); m.hop(.75, .95, 9.6, 9.75, 0, .1, 1.2); m.mu(.75, 8.75, 0, .18); m.hop(.95, 1.15, 8.2, 8.35, 0, .1, 1.2)
    # đường nối
    n = c.noi_; tr = 2.62
    n("Máng cáp trần", ("CUM-08", "CUM-09"), [(.3, 11.88, tr - .1), (4.7, 11.88, tr - .1), (7.9, 11.88, tr)], r=.1); n("LED chân vách", ("CUM-08", "CUM-09"), [(.6, 10.93, .05), (7.0, 10.93, .05)], r=.04)
    n("Máng cáp trần", ("CUM-09", "CUM-10"), [(7.9, 11.88, tr), (7.9, 8.3, tr)], r=.1); n("Ống gió to", ("CUM-09", "CUM-10"), [(6.0, 11.6, 1.7), (6.0, 11.6, 2.72), (7.45, 11.6, 2.72), (7.45, 11.15, 2.4), (7.45, 11.0, 1.95)], r=.15)
    n("Ống to trên", ("CUM-10", "Vòng cửa"), [(7.5, 9.72, 2.55), (7.5, 8.7, 2.55), (7.8, 7.75, 2.35)], r=.15); n("Ống to dưới", ("CUM-10", "Vòng cửa"), [(7.35, 9.2, .5), (7.35, 8.62, .5), (7.8, 8.2, .8)], r=.15)
    n("Ống vòng qua đầu cửa", ("Vòng cửa", "CUM-11"), [(7.8, 4.2, 2.2), (7.75, 3.6, 2.2), (7.82, 1.4, 2.2)], r=.13); n("Máng cáp trần", ("Vòng cửa", "CUM-11"), [(7.9, 4.35, tr), (7.9, .3, tr)], r=.1)
    n("Ống", ("CUM-11", "CUM-12"), [(7.8, .6, .4), (7.45, .2, .4), (5.1, .25, .4)], r=.1); n("LED chân vách", ("CUM-11", "CUM-12"), [(7.42, 3.6, .06), (7.42, .98, .06), (3.4, .98, .06)], r=.04)
    n("Ống gấp góc", ("CUM-12", "CUM-13"), [(3.74, .5, .8), (3.1, .5, .8), (2.7, .5, 1.05), (2.45, .5, 1.05)], r=.12); n("LED chân vách", ("CUM-12", "CUM-13"), [(3.4, .98, .06), (.56, .98, .06), (.56, 3.6, .06)], r=.04)
    n("Ống qua đầu cửa ngoài, đứt", ("CUM-13", "CUM-08"), [(.18, 3.5, .68), (.12, 3.75, 1.35), (.12, 4.35, 1.6)], [(.12, 7.85, 1.75), (.12, 8.7, 1.5), (.14, 10.1, .75)], r=.1); n("Máng cáp thõng", ("CUM-13", "CUM-08"), [(.25, 3.4, .85), (.3, 4.1, .7), (.45, 4.5, .12)], [(.25, 10.1, .5), (.35, 8.6, .55), (.55, 8.0, .1)], r=.06)
    # sàn
    s_ = lambda x, y0, y1: [[(x, y), (x + .16, y), (x + .5, y + .3), (x + .34, y + .3)] for y in np.arange(y0, y1, .46)]
    c.vach_("Sọc cảnh báo trước hai cửa", 215, *s_(6.85, 4.1, 7.8), *s_(.25, 4.1, 7.8)); c.vach_("Vạch dẫn", 150, *[hcn(1.3, 6.4, y, y + .1) for y in (5.6, 6.0, 6.4)])
    return c


def c2():
    c = Canh(); a = c.cum_("CUM-14", "Cửa phòng C3", 180, [("bac", 8, 9.9), ("bac", 13.1, 14.1)]); m = a("Khung cửa trượt [3,6x0,3 cao 2,6]"); [m.hop(x, x + .24, 11.7, 12.0, 0, 2.3) for x in (9.76, 13.0)]; m.hop(9.76, 13.24, 11.7, 12.0, 2.25, 2.62, 1.05); [m.hop(x, x + .05, 11.66, 11.7, .3, 2.1, 1.35, .3) for x in (9.86, 13.09)]
    m = a("Biển chỉ hướng lớn"); m.hop(8.35, 9.55, 11.82, 11.96, 1.35, 1.5, .7); m.hop(8.4, 9.5, 11.86, 11.9, 1.5, 2.4, 1.42); m.tam([(8.75, 11.84, 1.8), (9.2, 11.84, 1.8), (9.2, 11.86, 2.12), (8.75, 11.86, 2.12)], .02, .5)
    m = a("Bảng điều khiển vách"); m.hop(8.25, 9.6, 11.72, 11.97, .16, 1.15, .95); [m.hop(*v, 1.5, .3) for v in ((8.33, 8.85, 11.67, 11.72, .68, 1.05), (8.95, 9.5, 11.67, 11.72, .75, 1.05))]; m.hop(8.33, 9.5, 11.68, 11.72, .25, .58, .55, .3)
    m = a("Dàn van chia khí"); [m.ong((x, 11.86, 0), (x, 11.86, 2.45), .1, 1.05) for x in (13.45, 13.85)]; [m.van(x, 11.76, h) for x, h in ((13.45, 1.2), (13.85, 1.6))]; m.hop(13.3, 14.05, 11.78, 11.97, .3, .8, .85)
    a = c.cum_("CUM-15", "Rào giữ tấm vá", 208, [("bac", 14.2, 17.7)]); m = a("Tấm vá trên vách"); m.hop(14.45, 16.7, 11.9, 11.98, .7, 2.2, .8); [m.hop(x, x + .1, 11.84, 11.9, .75, 2.15, .6) for x in (14.6, 15.55, 16.5)]; m.hop(14.45, 16.7, 11.84, 11.9, 1.4, 1.5, .6)
    m = a("Giường lật [1,4x0,6 cao 1,3]"); m.giuong(14.5, 15.9, 11.22, 11.72, 1.2)
    m = a("Màn theo dõi áp suất"); m.hop(15.2, 15.28, 11.76, 11.84, 1.2, 2.15, .7); [m.hop(*v, 1.45) for v in ((14.72, 15.12, 11.68, 11.76, 1.6, 1.95), (15.2, 16.05, 11.64, 11.74, 1.55, 2.15))]
    m = a("Giá thùng composite [1,5x0,7 cao 1,8]"); m.hop(16.12, 17.74, 11.12, 11.86, 0, .1, .75); [m.hop(x, x + .08, y, y + .08, .1, 1.95, .7) for x in (16.12, 17.66) for y in (11.12, 11.8)]; [m.hop(16.12, 17.74, 11.78, 11.86, h, h + .07, .7) for h in (.72, 1.33, 1.9)]; [m.thung(*v) for v in ((16.24, 11.2, .1, .66, .54, .58), (16.98, 11.2, .1, .64, .54, .58), (16.24, 11.2, .74, .64, .54, .55), (16.98, 11.2, .74, .64, .54, .55), (16.6, 11.24, 1.36, .64, .5, .5))]; m.ong((16.16, 11.1, .3), (17.7, 11.1, 1.3), .028, .5); m.ong((17.7, 11.1, .3), (16.16, 11.1, 1.3), .028, .5)
    m = a("Thanh chặn nối giường với giá"); m.hop(14.4, 16.2, 11.1, 11.18, .8, .9, 1.2); m.hop(14.4, 14.5, 11.1, 11.7, .1, 1.35, .8)
    a = c.cum_("CUM-16", "Tủ phân phối dưới trần sập", 236, [("bac", 17.9, 22.8)]); m = a("Khung lớn"); m.be(17.9, 22.8, 11.3, 11.98); [m.hop(x, x + .14, 11.8, 11.97, .1, 2.75, .8) for x in (17.92, 19.0, 21.45, 22.65)]; m.hop(17.92, 19.2, 11.78, 11.97, 2.6, 2.78, .8); m.hop(21.4, 22.79, 11.78, 11.97, 2.6, 2.78, .8)
    m = a("Tủ phân phối, cánh bật [0,8x0,5 cao 2,3]"); m.tu(18.02, 11.3, .86, .6, 2.3); m.hop(18.9, 18.95, 10.98 + .32, 11.9, .3, 2.1, .7, .3)
    m = a("Dãy cầu dao"); m.hop(19.15, 21.4, 11.72, 11.96, .16, 1.9, .82); [m.hop(19.25 + i * .43, 19.55 + i * .43, 11.67, 11.72, h, h + .36, .5 if (i + j) % 3 else 1.4, .3) for i in range(5) for j, h in enumerate((.35, .85, 1.35))]
    m = a("Hộp điện hở, tàn lửa"); m.hop(21.62, 22.55, 11.68, 11.96, .16, 2.05, .98); m.hop(21.7, 22.2, 11.63, 11.68, .9, 1.9, .45, .3); m.tam([(22.2, 11.68, .9), (22.24, 11.68, .9), (22.6, 11.34, .9), (22.56, 11.34, .9)], 1.0, .8); m.hop(21.7, 22.45, 11.64, 11.68, .3, .75, 1.35, .3)
    m = a("Tấm trần gác nghiêng [1,8x0,7 cao 2,6]"); m.tam([(19.6, 11.12, .1), (21.4, 11.12, .1), (21.15, 11.9, 2.45), (19.95, 11.9, 2.45)], .1, 1.08); m.tam([(20.7, 11.1, .1), (21.45, 11.15, .1), (21.75, 11.7, .75), (21.0, 11.7, .75)], .08, .85); [m.tam([(x, 11.14, .26), (x + .06, 11.14, .26), (x + .03, 11.86, 2.42), (x - .03, 11.86, 2.42)], .06, .6) for x in (20.05, 20.95)]
    m = a("Ray tay máy gãy thõng"); m.hop(17.9, 19.6, 11.55, 11.7, 2.78, 2.92, 1.05); m.tam([(19.6, 11.55, 2.78), (19.6, 11.7, 2.78), (20.7, 11.6, 2.2), (20.7, 11.45, 2.2)], .13, 1.05); m.ong((20.55, 11.52, 2.25), (20.75, 11.4, 1.55), .06, .9); m.ong((20.75, 11.4, 1.55), (20.45, 11.3, 1.1), .05, .9); m.hop(20.33, 20.57, 11.2, 11.38, .95, 1.12, .9)
    a = c.cum_("CUM-17", "Máy lọc khí", 194, [("nam", 10, 14)]); m = a("Bệ chung"); m.be(10, 14, .04, .92)
    m = a("Cặp bình áp suất [1x0,6 cao 1,1]"); [(m.ong((x, .5, .16), (x, .5, .92), .25, 1.1, 14), m.ong((x, .5, .92), (x, .5, 1.08), .14, .85, 12), m.ong((x, .5, .5), (x, .5, .58), .27, .6, 14)) for x in (10.42, 10.98)]
    m = a("Máy lọc, hai quạt trên nóc [1,4x0,7 cao 1,1]"); m.hop(12.2, 13.6, .2, .9, .16, .95); m.quat_nam(12.56, .55, .95, .28); m.quat_nam(13.24, .55, .95, .28); [m.hop(12.28 + i * .22, 12.42 + i * .22, .9, .93, .3, .8, .5, .3) for i in range(6)]
    m = a("Hộc lọc thấp"); m.hop(11.35, 12.1, .04, .34, .16, .95, .9); m.hop(11.42, 12.03, .34, .37, .35, .85, .5, .3); m.hop(13.68, 13.96, .04, .34, .16, .8, .9)
    a = c.cum_("CUM-18", "Bơm hồi", 162, [("nam", 15, 21)]); m = a("Bệ chung"); m.be(15, 21, .04, .92)
    m = a("Giường lật [1,4x0,6 cao 0,8]"); m.giuong(15.0, 16.4, .22, .74, .7, .16)
    m = a("Máng kỹ thuật chứa ống"); m.hop(14.9, 20.0, .06, .5, .16, .36, .7); [m.hop(x, x + .1, .06, .52, .16, .74, .85) for x in (14.9, 16.5, 18.3, 19.9)]; m.hop(14.9, 20.0, .44, .52, .66, .74, .95)
    m = a("Hai nắp máng bị trần rơi đè bung [1,2x0,7 cao 0,8]"); m.tam([(17, .2, .14), (17.8, .2, .14), (18.05, .88, .72), (17.25, .88, .72)], .09, 1.2); m.tam([(17.5, .22, .14), (18.2, .25, .14), (18.05, .8, .42), (17.35, .8, .42)], .08, .9)
    m = a("Bảng thấp và tủ bơm"); m.hop(18.4, 19.8, .04, .34, .16, 1.0, .95); [m.hop(18.5 + i * .42, 18.84 + i * .42, .34, .37, .6, .9, 1.45, .3) for i in range(3)]; m.hop(20.0, 20.95, .04, .34, .16, 1.05, 1.05); m.quat_nam(20.48, .19, 1.05, .13)
    m = a("Ống hồi to"); m.ong((14.95, .24, .56), (20.0, .24, .56), .17, 1.05, 12); [m.ong((x, .22, .55), (x + .08, .22, .55), .21, .7, 12) for x in (16.6, 18.25, 19.85)]
    a = c.cum_("Đồ rơi", "kể chuyện", 205, []); m = a("Drone rơi cạnh đế sạc"); m.hop(22.86, 23.5, 11.3, 11.92, 0, .14, .8); m.hop(22.86, 23.5, 11.84, 11.95, .14, .95, .75); m.hop(22.96, 23.4, 11.8, 11.84, .5, .8, 1.4, .3); m.drone(23.12, 11.28)
    m = a("Hai vali"); m.hop(14.15, 14.6, .15, .5, 0, .55, 1.); m.hop(14.5, 14.86, .45, .72, 0, .24, 1.2)
    m = a("Ghế đổ"); m.hop(21.2, 21.62, .3, .62, .0, .1, 1.1); m.tam([(21.62, .3, .0), (21.68, .3, .0), (21.68, .62, .0), (21.62, .62, .0)], .45, 1.)
    n = c.noi_; tr = 2.62
    n("Máng cáp trần", ("C1", "CUM-14"), [(8, 11.86, tr + .1), (13.1, 11.86, tr + .1)], r=.1); n("Ống đôi", ("C1", "CUM-14"), [(8, 11.8, 1.22), (8.3, 11.8, 1.22)], [(8, 11.74, .4), (8.3, 11.74, .4)], r=.09)
    n("Máng cáp trần", ("CUM-14", "CUM-15"), [(13.1, 11.86, tr + .1), (14.3, 11.86, tr), (17.9, 11.86, tr)], r=.1); n("LED chân vách", ("CUM-14", "CUM-15"), [(13.3, 11.6, .06), (14.4, 11.06, .06), (17.8, 11.06, .06)], r=.04); n("Ống", ("CUM-14", "CUM-15"), [(13.85, 11.8, .55), (14.5, 11.8, .55)], r=.09)
    n("Dây điện kéo tạm", ("CUM-15", "CUM-16"), [(15.6, 11.68, 2.15), (16.6, 11.6, 2.35), (18.2, 11.5, 2.33)], r=.045); n("Máng cáp trần", ("CUM-15", "CUM-16"), [(17.9, 11.86, tr), (18.6, 11.86, tr), (19.4, 11.7, 2.2), (19.65, 11.55, 1.5)], r=.1); n("LED chân vách", ("CUM-15", "CUM-16"), [(17.8, 11.06, .06), (19.5, 11.06, .06)], r=.04)
    n("Máng cáp trần", ("CUM-16", "Nửa sau C2"), [(21.5, 11.55, 1.9), (21.7, 11.86, tr), (24.4, 11.86, tr)], r=.1); n("Ống đôi", ("CUM-16", "Nửa sau C2"), [(22.5, 11.82, 1.7), (24.4, 11.82, 1.7)], [(22.5, 11.82, 1.4), (24.4, 11.82, 1.4)], r=.09)
    n("Ống lớn có khớp", ("CUM-17", "CUM-18"), [(13.58, .3, .56), (15.05, .24, .56)], [(13.58, .3, .56), (13.68, .3, .56)], r=.17); n("LED chân vách", ("CUM-17", "CUM-18"), [(10, .98, .06), (21, .98, .06)], r=.04)
    n("Ống khí về cửa", ("CUM-17", "C1"), [(10.3, .22, .55), (8.1, .22, .55)], r=.13); n("LED chân vách", ("CUM-17", "C1"), [(10, .98, .06), (8.1, .98, .06)], r=.04)
    n("Ống", ("CUM-18", "Nửa sau C2"), [(20.9, .22, .55), (24.4, .22, .55)], r=.13); n("Máng cáp sàn", ("CUM-18", "Nửa sau C2"), [(20.9, .5, .08), (24.4, .5, .08)], r=.07)
    v = lambda y, x1: hcn(8, x1, y, y + .16)
    # sàn: tất cả phẳng, không va chạm
    ry, my = 8.35, 3.55; c.vach_("Ray vận chuyển chìm", 104, hcn(8, 40, ry - .42, ry + .42)); c.vach_("Tà vẹt", 140, *[hcn(x, x + .1, ry - .25, ry + .25) for x in np.arange(8.2, 39.9, .55)]); c.vach_("Hai thanh ray", 215, *[hcn(8, 40, ry + e, ry + e + .09) for e in (-.36, .27)])
    c.vach_("Máng cáp nắp lưới", 92, hcn(8, 15.3, my - .22, my + .22), hcn(16.9, 40, my - .22, my + .22)); c.vach_("Nan lưới", 180, *[hcn(x, x + .07, my - .18, my + .18) for x in np.arange(8.12, 39.9, .2) if not 15.2 < x < 16.95]); c.vach_("Nắp máng bật", 175, [(15.25, 3.05), (16.75, 3.35), (16.65, 3.8), (15.15, 3.5)])
    c.vach_("LED dẫn đứt đoạn", 250, *[hcn(p, q, 5.1, 5.18) for p, q in ((8.2, 10.4), (11.1, 11.7), (13.6, 15.2), (18.2, 18.7), (20.4, 22.6))])
    c.vach_("Tấm vá", 148, *[[(x, y), (x + w, y + n), (x + w - n, y + n + h), (x - n, y + h)] for x, y, w, h, n in ((9.2, 9.35, 1.3, .9, 0), (12.6, 4.05, 1.1, .8, .06), (17.3, 6.95, 1.2, .75, 0), (19.6, 3.95, 1.0, .95, -.05), (22.0, 9.3, 1.2, .8, 0))])
    g = np.random.default_rng(5); bang = []
    for x0, x1, sau_ in ((18.3, 23.6, 1.9), (13.2, 15.6, .8)): x = np.linspace(x0, x1, 18); y = 1. + sau_ * np.sin(np.pi * (x - x0) / (x1 - x0)) ** .6 * g.uniform(.65, 1.05, 18); bang += [[(x[i], 1.), (x[i + 1], 1.), (x[i + 1], y[i + 1]), (x[i], y[i])] for i in range(17)]
    c.vach_("Băng loang", 200, *bang)
    c.vach_("Vạch dẫn một, rẽ vào C3", 235, v(6.6, 11.6), hcn(11.44, 11.6, 6.6, 11.6)); c.vach_("Vạch dẫn hai", 205, v(6.1, 40)); c.vach_("Vạch dẫn ba", 175, v(5.6, 40))
    mt = lambda x, y, d: [(x, y - .24 * d), (x + .4 * d, y), (x, y + .24 * d), (x + .12 * d, y)]
    c.vach_("Mũi tên trên vạch", 235, *[mt(x, y + .08, 1.1) for x in (10, 15.5, 21) for y in (6.1,)], [(11.28, 10.6), (11.76, 10.6), (11.52, 11.1), (11.52, 10.75)])
    return c


# va chạm trong kịch bản, khung nhìn, chỗ phải trống
PHONG = {"C1": dict(ham=c1, cam=[(5.3, 8.1)], nguoi=[(4.2, 6.0)], chu_o=[("ra", 1896, 40)], x=(0, 8), chu=(40, 8), ten="C1 Cửa khí hỏng", gan=("PH-C1_nam", "PH-C1_tay-nam", "PH-C1_tru-nam", "PH-C1_tru-bac", "PH-C1_tay-bac"), chuoi="Mặc đồ, kiểm đồ, cân khí, ra cửa"),
         "C2": dict(ham=c2, cam=[(12.9, 6.6), (19.3, 7.6)], nguoi=[(13.6, 6.0), (18.6, 6.4)], chu_o=[("la", 24, 900), ("ra", 1896, 40)], x=(8, 24), chu=(32, 3), ten="C2 Hành lang trục, nửa đầu", gan=("PH-C2_nam", "PH-C2_tay-nam", "PH-C2_tru-nam", "PH-C2_tru-bac", "PH-C2_tay-bac"), chuoi="Điện và khí từ khoang máy về, chia cho từng phòng, tới cửa khí")}


def kiem(ma, c):
    """Đo chu vi, chỗ trống, bậc cao, số đường nối. Phạm thì dừng."""
    p = PHONG[ma]; ch, cua = p["chu"]; dai = {m: sum(b - a for _, a, b in k["vach"]) for m, k in c.cum.items() if k["vach"]}; t = sum(dai.values()); xau = []
    for m in c.mon:
        if m.cum == "Đồ rơi": continue
        for x0, x1, y0, y1 in m.nen:
            if m.dong: x0, x1, y0, y1 = y0 - 4, y1 - 4, x0, x1
            if y1 > 3 and y0 < 9 and not (ma == "C1" and (x0 > 6.9 or x1 < .6)): xau.append((m.cum, m.ten, "lấn dải y 3 đến 9"))
            if ma == "C2" and x1 > 13 and (1 < y1 < 6 or 6 < y0 < 10.95): xau.append((m.cum, m.ten, "lấn vệt Mảnh trôi", round(y0, 2), round(y1, 2)))
            if ma == "C1" and np.hypot(max(x0 - 4, 4 - x1, 0), max(y0 - 4, 4 - y1, 0)) < 2.5: xau.append((m.cum, m.ten, "lấn vòng Beacon"))
    for k, v in c.cum.items():
        h = max(h for m in c.mon if m.cum == k for h in m.bac)
        if v["vach"] and v["vach"][0][0] == "nam" and h > 1.2: xau.append((k, "vách nam cao quá 1,2", round(h, 2)))
    thieu = [k for k, v in c.dem.items() if len(v) < 2]; assert not xau and not thieu, (xau, thieu)
    man = sum(1 for m in c.mon for q in m.m if False); print(ma, "| cụm dài (u)", {k: round(v, 1) for k, v in dai.items()}, f"| tổng {t:.1f} u: {t / ch:.0%} cả chu vi, {t / (ch - cua):.0%} phần không phải cửa | đường nối", len(c.noi)); return t / ch, t / (ch - cua)


def lop_phong(ma):
    """Vách, trụ, sàn có sẵn, xếp gần camera trước."""
    ds = [t for t in KB["use"][f"room:{ma}"]]; ra = []
    for t in ds:
        e = KB["images"][t]; k = PX / e["pxPerU"]; im = Image.open(KG / e["file"]).convert("RGBA"); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); x, y = chieu(*e["at"]); ra.append((t, im, round(x - e["anchor"][0] * k), round(y - e["anchor"][1] * k), sum(e["at"]), bool(e.get("foot"))))
    return sorted(ra, key=lambda v: v[4])


def dung(ma):
    p = PHONG[ma]; c = p["ham"](); so = kiem(ma, c); ph = lop_phong(ma)
    xa = lambda m: np.mean([((v[2] + v[3]) - 8 + v[0] + v[1]) / 2 if m.dong else (v[0] + v[1] + v[2] + v[3]) / 2 for v in m.nen])
    # trong cụm: bệ dưới cùng, còn lại gần camera nằm trên
    nhom = {k: sorted([m for m in c.mon if m.cum == k], key=lambda m: (m.ten.startswith(("Bệ", "Khung lớn", "Tấm vá")), xa(m))) for k in c.cum}
    lop = {id(m): m.ve() for m in [*c.mon, *c.noi, *c.san]}; return p, c, so, ph, nhom, lop, xa


def thu_tu(p, c, ph, nhom, xa):
    """Thứ tự L1 từ trên xuống: vách gần, cụm vách nam và tây, đồ rơi, cụm vách bắc và đông, vách xa."""
    v = {k: ("nam" if any(q[0] == "nam" for q in d["vach"]) else "xa" if d["vach"] or k == "Vòng cửa" else "giua") for k, d in c.cum.items()}; g = lambda s: [k for k in nhom if v[k] == s]
    return [t for t in ph if t[0] in p["gan"]], g("nam"), g("giua"), sorted(g("xa"), key=lambda k: np.mean([xa(m) for m in nhom[k]])), [t for t in ph if t[5] and t[0] not in p["gan"]], [t for t in ph if not t[5]]


def anh(ma, dan_gpt=False):
    t = dung(ma); [khung(ma, i, *t, dan_gpt) for i in range(len(t[0]["cam"]))]; return t


def sau(m): """Đường nối nằm ở vách bắc, đông."""; return float(np.mean([v[2] + v[3] for v in m.nen])) > 5 and "CUM-13" not in m.ten


def khung(ma, so_khung, p, c, so, ph, nhom, lop, xa, dan_gpt=False):
    """Một khung hình đúng camera trong game. dan_gpt: hình dẫn cho GPT, phòng giữ màu thật, không chữ, không vạch chỉ dẫn, không người."""
    ra = f"{ma}-{so_khung + 1}" if len(p["cam"]) > 1 else ma; gan, nam, giua, bac, vach, san = thu_tu(p, c, ph, nhom, xa); W, H = 1920, 1080; w, h = round(W * COP), round(H * COP); cx, cy = chieu(*p["cam"][so_khung]); ox, oy = w / 2 - cx, h / 2 - cy; to = Image.new("RGBA", (w, h), (18, 17, 56, 255) if dan_gpt else (30, 30, 34, 255))
    def dan(im, x, y, xam=None):
        x, y = round(x + ox), round(y + oy)
        if xam and not dan_gpt: a = im.getchannel("A"); l = im.convert("L").point(lambda v: int(v * xam[0] + xam[1])); im = Image.merge("RGBA", (l, l, l, a))
        if x < w and y < h and x > -im.width and y > -im.height: to.alpha_composite(im, (max(0, x), max(0, y)), (max(0, -x), max(0, -y)))
    if dan_gpt:      # phòng bên cạnh thấy qua vách, như trong game
        q = [t for t in lop_phong("C2" if ma == "C1" else "C1") if ma == "C1" or t[0] not in ("PH-C1_dong-bac", "PH-C1_dong-nam", "PH-C1_ngang-cua")]
        for t in [*[t for t in q if not t[5]], *[t for t in q if t[5]][::-1]]: dan(*t[1:4])
    for t in san[::-1]: dan(*t[1:4], (.62, 22))
    for m in [*c.san, *[m for m in c.noi if "LED" in m.ten]]: dan(*lop[id(m)])
    for t in vach[::-1]: dan(*t[1:4], (.62 if "tu-do" in t[0] else .42, 60 if "tu-do" in t[0] else 28))
    for k in bac[::-1]: [dan(*lop[id(m)]) for m in nhom[k][::-1]]
    [dan(*lop[id(m)]) for m in c.noi if sau(m) and "LED" not in m.ten]
    for k in giua: [dan(*lop[id(m)]) for m in nhom[k][::-1]]
    if not dan_gpt: x, y = chieu(*p["nguoi"][so_khung]); v = Image.open(D / "mon/viet.png").convert("RGBA"); v = v.resize((round(v.width * PX / v.height), PX), Image.LANCZOS); q = Image.new("RGBA", (120, 90)); ImageDraw.Draw(q).ellipse((60 - 43, 45 - 30, 60 + 43, 45 + 30), outline=(255, 255, 255, 255), width=3); dan(q, x - 60, y - 45); dan(v, x - v.width / 2, y - PX * .93)
    thap = [m for m in c.noi if not sau(m) and "LED" not in m.ten]
    for k in nam[::-1]: [dan(*lop[id(m)]) for m in nhom[k][::-1]]
    [dan(*lop[id(m)]) for m in thap]
    for t in gan[::-1]: dan(*t[1:4], (.42, 28))
    im = to.convert("RGB").resize((W, H), Image.LANCZOS)
    if dan_gpt: im.save(D / f"gpt/dan-{ra}.png"); print(f"  gpt/dan-{ra}.png"); return
    im.save(D / f"_khoi-{ra}.png"); d = ImageDraw.Draw(im, "RGBA"); e = lambda x, y, h_=0.: tuple((a + b) / COP for a, b in zip(chieu(x, y, h_), (ox, oy)))
    x0, x1 = p["x"]; q = Image.new("RGBA", (W, H)); g = ImageDraw.Draw(q); g.line([e(x0 + .6, 3), e(x1 - .6 if ma == "C1" else x1, 3)], (255, 255, 255, 90), 2); g.line([e(x0 + .6, 9), e(x1 - .6 if ma == "C1" else x1, 9)], (255, 255, 255, 90), 2)
    if ma == "C1": a, b = e(4, 4); r = 2.5 * PX / COP; g.ellipse((a - r, b - r * R, a + r, b + r * R), outline=(255, 255, 255, 90), width=2)
    im.paste(q, (0, 0), q)
    da = []

    def nhan(x, y, s, co=20):
        w_ = d.textlength(s, font=F(co)) / 2 + 9; x = min(max(x, 12 + w_), W - 14 - w_); y = min(max(y, 12), H - 34)
        while any(abs(x - a) < w_ + b and abs(y - q) < 36 for a, b, q in da): y += 6
        da.append((x, w_, y)); d.rounded_rectangle((x - w_, y - 4, x + w_, y + co + 9), 6, fill=(18, 18, 24, 225)); d.text((x, y), s, "#FFFFFF", F(co), anchor="ma")
    for k, ds in nhom.items():
        if k == "Đồ rơi": continue
        ne = [((v[2] - 4, v[3] - 4, v[0], v[1]) if m.dong else v) for m in ds for v in m.nen]; x = (min(v[0] for v in ne) + max(v[1] for v in ne)) / 2; y = (min(v[2] for v in ne) + max(v[3] for v in ne)) / 2; tren = max(b for m in ds for b in m.bac); A, B = e(x, y, tren) if k not in nam else e(x, y)
        if -60 < A < W + 60 and -60 < B < H + 30: nhan(A + (50 if k in nam else {"CUM-09": -150, "CUM-10": 60, "Vòng cửa": 150}.get(k, 0)), B - 44 if k not in nam else B + 62, c.cum[k]["ten"])
    dong = (p["ten"] + ", bản khối", f"Cụm lấp {so[0]:.0%} cả chu vi, {so[1]:.0%} phần không phải cửa", "Cam: đường nối thật giữa các cụm", "Dây chuyền: " + p["chuoi"], "Giữa hai vạch mảnh (y từ 3 đến 9) để trống")
    neo, gx, gy = p["chu_o"][so_khung]; dong = (p["ten"] + ", khung hai", dong[2]) if so_khung else dong
    for i, s_ in enumerate(dong): d.text((gx, gy + i * 27 + (5 if i else 0)), s_, "#FFFFFF" if i == 0 else "#C8C8D0", F(24 if i == 0 else 18), anchor=neo)
    im.save(D / f"khoi-{ra}.png"); print(f"  khoi-{ra}.png")


def mo_ta(ma):
    """Mô tả cảnh do tools/canh/sinh.mjs của Tech Lead dựng từ map: mượn đúng bản đó, chỉ chặn bước ghi file để lấy phần Hướng dẫn."""
    game = GOC / "projects/game-moi"; t = Path(tempfile.mkdtemp()); m = (game / "tools/canh/sinh.mjs").read_text("utf8"); goc = (game / "greybox-web").as_uri()
    for a, b in (("'../../greybox-web/", f"'{goc}/"), ("fileURLToPath(new URL('../../', import.meta.url))", json.dumps(str(game))), ("if (existsSync(ra))", "if (false)"), ("const py = spawnSync(", "console.log('CANH' + JSON.stringify({ ...canh, le: LE, ra, goc: '' })); return; const py = spawnSync(")): assert a in m, a; m = m.replace(a, b)
    (t / "sinh.mjs").write_text(m, "utf8"); r = subprocess.run(["node", str(t / "sinh.mjs"), ma], capture_output=True, text=True, encoding="utf8"); assert "CANH" in r.stdout, r.stderr[-800:]; return json.loads(r.stdout.split("CANH", 1)[1])


def ghi_file(ma, p, c, so, ph, nhom, lop, xa):
    """File PhotoCraft để Lead kéo thử: đủ nhóm lớp như file trong canh/, thêm mỗi cụm một nhóm con. Bản đã sửa tay thì không đè."""
    ra = RA / f"{ma}-khoi.pcraft"; so_ = D / "khoi-da-ghi.json"; da = json.loads(so_.read_text("utf8")) if so_.exists() else {}
    if ra.exists() and FV.bam(ra) != da.get(ra.name): raise SystemExit(f"{ra.name} đã sửa tay sau lần ghi trước, không ghi đè. Muốn dựng lại thì đổi tên file đó trước.")
    m = {**mo_ta(ma), "ra": str(ra)}; code = (GOC / "projects/game-moi/tools/canh/ghi_canh.py").read_text("utf8").split("ra.parent.mkdir")[0]; o = {"__file__": str(GOC / "projects/game-moi/tools/canh/ghi_canh.py"), "__name__": "canh"}
    cu, sys.stdin = sys.stdin, io.StringIO(json.dumps(m)); exec(compile(code, "ghi_canh", "exec"), o); sys.stdin = cu; cay, co, gx, gy = (o[k] for k in ("cay", "co", "gx", "gy")); g = {n["ten"]: n for n in cay}
    def L(v): im, x, y = lop[id(v)]; b = (max(0, -x - gx), max(0, -y - gy), min(im.width, co[0] - x - gx), min(im.height, co[1] - y - gy)); return dict(ten=v.ten, anh=im.crop(b), x=x + gx + b[0], y=y + gy + b[1])
    def ten_cum(k):
        """Bảng tên nằm trong nhóm, kéo cụm thì tên đi theo."""
        ne = [((v[2] - 4, v[3] - 4, v[0], v[1]) if q.dong else v) for q in nhom[k] for v in q.nen]; tb = lambda i: (min(v[i] for v in ne) + max(v[i + 1] for v in ne)) / 2; x, y = chieu(tb(0), tb(2), max(b for q in nhom[k] for b in q.bac)); w = round(F(22).getlength(c.cum[k]["ten"])) + 18; im = Image.new("RGBA", (w, 34)); d = ImageDraw.Draw(im); d.rounded_rectangle((0, 0, w - 1, 33), 6, fill=(18, 18, 24, 225)); d.text((9, 2), c.cum[k]["ten"], "#FFFFFF", F(22)); return dict(ten="Bảng tên", anh=im, x=round(max(0, min(x + gx - w / 2, co[0] - w))), y=round(max(4, y + gy - 60)))
    N = lambda t, ds: dict(ten=t, con=ds, hoa_tron="Pass Through"); C = lambda k: N(c.cum[k]["ten"], ([] if k == "Đồ rơi" else [ten_cum(k)]) + [L(v) for v in nhom[k]])
    gan, nam, giua, bac, vach, san = thu_tu(p, c, ph, nhom, xa); led = [v for v in c.noi if "LED" in v.ten]; noi = [v for v in c.noi if "LED" not in v.ten]; co_san = {l["ten"]: l for l in g["L1 Đồ"]["con"]}; dau = [t[0] for t in gan if t[0] in co_san]
    g["L1 Đồ"]["con"] = [*[co_san[t] for t in dau], N("Đường nối, vách gần", [L(v) for v in noi if not sau(v)]), *map(C, nam), *map(C, giua), N("Đường nối, vách xa", [L(v) for v in noi if sau(v)]), *map(C, bac), *[l for t, l in co_san.items() if t not in dau]]
    g["Sàn"]["con"] = [N("Đường nối, LED chân vách", [L(v) for v in led]), N("Vạch sàn", [L(v) for v in c.san]), *g["Sàn"]["con"]]
    RA.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as t: a, b = Path(t) / f"{ma}-khoi.psd", Path(t) / ra.name; FV.psd(a, co, cay); FV.cli("convert", a, b); ra.write_bytes(b.read_bytes())
    da[ra.name] = FV.bam(ra); so_.write_text(json.dumps(da, indent=1), "utf8"); print(f"  {ra.name}: {co[0]} x {co[1]} px, {ra.stat().st_size / 1e6:.1f} MB")


if __name__ == "__main__":
    for v in [a for a in sys.argv[1:] if a in PHONG] or PHONG:
        t = anh(v, "--dan" in sys.argv)
        if "--file" in sys.argv: ghi_file(v, *t)
