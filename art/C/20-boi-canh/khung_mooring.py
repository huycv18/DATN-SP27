"""ART-68: tranh khung Mooring Basin quanh cửa khí. python -B -X utf8 khung_mooring.py [x y ten] -> mooring-basin-khung.png, bản xám 480 px và to-kiem-mooring.png.
Camera 5,7, 94,7 px mỗi u. Trạm, trụ cửa khí, người và vật nhặt là hình đang dùng. Vỏ Cradle, sàn, đồ và ánh sáng vẽ bằng code."""
import json, subprocess, sys
from multiprocessing import Pool
from mon_ben import *
from PIL import ImageDraw, ImageFilter, ImageFont
D = Path(__file__).resolve().parent; GOC = D.parents[2]; ANH = GOC / "projects/game-moi/greybox-web/anh"
U, W, H, TROI, MUC_ = 1080 / 11.4, 1920, 1080, (16, 18, 52), (18, 20, 52); AM = (255, 196, 120); KHO = D / "mon"
class Cam:
    def __init__(s, x, z): s.x, s.z = x, z
    def p(s, x, z, h=0., k=1.): return W / 2 + k * U * R * ((x - z) - (s.x - s.z)), H / 2 - k * U * .5 * ((x + z) - (s.x + s.z)) - U * R * h      # k: parallax của lớp
def mo(im, r): return im.filter(ImageFilter.GaussianBlur(r))
def nhuom(im, nhan, mau=TROI, t=0.):
    """Nhân sáng rồi pha về màu nền, giữ độ trong."""
    a = im.getchannel("A"); o = Image.fromarray(u8_(np.asarray(im.convert("RGB")) * np.array(nhan) * (1 - t) + np.array(mau) * t)).convert("RGBA"); o.putalpha(a); return o
u8_ = lambda a: np.uint8(np.clip(a, 0, 255))
def dan(to, im, x, y): to.alpha_composite(im, (max(0, round(x)), max(0, round(y))), (max(0, -round(x)), max(0, -round(y)))) if x > -im.width and y > -im.height and x < W and y < H else None
def quang(l, x, y, r, mau, dam, bet=1.):
    """Quầng sáng cộng vào lớp ánh sáng l (mảng số thực)."""
    x0, x1, y0, y1 = max(0, int(x - r)), min(W, int(x + r) + 1), max(0, int(y - r * bet)), min(H, int(y + r * bet) + 1)
    if x1 <= x0 or y1 <= y0: return
    Y, X = np.mgrid[y0:y1, x0:x1]; d = np.hypot(X - x, (Y - y) / bet) / r; l[y0:y1, x0:x1] += (np.clip(1 - d, 0, 1) ** 2.2 * dam)[..., None] * np.array(mau) / 255
def ve_to(f, le=2):
    """Vẽ ở cỡ gấp đôi rồi thu cho mép mịn."""
    im = Image.new("RGBA", (W * le, H * le)); f(ImageDraw.Draw(im), le); return im.resize((W, H), Image.BOX)

# ---------------------------------------------------------------- đồ
def _lam(t): g, k = MON[t]; c, ch, kh, son = g(); im, neo = ve(c, ch, kh, k["U"], son, **{a: k[a] for a in ("net", "hat", "nguong", "sau", "dam") if a in k}); KHO.mkdir(exist_ok=True); im.save(KHO / f"{t}.png"); return t, [k["U"], neo]
def lam_mon():
    f = KHO / "neo.json"; ds = [t for t in MON if not (KHO / f"{t}.png").exists() or not f.exists()]
    if ds:
        n = json.loads(f.read_text()) if f.exists() else {}
        with Pool(3) as p: n.update(dict(p.imap(_lam, ds, 1)))
        f.write_text(json.dumps(n))
    return json.loads(f.read_text())
NEO = {}
def mon_(t): t = next(k for k in MON if k.startswith("DEC-" + t)); u, neo = NEO[t]; im = Image.open(KHO / f"{t}.png").convert("RGBA"); f = U / u; return im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS), neo * f

def nguoi():
    """Việt nhìn xiên, tách bằng ghep.py của tờ concept. Chạy tiến trình riêng vì hai bên cùng có module tên dung."""
    f = KHO / "viet.png"
    if not f.exists(): subprocess.run([sys.executable, "-B", "-X", "utf8", "-c", f"import ghep; ghep.nguoi('viet').save(r'{f}')"], cwd=D.parent / "16-concept-art-v2/map-ngoai", check=True)
    return Image.open(f).convert("RGBA")

