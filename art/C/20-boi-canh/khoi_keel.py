"""ART-78: khối lòng tàu The Keel: sống tàu chạy giữa, sườn tỏa hai bên và cong lên như lồng ngực. python -B -X utf8 khoi_keel.py <s giữa khung> <tên>  -> gpt/KEEL/khoi-<tên>.png, 1672 x 941 phủ 27 u ngang
s chạy dọc trục tàu (30 độ, đi lên màn), t ngang trục (sang trái màn). Lưới sườn cách nhau BUOC nên mọi khung nối được với nhau."""
import json, sys, numpy as np
from pathlib import Path
from PIL import Image, ImageDraw
import khoi_ben as K
D = Path(__file__).resolve().parent; W, H, RONG = 1672, 941, 27.; U = W / RONG; R = 2 ** -.5; BUOC = 4.6; C, N = np.cos(np.pi / 6), .5; CX, CZ = 230, 34
the = lambda s, t: (CX + s * C - t * N, CZ + s * N + t * C)      # trục tàu -> map
man = lambda x, z, h=0.: ((x - z) * R, -(x + z) / 2 - h * R)      # map -> u trên màn
vien = lambda: json.loads((D.parents[2] / "projects/game-moi/ban-giao/greybox-web/map-dang-a.json").read_text("utf8"))["Belly"]["Interior"]
def dat_khung(s0):
    ox, oy = man(*the(s0, 0)); K.S = 2; K.sx = lambda x, z, h: tuple((c * U + g) * K.S for c, g in zip((man(x, z, h + 2.)[0] - ox, man(x, z, h + 2.)[1] - oy), (W / 2, H / 2))); K.To.__init__.__defaults__ = (W, H); return ox, oy
def hop(c, s0, s1, t0, t1, a, b, k=1.): c.khoi([(*the(s, t), h - 2) for h in (a, b) for t in (t0, t1) for s in (s0, s1)], [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]], k)
def suon(q, p): t = 1. + 12.6 * q; return -.9 * q ** 1.7, p * t, 4.4 * q ** 1.9, .6 - .3 * q      # lệch dọc, ngang, cao, nửa bề rộng
def mot_suon(c, s, p, het=1., k=1.):
    qs = np.linspace(0, het, round(13 * het) + 1)
    for i, (q0, q1) in enumerate(zip(qs, qs[1:])):
        a, b = suon(q0, p), suon(q1 - .006, p); V = [(*the(s + e[0] + g * e[3], e[1]), e[2] + h - 2) for h in (0, .42) for e in (a, b) for g in (-1, 1)]
        c.khoi(V, [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]], k * (1 if i % 2 else .94))
GAY = {(-1, 1): .55, (2, -1): .62, (4, 1): .5, (-4, -1): .58}      # (số sườn, bên): sườn gãy, chỉ còn chừng này
RACH = [(1, -1, 4.2, 8.4), (-2, 1, 5., 9.), (3, 1, 3., 6.6), (-4, 1, 2.6, 6.), (-3, -1, 6., 10.)]      # (ô giữa hai sườn, bên, từ, tới): tôn sàn rách
def ve(s0, ten):
    dat_khung(s0); t = K.To(W, H); i0 = round(s0 / BUOC); ds = range(i0 - 3, i0 + 4); m = []
    n = K.Cum("Sàn", 86); m.append(n)
    for i in ds:
        for p in (-1, 1):
            r = [(a, b) for j, q, a, b in RACH if (j, q) == (i, p)]
            for j, (a, b) in enumerate(((.8, 3.4), (3.4, 6.2), (6.2, 9.4), (9.4, 14.5))):
                if any(a < y and b > x for x, y in r): continue
                f = lambda q: -.9 * q ** 1.7; g = [f((x - 1) / 12.6 if x > 1 else 0) for x in (a, b)]; s1 = i * BUOC
                n.khoi([(*the(s1 + d + e, p * y), -.12 - 2 + h) for h in (0, .1) for y, e in ((a, g[0]), (b, g[1])) for d in (.02, BUOC - .02)], [[4, 5, 7, 6]], 1 - .1 * ((i + j) % 2))
    day = K.Cum("Đáy", 40); [hop(day, i * BUOC - 1, i * BUOC + BUOC, -14.5, 14.5, -1.7, -1.6) for i in ds]; m.append(day)
    gan = K.Cum("Gân đáy", 66); [hop(gan, s0 - 14, s0 + 14, t_ - .16, t_ + .16, -.9, -.6) for t_ in (-10.5, -7.5, -5, 3.5, 5.5, 7.5)]; m.append(gan)
    v = K.Cum("Sống", 190); m.append(v)
    for i in ds:
        for k in (0, .5): s = (i + k) * BUOC; hop(v, s - .85, s + .85, -.98, .98, 0, .4); hop(v, s - .5, s + .5, -.36, .36, .4, .66, 1.12); hop(v, s + .85, s + 1.45, -.6, .6, 0, .22, .7)
    x = K.Cum("Sườn", 172); m.append(x)
    for i in ds: [mot_suon(x, i * BUOC, p, GAY.get((i, p), 1.)) for p in (-1, 1)]
    d = K.Cum("Dầm dọc", 128); m.append(d)
    for t_ in (-6.4, 6.4): [d.ong((*the(i * BUOC + .3 - .55, t_), .42), (*the((i + 1) * BUOC - .55 - .3, t_), .42), .12, 1.) for i in ds]
    [t.mat(p, c) for q in m for p, c in q.m]; im = Image.fromarray(t.a).resize((W, H), Image.LANCZOS); im.save(D / f"gpt/KEEL/khoi-{ten}.png"); return im
if __name__ == "__main__":
    im = ve(float(sys.argv[1]), sys.argv[2]); g = ImageDraw.Draw(im); ox, oy = man(*the(float(sys.argv[1]), 0)); P = [((a - ox) * U + W / 2, (b - oy) * U + H / 2) for a, b in (man(*p) for p in vien())]; g.line(P + P[:1], fill=(80, 255, 160), width=3)
    g.rectangle((W / 2 - 8.89 * U, H / 2 - 5 * U, W / 2 + 8.89 * U, H / 2 + 5 * U), outline=(255, 220, 90), width=3); im.save(sys.argv[3])
