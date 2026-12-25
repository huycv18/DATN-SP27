"""ART-78: khối lòng tàu The Keel: sống tàu chạy giữa, sườn tỏa hai bên và cong lên như lồng ngực. python -B -X utf8 khoi_keel.py [toàn cảnh.png]  -> gpt/KEEL/khoi-{giua,than,mieng}.png, 1672 x 941 phủ 27 u ngang
s chạy dọc trục tàu (30 độ, đi lên màn), t ngang trục (sang trái màn). Lưới sườn cách nhau BUOC nên mọi khung nối được với nhau."""
import json, sys, numpy as np
from pathlib import Path
from PIL import Image, ImageDraw
import khoi_ben as K
D = Path(__file__).resolve().parent; W, H, RONG = 1672, 941, 27.; U = W / RONG; R = 2 ** -.5; BUOC = 4.6; C, N = np.cos(np.pi / 6), .5; CX, CZ = 230, 34
the = lambda s, t: (CX + s * C - t * N, CZ + s * N + t * C)      # trục tàu -> map
man = lambda x, z, h=0.: ((x - z) * R, -(x + z) / 2 - h * R)      # map -> u trên màn
vien = lambda: json.loads((D.parents[2] / "projects/game-moi/ban-giao/greybox-web/map-dang-a.json").read_text("utf8"))["Belly"]["Interior"]
TAM = man(CX, CZ)
def dat_khung(cx, cy, w=W, h=H): K.S = 2; K.sx = lambda x, z, q: tuple((c * U + g) * K.S for c, g in zip((man(x, z, q + 2.)[0] - TAM[0] - cx, man(x, z, q + 2.)[1] - TAM[1] - cy), (w / 2, h / 2))); K.To.__init__.__defaults__ = (w, h)      # cx, cy: tâm khung, u trên màn tính từ tâm thân tàu
tam = lambda n, t=0.: tuple(a - b for a, b in zip(man(*the(n * BUOC, t)), TAM))
HOP = [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]]
def hop(c, s0, s1, t0, t1, a, b, k=1.): c.khoi([(*the(s, t), h - 2) for h in (a, b) for t in (t0, t1) for s in (s0, s1)], HOP, k)
CHIM, DUNG = 6.8, 14.      # |t| < CHIM là dải đường bay: sườn gần như phẳng với sàn. Từ đó tới vách mới dày lên và cong lên
len_ = lambda t: float(np.clip((t - CHIM) / (DUNG - CHIM), 0, 1)) ** 1.7
def suon(t, p): v = len_(t); return -.8 * v, p * t, 3.4 * v, .56 - .14 * v, .13 + .5 * v      # lệch dọc, ngang, cao đáy, nửa bề rộng, dày
def mot_suon(c, s, p, het=DUNG, k=1.):
    ts = np.linspace(.98, het, round((het - .98) / .97) + 1)
    for i, (q0, q1) in enumerate(zip(ts, ts[1:])):
        a, b = suon(q0, p), suon(q1 - .04, p); V = [(*the(s + e[0] + g * e[3], e[1]), e[2] + h * e[4] - 2) for h in (0, 1) for e in (a, b) for g in (-1, 1)]; v = len_((q0 + q1) / 2); c.khoi(V, HOP, k * (.72 + .36 * v) * (1 if i % 2 else .95))
GAY = {(-1, 1): 10.5, (2, -1): 11., (5, -1): 9.8, (-4, 1): 10.6, (-6, -1): 10.4, (3, 1): 11.4}      # (số sườn, bên): sườn gãy ở |t| này
RACH = [(1, -1, 9.2, 13.2), (-2, 1, 9.4, 13.4), (4, -1, 8.8, 13.), (-5, 1, 9., 13.), (6, -1, 9.2, 13.2), (-6, 1, 9., 13.)]      # (ô, bên, từ, tới): tôn rách, luôn ngoài dải đường bay.
LACH = {1: ((237.1, 48.), (237.1, 72.), 4.2), -1: ((223.2, 16.), (219.0, -12.), 4.2)}      # miệng lạch: từ trong, ra ngoài, nửa bề rộng
def trong_lach(s, t, vao=3.4, them=0.):
    x, z = the(s, t)
    for a, b, r in LACH.values():
        a, b = np.array(a), np.array(b); d = (b - a) / np.linalg.norm(b - a); q = (x, z) - a; l = q @ d
        if l > vao and abs(q @ (-d[1], d[0])) < r + them: return True
    return False
def mang(n, ds, lanh=False):
    for i in ds:
        for p in (-1, 1):
            r = [(a, b) for j, q, a, b in RACH if (j, q) == (i, p) and not lanh]
            for j, (a, b) in enumerate(((.8, 3.6), (3.6, 6.4), (6.4, 9.2), (9.2, 13.2), (13.2, 23.))):
                if any(a < y - .1 and b > x + .1 for x, y in r): continue
                n.khoi([(*the(i * BUOC + d - .8 * len_(q), p * q), -.12 - 2 + h) for h in (0, .1) for q in (a, b) for d in (.02, BUOC - .02)], [[4, 5, 7, 6]], 1 - .1 * ((i + j) % 2))
