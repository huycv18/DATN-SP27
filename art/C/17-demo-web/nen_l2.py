"""Mười sáu mảnh nền lớp L2: python -B -X utf8 nen_l2.py [mã ...]. Bỏ trống là vẽ hết, "to" là chỉ dựng lại tờ kiểm.
Hai tông chàm, không nét, không hạt giấy, mép mềm sẵn trong hình. Vẽ bằng code, dùng lại bộ dò khối của dung.py và khối đá của mon.py."""
import json, sys
from pathlib import Path
from multiprocessing import Pool
import mon as MO
from mon import *
D = Path(__file__).resolve().parent; ANH = D.parents[2] / "projects/game-moi/greybox-web/anh"; KB = ANH / "khai-bao-L2.json"
SANG_, TOI_ = (31, 35, 75), (24, 27, 60); MAU2 = (SANG_, TOI_, TOI_); U, MEM = 108, 2.4      # MEM: độ mềm của mép, px trong file
MO.DANG += (dict(h=.72, mam=201, lech=(.12, 0)), dict(h=.9, mam=208), dict(h=.62, mam=215, lech=(-.1, .05)), dict(h=1.0, mam=222), dict(h=.7, mam=229), dict(h=.8, mam=236, lech=(.1, -.05)))      # dáng riêng, không trùng sáu dáng của đá thật
L2 = {}
def them(ten, khung, base, nguong=.65):
    def gan(f): L2[ten] = (f, khung, base, nguong); return f
    return gan
def gay(p, c=.0, k=.05): q = p.copy(); q[:, 2] += k * np.clip(np.abs(q[:, 0] - c) - .4, 0, 9) ** 2; return q      # tấm vỏ cong vênh
def tam(p, P, day=.34, T=np.eye(3), c=v3(0, 0, 0)): return lang(p, P, -day, 0, c, T, .03)
def dam(p, a, b, r=.2):
    """Dầm chữ I từ a tới b."""
    T = he(b - a, Z); q = (p - (a + b) / 2) @ T.T; L = np.linalg.norm(b - a) / 2; return np.minimum(np.minimum(hop(q, v3(0, r * .8, 0), (r, r * .22, L)), hop(q, v3(0, -r * .8, 0), (r, r * .22, L))), hop(q, v3(0, 0, 0), (r * .24, r * .8, L)))
def vo_cong(p, r, day, a0, a1, L, rang):
    """Mảnh thân ống: cung tròn quanh trục a, từ góc a0 tới a1, hai đầu gãy theo rang(góc)."""
    t = np.arctan2(p[:, 2], p[:, 1]); m = np.hypot(p[:, 1], p[:, 2]); g = np.maximum(rad(a0) - t, t - rad(a1)) * m; return np.maximum(np.maximum(np.abs(m - r) - day / 2, g), np.abs(p[:, 0]) - L - rang(t)) * .7
def suon(p, x, r, a0, a1, day=.17, nga=.85):
    """Một sườn cong quanh trục a, ngả dọc trục (nga) để camera 45 độ thấy được cung tròn."""
    t = np.clip(np.arctan2(p[:, 2], p[:, 1]), rad(a0), rad(a1)); return .7 * np.sqrt((p[:, 0] - x - nga * r * np.sin(t)) ** 2 + (p[:, 1] - r * np.cos(t)) ** 2 + (p[:, 2] - r * np.sin(t)) ** 2) - day
mot = lambda f: (lambda p: [("k", "k", f(p))]); gop = lambda *d: np.min(d, 0); X_ = lambda do, p, c=v3(0, 0, 0): (p - c) @ xoay(do)      # quay vật quanh trục đứng

