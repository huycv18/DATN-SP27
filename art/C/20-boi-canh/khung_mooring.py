"""ART-68: tranh khung Mooring Basin quanh cửa khí (khu Gần). python -B -X utf8 khung_mooring.py
Chỗ đặt món theo boi-canh-tung-noi.md mục 3.1. Trụ cửa khí, phao, người, vật nhặt là hình đang dùng, còn lại vẽ bằng code."""
from chung import *
KC = 60      # khoảng cách tới cửa khí, u: đầu sáng nhất của thang
# mã món, x, z trên map, đều đứng trên sàn bến cao -2. Hàng có dấu * lấy đúng tọa độ của bảng 3.1
BEN = [("040a", 4.5, 39.8), ("040b", 6.2, 40.2), ("040b", 3, 31.9), ("041", 9.3, 40), ("041", 9, 31.8), ("042", 5.2, 32)]      # *
BEN += [("B05", 3.1, 40.75), ("B12", 2.25, 39.7), ("B03", 7.6, 40.1), ("B14", 1.2, 40.5), ("B18", 3.6, 39.15), ("B19", 5.6, 39.35),      # quanh chồng thùng
        ("B08", 1.2, 31.75), ("B13", 2.0, 32.75), ("B19", 3.75, 32.35), ("B18", 6.35, 32.5), ("B05", 6.75, 31.6), ("B17", 7.7, 32.1), ("B14", 10.4, 31.8), ("B11", 10.9, 33.0), ("B16", .5, 32.55)]      # quanh xe đẩy và bàn thợ
RAY = [("B09", x, 31.1) for x in (1.6, 4.0, 6.4, 8.8)]; DEN = [(x, z) for x in (0, 5, 10) for z in (31.3, 40.7)]; PHE = [(6, 35), (8.5, 37), (9, 34)]
TRAM = [("006b", -9.1, 43.4), ("006a", -10.4, 37.5), ("006b", -9.6, 31.3)]
TRONG = [(0, 2, 34, 38), (-6, 0, 20, 60)]; TRON = [(12, 36, 1.8), (19, 36, 1.8)] + [(x, z, 1.2) for x, z in PHE]
def chan_(t): return MON[next(m for m in MON if m.startswith("DEC-" + t))][1]["base"]
def kiem_cho_trong():
    """Không món nào trên bến lấn chỗ phải để trống."""
    xau = []
    for t, x, z in BEN + RAY:
        b = chan_(t); w, d = b.get("w", 2 * b.get("r", 0)) / 2, b.get("d", 2 * b.get("r", 0)) / 2
        if any(x + w > a and x - w < b_ and z + d > c and z - d < e for a, b_, c, e in TRONG) or any(np.hypot(max(abs(x - a) - w, 0), max(abs(z - c) - d, 0)) < r_ for a, c, r_ in TRON): xau.append((t, x, z))
    for t, x, z in TRAM: r_ = chan_(t)["r"]; k = -6 - (x + r_ * .62); cao = {"006a": 3.5, "006b": 2.7}[t] - 2; assert cao <= 1.4 * k, f"module {t} ở {x} che Corridor"
    assert not xau, xau; print("chỗ phải để trống: đạt,", len(BEN + RAY), "món trên bến")

