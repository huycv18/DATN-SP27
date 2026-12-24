"""ART-68: hình dẫn CẢNH KÍN quanh bến Ember cho GPT: bến đã duyệt, trạm, giàn ăng ten, giàn đỡ, mặt vỏ Cradle phủ hết bên dưới. python -B -X utf8 canh_ben.py
Khổ 3672 x 2312 px ở 94,7 px một u, tâm (4,02; 35,98): bao mọi khung camera 5,7 khi người ở trên bến. Sáu ô chồng mép, mỗi ô 1979 x 1113."""
import khoi_ben as K, khoi_ben_chot as T
from khoi_ben import *
RONG, CAO, OW, OH = 3672, 2312, 1979, 1113; CX, CZ = K.CX, K.CZ = 4.02, 35.98; K.W, K.H = RONG, CAO
O_ = [(x, y) for y in (0, 600, CAO - OH) for x in (0, RONG - OW)]      # góc trái trên của sáu ô
KHUNG = {"cua": (-2, 36), "vua-ra": (2.6, 34.6), "goc-bac": (12, 41), "goc-dong": (12, 31), "goc-nam": (-2, 31), "goc-tay": (-2, 41)}      # tâm camera dừng ở x = -2, boi-canh-tung-noi.md mục 1.1
def tren(cx, cz): x, y = (v / S for v in K.sx(cx, cz, 0)); return round(x - 960), round(y - 540)
def gian(k, x, z, a, b, r=.7, m=1.):
    """Tháp giàn bốn chân có thanh chéo, độ cao so với mặt sàn bến."""
    n = max(1, round((b - a) / 1.8)); c = [(x + i * r, z + j * r) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; [k.ong((*p, a), (*p, b), .09, m, 6) for p in c]
    for i in range(n):
        h0, h1 = a + (b - a) * i / n, a + (b - a) * (i + 1) / n
        for (p, q) in ((c[0], c[1]), (c[0], c[3])): k.ong((*p, h1), (*q, h1), .06, m, 4); k.ong((*(p if i % 2 else q), h0), (*(q if i % 2 else p), h1), .05, m * .9, 4)
RACH = {(10, 11), (11, 11), (10, 12), (11, 12), (12, 12), (11, 13), (12, 13), (12, 11), (12, 10), (11, 10), (13, 11), (13, 12), (13, 10), (8, 15), (9, 16), (13, 9), (6, 3)}      # (cột, hàng) tấm vỏ đã rách: phía đông mở ra trời
def vo_cradle():
    """Mặt vỏ tàu mẹ dưới sâu 7 đến 9 u: tấm vỏ, rãnh ống, khối nhà có hàng cửa sổ, chỗ rách hở sườn."""
    k = Cum("Vỏ Cradle", 118); g = np.random.default_rng(11); hx_ = {}
    for i, x in enumerate(range(-36, 56, 6)):
        for j, z in enumerate(range(-20, 96, 5)):
            sx_, sy_ = (v / S for v in K.sx(x + 3, z + 2.5, -9))
            if not (-420 < sx_ < RONG + 420 and -320 < sy_ < CAO + 420): continue
            if (i, j) in RACH: hx_[i, j] = 1; continue      # chỗ rách, thấy sao
            h = -7 + g.choice((-.5, 0, 0, .4)); m = g.choice((.86, .94, 1, 1.05)); k.hop(x, x + 5.96, z, z + 4.96, h - 2.6, h, m); t = g.integers(0, 6)
            if t < 2: k.hop(x + .5, x + 5.4, z + .5, z + 4.4, h, h + .12, m * 1.06)
            if t == 2: [k.ong((x, z + 1.2 + e, h + .22), (x + 6, z + 1.2 + e, h + .22), .2, .9) for e in (0, .6)]; k.hop(x + 2.4, x + 3.2, z + .8, z + 2.3, h, h + .6, .8)
            if t == 3: k.hop(x + 1, x + 3.2, z + 1, z + 3, h, h + .5, .95); [k.hop(x + 1.2 + e, x + 1.4 + e, z + 1.2, z + 2.8, h + .5, h + .56, .5) for e in (0, .45, .9, 1.35)]
            if t == 4 and (i + j) % 2:      # khối nhà thấp có cửa sổ tối ở hai mặt nhìn thấy
                k.hop(x + .3, x + 5.6, z + .4, z + 4.6, h, h + 2.2, 1.04)
                for hh in (.35, 1.25): [k.hop(x + .7 + e, x + 1.25 + e, z + .36, z + .4, h + hh, h + hh + .6, .3) for e in np.arange(0, 4.4, .85)]; [k.hop(x + .26, x + .3, z + .8 + e, z + 1.35 + e, h + hh, h + hh + .6, .3) for e in np.arange(0, 3.4, .85)]
            if t == 5: k.hop(x + .2, x + .6, z, z + 4.96, h, h + .3, .8); k.hop(x + 5.2, x + 5.6, z, z + 4.96, h, h + .3, .8)
    for i, j in hx_: x, z = -36 + 6 * i, -20 + 5 * j; [k.ong((x + .4 + e, z, -8.2), (x + .4 + e, z + 5, -8.2), .16, .8, 6) for e in (0, 1.7, 3.4, 5.1)]; k.ong((x, z + 2.5, -8.5), (x + 6, z + 2.5, -8.5), .2, .7, 6)      # sườn lộ
    return k
def do_ben():
    """Giàn đỡ bến, giàn ăng ten, sân pin mặt trời: mọi đỉnh dưới mặt bay trừ khi đứng sau mép trạm."""
    k = Cum("Giàn", 150); [gian(k, x, z, -7, -.6, .8) for x, z in ((-3, 32), (4, 32), (11, 32), (-3, 40), (11, 40))]; [k.ong((x, 31.2, -.9), (x + 7, 31.2, -3.6), .1, .9, 6) for x in (-3, 4)]; [k.ong((x + 7, 31.2, -.9), (x, 31.2, -3.6), .1, .9, 6) for x in (-3, 4)]; [k.ong((-3.8, 32.8, a), (-3.8, 39.2, b), .1, .9, 6) for a, b in ((-.9, -4.2), (-4.2, -.9))]
    a = Cum("Giàn ăng ten", 165)
    for x, z, b in ((3.2, 47.5, 1.0), (8.6, 50, 1.3), (13.6, 47, .6), (1.8, 53.5, 1.1), (18.5, 45.5, .2)):
        gian(a, x, z, -7, b, .62); a.hop(x - .9, x + .9, z - .9, z + .9, b, b + .16, .8); a.ong((x, z, b + .1), (x, z, min(1.9, b + 1.3)), .06, .8); a.hop(x - .5, x + .1, z - .5, z - .1, b + .16, b + .6, .9); T.dia(a, (x + .3, z, b + .62), (-.5, -.6, .7), .55, (206, 200, 216)) if x < 14 else None
    a.ong((3.2, 47.5, .4), (8.6, 50, .4), .16, .9, 6); a.ong((8.6, 50, .4), (13.6, 47, .3), .16, .9, 6); a.ong((9.5, 41, -.4), (8.6, 49.4, -.4), .2, 1, 6); a.ong((13.6, 47, .2), (18.5, 45.5, .0), .14, .9, 6)
    p = Cum("Tấm pin", 120)
    def pin(x, z, h, w=3.6, d=2.7):
        p.ong((x + w / 2, z + d / 2, -7), (x + w / 2, z + d / 2, h + .3), .2, 1); p.khoi([(x + a_, z + b_, h - 2 + c_) for a_, b_, c_ in ((0, 0, 0), (w, 0, 0), (w, d, .7), (0, d, .7), (0, 0, -.15), (w, 0, -.15), (w, d, .55), (0, d, .55))], [[0, 1, 2, 3], [0, 3, 7, 4], [0, 1, 5, 4]], .62); [p.ong((x + e, z, h + .04), (x + e, z + d, h + .74), .04, 1.5, 4) for e in (w / 3, w * 2 / 3)]
    for x, z in ((-13.2, 49), (-13.2, 53.4), (-18, 49), (-18, 53.4), (-13.2, 57.8)): pin(x, z, -1.4)      # đoạn tây trên y = 47
    [gian(p, x, z, -7, -2.2, .6) for x, z in ((-9.2, 48.6), (-9.2, 56))]; p.ong((-9.2, 47, -1.6), (-9.2, 62, -1.6), .16, 1, 6); pin(9.5, 57, -4.2); pin(13.6, 57.6, -4.6)      # giàn pin gãy phía bắc
    for e in (0, 1.1): p.ong((17.5 + e, -4, -5.6), (17.5 + e, 30, -5.6), .42, 1, 10)      # ống lớn phía nam
    [p.hop(17, 19.2, z, z + .8, -7, -5, .9) for z in (2, 10, 18, 26)]; return [k, a, p]
def tram_them():
    """Các khoang trạm và sân nối phía tây, thấp dần về phía hành lang."""
    n = Cum("Nền trạm", 176); n.hop(-40, -7.2, 14, 47.4, -5, -2.4, .7)
    for x, z in ((-8.4, 33.6), (-9.6, 41.6), (-8.4, 23.6)): n.hop(x - 2.4, x, z - .9, z + .9, -2.4, .2, .85); [n.hop(x - 2.2 + e, x - 2.1 + e, z - .95, z + .95, -2.4, .28, 1.1) for e in (.3, 1.0, 1.7)]; n.ong((x - .4, z - 1.6, -2.2), (x - .4, z + 1.8, -2.2), .2, .9)
    ds = [n]
    for cx, cy, r, b in ((-10.0, 44.4, 2.65, 3.9), (-10.2, 18.9, 3.05, 4.4), (-18.6, 34, 3.8, 6.2), (-17.6, 43.2, 3.4, 5.6), (-18.6, 24, 3.6, 5.6)):
        k = Cum("Khoang", 226); T.tam(k, cx, cy, r, r, -2.4, b - 1.9); T.tam(k, cx, cy, r, r * .64, b - 1.9, b, 1.02); i = len(k.m); T.tam(k, cx, cy, r + .05, r + .05, b - 2.25, b - 2.0); k.m[i:] = [(p, T.CAM_) for p, _ in k.m[i:]]; s = 1.1 / (r * .64)
        for g, w in (((0, -1), (1, 0)), ((-R, -R), (R, -R)), ((-1, 0), (0, 1))): [T.dia(k, (cx + g[0] * r * .82 + t * w[0], cy + g[1] * r * .82 + t * w[1], b - .97), (*g, s), .3 + e, m, .02 + .01 * j) for t in (-.55, .55) for j, (e, m) in enumerate(((.09, T.VIEN), (0, T.AM)))]
        k.hop(cx - .9, cx + .5, cy - .6, cy + .7, b, b + .45, .7); k.ong((cx + .9, cy + .9, b), (cx + .9, cy + .9, b + 1.5), .05, .7); ds.append(k)
    return ds
def cac_khoi():
    c, n = T.canh(); f, o, vong, _, cu = phu(); noi = []
    for _, _, loai, pq in n:
        if loai != "băng chuyền": k = noi_(loai, *pq); k.m = [(p, tuple(int(v * a / 200) for v, a in zip(T.MAU_NOI(loai), (max(m) * .5 + 80,) * 3))) for p, m in k.m]; noi.append(k)
    vong.m = [(p, T.LAM) for p, _ in vong.m]; mau = lambda k, t: setattr(k, "m", [(p, tuple(v * a for v, a in zip(m, t))) for p, m in k.m]) or k
    xa = [mau(vo_cradle(), (.60, .57, .92))] + [mau(k, (.72, .70, .95)) for k in do_ben()]; return [*xa, *[mau(k, (.86, .84, .92)) for k in tram_them()], f, o, vong, *c.values(), cu, *T.tram(), *noi], {o, vong, *noi}
def troi():
    """Trời khu Gần cho chỗ vỏ rách: tinh vân, sao, bóng Station Cinder ở xa."""
    import chung as C; im, _ = C.nen(60, "VG1", 3); im = im.resize((RONG, CAO), Image.BICUBIC); return im
def ve(ox, oy, w, h, ks, noi, s=2):
    K.OX, K.OY = ox, oy; t = To(w, h)
    for k in ks:
        for P, m in k.m: t.mat(P, tuple(min(255, max(0, int(v))) for v in m), k.ten != "Vạch sàn", .02 if k in noi else 0)
    K.OX = K.OY = 0; m = (t.z > -1e8).astype(np.float32); g = lambda a: a.reshape(h, S, w, S, -1).mean((1, 3)); al = g(m); return Image.fromarray(np.uint8(np.dstack([g(t.a * m[..., None]) / np.maximum(al, 1e-6), al * 255])))
if __name__ == "__main__":
    import sys; ks, noi = cac_khoi(); to = Image.new("RGBA", (RONG, CAO)); dai = 800
    for y in range(0, CAO, dai): to.paste(ve(0, y, RONG, min(dai, CAO - y), ks, noi), (0, y))
    a = np.asarray(to)[..., 3]; nen = troi(); nen.alpha_composite(to); nen.convert("RGB").save(D / "canh-ben-dan.png"); print("phần thấy trời:", f"{(a < 128).mean():.1%}")
    for t, c in KHUNG.items(): x, y = tren(*c); print(t, (x, y), "trong khổ" if 0 <= x <= RONG - 1920 and 0 <= y <= CAO - 1080 else "RA NGOÀI", f"trời {(a[max(0, y):y + 1080, max(0, x):x + 1920] < 128).mean():.1%}")