# ---------------------------------------------------------------- khu Gần: mảnh vỏ, dầm, cỡ gốc khoảng 3,4 u
G = (-2.6, 2.6, -2.2, 2.2)
@them("L2-gan_a", G, dict(w=3.2, d=2.2))
def _(): P = [(-1.6, -.3), (-1.1, -1.0), (-.2, -.8), (.5, -1.1), (1.5, -.6), (1.2, .1), (1.6, .7), (.5, .8), (.1, 1.15), (-.7, .75), (-1.3, .9)]; return mot(lambda p: tam(gay(X_(18, p)), P))
@them("L2-gan_b", G, dict(w=3.2, d=2))
def _(): P = [(-1.7, -.9), (-.5, -1.0), (-.3, -.35), (.9, -.5), (1.7, -.15), (1.45, .5), (.4, .45), (-.1, .85), (-1.2, .7), (-1.45, .1)]; return mot(lambda p: tam(gay(X_(-24, p), -.5, .07), P, .4))
@them("L2-gan_c", G, dict(w=3, d=2), .45)
def _(): return mot(lambda p: vo_cong(X_(-28, p, v3(0, 0, -.9)), 1.25, .22, 28, 150, 1.25, lambda t: .28 * np.sin(5 * t) + .16 * np.sin(11 * t + 1)))
@them("L2-gan_d", G, dict(w=3.4, d=1.2))
def _(): return mot(lambda p: gop(dam(p, v3(-1.75, .55, -.3), v3(1.75, -.6, -.1), .26), dam(p, v3(.35, -.1, -.2), v3(.95, 1.1, -.55), .2)))
@them("L2-gan_e", G, dict(w=3.2, d=2))
def _(): P = [(-.9, -.8), (.3, -.95), (.95, -.35), (.7, .45), (.0, .75), (-.95, .5)]; return mot(lambda p: gop(tam(X_(-16, p, v3(-.5, .1, 0)), P, .3), dam(p, v3(-1.3, -.75, -.35), v3(1.75, .55, -.35), .22)))

# ---------------------------------------------------------------- khu Giữa: mảnh vỏ dài, khung sườn, cỡ gốc 6 đến 6,6 u, dài gấp ba bề rộng
M = (-4.2, 4.2, -2.9, 2.9)
@them("L2-giua_a", M, dict(w=6.4, d=2))
def _(): P = [(-3.2, -.5), (-2.5, -1.0), (-1.0, -.85), (.6, -1.05), (2.2, -.85), (3.2, -.95), (2.75, -.2), (3.1, .5), (1.6, .95), (.3, .7), (-.9, 1.0), (-2.2, .75), (-2.9, .95), (-2.6, .2)]; return mot(lambda p: tam(gay(X_(14, p), .6, .035), P, .42))
@them("L2-giua_b", M, dict(w=6.2, d=2.1), .45)
def _(): return mot(lambda p: vo_cong(X_(-16, p, v3(0, 0, -1.1)), 1.5, .26, 22, 148, 2.7, lambda t: .4 * np.sin(4 * t + .5) + .22 * np.sin(9 * t)))
@them("L2-giua_c", M, dict(w=6.4, d=2.1), .3)
def _():      # xương sống và sườn cong
    def f(p): q = X_(12, p, v3(0, 0, -.9)); return gop(dam(q, v3(-3.2, -1.15, 0), v3(3.1, -1.15, 0), .24), *[suon(q, x, 1.15, a, 180) for x, a in ((-2.6, 60), (-1.5, 12), (-.4, 0), (.7, 20), (1.8, 5), (2.7, 95))])
    return mot(f)
@them("L2-giua_d", M, dict(w=6.4, d=1.9), .3)
def _():      # khung thang, gãy một đầu
    def f(p): q = X_(-13, p); return gop(dam(q, v3(-3.2, -.75, 0), v3(3.2, -.75, 0), .2), dam(q, v3(-3.2, .75, 0), v3(1.5, .75, 0), .2), *[thanh(q, v3(x, -.75, 0), v3(x + g, .75, 0), .12) for x, g in ((-2.7, 0), (-2.7, 1.5), (-1.2, 0), (-1.2, 1.5), (.3, 0), (.3, 1.1))], thanh(q, v3(2.4, -.75, 0), v3(2.6, .1, .1), .12))
    return mot(f)
