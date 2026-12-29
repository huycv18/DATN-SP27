"""Khối thô Scrapmaw pha 1 (GD-163): số đo để dựng 3D và khung cho bảng bốn góc.
python -B -X utf8 khoi.py [thư mục ra]   -> so-do-pha-1.json (cạnh script), khoi-<góc>.png (thư mục ra)
Trục: X sang phải màn, Y lên, Z ra xa camera. Gốc ở tâm trụ lõi trên sàn, đơn vị u.
Đổi sang tọa độ game: x = 48 + (X + Z) / căn 2, z = 6 + (Z - X) / căn 2."""
import sys, json, pathlib
import numpy as np
from PIL import Image
D = pathlib.Path(__file__).resolve().parent
PX = 170
DA, DA_TOI, VO, RI, HONG, HONG_TOI, RANG, DOM, KIM, HO, CAP = [np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], float) for h in
    ("7A6885", "4A3E57", "AA927A", "B06A3A", "C77B7F", "4E2632", "EADCC0", "8E3440", "5C5560", "F0A92E", "8A7A6C")]

# ---- Số đo. Mỗi mốc: X, Y, Z, bán kính ----
THAN = [(-1.0, .3, -.5, .06), (-1.3, .34, .3, .2), (-.85, .42, 1.1, .34), (.2, .52, 1.42, .46), (1.2, .6, .8, .54), (1.42, .66, -.2, .58), (.82, .7, -1.16, .58), (-.2, .82, -1.38, .6), (-1.12, 1.1, -.88, .66), (-1.42, 1.56, .1, .72), (-1.0, 2.12, 1.02, .78), (.05, 2.7, 1.3, .83), (.38, 3.08, .62, .85), (.12, 3.18, -.12, .85), (0, 3.2, -.72, .86)]
DAU = dict(tam=(0, 3.2, -.72), huong=(0, .22, -1), r=.86)          # tâm miệng, hướng miệng nhìn, bán kính vành
TRU = dict(r=.72, day=.0, cao=2.45, deR=.98, deCao=.46)
NEO = {"NEO-N": (-4.24, .8, 4.24), "NEO-E": (5.66, .8, 5.66), "NEO-S": (4.24, .8, -4.24)}
GOC_XT = {"NEO-N": (-1.3, 2.0, .85), "NEO-E": (.6, 2.4, 1.3), "NEO-S": (1.3, .68, -.7)}     # chỗ xúc tu mọc khỏi thân
R_XT = (.42, .36, .22)
# Mảnh vỏ: chỗ trên thân (0 đuôi, 1 miệng), góc quanh ống (0 là đỉnh, dương ra ngoài trụ), nửa dài (u), nửa góc (độ)
VO_THAN = [(.53, 35, .5, 45), (.915, -8, .48, 58), (.80, 25, .42, 40)]
DOM_THAN = [(.28, 80), (.36, 70), (.42, 95), (.485, 100), (.565, 80), (.60, 50), (.64, 100), (.69, 70), (.745, 50), (.86, 85), (.895, -80), (.955, 80), (.955, -82)]

def cong(m, n):
    """Catmull-Rom qua các mốc, chia đều theo độ dài."""
    m = np.array(m, float); p = np.vstack([2 * m[0] - m[1], m, 2 * m[-1] - m[-2]]); ra = []
    for i in range(1, len(p) - 2):
        t = np.linspace(0, 1, 600, endpoint=False)[:, None]; a, b, c, d = p[i - 1:i + 3]
        ra.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
    q = np.vstack(ra + [m[-1:]]); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q[:, :3], axis=0), axis=1))]; u = np.linspace(0, s[-1], n)
    return np.stack([np.interp(u, s, q[:, k]) for k in range(q.shape[1])], 1), s[-1]
dv = lambda v: v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-9)