def lach(m, k, dau=3.4):
    """Sàn lạch: tấm lát theo hướng bay, ngưỡng thấp ngang lối, ống và đèn sát hai mép. Hai khung gãy đứng hai bên như xương sườn hở."""
    (ax, az), (bx, bz), r = LACH[k]; L = np.hypot(bx - ax, bz - az); d = np.array((bx - ax, bz - az)) / L; o = lambda l, t: (ax + d[0] * l - d[1] * t, az + d[1] * l + d[0] * t); hp = lambda c, l0, l1, t0, t1, a, b, g=1.: c.khoi([(*o(l, t), h - 2) for h in (a, b) for t in (t0, t1) for l in (l0, l1)], HOP, g)
    c = K.Cum("Sàn lạch", 104); m.append(c); [hp(c, l + .02, l + 2.98, a + .02, b - .02, -.1, .02, 1 - .1 * ((i + j) % 2)) for i, l in enumerate(np.arange(dau, L, 3)) for j, (a, b) in enumerate(((-r, -1.6), (-1.6, 1.6), (1.6, r)))]
    g = K.Cum("Ngưỡng", 150); m.append(g); [hp(g, l - .16, l + .16, -r, r, .02, .14) for l in np.arange(dau, L, 3)]
    e = K.Cum("Mép lạch", 168); m.append(e)
    for t in (-1, 1): e.ong((*o(3.6, t * (r - .3)), .25), (*o(L, t * (r - .3)), .25), .16); [hp(e, l - .3, l + .3, *sorted((t * (r - .1), t * (r + .7))), 0, h) for l, h in ((3.4, 1.7), (6.4, 1.3), (9.4, 2.), (12.4, 1.5))]
def ve(cx, cy, ten, w=W, h=H, xem=None, co_lach=False, noi=False):
    dat_khung(cx, cy, w, h); t = K.To(w, h); i0 = round(-cy / (BUOC * (C + N) / 2)); ds = range(i0 - 4, i0 + 5); m = []
    n = K.Cum("Sàn", 86); m.append(n); mang(n, ds, noi)
    day = K.Cum("Đáy", 40); [hop(day, i * BUOC - 1, i * BUOC + BUOC, -23, 23, -1.7, -1.6) for i in ds]; m.append(day)
    gan = K.Cum("Gân đáy", 66); [hop(gan, i0 * BUOC - 16, i0 * BUOC + 16, t_ - .16, t_ + .16, -.9, -.6) for t_ in (-12.5, -10.5, -8.5, -6.5, 5.5, 7.5, 9.8, 11.8)]; m.append(gan)
    v = K.Cum("Sống", 150); m.append(v)
    for i in ds:
        for q in (0, .5): s = (i + q) * BUOC; hop(v, s - .85, s + .85, -.98, .98, 0, .15); hop(v, s - .5, s + .5, -.36, .36, .15, .24, 1.1); hop(v, s + .85, s + 1.45, -.6, .6, 0, .08, .7)
    x = K.Cum("Sườn", 176); m.append(x)
    for i in ds:
        for p in (-1, 1):
            het = GAY.get((i, p), DUNG)
            while co_lach and het > 6.6 and any(trong_lach(i * BUOC, p * a, *((-9, .9) if noi else ())) for a in np.arange(7, het + .1, .5)) if noi else co_lach and het > 6 and trong_lach(i * BUOC, p * het): het -= .5
            mot_suon(x, i * BUOC, p, het)
    d = K.Cum("Dầm dọc", 112); m.append(d)
    for t_ in (-7.4, 7.4): [d.ong((*the(i * BUOC + .62, t_), .1), (*the((i + 1) * BUOC - .62, t_), .1), .1, 1.) for i in ds if not (co_lach and trong_lach((i + .5) * BUOC, t_))]
    for k in LACH if co_lach else (): lach(m, k, .4 if noi else 3.4)
    [t.mat(p, c) for q in m for p, c in q.m]; im = Image.fromarray(t.a).resize((w, h), Image.LANCZOS)
    if xem: im = im.copy(); g = ImageDraw.Draw(im); P = [((a - TAM[0] - cx) * U + w / 2, (b - TAM[1] - cy) * U + h / 2) for a, b in (man(*p) for p in vien())]; g.line(P + P[:1], fill=(80, 255, 160), width=3)
    else: im.save(D / f"gpt/KEEL/khoi-{ten}.png")
    return im
KHUNG = {"giua": tam(0), "than": tam(4)}; MIENG = {"tren": (-12.6, -17.6), "duoi": (12.6, 17.2)}      ; NOI = {"tren": tam(16.5 / BUOC, 10.6), "duoi": tam(-16.5 / BUOC, -10.6)}      # tâm từng tranh, NOI là chỗ lạch đổ vào thân. Hai miệng lạch ghép chung một tranh, mỗi bên nửa bề ngang
if __name__ == "__main__":
    if len(sys.argv) > 1: U0 = U; U = 1600 / 40; ve(0, 0, "", 1600, 1960, xem=True, co_lach=True).save(sys.argv[1]); U = U0; sys.exit()
    for t, c in KHUNG.items(): ve(*c, t)
    for ten, ds, noi in (("mieng", MIENG, False), ("noi", NOI, True)): o = Image.new("RGB", (W, H)); [o.paste(ve(*c, "_", W // 2, H, co_lach=True, noi=noi), (i * W // 2, 0)) for i, c in enumerate(ds.values())]; o.save(D / f"gpt/KEEL/khoi-{ten}.png")
    (D / "gpt/KEEL/khoi-_.png").unlink()