@them("L2-giua_e", M, dict(w=6.4, d=2))
def _():      # tấm vỏ còn dính ba thanh khung
    P = [(-3.1, -.9), (-1.2, -1.0), (.5, -.85), (.95, -.3), (.55, .2), (1.0, .7), (-.6, .95), (-1.9, .75), (-2.9, .85), (-2.6, 0)]
    def f(p): q = X_(17, p); return gop(tam(q, P, .36), dam(q, v3(-2.4, -.6, -.45), v3(3.2, -.6, -.45), .2), dam(q, v3(-2.4, .5, -.45), v3(2.3, .5, -.45), .2), thanh(q, v3(1.8, -.6, -.45), v3(1.8, .5, -.45), .12))
    return mot(f)

# ---------------------------------------------------------------- khu Xa: sáu tảng đá, cỡ gốc 4 u
def tang(i, kx, ky, do):
    """Đá của mon.da kéo dẹt theo hai trục rồi xoay, chỉ giữ hai tông."""
    canh, _, _, son = da(6 + i, 2., False, MAU2); r = 2.; k = v3(kx, ky, 1); c = lambda p: X_(do, p) / k
    def son2(H): q = H.p; H.p = c(q); tong_da(H, H.la("da"), r, DANG_[6 + i]["h"] * r, MAU2, i); H.p = q
    return (lambda p: [("da", "k", canh(c(p))[0][2] * min(kx, ky))]), son2
DANG_ = MO.DANG
for i, (kx, ky, do) in enumerate(((1, .72, 20), (.86, .95, 0), (1, .62, -30), (.9, .8, 40), (1, .9, 10), (.95, .66, -12))): them(f"L2-xa_{'abcdef'[i]}", (-2.6, 2.6, -2.2, 3.6), dict(w=4 * kx, d=4 * ky))(lambda i=i, kx=kx, ky=ky, do=do: tang(i, kx, ky, do))

def mem(im, neo, le=8):
    """Nới khung rồi làm mềm mép, màu nhân sẵn alpha để không lộ quầng."""
    a = np.pad(np.asarray(im).astype(float), ((le, le), (le, le), (0, 0)), "edge"); a[..., 3] = np.pad(np.asarray(im)[..., 3], le); al = gaussian_filter(a[..., 3], MEM); c = np.stack([gaussian_filter(a[..., i] * a[..., 3], MEM) for i in range(3)], 2) / np.maximum(al, 1e-3)[..., None]
    c[al < 1] = TOI_; al[al < 1] = 0; return Image.fromarray(np.dstack([c, al]).round().clip(0, 255).astype("uint8")), neo + le
def lam(ten):
    f, khung, base, ng = L2[ten]; o = f(); canh, son = o if isinstance(o, tuple) else (o, None); im, neo = ve(canh, {"k": MAU2}, khung, U, son, net=-1, hat=(0, 0), nguong=(ng, -9), tu_bong=False); im, neo = mem(im, neo); im.save(ANH / f"{ten}.webp", quality=90, method=6, exact=True); return ten, dict(type="sprite", file=f"{ten}.webp", pxPerU=U, anchorUp=round(neo), base=base, nguon="vẽ bằng code, art/C/17-demo-web/nen_l2.py")
def sang(t): a = np.asarray(Image.open(ANH / t).convert("RGBA")).astype(float); return float((a[a[..., 3] > 200][:, :3] @ (.2126, .7152, .0722)).mean())
def do():
    """Cổng đo: tối hơn nửa đá thật, sáng hơn trời, đủ mười sáu hình, dưới 300 KB."""
    that, troi_ = sang("ENV-07_a.webp"), float(np.array((18, 20, 48)) @ (.2126, .7152, .0722)); v = {t: sang(f"{t}.webp") for t in L2}; kb = sum((ANH / f"{t}.webp").stat().st_size for t in L2) / 1024
    print(f"đá thật {that:.1f}, nửa {that / 2:.1f}, trời {troi_:.1f}, {len(v)} hình, {kb:.0f} KB"); [print(t, Image.open(ANH / f"{t}.webp").size, round(x, 1), f"{(ANH / f'{t}.webp').stat().st_size / 1024:.1f} KB") for t, x in v.items()]
    assert len(v) == 16 and kb < 300 and all(troi_ < x < that / 2 for x in v.values())