class May:
    def __init__(s): s.p, s.n, s.c = [], [], []
    def them(s, p, n, c): s.p.append(p.reshape(-1, 3)); s.n.append(n.reshape(-1, 3)); s.c.append(np.broadcast_to(c, p.shape).reshape(-1, 3))
    def ong(s, m, mau, to=None, day=.0035, bit=True):
        _, dai = cong(m, 9); q, dai = cong(m, max(8, int(dai * 2.6 / day))); r = np.maximum(q[:, 3], .004); t = dv(np.gradient(q[:, :3], axis=0)); g = np.linspace(-np.pi, np.pi, int(2 * np.pi * r.max() / day) + 8, endpoint=False)
        len_ = np.array([0, 1., 0]) - t * t[:, 1:2]; doc = np.abs(t[:, 1]) > .97; len_[doc] = np.array([0, 0, -1.]) - t[doc] * -t[doc, 2:3]; len_ = dv(len_); ngoai = np.cross(len_, t); xa = q[:, [0, 2]]; dau = np.sign((ngoai[:, [0, 2]] * xa).sum(1)); dau[dau == 0] = 1; ngoai = ngoai * dau[:, None]
        n = len_[:, None] * np.cos(g)[None, :, None] + ngoai[:, None] * np.sin(g)[None, :, None]; p = q[:, None, :3] + n * r[:, None, None]; c = np.broadcast_to(mau, p.shape).copy(); u = np.linspace(0, 1, len(q))
        if to: to(c, u, g, dai, r, p, n)
        s.them(p, n, c)
        if bit:
            for i, h in ((0, -1), (-1, 1)):
                k = np.linspace(0, 1, int(r[i] / day) + 2)[None, :, None]; ph = n[i][:, None]; s.them(q[i, :3] + ph * k * r[i], np.broadcast_to(t[i] * h, (len(g), k.shape[1], 3)), mau * .8)
        return q, t, dai
    def dia(s, tam, r0, r1, n, mau, day=.004):
        n = dv(np.array(n, float)); a = dv(np.cross(n, [0, 1., .01])); b = np.cross(n, a); g = np.linspace(0, 2 * np.pi, int(6.3 * r1 / day), endpoint=False)[:, None, None]; k = np.linspace(r0, r1, int((r1 - r0) / day) + 2)[None, :, None]
        p = np.array(tam) + (a * np.cos(g) + b * np.sin(g)) * k; s.them(p, np.broadcast_to(n, p.shape), mau)
    def tru(s, r, y0, y1, mau, day=.004, to=None):
        g = np.linspace(0, 2 * np.pi, int(6.3 * r / day), endpoint=False)[None, :]; y = np.linspace(y0, y1, int((y1 - y0) / day) + 2)[:, None]; n = np.stack(np.broadcast_arrays(np.cos(g), 0 * y, np.sin(g)), -1); p = n * r; p[..., 1] = y; c = np.broadcast_to(mau, p.shape).copy()
        if to is not None: c[to(np.broadcast_to(g, p.shape[:2]), np.broadcast_to(y, p.shape[:2]))] = KIM
        s.them(p, n, c); s.dia((0, y1, 0), 0, r, (0, 1, 0), KIM)

def to_than(c, u, g, dai, r, p, n):
    G, U = np.meshgrid(g, u); R = r[:, None]
    for v, a, l, w in VO_THAN:
        du, dg = np.abs(U - v) * dai / l, np.abs((np.degrees(G) - a + 180) % 360 - 180) / w; o = (np.maximum(du, dg) + .25 * np.minimum(du, dg)) < 1.08; c[o] = VO; p[o] += n[o] * .05; c[o & (np.maximum(du, dg) > .93)] = VO * .6
    for v, a in DOM_THAN:
        kc = np.hypot((U - v) * dai, np.radians((np.degrees(G) - a + 180) % 360 - 180) * R); c[kc < .11] = DOM; c[(kc >= .11) & (kc < .14)] = DA_TOI

def dung(xoay=0., nga=0., xt=1.35):
    m = May(); th = [list(t) for t in THAN]; h = np.array(DAU["huong"], float)
    a = np.radians(xoay); tam = np.array(DAU["tam"], float)
    if xoay:      # quay cổ quanh trục đứng qua giữa cổ
        goc = np.array([.05, 0, .3]); q = lambda v: np.array([v[0] * np.cos(a) - v[2] * np.sin(a), v[1], v[0] * np.sin(a) + v[2] * np.cos(a)])
        h = q(h); tam = q(tam - goc) + goc
        for i, k in ((-2, .8), (-1, 1.)): th[i][:3] = np.array(th[i][:3]) * (1 - k) + (q(np.array(th[i][:3]) - goc) + goc) * k
    m.ong(th, DA, to_than); h = dv(h); r = DAU["r"]; o1 = dv(np.cross([0, 1., 0], h)); o2 = np.cross(h, o1)
    vong = lambda R, tien, g: tam + h * tien + (o1 * np.cos(g) + o2 * np.sin(g)) * R
    m.ong([(*vong(r * .92, .06, g), .17) for g in np.linspace(0, 2 * np.pi, 25)], HONG, bit=False)
    for k in range(12): m.dia(tam + h * (.1 - k * .008), max(0, r * (.8 - k * .07)), r * (.86 - k * .07), h, HONG * (1 - k / 12) + HONG_TOI * (k / 12))
    for so, R, dai, bk in ((12, .84, .36, .1), (10, .58, .22, .06)):
        for g in np.linspace(0, 2 * np.pi, so, endpoint=False): m.ong([(*vong(r * R, .1, g), bk), (*vong(r * R - dai * .4, .26, g), bk * .8), (*vong(r * R - dai, .24, g), .01)], RANG, day=.005, bit=False)
    # cáp và hộp trên gáy
    m.ong([(-.75, 2.9, 1.5, .06), (-.6, 3.6, 1.1, .06), (-.3, 4.02, .6, .06), (0, 4.08, .35, .06)], CAP); m.ong([(0, 4.08, .35, .06), (.35, 4.0, .55, .06), (.72, 3.6, .85, .06), (.75, 2.8, 1.2, .06)], CAP)
    m.ong([(-.62, 3.75, 0, .05), (-.93, 3.2, -.1, .05), (-.88, 2.5, -.3, .05), (-.68, 2.1, -.35, .05)], CAP); m.ong([(-.17, 4.08, .35, .16), (.2, 4.08, .35, .16)], VO)
    # trụ lõi
    t = TRU; m.tru(t["r"], .4, t["cao"], HO, to=lambda g, y: (np.abs((y - .95) % .62 - .31) < .05) | (np.abs((g * 8 / (2 * np.pi)) % 1 - .5) * t["r"] * .785 < .035)); m.tru(t["deR"], 0, t["deCao"], KIM); m.tru(t["r"] + .06, t["cao"] - .12, t["cao"], KIM)
    # ba xúc tu, cắt ngắn trong bảng góc
    for k, g0 in GOC_XT.items():
        g0, n0 = np.array(g0), np.array(NEO[k]); v = n0 - g0; L = np.linalg.norm(v); f = min(1, xt / L); m.ong([(*(g0 - v / L * .35), R_XT[0] * 1.15), (*(g0 + v * f * .25), R_XT[0]), (*(g0 + v * f), R_XT[0] + (R_XT[2] - R_XT[0]) * f)], DA, day=.005)
        if f == 1: m.dia(n0 - v / L * .02, 0, .62, -v / L, VO); m.dia(n0 - v / L * .06, .2, .42, -v / L, np.array([190., 215, 245]))
    return m