def cradle(c, suong):
    """DEC-001 mạn Cradle, lớp L3: nóc, gờ vát, vách ba hàng cửa sổ tối chạy chéo từ dưới trái lên trên phải, số hiệu, một ô còn sáng."""
    s = .9; o = np.array(c.p(-1.2, 24.0, 0, .65)); ux, vx, hh = np.array((R, -.5)) * U * s, np.array((R, .5)) * U * s, np.array((0, -R)) * U * s; q = lambda u, v, h=0: tuple(o + ux * u + vx * v + hh * h); NOC, NOC2, NOC3, GO, VACH, KHE, SOC = (112, 106, 138), (124, 117, 148), (101, 96, 128), (146, 138, 170), (84, 78, 116), (44, 44, 84), (168, 108, 92); g = np.random.default_rng(4); W0, W1 = -40, 40
    def f(d, le):
        P = lambda ds: [(x * le, y * le) for x, y in ds]; da = lambda ds, m: d.polygon(P(ds), fill=(*m, 255)); net = lambda a, b, w=2, m=KHE: d.line(P([a, b]), fill=(*m, 255), width=round(w * le)); hop_ = lambda u0, u1, v0, v1, m, h=0: da([q(u0, v0, h), q(u1, v0, h), q(u1, v1, h), q(u0, v1, h)], m); va = lambda u0, u1, h0, h1, m: da([q(u0, .8, h0), q(u1, .8, h0), q(u1, .8, h1), q(u0, .8, h1)], m)
        hop_(W0, W1, -13, 0, NOC)
        for i in range(20): u, v = g.uniform(-24, 26), g.choice([-12.6, -8.6, -4.6]); hop_(u, u + g.uniform(3, 7), v, v + 3.6, NOC2 if i % 2 else NOC3)
        for v in (-8.8, -4.8, -1): net(q(W0, v), q(W1, v))
        for i in range(-7, 8): net(q(i * 5.4, -13), q(i * 5.4, 0))
        hop_(W0, W1, -13.8, -13, GO)
        for v, r in ((-6.9, .42), (-6.0, .26)): hop_(W0, W1, v - r, v + r, (126, 118, 150), .4); hop_(W0, W1, v - r, v - r * .3, (150, 142, 174), .4); net(q(W0, v + r, .4), q(W1, v + r, .4)); [hop_(u, u + .4, v - r - .13, v + r + .13, (152, 144, 176), .5) for u in range(-22, 28, 4)]
        for u, v in ((-9.4, -4.4), (3.4, -3.4), (10.6, -11.4), (1.4, -12)): hop_(u, u + 2.4, v, v + 2, KHE); hop_(u + .18, u + 2.22, v + .18, v + 1.82, (122, 116, 148)); [net(q(u + .45 + .38 * i, v + .45), q(u + .45 + .38 * i, v + 1.55), 3) for i in range(5)]
        da([q(W0, 0), q(W1, 0), q(W1, .8, -.8), q(W0, .8, -.8)], GO); va(W0, W1, -.8, -12, VACH)
        for i in range(18): u = g.uniform(-22, 28); h = g.choice([-.8, -4.3, -7.8]); va(u, u + g.uniform(4, 8), h, h - 3.5, (92, 85, 124) if i % 2 else (76, 71, 108))
        va(W0, W1, -4.0, -4.4, SOC); va(W0, W1, -4.6, -4.7, SOC); [net(q(i * 5.4, .8, -.8), q(i * 5.4, .8, -12)) for i in range(-7, 8)]; [net(q(W0, .8, h), q(W1, .8, h)) for h in (-4.3, -7.8)]
        for k, h in enumerate((-1.6, -5.5, -8.9)):
            for i in range(-20, 26):
                u = i * 1.5 + .75 * (k % 2)
                if g.random() < .08: continue
                va(u, u + .95, h, h - 1.4, (152, 144, 174)); va(u + .12, u + .83, h - .13, h - 1.27, (24, 26, 58)); da([q(u + .2, .8, h - .28), q(u + .42, .8, h - .28), q(u + .3, .8, h - .9)], (52, 56, 104))
        u, h = 6.0, -5.5; va(u + .12, u + .83, h - .13, h - 1.27, (255, 190, 110)); [net(q(a, b, e), q(a2, b, e), 3) for a, a2, b, e in ((W0, W1, 0, 0), (W0, W1, .8, -.8), (W0, W1, .8, -12), (W0, W1, -13, 0), (W0, W1, -13.8, 0))]
    im = ve_to(f); t = Image.new("L", (700, 420)); ImageDraw.Draw(t).text((350, 210), "07", font=ImageFont.truetype("C:/Windows/Fonts/impact.ttf", 400), fill=255, anchor="mm"); t = np.asarray(t) * (np.clip(on(5, 18, 18, 700, 420) + 1.7, 0, 1)); g0, gx, gy = (np.array(q(*v)) for v in ((-6.2, -12.7), (-.2, -12.7), (-6.2, -9.1))); M = np.linalg.inv(np.column_stack([(gx - g0) / 700, (gy - g0) / 420])); k = -M @ g0      # số hiệu lớn sơn mòn trên nóc
    so = Image.fromarray(np.uint8(t * .62)).transform((W, H), Image.AFFINE, (M[0, 0], M[0, 1], k[0], M[1, 0], M[1, 1], k[1]), Image.BICUBIC); im.paste(Image.new("RGBA", (W, H), (206, 196, 204, 255)), (0, 0), so); return sau(im, suong, "L3"), q(6.5, .8, -6.2)