def to():
    """Tờ kiểm: hình nền để nguyên màu trong file, đá thật và thân tàu có viền 2 px như game."""
    sys.modules.pop("dung", None); import to_kiem as K      # map-ngoai cũng có một dung.py khác, ghep cần bản đó
    G = K.G; K.BANG.update(json.loads(KB.read_text("utf8"))["images"]); W, C = 600, 890; troi_ = Image.open(ANH / "ENV-01_b.png").convert("RGBA"); o = Image.new("RGB", (1920, 1080), K.TROI); G.dau(o, "Mảnh nền L2 cho Demo web", "83 px mỗi u. Vật có viền là lớp chơi, chạm được. Mảng chàm không viền là nền. Mảnh L2 giữ nguyên màu trong file, chưa qua bộ lọc của code.", nhan=K.NHAN)
    canh = {"Khu Gần": ([("gan_a", 130, 130, 1.1), ("gan_d", 420, 110, 1.05), ("gan_c", 500, 330, 1.15), ("gan_e", 110, 480, 1), ("gan_b", 440, 800, 1.2)], [("hop", 210, 330, (3.4, 1.8, 1.2, "xac")), ("da", 480, 260, "a", .24), ("da", 330, 700, "d", .3), ("hop", 480, 640, (1.6, 2.6, .9, "moc")), ("da", 140, 800, "e", .16)], (330, 500)),
            "Khu Giữa": ([("giua_a", 230, 100, .85), ("giua_c", 330, 350, .8), ("giua_d", 230, 500, .85), ("giua_e", 370, 660, .8), ("giua_b", 300, 850, .85)], [("hop", 420, 250, (4.6, 2, 1.6, "xac")), ("hop", 130, 760, (2.4, 1.8, 1.2, "bo")), ("da", 500, 760, "b", .22), ("da", 120, 260, "f", .18)], (330, 570)),
            "Khu Xa": ([("xa_a", 150, 210, 1.1), ("xa_b", 460, 270, 1.1), ("xa_c", 300, 480, 1), ("xa_d", 100, 640, .9), ("xa_e", 440, 700, 1.25), ("xa_f", 210, 850, 1)], [("da", 330, 230, "c", .42), ("da", 130, 420, "e", .26), ("da", 500, 480, "b", .3), ("da", 270, 740, "a", .36), ("hop", 500, 800, (2, 1.6, 1, "bo")), ("da", 60, 800, "d", .16)], (330, 560))}
    for i, (ten, (nen, choi, ng)) in enumerate(canh.items()):
        m = K.may(83, W, C, (0, 0)); x0 = (troi_.width - 1920) // 2 + 40 + 620 * i; y0 = (troi_.height - 1080) // 2 + 150; m.to = troi_.crop((x0, y0, x0 + W, y0 + C)); q = lambda X, Y: ((X / R - 2 * Y) / 166, (-2 * Y - X / R) / 166)
        for t, X, Y, k in nen: K.dat(m, f"L2-{t}", *q(X, Y), k, False)
        for v in sorted(choi, key=lambda v: v[2]): K.hop(m, *q(*v[1:3]), *v[3]) if v[0] == "hop" else K.dat(m, f"ENV-07_{v[3]}", *q(*v[1:3]), v[4])
        K.viet(m, *q(*ng)); G.khung_o(o, m.to, 40 + 620 * i, 150, ten)
    o.save(D / "to-kiem-L2.png")
if __name__ == "__main__":
    chon = sys.argv[1:]; cu = json.loads(KB.read_text("utf8"))["images"] if KB.exists() else {}
    if chon != ["to"]:
        with Pool(6) as p: cu |= dict(p.imap_unordered(lam, [t for t in L2 if not chon or t in chon]))
        nhom = lambda *k: [t for t in L2 if t.startswith(k)]
        KB.write_text(json.dumps(dict(images={t: cu[t] for t in L2 if t in cu}, use={"L2:wreck": nhom("L2-gan", "L2-giua"), "L2:rock": nhom("L2-xa"), "L2:outer_belt_near": nhom("L2-gan"), "L2:outer_belt_mid": nhom("L2-giua"), "L2:outer_belt_far": nhom("L2-xa")}), ensure_ascii=False, indent=1), "utf8")
    do(); to()