# ---------------------------------------------------------------- lớp sâu: vỏ Cradle
def cradle(c):
    """Mạn tàu Cradle nằm dưới bến, chạy song song trục x: nóc rộng, gờ vát, vách có ba hàng cửa sổ tối. Lớp L3, parallax 0,65."""
    s = .72; o = np.array(c.p(-1.5, 24.8, 0, .65)); ux, vx, hx_ = np.array((R, -.5)) * U * s, np.array((R, .5)) * U * s, np.array((0, -R)) * U * s; q = lambda u, v, h=0: tuple(o + ux * u + vx * v + hx_ * h)
    NOC, NOC2, GO, VACH, KHE = (40, 40, 82), (46, 45, 90), (60, 58, 108), (30, 30, 70), (22, 23, 58); g = np.random.default_rng(4)
    def f(d, le):
        P = lambda ds: [(x * le, y * le) for x, y in ds]; da = lambda ds, m: d.polygon(P(ds), fill=(*m, 255)); net = lambda a, b, w=2, m=KHE: d.line(P([a, b]), fill=(*m, 255), width=round(w * le)); hop_ = lambda u0, u1, v0, v1, m, h=0: da([q(u0, v0, h), q(u1, v0, h), q(u1, v1, h), q(u0, v1, h)], m)
        A, B = -60, 60; hop_(A, B, -21, 0, NOC)
        for i in range(26): u, v = g.uniform(-30, 34), g.choice([-20.5, -16, -11, -6]); hop_(u, u + g.uniform(3, 8), v, v + 4.4, NOC2 if i % 2 else (36, 36, 76))      # tấm vá khác tông
        for v in (-16, -11, -6, -1): net(q(A, v), q(B, v))
        for i in range(-10, 11): net(q(i * 6, -21), q(i * 6, 0))
        hop_(A, B, -21.8, -21, GO)
        # sống ống chạy dọc nóc
        for v, r in ((-13.4, .5), (-12.2, .32)): hop_(A, B, v - r, v + r, (58, 57, 106), .5); hop_(A, B, v - r, v - r * .3, (72, 70, 122), .5); [hop_(u, u + .5, v - r - .15, v + r + .15, (74, 72, 124), .6) for u in range(-30, 40, 5)]
        # cửa hầm, ô thông gió, mảng cháy
        for u, v in ((-7, -8.6), (4.4, -3.6), (13, -8), (-16, -18.4), (-1.5, -18.6)): hop_(u, u + 2.6, v, v + 2.2, KHE); hop_(u + .2, u + 2.4, v + .2, v + 2, (56, 55, 102)); [net(q(u + .5 + .42 * i, v + .5), q(u + .5 + .42 * i, v + 1.7), 3) for i in range(5)]
        # gờ vát và vách
        da([q(A, 0), q(B, 0), q(B, .8, -.8), q(A, .8, -.8)], GO); va = lambda u0, u1, h0, h1, m: da([q(u0, .8, h0), q(u1, .8, h0), q(u1, .8, h1), q(u0, .8, h1)], m); va(A, B, -.8, -13, VACH)
        for i in range(24): u = g.uniform(-30, 36); h = g.choice([-.8, -4.6, -8.4]); va(u, u + g.uniform(4, 9), h, h - 3.8, (37, 37, 80) if i % 2 else (29, 29, 68))
        va(A, B, -4.35, -4.75, (84, 58, 82)); va(A, B, -4.95, -5.05, (84, 58, 82))      # sọc sơn cam bạc màu
        for i in range(-10, 11): net(q(i * 6, .8, -.8), q(i * 6, .8, -13))
        for h in (-4.6, -8.4): net(q(A, .8, h), q(B, .8, h))
        for k, h in enumerate((-1.7, -6, -9.8)):      # hàng cửa sổ tối
            for i in range(-26, 34):
                u = i * 1.5 + .75 * (k % 2)
                if g.random() < .1: continue
                va(u, u + .95, h, h - 1.5, (70, 68, 118)); va(u + .12, u + .83, h - .14, h - 1.36, (13, 14, 40)); da([q(u + .2, .8, h - .3), q(u + .42, .8, h - .3), q(u + .3, .8, h - .95)], (30, 33, 74))
        for u in (3.2, 15.4): va(u, u + 3.4, -1.2, -7.4, (24, 25, 60)); va(u + .22, u + 3.18, -1.4, -7.2, (46, 45, 90)); va(u + 1.62, u + 1.78, -1.4, -7.2, (24, 25, 60)); [va(u + .3, u + 3.1, h, h - .16, (60, 58, 108)) for h in (-3.2, -5.4)]; va(u + 1.1, u + 1.4, -4, -4.7, (84, 58, 82)); va(u + 2, u + 2.3, -4, -4.7, (84, 58, 82))      # cửa hầm hai cánh
        net(q(A, 0), q(B, 0), 3); net(q(A, .8, -.8), q(B, .8, -.8), 3); net(q(A, .8, -13), q(B, .8, -13), 3); net(q(A, -21), q(B, -21), 3); net(q(A, -21.8), q(B, -21.8), 3)
        # rêu chân không: đốm tím nhạt bám theo khe
        for u, v, n in ((-9, -15.8, 5), (3, -10.8, 4), (-4.5, -.9, 5), (9.5, -.8, 6), (-13, -10.9, 4), (-7, -5.9, 3)):
            for i in range(n):
                x, y = q(u + (i - n / 2) * 1.05 + g.normal(0, .2), v + g.normal(0, .16)); r = g.uniform(14, 30); ds = [(x + r * k * cos(t), y + r * .5 * k * sin(t)) for t, k in zip(np.linspace(0, 2 * pi, 15)[:-1], g.uniform(.7, 1.15, 14))]; da(ds, (62, 58, 116)); da([(x + (a_ - x) * .62 - 2, y + (b_ - y) * .6 - 3) for a_, b_ in ds], (78, 72, 136)); [d.ellipse(((x_ - 2.4) * le, (y_ - 1.6) * le, (x_ + 2.4) * le, (y_ + 1.6) * le), fill=(104, 96, 160, 255)) for x_, y_ in zip(x + g.normal(0, r * .8, 4), y + g.normal(0, r * .4, 4))]
        # cột ăng ten và giàn trên nóc
        for u, v, h in ((-11.5, -18.2, 8.5), (-9.2, -19.4, 5.6), (17, -4, 5)):
            a, b = q(u, v), q(u, v, h); net(a, b, 6, KHE); net(a, b, 3, (84, 82, 132)); [net(q(u - w, v, h * t), q(u + w, v, h * t), 3, (72, 70, 122)) for t, w in ((.55, .9), (.72, .7), (.88, .45))]; x, y = b; d.ellipse(((x - 4) * le, (y - 4) * le, (x + 4) * le, (y + 4) * le), fill=(196, 120, 92, 255))
    im = ve_to(f)
    for i in range(12): h = -1.6 - i * .95; im.alpha_composite(ve_to(lambda d, le: d.polygon([(x * le, y * le) for x, y in (q(-60, .8, h), q(60, .8, h), q(60, .8, -13.2), q(-60, .8, -13.2))], fill=(14, 16, 46, 22)), 1))
    a = np.asarray(im).astype(float).copy(); n = np.asarray(Image.fromarray(giay(W // 2 + 1, H // 2 + 1).astype(np.float32)).resize((W, H), Image.BICUBIC)); a[..., :3] *= (1 + .022 * n)[..., None]; return Image.fromarray(u8_(a)), q

# ---------------------------------------------------------------- sàn bến
def san(c):
    """Mặt sàn 16 x 10 u đúng chỗ đang dùng, thêm vạch neo, vòng đáp, tấm vá, lưới thoát, vết mòn trước cửa."""
    P = 108; w, h = 16 * P, 10 * P; S = 2; im = Image.new("RGB", (w * S, h * S), (80, 75, 98)); d = ImageDraw.Draw(im); g = np.random.default_rng(9); e = lambda x, y: (x * P * S, (10 - y) * P * S); CAM_ = (184, 104, 66); KE = (62, 60, 86)      # x, y tính từ góc tây nam của sàn
    def hcn(x0, y0, x1, y1, **k): (a, b), (c_, f) = e(x0, y1), e(x1, y0); d.rectangle((a, b, c_, f), **k)
    def ke(ds, m, wd): d.line([e(*q) for q in ds], fill=m, width=round(wd * P * S), joint="curve")
    for i in range(8):
        for j in range(5): k = g.normal(0, 2.6); hcn(2 * i, 2 * j, 2 * i + 2, 2 * j + 2, fill=tuple(int(v + k) for v in (80, 75, 98)))
    for i in range(1, 8): ke([(2 * i, 0), (2 * i, 10)], KE, .022)
    for j in range(1, 5): ke([(0, 2 * j), (16, 2 * j)], KE, .022)
    for i in range(9):
        for j in range(6): [d.ellipse((*[v - 4 for v in e(2 * i + a, 2 * j + b)], *[v + 4 for v in e(2 * i + a, 2 * j + b)]), fill=KE) for a in (-.16, .16) for b in (-.16, .16)]
    for x, y, a, b in ((2.4, 6.6, 1.6, 1.1), (9.1, 1.3, 1.3, 1.5), (12.6, 7.1, 1.5, 1.2)): hcn(x, y, x + a, y + b, fill=(112, 106, 128), outline=KE, width=6); [d.ellipse((*[v - 6 for v in e(x + p, y + q)], *[v + 6 for v in e(x + p, y + q)]), fill=KE) for p in (.14, a - .14) for q in (.14, b - .14)]
    for x, y in ((1.2, 2.4), (6.6, 8.1)): hcn(x, y, x + 1.5, y + .9, fill=(58, 56, 82), outline=KE, width=6); [hcn(x + .14 + .19 * i, y + .12, x + .22 + .19 * i, y + .78, fill=(34, 34, 60)) for i in range(7)]
    # vòng đáp và mũi tên dẫn về cửa khí. Cửa ở x = 4, y từ 3 tới 7
    m = Image.new("L", im.size); dm = ImageDraw.Draw(m); X0, Y0 = e(9.6, 5); [dm.ellipse((X0 - r * P * S, Y0 - r * P * S, X0 + r * P * S, Y0 + r * P * S), outline=255, width=round(t * P * S)) for r, t in ((2.7, .12), (2.35, .04))]; [dm.line([e(9.6 + 2.35 * cos(a), 5 + 2.35 * sin(a)), e(9.6 + 2.0 * cos(a), 5 + 2.0 * sin(a))], fill=255, width=round(.1 * P * S)) for a in np.arange(0, 2 * pi, pi / 4)]
    for x in (5.1, 5.75, 6.4): dm.line([e(x + .32, 5.62), e(x, 5), e(x + .32, 4.38)], fill=255, width=round(.13 * P * S), joint="curve")
    for y in (3.05, 6.95): [dm.line([e(x, y), e(x + .5, y)], fill=255, width=round(.09 * P * S)) for x in np.arange(4.4, 15.2, .8)]
    n = np.asarray(Image.fromarray(gaussian_filter(np.random.default_rng(3).normal(size=(h // 4, w // 4)), 3).astype(np.float32)).resize(im.size, Image.BICUBIC)); mm = np.asarray(m) / 255. * np.clip(1.05 - np.clip(n / n.std() - .7, 0, 1.4) * .8, .1, 1) * .62; a = np.asarray(im).astype(float); a = a * (1 - mm[..., None]) + np.array(CAM_) * mm[..., None]
    Y, X = np.mgrid[:im.height, :im.width]; x, y = X / P / S, 10 - Y / P / S; vien = np.minimum.reduce([x, 16 - x, y, 10 - y, (x + y) * R - .5 * R, (16 - x + y) * R - .5 * R, (x + 10 - y) * R - .5 * R, (26 - x - y) * R - .5 * R]); soc = (vien > .02) & (vien < .34); a[soc] = np.where((np.mod(x + y, .7) < .35)[soc][:, None], (150, 88, 64), (56, 54, 80)); a[(vien > .34) & (vien < .37)] = KE
    a *= (1 - .16 * np.exp(-(((x - 5.4) / 2.2) ** 2 + ((y - 5) / 1.5) ** 2)) * 0 + .1 * np.exp(-(((x - 5.6) / 2.4) ** 2 + ((y - 5) / 1.3) ** 2)))[..., None]      # lối ra cửa mòn sáng hơn
    for x0, y0, x1, y1 in ((3.2, 8.3, 7.4, 7.6), (10.8, 2.2, 13.9, 1.6), (12.2, 8.4, 14.8, 6.1)):      # vết kéo lê
        t = np.clip(((x - x0) * (x1 - x0) + (y - y0) * (y1 - y0)) / ((x1 - x0) ** 2 + (y1 - y0) ** 2), 0, 1); r = np.hypot(x - x0 - (x1 - x0) * t, y - y0 - (y1 - y0) * t); a *= (1 - .2 * ((np.abs(r - .22) < .03)))[..., None]
    a *= (1 + .025 * np.asarray(Image.fromarray(giay(w, h).astype(np.float32)).resize(im.size, Image.BICUBIC)))[..., None]; t = Image.fromarray(np.dstack([u8_(a), np.uint8((vien > 0) * 255)]))
    # chiếu theo camera: gốc ảnh ở góc tây bắc (x -4, z 41), cao -2
    s2 = 2; g0, gx, gy = (np.array(c.p(*q, -2)) * s2 for q in ((-4, 41), (12, 41), (-4, 31))); M = np.linalg.inv(np.column_stack([(gx - g0) / t.width, (gy - g0) / t.height])); k = -M @ g0; mat = t.transform((W * s2, H * s2), Image.AFFINE, (M[0, 0], M[0, 1], k[0], M[1, 0], M[1, 1], k[1]), Image.BICUBIC).resize((W, H), Image.BOX)
    V = [(-3.5, 31), (11.5, 31), (12, 31.5), (12, 40.5), (11.5, 41), (-3.5, 41), (-4, 40.5), (-4, 31.5)]
    def f(d, le):
        P_2 = lambda ds: [(x * le, y * le) for x, y in ds]
        for (a0, b0), (a1, b1) in zip(V, V[1:] + V[:1]):
            nx, nz = b1 - b0, -(a1 - a0)
            if nx + nz >= 0: continue
            ph = min(1, max(0, (nx - nz) / np.hypot(nx, nz) / 2 + .5)); m = tuple(int(p + (q - p) * ph) for p, q in zip((72, 66, 104), (50, 47, 78))); d.polygon(P_2([c.p(a0, b0, -2), c.p(a1, b1, -2), c.p(a1, b1, -2.6), c.p(a0, b0, -2.6)]), fill=(*m, 255)); L = np.hypot(a1 - a0, b1 - b0)
            for t_ in np.arange(1, L, 2): x_, z_ = a0 + (a1 - a0) * t_ / L, b0 + (b1 - b0) * t_ / L; d.line(P_2([c.p(x_, z_, -2), c.p(x_, z_, -2.6)]), fill=(*MUC_, 255), width=3 * le // 2)
            [d.line(P_2([c.p(a0, b0, h_), c.p(a1, b1, h_)]), fill=(*MUC_, 255), width=round(3.5 * le)) for h_ in (-2, -2.6)]
        d.line(P_2([c.p(*q, -2) for q in V + V[:2]]), fill=(*MUC_, 255), width=round(3.5 * le), joint="curve")
    sau_ = ve_to(f); o = Image.new("RGBA", (W, H)); o.alpha_composite(sau_); o.alpha_composite(mat); v = ve_to(lambda d, le: d.line([(x * le, y * le) for x, y in [c.p(*q, -2) for q in V + V[:2]]], fill=(*MUC_, 255), width=round(3.5 * le), joint="curve")); o.alpha_composite(v); return o

# ---------------------------------------------------------------- xếp cảnh
# món: mã, x, z trên map, đặt trên sàn bến (cao -2). Xếp thành bốn cụm, chừa đường bay z 34 tới 38 và ba mảnh SLV-101
CUM = [("B07", -7.6, 40.6), ("B01", -2.3, 40.0), ("B14", -.6, 40.5), ("B02", 2.9, 39.9), ("B03", 4.8, 40.1), ("B11", -2.6, 38.4),
       ("B08", -2.2, 32.0), ("B13", -.6, 31.9), ("B12", 1.5, 31.6), ("B12", 3.0, 31.6), ("B05", -3.4, 33.4), ("B16", 1.4, 33.0), ("B17", -1.0, 33.5),
       ("B04", 6.2, 32.2), ("B02", 8.3, 32.1), ("B05", 4.7, 31.5), ("B03", 10.3, 32.3), ("B15", 6.4, 40.2), ("B05", 1.0, 40.7), ("B14", 8.2, 40.5), ("B14", -3.5, 35.0)]
RAY = [("B09", x, 31.12) for x in (-2.2, .2, 2.6, 5.0, 7.4, 9.8)] + [("B10", -3.88, z) for z in (39.2, 32.3)]
DENS = [(x, z) for x in (.8, 3.2, 5.6, 8, 10.4) for z in (33.7, 38.3)]
CUA_SO = ((377, 217, 11), (293, 346, 11), (789, 247, 11), (951, 269, 11), (315, 631, 11), (862, 551, 11), (772, 694, 11))
def khung(cx, cz, nguoi_=(-2.1, 34.3)):
    NEO.update(lam_mon()); c = Cam(cx, cz); to = Image.new("RGBA", (W, H), (*TROI, 255)); sang = np.zeros((H, W, 3)); g = np.random.default_rng(12); d = ImageDraw.Draw(to)
    for _ in range(170): x, y, r = g.uniform(0, W), g.uniform(0, H), g.choice([.8, 1, 1.4, 2]); d.ellipse((x - r, y - r, x + r, y + r), fill=(120, 124, 176, 255))
    vo, q = cradle(c); to.alpha_composite(vo)
    # trạm: hình đang dùng, lớp L2, thu còn 0,57 để cả trạm nằm gọn cạnh bến. Module có cửa khí (790, 215) nối vào cầu ở (-6, 36)
    s = .57; e = Image.open(ANH / "tam-concept/A/ENV-12_a.webp").convert("RGBA"); e = e.resize((round(e.width * s), round(e.height * s)), Image.LANCZOS); a, b = c.p(-6.9, 36, -2); X, Y = a - 790 * s, b - 235 * s; bong = Image.new("RGBA", e.size, (10, 10, 34, 0)); bong.putalpha(e.getchannel("A").point(lambda v: v * 150 // 255)); t = Image.new("RGBA", (W, H)); dan(t, bong, X + 26, Y + 60); to.alpha_composite(mo(t, 14))
    # cầu nối từ bến sang module cửa khí
    def cau_(d, le):
        P2 = lambda ds: [(x * le, y * le) for x, y in ds]
        for x0, x1, z0, z1 in ((-8.8, -3.9, 39.3, 41.8), (-7.6, -3.9, 35.1, 36.9)):      # bệ cần cẩu, cầu nối
            A = [c.p(*q_, -2) for q_ in ((x0, z1), (x1, z1), (x1, z0), (x0, z0))]
            for T, m in (([c.p(x0, z0, -2), c.p(x1, z0, -2), c.p(x1, z0, -2.4), c.p(x0, z0, -2.4)], (50, 47, 78)), ([c.p(x0, z0, -2), c.p(x0, z1, -2), c.p(x0, z1, -2.4), c.p(x0, z0, -2.4)], (72, 66, 104))): d.polygon(P2(T), fill=(*m, 255)); d.line(P2(T + T[:1]), fill=(*MUC_, 255), width=3 * le)
            d.polygon(P2(A), fill=(80, 75, 98, 255)); [d.line(P2([c.p(x, z1, -2), c.p(x, z0, -2)]), fill=(58, 55, 82, 255), width=2 * le) for x in np.arange(x0 + .4, x1, .4)]; d.line(P2(A + A[:1]), fill=(*MUC_, 255), width=round(3.5 * le))
    to.alpha_composite(ve_to(cau_)); dan(to, nhuom(e, (.68, .67, .78), TROI, .1), X, Y)
    dd = ve_to(lambda d, le: [d.ellipse(((X + x * s - r * s) * le, (Y + y * s - r * s) * le, (X + x * s + r * s) * le, (Y + y * s + r * s) * le), fill=(255, 224, 170, 255)) for x, y, r in CUA_SO] + [d.rounded_rectangle(((X + x * s) * le, (Y + y * s) * le, (X + (x + 34) * s) * le, (Y + (y + 15) * s) * le), 4 * le, fill=(255, 214, 150, 255), outline=(*MUC_, 255), width=2 * le) for x, y in [(1078 + 56 * i, 514) for i in range(5)] + [(552 + 0 * i, 560) for i in range(1)]]); to.alpha_composite(dd)
    for x, y, r in CUA_SO: quang(sang, X + x * s, Y + y * s, 120, AM, .8)
    for i in range(5): quang(sang, X + (1095 + 56 * i) * s, Y + 522 * s, 90, AM, .5)
    quang(sang, X + 600 * s, Y + 430 * s, 470, AM, .3, .7)
    # dây neo từ mép bến căng xuống nóc Cradle
    def day_(d, le):
        for (x, z), (u, v) in (((5.2, 31), (-1.2, -2.6)), ((1.0, 31), (-7.6, -2.4)), ((9.4, 31), (5.4, -2.8))):
            a, b = np.array(c.p(x, z, -2.5)), np.array(q(u, v)); L = [tuple((a + (b - a) * t + (0, 26 * 4 * t * (1 - t))) * le) for t in np.linspace(0, 1, 24)]; d.line(L, fill=(*MUC_, 255), width=7 * le); d.line(L, fill=(92, 88, 128, 255), width=3 * le); e_ = b * le; d.ellipse((e_[0] - 13 * le, e_[1] - 8 * le, e_[0] + 13 * le, e_[1] + 8 * le), fill=(70, 68, 120, 255), outline=(*MUC_, 255), width=2 * le)
    to.alpha_composite(ve_to(day_)); to.alpha_composite(san(c))
    # đồ trên sàn, từ xa tới gần
    viec = [(x + z, t, x, z) for t, x, z in CUM + RAY] + [(x + z, "B06", x, z) for x, z in DENS]
    bong = Image.new("RGBA", (W, H)); db = ImageDraw.Draw(bong)
    for _, t, x, z in viec: b_ = MON[next(k for k in MON if k.startswith("DEC-" + t))][1]["base"]; w_, d_ = b_.get("w", 2 * b_.get("r", 0)) / 2, b_.get("d", 2 * b_.get("r", 0)) / 2; db.polygon([c.p(x + i * w_ + .16, z + j * d_ - .1, -2) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))], fill=(24, 22, 52, 120))
    to.alpha_composite(mo(bong, 4))
    for k, t, x, z in sorted(viec, reverse=True): im, neo = mon_(t); X_2, Y_2 = c.p(x, z, -2); dan(to, nhuom(im, (.8, .8, .88)), X_2 - im.width / 2, Y_2 + neo - im.height)
    for x, z in DENS: a, b = c.p(x, z, -1.75); quang(sang, a, b, 110, AM, .62, .66)
    for t, x, z in CUM:
        if t == "B05": a, b = c.p(x + .46, z, -.3); quang(sang, a, b, 90, AM, .7); a, b = c.p(x + .5, z, -2); quang(sang, a, b, 330, AM, .5, .64); quang(sang, a, b, 130, AM, .4, .64)
        if t == "B08": a, b = c.p(x + .4, z, -.9); quang(sang, a, b, 220, AM, .8)
        if t == "B12": a, b = c.p(x, z, -1.2); quang(sang, a, b, 100, (220, 220, 170), .3)
        if t == "B07": a, b = c.p(x + 3.3, z - .2, 2.4); quang(sang, a, b, 70, AM, .5)
    # L1: hành lang, phao, trụ cửa khí, vật nhặt, người
    l = Image.new("RGBA", (W, H)); ImageDraw.Draw(l).polygon([c.p(x, z) for x, z in ((-6, -48), (0, -48), (0, 144), (-6, 144))], fill=(120, 160, 230, 16)); to.alpha_composite(l); bang = json.loads((ANH / "bang-anh.json").read_text("utf8"))["images"]; it = []
    def tep(t, x, z, k=1.): i = bang[t]; f = U / i["pxPerU"] * k; im = Image.open(ANH / i["file"]).convert("RGBA"); it.append((x + z, im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS), i["anchorUp"] * f, x, z))
    for z in range(-20, 100, 4):
        for x in (-6, 0):
            if not (x == 0 and 32 < z < 40): tep("ENV-16_a", x, z); a, b = c.p(x, z, .3); quang(sang, a, b, 70, (150, 170, 255), .16)
    tep("ENV-13_bac", .4, 38.35); tep("ENV-13_nam", .4, 33.65); [tep("SLV-101", x, z) for x, z in ((6, 35), (8.5, 37), (9, 34))]
    for z in (38.35, 33.65): a, b = c.p(.4, z, .95); quang(sang, a, b, 200, (255, 176, 110), .26)
    nx, nz = nguoi_; bx, by = c.p(nx, nz, -2); l = Image.new("RGBA", (W, H)); ImageDraw.Draw(l).ellipse((bx - 34, by - 21, bx + 34, by + 21), fill=(16, 14, 40, 190)); to.alpha_composite(mo(l, 3))
    v = nhuom(nguoi(), (1.08, 1.06, 1.05)); v = v.resize((round(v.width * U / v.height), round(U)), Image.LANCZOS); it.append((nx + nz, "nguoi", v, nx, nz))
    for _, im, neo, x, z in sorted(it, key=lambda k: -k[0]):
        X_2, Y_2 = c.p(x, z, 0)
        if isinstance(im, str):
            r = ve_to(lambda d, le: d.ellipse(((X_2 - .4 * U) * le, (Y_2 - .4 * U * R) * le, (X_2 + .4 * U) * le, (Y_2 + .4 * U * R) * le), outline=(242, 107, 29, 255), width=3 * le)); to.alpha_composite(r); dan(to, neo, X_2 - neo.width / 2, Y_2 - neo.height * .96 - 5)
        else: dan(to, nhuom(im, (.66, .67, .78)) if im.width < 45 else nhuom(im, (.84, .82, .86)) if im.height < 260 and im.width != im.height and x == .4 else im, X_2 - im.width / 2, Y_2 + neo - im.height)      # phao và trụ cửa hạ sáng một bậc cho người nổi trước
    # ánh sáng cộng, rồi tối nhẹ bốn góc
    a = np.asarray(to.convert("RGB")).astype(float); a = a * (1 + .9 * sang) + 46 * sang; yy, xx = np.mgrid[:H, :W]; a *= (1 - .28 * np.clip(np.hypot((xx - W / 2) / W, (yy - H / 2) / H) * 1.5 - .45, 0, 1))[..., None]; return Image.fromarray(u8_(a))
def to_kiem(k):
    """Tờ kiểm: bản xám 480 px phóng to, khung lúc vừa ra cửa, đồ bến đặt cạnh vật nhặt, mặt bằng đường bay."""
    F = lambda n, b=False: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if b else "segoeui.ttf"), n); to = Image.new("RGB", (1920, 1400), (18, 18, 54)); d = ImageDraw.Draw(to); chu = lambda x, y, t, n=20, b=True, m=(243, 239, 230): d.text((x, y), t, font=F(n, b), fill=m)
    chu(24, 10, "Mooring Basin, tờ kiểm tranh khung", 28); x = Image.open(D / "mooring-basin-xam-480.png").resize((930, 523), Image.LANCZOS); to.paste(x, (20, 88)); chu(24, 58, "Thu về 480 px, chuyển xám"); k2 = khung(1.6, 36.2, (1.9, 36.4)); k2.save(D / "mooring-basin-khung-ra-cua.png"); to.paste(k2.resize((930, 523), Image.LANCZOS), (970, 88)); chu(974, 58, "Cùng cảnh, lúc vừa ra khỏi cửa khí")
    chu(24, 624, "Đặt cạnh vật nhặt, cùng tỉ lệ 94,7 px mỗi u. Hàng trên: vật nhặt SLV-101, 104, 111, 112. Còn lại: đồ bến"); d.rectangle((20, 656, 1290, 1385), fill=(66, 62, 84)); X, Y, h = 40, 672, 0; bang = json.loads((ANH / "bang-anh.json").read_text("utf8"))["images"]; ds = []
    for t in ("SLV-101", "SLV-104", "SLV-111", "SLV-112"): i = bang[t]; im = Image.open(ANH / i["file"]).convert("RGBA"); ds.append((t, im.resize((round(im.width * U / i["pxPerU"]), round(im.height * U / i["pxPerU"])), Image.LANCZOS)))
    ds.append(None); ds += [(t[4:7], nhuom(mon_(t[4:7])[0], (.8, .8, .88))) for t in MON if t[4:7] != "B07"]
    for q in ds:
        if q is None: X, Y, h = 40, Y + h + 26, 0; continue
        t, im = q
        if X + im.width > 1280: X, Y, h = 40, Y + h + 26, 0
        to.paste(im, (X, Y), im); chu(X, Y + im.height, t, 13, False); X += im.width + 22; h = max(h, im.height)
    chu(1320, 624, "Mặt bằng: đồ bến so với đường bay, 1 ô là 1 u"); M = lambda x, z: (1345 + (x + 9) * 25, 1270 - (z - 25) * 32); d.rectangle((1320, 656, 1900, 1385), fill=(243, 239, 230))
    d.rectangle((*M(-4, 41), *M(12, 31)), fill=(214, 210, 222), outline=(30, 35, 69), width=2); d.rectangle((*M(-6, 44.2), *M(0, 25.2)), outline=(120, 150, 210), width=2); d.rectangle((*M(0, 38), *M(13, 34)), fill=(196, 226, 204))
    for t, x, z in CUM + RAY: b_ = MON[next(m for m in MON if m.startswith("DEC-" + t))][1]["base"]; w_, d_ = b_.get("w", 2 * b_.get("r", 0)) / 2, b_.get("d", 2 * b_.get("r", 0)) / 2; d.rectangle((*M(x - w_, z + d_), *M(x + w_, z - d_)), fill=(200, 130, 90), outline=(30, 35, 69))
    for x, z in ((.4, 38.35), (.4, 33.65)): d.rectangle((*M(x - .4, z + .35), *M(x + .4, z - .35)), fill=(242, 107, 29))
    for x, z in ((6, 35), (8.5, 37), (9, 34)): a, b = M(x, z); d.ellipse((a - 6, b - 6, a + 6, b + 6), fill=(60, 150, 140))
    for y, t in ((662, "Xanh lá: đường bay từ cửa ra, z 34 tới 38. Không món nào nằm trong"), (682, "Khung lam: Recovery Corridor. Chấm: SLV-101. Đồ đứng trên sàn cao -2 u,"), (702, "dưới mặt phẳng bay, nên không chạm người")): chu(1330, y, t, 15, False, (30, 35, 69))
    cam_ = [(t, x, z) for t, x, z in CUM if t != "B07" and x > .8 and 34 < z + MON[next(m for m in MON if m.startswith("DEC-" + t))][1]["base"].get("d", .5) / 2 and z - MON[next(m for m in MON if m.startswith("DEC-" + t))][1]["base"].get("d", .5) / 2 < 38]; print("đồ lấn đường bay:", cam_ or "không có"); assert not cam_; to.save(D / "to-kiem-mooring.png")
if __name__ == "__main__":
    k = khung(-2.8, 34.0); k.save(D / "mooring-basin-khung.png"); k.convert("L").resize((480, 270), Image.LANCZOS).save(D / "mooring-basin-xam-480.png"); to_kiem(k)
