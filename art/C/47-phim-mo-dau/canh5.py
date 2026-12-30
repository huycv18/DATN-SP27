"""Thử chuyển động cảnh 5: tàu mẹ phóng các trạm con ra rồi nổ, nhiều trạm bị phá hủy, Ember thoát, 10 giây (GD-207, Lead 2026-12-30). Chỉ trượt, xoay, phóng, mờ và hạt, đúng cách Dev sẽ chạy trong game.
python -B -X utf8 canh5.py -> canh5-thu.webp, canh5-khung.png"""
import math, pathlib, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from lop import lay, vat
D = pathlib.Path(__file__).resolve().parent; W, H, FPS, DAI = 960, 480, 15, 10.; S = 2; rng = np.random.default_rng(12)
mem = lambda t, a, b: (lambda u: u * u * (3 - 2 * u))(min(1, max(0, (t - a) / (b - a)))); ra = lambda t, a, b: 1 - (1 - min(1, max(0, (t - a) / (b - a)))) ** 3
tau = vat(Image.open(D / "goc/l5-tau.png"), 20000); MUI, DUOI = tau[0], tau[-1]; V = vat(Image.open(D / "goc/l5-vat.png")); EMBER = max(V[:3], key=lambda i: i.width * i.height); MANH = [i for i in V if i is not EMBER]
TAM = [EMBER.crop(b) for b in ((330, 140, 720, 480), (0, 170, 260, 330), (720, 180, 1043, 420), (240, 270, 500, 560))]      # mảnh trạm con
MUI0, DUOI0 = MUI.crop((0, 0, 664, MUI.height)), DUOI.crop((108, 0, DUOI.width, DUOI.height))      # tàu còn nguyên: bỏ hai đầu rách, ghép khít
def toi(i, k, tint=(30, 18, 62)): p = np.asarray(i).astype(float).copy(); p[..., :3] = p[..., :3] * k + np.array(tint) * (1 - k); return Image.fromarray(p.clip(0, 255).astype("uint8"), "RGBA")
def nen():
    y, x = np.mgrid[:H * S // 2, :W * S // 2] / (H * S / 2); from scipy.ndimage import gaussian_filter as gf; n = gf(rng.normal(size=y.shape), 60); n = (n - n.min()) / np.ptp(n); m = gf(rng.normal(size=y.shape), 22); m = (m - m.min()) / np.ptp(m); k = np.clip(n * 1.25 - .35 + m * .25, 0, 1)[..., None]; c = np.array([14, 8, 44]) * (1 - k) + np.array([70, 30, 116]) * k; i = Image.fromarray(c.astype("uint8")).resize((W * S, H * S), Image.BICUBIC); d = ImageDraw.Draw(i)
    for _ in range(170): a, b, r = rng.integers(0, W * S), rng.integers(0, H * S), rng.choice([1, 1, 2]); g = int(rng.integers(110, 235)); d.ellipse((a, b, a + r, b + r), fill=(g, g, min(255, g + 20)))
    return i.convert("RGBA")
NEN = nen(); quang = lambda r, mau: (lambda q: Image.fromarray(np.dstack([np.full(q.shape, v) for v in mau] + [q * 255]).astype("uint8"), "RGBA"))(np.clip(1 - np.hypot(*np.mgrid[-1:1:r * 1j, -1:1:r * 1j]), 0, 1) ** 2)
Q_CAM, Q_TRANG = quang(400, (255, 140, 40)), quang(400, (255, 250, 235))
def dat(o, i, x, y, k, goc=0, mo=1., nhoe=0):      # x, y: tâm, px khung 960 x 480. k: bề rộng px
    s = k * S / i.width
    if s <= 0 or mo <= 0: return
    j = i.convert("RGBa").resize((max(1, round(i.width * s)), max(1, round(i.height * s))), Image.BILINEAR if s > .5 else Image.BOX)
    if goc: j = j.rotate(goc, Image.BICUBIC, expand=True)
    if nhoe: j = j.convert("RGBA"); q = Image.new("RGBA", (j.width + nhoe * 6, j.height + nhoe * 6)); q.paste(j, (nhoe * 3, nhoe * 3)); j = q.convert("RGBa").filter(ImageFilter.GaussianBlur(nhoe))
    j = j.convert("RGBA")
    if mo < 1: j.putalpha(j.getchannel("A").point(lambda v: round(v * mo)))
    L = Image.new("RGBA", o.size); L.paste(j, (round(x * S - j.width / 2), round(y * S - j.height / 2))); o.alpha_composite(L)
def cong(o, i, x, y, k, mo): L = Image.new("RGB", o.size); j = i.resize((round(k * S),) * 2); n = Image.new("RGB", j.size); n.paste(j.convert("RGB"), (0, 0), j.getchannel("A").point(lambda v: round(v * min(1, mo)))); L.paste(n, (round(x * S - j.width / 2), round(y * S - j.height / 2))); a = np.asarray(o.convert("RGB")).astype(float); b = np.asarray(L).astype(float); o.paste(Image.fromarray((255 - (255 - a) * (255 - b) / 255).astype("uint8")))
VO = 4.0; TIA = [(rng.uniform(0, 2 * math.pi), rng.uniform(60, 420), rng.uniform(.5, 1.6)) for _ in range(70)]
BAY = [(k % len(MANH), rng.uniform(0, 2 * math.pi), rng.uniform(50, 230), rng.uniform(16, 60), rng.uniform(-90, 90)) for k in range(22)]
# trạm con: lúc phóng, chỗ cửa trên thân (phần bề dài tàu, 0 là giữa), hướng, quãng bay, cỡ. Trạm gần tâm nổ thì vỡ khi sóng nổ chạm tới
TRAM = []
for k in range(60):
    tr = rng.random() < .45; cho = float(rng.uniform(-.40, .40)); TRAM.append(dict(t=.45 + 3.2 * (k / 60) ** .8, cho=cho, dx=cho * float(rng.uniform(160, 420)) + float(rng.uniform(-40, 40)), dy=(-1 if tr else 1) * float(rng.uniform(70, 185)), co=float(rng.uniform(26, 58) if k % 5 else rng.uniform(70, 104)), goc=float(rng.uniform(-20, 20)), sau=tr and rng.random() < .6))
NHO = EMBER.resize((260, round(260 * EMBER.height / EMBER.width)), Image.LANCZOS); SONG = 230.      # px mỗi giây
def cho_tram(q, t, cx, cy, zoom): u = ra(t, q["t"], q["t"] + 3.4); return cx + (q["cho"] * 860 + q["dx"] * u) * zoom, cy + (q["dy"] * u) * zoom, q["co"] * (.25 + .75 * u) * zoom
LAO = [(.75, .16, 1.22, .74, 330, -14), (1.35, -.12, -.24, .20, 300, 18), (1.9, .30, .80, 1.24, 390, 10), (2.35, -.26, -.20, .86, 430, -22), (2.9, .05, 1.26, .12, 360, 26), (3.3, -.02, .44, 1.30, 460, -8)]      # lúc phóng, chỗ cửa, đích x, y (phần khung), cỡ, xoay
def quet_co(ban, day, g0):      # một mảng sáng nét cọ hình vòng cung, dày mỏng không đều, có khe hở
    y, x = np.mgrid[:H * S // 2, :W * S // 2] * 2. / S; p, q = (x - g0[0]) / 1.5, y - g0[1]; r = np.hypot(p, q); g = np.arctan2(q, p); n = NHAM[(np.round((g + np.pi) / (2 * np.pi) * 719).astype(int)) % 720]; n2 = NHAM[(np.round((g + np.pi) / (2 * np.pi) * 719 * 3).astype(int) + 200) % 720]; soi = SOI[np.clip(((r - ban) * 1.4 + 200).astype(int), 0, 399), (np.round((g + np.pi) / (2 * np.pi) * 719)).astype(int) % 720]
    d = day * (.45 + 1.1 * n); m = np.clip((ban + 6 * n2 - r) / 3 + 1, 0, 1) * np.clip(1 - (ban - r) / np.maximum(d, 1), 0, 1) ** .8 * (r < ban + 12); return m * np.clip((n - .22) * 5, .12, 1) * (.55 + .6 * soi)
from scipy.ndimage import gaussian_filter as _gf, gaussian_filter1d as _g1
NHAM = _g1(rng.normal(size=720), 16, mode="wrap"); NHAM = (NHAM - NHAM.min()) / np.ptp(NHAM); SOI = _gf(rng.normal(size=(400, 720)), (1.2, 16), mode="wrap"); SOI = np.clip((SOI - SOI.min()) / np.ptp(SOI) * 2 - .55, 0, 1)
def khung(t):
    o = NEN.copy(); sau = max(0, t - VO); im = mem(t, VO + 2, VO + 3); no = ra(t, VO, VO + 1.4); troi = max(0, t - VO - 1.4)
    rg = (5 * mem(t, 2.9, VO) if t < VO else 26 * math.exp(-sau * 3.2)); X, Y = rg * math.sin(t * 61), rg * math.cos(t * 53); zoom = .86 + .03 * mem(t, 0, VO) - .13 * no - .012 * troi; cx, cy = W / 2 + X, 196 + Y
    den = 1 - .62 * mem(t, VO + .3, VO + 3.9); f = lambda i: toi(i, den) if den < 1 else i; tach = 7 * mem(t, 3.3, VO) + 74 * no + 6 * troi; rong = 470 * zoom; hm, hd = rong * .985, rong * 1.04
    if t < VO:
        k = hm / MUI.width; w0, w1 = MUI0.width * k, DUOI0.width * k; dat(o, DUOI0, cx + w1 / 2 - 1, cy + 4.7, w1); dat(o, MUI0, cx - w0 / 2 + 1, cy, w0); d = ImageDraw.Draw(o); g = mem(t, 3.0, VO)
        if g > 0: P = [(cx + v * 3.2 * (1 if j % 2 else -1), cy - 24 + j * 9.5) for j, v in enumerate((.5, 1, .7, 1.2, .8, 1, .4, .9, .6))]; P = P[:max(2, round(len(P) * g))]; [d.line([(x * S, y * S) for x, y in P], fill=c, width=w) for c, w in (((255, 120, 30), round(9 * g) + 1), ((255, 240, 200), round(4 * g) + 1))]      # vết nứt sáng chạy dần
    else: dat(o, f(MUI), cx - hm / 2 - tach * .9 + 14, cy + 26 * no + 3 * troi, hm, 9 * no + 1.1 * troi); dat(o, f(DUOI), cx + hd / 2 + tach - 14, cy + 4.7 - 26 * no - 2 * troi, hd, 7.5 * no + .8 * troi)
    if t > 3.0: cong(o, Q_CAM, cx, cy + 4, 90 + 60 * mem(t, 3.0, VO) + 620 * no, (.75 * mem(t, 3.0, VO) if t < VO else .95 * math.exp(-sau * .75)) * (1 - .55 * im))
    for m, g, v, k, w in BAY:      # mảnh tỏa ra từ chỗ gãy
        if t < VO: break
        q = v * (1.5 * no + .1 * troi); dat(o, f(MANH[m]), cx + math.cos(g) * q * 1.7, cy + math.sin(g) * q * .9, k * (.4 + .6 * no), w * (no + .25 * troi) * 2, min(1, sau * 8))
    for n, q in enumerate(TRAM):
        if t < q["t"]: continue
        tn = min(t, VO); x, y, k = cho_tram(q, tn, cx, cy, zoom); r0 = math.hypot((x - cx) / 1.5, y - cy); cham = VO + r0 / SONG; chet = n % 4 != 3 and r0 < 200; mo = min(1, (t - q["t"]) * 5)
        if t - q["t"] < .5: cong(o, Q_CAM, cx + q["cho"] * 860 * zoom, cy + (6 if q["dy"] > 0 else -14), 46, .9 * (1 - (t - q["t"]) / .5))      # cửa phóng lóe
        if t < cham:
            v = 1 - ra(t, q["t"], q["t"] + 3.4)
            if v > .12: cong(o, Q_CAM, x - q["dx"] * .09 * v, y - q["dy"] * .13 * v, k * 1.1, .8 * v)
            dat(o, f(NHO), x, y, k, q["goc"] * (1 + .4 * t), mo)
        elif chet:      # trúng sóng nổ: lóe rồi vỡ thành mảnh
            u = t - cham; hx, hy = (x - cx) / max(20, r0), (y - cy) / max(20, r0)
            if u < .45: cong(o, Q_TRANG, x, y, k * 2.6, 1 - u / .45)
            for m in range(4): g = n * 1.7 + m * 1.57; w = ra(u, 0, 2.2); dat(o, f(TAM[(n + m) % len(TAM)]), x + (hx * 70 + math.cos(g) * 26) * w + 5 * u * hx, y + (hy * 46 + math.sin(g) * 20) * w, k * .42, g * 57 + 120 * w + 10 * u, max(0, 1 - max(0, u - 3) / 2.5))
        else: u = ra(t, cham, cham + 2.5); hx, hy = (x - cx) / max(20, r0), (y - cy) / max(20, r0); dat(o, f(NHO), x + hx * 120 * u, y + hy * 80 * u, k * (1 + .1 * u), q["goc"] * 2.6 + 70 * u + 6 * (t - cham))
    if VO < t < VO + 2.0:      # sóng nổ: mảng sáng nét cọ quét ra
        mo = (1 - sau / 2.0) ** 1.2; m = quet_co(sau * SONG, 46 + 60 * min(1, sau), (cx, cy)); m = np.asarray(Image.fromarray((m.clip(0, 1) * 255).astype("uint8")).resize(o.size, Image.BICUBIC)).astype(float)[..., None] / 255 * mo; v = np.asarray(o.convert("RGB")).astype(float); o = Image.fromarray((255 - (255 - v) * (1 - np.array([255, 196, 128]) / 255 * m * .85)).clip(0, 255).astype("uint8")).convert("RGBA")
    e0 = ra(t, 2.6, VO + .5); e = ra(t, VO + .35, VO + 3.2)      # Ember: phóng ra sau cùng, sóng nổ hất văng về phía máy quay
    if t > 2.6: ex, ey = cx - 120 * zoom - 60 * e0 - 90 * e - 6 * troi, cy + 14 + 62 * e0 + 44 * e + 2 * troi; dat(o, EMBER, ex, ey, 16 + 58 * e0 + 150 * e + 6 * troi, -4 + 40 * e + 5 * troi, min(1, (t - 2.6) * 5))
    if 2.6 < t < 3.1: cong(o, Q_CAM, cx - 120 * zoom, cy + 8, 60, 1 - (t - 2.6) / .5)
    if t > VO + 2.8 and (t * 1.25) % 1 < .5: cong(o, quang(120, (255, 50, 40)), ex + 6, ey - 26, 90, .9 * mem(t, VO + 2.8, VO + 3.2))
    if VO < t < VO + 1.7:
        d = ImageDraw.Draw(o)
        for g, v, s in TIA:
            u = sau / s
            if u < 1: r0, r1 = v * ra(u, 0, 1) * 1.5, v * ra(max(0, u - .09), 0, 1) * 1.5; d.line([(cx + math.cos(g) * r1 * 1.5) * S, (cy + math.sin(g) * r1) * S, (cx + math.cos(g) * r0 * 1.5) * S, (cy + math.sin(g) * r0) * S], fill=(255, int(235 - 110 * u), int(190 - 150 * u)), width=max(1, round(5 * (1 - u))))
    for t0, cho, dx, dy, co, xo in LAO:
        u = (t - t0) / 1.5
        if 0 < u < 1: v = u ** 2.3; k = 18 + co * v; x, y = cx + cho * 860 * zoom + (dx * W - cx - cho * 860 * zoom) * v, cy + 6 + (dy * H - cy) * v; u < .3 and cong(o, Q_CAM, cx + cho * 860 * zoom, cy + 6, 60, .9 * (1 - u / .3)); cong(o, Q_CAM, x - (dx * W - cx) * .05 * v, y - (dy * H - cy) * .06 * v, k * .7, .5); dat(o, NHO if k < 150 else EMBER, x, y, k, xo * (1 + 2 * v), min(1, u * 8), 0 if v < .45 else round(1 + 5 * (v - .45)))
    if VO + .35 < t < VO + 1.75: u = (t - VO - .35) / 1.4; dat(o, toi(MANH[0], .4), W * (1.3 - 1.7 * u), 330 + 90 * u, 420 + 200 * u, -60 * u, 1, 9)      # tấm vỏ văng sát ống kính
    dat(o, toi(MANH[-1], .32), W * .98 - 26 * troi, 420 - 5 * troi, 300, 12 + 3 * troi, mem(t, VO + 2, VO + 3), 5)
    a = np.asarray(o.convert("RGB")).astype(float); y = np.linspace(0, 1, H * S)[:, None, None]; a *= 1 - .92 * np.clip((y - .72) / .2, 0, 1); z = max(0, 1 - sau / .28) if t >= VO else 0; a += (255 - a) * z * .96; a *= mem(t, -.01, .35) * (1 - mem(t, DAI - .35, DAI)); return Image.fromarray(a.clip(0, 255).astype("uint8")).resize((W, H), Image.LANCZOS)
if __name__ == "__main__":
    K = [khung(n / FPS) for n in range(round(DAI * FPS))]; K[0].save(D / "canh5-thu.webp", save_all=True, append_images=K[1:], duration=round(1000 / FPS), loop=0, quality=78, method=4); o = Image.new("RGB", (W * 2 + 10, H * 3 + 20))
    for j, t in enumerate((1.6, 3.4, 4.35, 4.9, 6.0, 9.2)): o.paste(K[round(t * FPS)], (j % 2 * (W + 10), j // 2 * (H + 10)))
    o.save(D / "canh5-khung.png"); print((D / "canh5-thu.webp").stat().st_size // 1024, "KB")