def san(c):
    """ENV-14 sàn bến 16 x 10 u đúng chỗ đang dùng, thêm lối lưới, vạch sơn DEC-044, tấm vá, vết mòn, mép sứt."""
    P = 108; w, h = 16 * P, 10 * P; S = 2; KE = (72, 68, 98); nen_ = (112, 104, 124); im = Image.new("RGB", (w * S, h * S), nen_); d = ImageDraw.Draw(im); g = np.random.default_rng(9); e = lambda x, y: ((x + 4) * P * S, (41 - y) * P * S)      # x, y là tọa độ map
    def hcn(x0, y0, x1, y1, **k): (a, b), (c_, f) = e(x0, y1), e(x1, y0); d.rectangle((a, b, c_, f), **k)
    def ke(ds, m, wd): d.line([e(*q) for q in ds], fill=m, width=round(wd * P * S), joint="curve")
    def oc(x, y, r=5): a, b = e(x, y); d.ellipse((a - r, b - r, a + r, b + r), fill=KE)
    for i in range(8):
        for j in range(5): k = g.normal(0, 2.4); hcn(-4 + 2 * i, 31 + 2 * j, -2 + 2 * i, 33 + 2 * j, fill=tuple(int(v + k) for v in nen_))
    [ke([(x, 31), (x, 41)], KE, .02) for x in range(-2, 12, 2)]; [ke([(-4, y), (12, y)], KE, .02) for y in range(33, 41, 2)]; [oc(x + a, y + b) for x in range(-4, 13, 2) for y in range(31, 42, 2) for a in (-.15, .15) for b in (-.15, .15)]
    # chất thứ hai: hai lối lưới sắt dọc hai hàng đồ
    for y0, y1 in ((32.95, 33.55), (38.45, 39.0)): hcn(.6, y0, 12, y1, fill=(64, 61, 90), outline=KE, width=6); [ke([(x, y0 + .05), (x, y1 - .05)], (92, 87, 116), .028) for x in np.arange(.72, 12, .13)]; ke([(.6, (y0 + y1) / 2), (12, (y0 + y1) / 2)], (92, 87, 116), .03)
    for x, y, a, b in ((-3.4, 38.2, 1.6, 1.1), (7.6, 36.0, 1.3, 1.1), (-2.6, 32.0, 1.4, 1.2)): hcn(x, y, x + a, y + b, fill=(130, 121, 142), outline=KE, width=6); [oc(x + p, y + q, 7) for p in (.13, a - .13) for q in (.13, b - .13)]
    hcn(-1.9, 39.5, -.4, 40.4, fill=(74, 70, 98), outline=KE, width=6); [hcn(-1.76 + .19 * i, 39.62, -1.68 + .19 * i, 40.28, fill=(44, 42, 70)) for i in range(7)]
    # DEC-044 vạch sơn bến: khung đỗ 4 x 3, mũi tên chỉ hướng đông, số 01
    m = Image.new("L", im.size); dm = ImageDraw.Draw(m); L = lambda ds, wd: dm.line([e(*q) for q in ds], fill=255, width=round(wd * P * S), joint="curve"); [L([(3 + sx * 2, 36 + sy * .75), (3 + sx * 2, 36 + sy * 1.5), (3 + sx * 1.1, 36 + sy * 1.5)], .13) for sx in (-1, 1) for sy in (-1, 1)]; [L([(3 + a, 36 + sy * 1.5), (3 + a + .3, 36 + sy * 1.5)], .1) for a in (-.75, -.15, .45) for sy in (-1, 1)]; dm.polygon([e(*q) for q in ((3.3, 36.32), (4.0, 36.32), (4.0, 36.62), (4.7, 36), (4.0, 35.38), (4.0, 35.68), (3.3, 35.68))], fill=255); t = Image.new("L", (500, 400)); ImageDraw.Draw(t).text((250, 200), "01", font=ImageFont.truetype("C:/Windows/Fonts/impact.ttf", 330), fill=255, anchor="mm"); t = t.resize((round(1.7 * P * S), round(1.36 * P * S))); a, b = e(1.35, 36.68); m.paste(t, (int(a), int(b)), t)
    n = on(3, 30, 30, *im.size); mm = np.asarray(m) / 255. * np.clip(1.0 - np.clip(n - .5, 0, 1.4) * .75, .12, 1) * .78; a = np.asarray(im).astype(float); a = a * (1 - mm[..., None]) + np.array((206, 112, 66)) * mm[..., None]
    Y, X = np.mgrid[:im.height, :im.width]; x, y = X / P / S, 10 - Y / P / S; vien = np.minimum.reduce([x, 16 - x, y, 10 - y, (x + y - .5) * R, (15.5 - x + y) * R, (x + 9.5 - y) * R, (25.5 - x - y) * R]) - .07 * np.clip(on(8, 22, 22, *im.size) - 1.5, 0, 2); soc = (vien > .02) & (vien < .3); a[soc] = np.where((np.mod(x + y, .64) < .32)[soc][:, None], (178, 104, 72), (70, 66, 94)); a[(vien > .3) & (vien < .33)] = KE      # sọc mép, sứt nhẹ
    a *= (1 + .13 * np.exp(-(((x - 6.4) / 3.4) ** 2 + ((y - 5) / 1.1) ** 2)))[..., None]; r_ = np.abs(np.hypot(x - 9.5, y + 7) - 9.2 - .06 * np.sin(x * 3)); a *= (1 - .16 * ((r_ < .035) | (np.abs(r_ - .5) < .035)))[..., None]      # lối ra mòn sáng, vệt bánh xe
    a *= (1 + .025 * np.asarray(Image.fromarray(giay(w, h).astype(np.float32)).resize(im.size, Image.BICUBIC)))[..., None]; t = Image.fromarray(np.dstack([u8_(a), np.uint8((vien > 0) * 255)])); g0, gx, gy = (np.array(c.p(*q, -2)) * 2 for q in ((-4, 41), (12, 41), (-4, 31))); M = np.linalg.inv(np.column_stack([(gx - g0) / t.width, (gy - g0) / t.height])); k = -M @ g0; mat = t.transform((W * 2, H * 2), Image.AFFINE, (M[0, 0], M[0, 1], k[0], M[1, 0], M[1, 1], k[1]), Image.BICUBIC).resize((W, H), Image.BOX)
    V = [(-3.5, 31), (11.5, 31), (12, 31.5), (12, 40.5), (11.5, 41), (-3.5, 41), (-4, 40.5), (-4, 31.5)]
    def f(d, le):
        P2 = lambda ds: [(x * le, y * le) for x, y in ds]
        for (a0, b0), (a1, b1) in zip(V, V[1:] + V[:1]):
            nx, nz = b1 - b0, -(a1 - a0)
            if nx + nz >= 0: continue
            ph = min(1, max(0, (nx - nz) / np.hypot(nx, nz) / 2 + .5)); m_ = tuple(int(p + (q - p) * ph) for p, q in zip((96, 86, 124), (66, 60, 94))); d.polygon(P2([c.p(a0, b0, -2), c.p(a1, b1, -2), c.p(a1, b1, -2.7), c.p(a0, b0, -2.7)]), fill=(*m_, 255)); L_ = np.hypot(a1 - a0, b1 - b0)
            for t_ in np.arange(1, L_, 2): x_, z_ = a0 + (a1 - a0) * t_ / L_, b0 + (b1 - b0) * t_ / L_; d.line(P2([c.p(x_, z_, -2), c.p(x_, z_, -2.7)]), fill=(*MUC_, 255), width=3 * le // 2)
            [d.line(P2([c.p(a0, b0, h_), c.p(a1, b1, h_)]), fill=(*MUC_, 255), width=round(3.5 * le)) for h_ in (-2, -2.7)]
    o = ve_to(f); o.alpha_composite(mat); o.alpha_composite(ve_to(lambda d, le: d.line([(x * le, y * le) for x, y in [c.p(*q, -2) for q in V + V[:2]]], fill=(*MUC_, 255), width=round(3.5 * le), joint="curve"))); return o

def khung(cx, cz, nx, nz):
    kiem_cho_trong(); c = Cam(cx, cz); to, suong = nen(KC, "VG1", 3); sang = np.zeros((H, W, 3)); vo, o_sang = cradle(c, suong); to.alpha_composite(vo); quang(sang, *o_sang, 90, HO_PHACH, .6); bui(to, KC, 0, 21, (214, 216, 255))
    # L2 ngoài mép sàn: giàn pin gãy, cột ăng ten, cần cẩu, vụn
    for t, x, z, h, k in (("011", .6, 27.4, -3.4, .85), ("010", 5.2, 28.7, -3.2, 1.), ("020a", -3.4, 28.4, -3, 1), ("020c", 6.9, 29.5, -3, 1), ("020b", 2.2, 42.6, -3, 1), ("021", -1.2, 28.2, -3, 1)): im, neo = mon_(t, k); X, Y = c.p(x, z, h); dan(to, sau(im, suong, "L2") , X - im.width / 2, Y + neo - im.height)
    # trạm ở phía tây, đúng tỉ lệ, thấp dần về phía Corridor
    bg = Image.new("RGBA", (W, H)); db = ImageDraw.Draw(bg)
    for t, x, z in TRAM: r_ = chan_(t)["r"]; db.polygon([c.p(x + r_ * 1.05 * cos(a) + .3, z + r_ * 1.05 * sin(a) - .5, -2.6) for a in np.arange(8) * pi / 4 + pi / 8], fill=(18, 20, 56, 150))
    to.alpha_composite(mo(bg, 16)); to.alpha_composite(san(c))
    def ong_noi(d, le):      # ống nối giữa các module
        for (x0, z0), (x1, z1) in (((-9.4, 41.6), (-9.9, 40)), ((-9.9, 35), (-9.8, 33))):
            a, b = np.array(c.p(x0, z0, -1.2)), np.array(c.p(x1, z1, -1.2)); n = np.array((-(b - a)[1], (b - a)[0])); n = n / np.hypot(*n) * 62; d.polygon([tuple(v * le) for v in (a - n, b - n, b + n, a + n)], fill=(150, 142, 164, 255), outline=(*MUC_, 255)); [d.line([tuple((a + (b - a) * t - n) * le), tuple((a + (b - a) * t + n) * le)], fill=(*MUC_, 255), width=2 * le) for t in np.linspace(0, 1, 7)]
    to.alpha_composite(ve_to(ong_noi))
    for t, x, z in sorted(TRAM, key=lambda v: -v[1] - v[2]): im, neo = mon_(t); X, Y = c.p(x, z, -2); dan(to, nhuom(im, (.68, .66, .76)), X - im.width / 2, Y + neo - im.height)
    for t, x, z in TRAM:      # quầng ấm quanh từng ô cửa trên vai vát và trên mái
        r_, cao = chan_(t)["r"], {"006a": 3.5, "006b": 2.7}[t]; d_ = r_ * .81; o_ = (-r_ * .2, r_ * .2) if r_ > 2.6 else (0,)
        for u, v, h in [(-d_, k, cao * .76) for k in o_] + [(k, -d_, cao * .76) for k in o_] + [(-r_ * .08, -r_ * .3, cao)]: quang(sang, *c.p(x + u, z + v, h - 2), 120, AM, .42)
    quang(sang, *c.p(-3.4, 36, -2), 420, AM, .42, .7); X, Y = c.p(-8.0, 40.9, -.4); hoi = ve_to(lambda d, le: [d.ellipse(((X + 13 * i - r * 1.2) * le, (Y - 9 * i - r) * le, (X + 13 * i + r * 1.2) * le, (Y - 9 * i + r) * le), fill=(232, 234, 250, 92 - 20 * i)) for i, r in enumerate((7, 10, 13, 15))]); to.alpha_composite(mo(hoi, 4))      # DEC-031 hơi rò
    im, neo = mon_("012"); X, Y = c.p(3.4, 29.6, -2.6); dan(to, nhuom(im, (.84, .84, .9)), X - im.width / 2, Y + neo - im.height); quang(sang, *c.p(1.9, 29.6, .4), 60, AM, .5)      # cần cẩu đứng ngoài mép nam, gần camera hơn sàn
    # đồ trên bến
    viec = BEN + RAY; bg = Image.new("RGBA", (W, H)); db = ImageDraw.Draw(bg)
    for t, x, z in viec: b = chan_(t); w_, d_ = b.get("w", 2 * b.get("r", 0)) / 2, b.get("d", 2 * b.get("r", 0)) / 2; db.polygon([c.p(x + i * w_ + .16, z + j * d_ - .1, -2) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))], fill=(34, 30, 62, 130))
    to.alpha_composite(mo(bg, 4)); to.alpha_composite(ve_to(lambda d, le: [d.ellipse(((X - r * U) * le, (Y - r * U * R) * le, (X + r * U) * le, (Y + r * U * R) * le), fill=m) for x, z in DEN for X, Y in [c.p(x, z, -2)] for r, m in ((.19, (*MUC_, 255)), (.16, (120, 112, 136, 255)), (.115, (255, 200, 128, 255)))]))      # DEC-043
    for x, z in DEN: quang(sang, *c.p(x, z, -2), 125, AM, .55, .7)
    for t, x, z in sorted(viec, key=lambda v: -v[1] - v[2]):
        im, neo = mon_(t); X, Y = c.p(x, z, -2); dan(to, nhuom(im, (.86, .85, .9)), X - im.width / 2, Y + neo - im.height)
        if t == "B05": quang(sang, *c.p(x + .46, z, -.3), 90, AM, .6); quang(sang, *c.p(x + .5, z, -2), 300, AM, .5, .64)
        if t == "B08": quang(sang, *c.p(x + .4, z, -.9), 190, AM, .6)
    # hành lang chỉ có đèn trắng, phao và trụ cửa khí là hình đang dùng
    l = Image.new("RGBA", (W, H)); ImageDraw.Draw(l).polygon([c.p(x, z) for x, z in ((-6, -48), (0, -48), (0, 144), (-6, 144))], fill=(170, 196, 255, 15)); to.alpha_composite(l); it = []
    for z in range(-20, 100, 4):
        for x in (-6, 0):
            if not (x == 0 and 32 < z < 40): it.append((x, z, *tep("ENV-16_a"))); quang(sang, *c.p(x, z, .3), 74, LANH, .22)
    it = [(x, z, nhuom(im, (.78, .8, .9)), n) for x, z, im, n in it] + [(.4, 38.35, *tep("ENV-13_bac")), (.4, 33.65, *tep("ENV-13_nam"))]
    for x, z, im, neo in sorted(it, key=lambda v: -v[0] - v[1]): X, Y = c.p(x, z); dan(to, nhuom(im, (.9, .88, .92)) if x == .4 else im, X - im.width / 2, Y + neo - im.height)
    [quang(sang, *c.p(.4, z, .95), 170, AM, .22) for z in (38.35, 33.65)]; bui(to, KC, 1, 31, (226, 228, 255))
    ng = Image.new("RGBA", (W, H))
    for x, z in PHE: im, neo = tep("SLV-101"); X, Y = c.p(x, z); dan(ng, im, X - im.width / 2, Y + neo - im.height)
    nguoi_dat(ng, c, nx, nz, -2); return xong(to, sang, KC, ng)
if __name__ == "__main__": luu(khung(-1.7, 34.5, -.8, 35.1), "mooring-basin")