def chup(m, xoay, cui, w=6., h=5., giua=2.1, px=PX):
    """xoay: camera đi quanh trục đứng (0 trước, 90 bên phải màn, 180 sau). cui: 0 ngang, 90 từ trên xuống."""
    p, n, c = (np.concatenate(v) for v in (m.p, m.n, m.c)); a, b = np.radians(xoay), np.radians(cui); q = lambda v: (v[:, 0] * np.cos(a) + v[:, 2] * np.sin(a), v[:, 1], -v[:, 0] * np.sin(a) + v[:, 2] * np.cos(a))
    x, y, z = q(p); nx, ny, nz = q(n); sy, sz = y * np.cos(b) + z * np.sin(b), z * np.cos(b) - y * np.sin(b); my, mz = ny * np.cos(b) + nz * np.sin(b), nz * np.cos(b) - ny * np.sin(b); W, H = int(w * px), int(h * px)
    i = np.round(W / 2 + x * px).astype(int); j = np.round(H / 2 - (sy - giua * np.cos(b)) * px).astype(int); ok = (i >= 0) & (i < W) & (j >= 0) & (j < H); k = (j * W + i)[ok]; o = np.argsort(-sz[ok], kind="stable"); k = k[o]
    s = np.clip(-.55 * nx + .62 * my - .56 * mz, -1, 1)[ok][o]; mau = c[ok][o] * np.where(s > .12, 1.05, .72)[:, None]; a_ = np.full((H * W, 3), (157, 179, 154.)); zz = np.full(H * W, 99.); a_[k] = mau; zz[k] = sz[ok][o]; zz = zz.reshape(H, W); a_ = a_.reshape(H, W, 3)
    e = np.zeros((H, W), bool)      # nét ở chỗ đứt độ sâu
    for ax in (0, 1): d = np.abs(np.diff(zz, axis=ax)) > .09; e[(slice(None, -1), slice(None))[::1 if ax == 0 else -1]] |= d
    for _ in range(1): e[1:] |= e[:-1]; e[:, 1:] |= e[:, :-1]
    a_[e] = (22, 24, 48); return Image.fromarray(np.clip(a_, 0, 255).astype("uint8"))

GOC = {"truoc": (0, 0), "nghieng": (90, 0), "sau": (180, 0), "tren": (0, 90)}
if __name__ == "__main__":
    ra = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else D; ra.mkdir(exist_ok=True, parents=True); m = dung()
    for t, (x, c) in GOC.items(): chup(m, x, c).save(ra / f"khoi-{t}.png")
    chup(dung(xoay=25), 0, 45).save(ra / "khoi-game.png"); chup(dung(xoay=25, xt=99), 0, 45, 15, 10, px=90).save(ra / "khoi-canh.png")
    q, dai = cong(THAN, 25); y = np.concatenate(m.p)[:, 1]
    json.dump(dict(ghi_chu=__doc__, thanDai=round(float(dai), 2), than=THAN, dau=DAU, tru=TRU, neo=NEO, gocXucTu=GOC_XT, rXucTu=R_XT, voThan=VO_THAN, domThan=DOM_THAN), open(D / "so-do-pha-1.json", "w", encoding="utf8", newline="\n"), ensure_ascii=False, indent=1); print("thân dài", round(float(dai), 2), "cao", round(float(y.max()), 2))
