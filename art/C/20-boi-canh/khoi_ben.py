"""ART-68: hai phương án bố cục bến bằng khối xám. python -B -X utf8 khoi_ben.py
Tọa độ u trên map (x đông, y bắc), sàn bến cao -2. Mỗi cụm một sắc xám, mọi đường nối giữa cụm màu cam. Máy tự kiểm chỗ trống, chu vi, bậc cao, đường nối."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
D = Path(__file__).resolve().parent; W, H, S = 1920, 1080, 2; U = 1080 / 11.4; R = 2 ** -.5; CX, CZ = 2.6, 34.6; CAM = (240, 140, 40); OX = OY = 0      # OX, OY: góc trái trên của cửa sổ đang vẽ, dùng khi xuất từng cụm
SAN = (-4, 12, 31, 41); PHE = [(6, 35), (8.5, 37), (9, 34)]; VONG = (12, 36, 1.8); CUA = (0, 2, 34, 38)
sx = lambda x, y, h: ((W / 2 - OX + U * R * ((x - y) - (CX - CZ))) * S, (H / 2 - OY - U / 2 * ((x + y) - (CX + CZ)) - U * R * h) * S)
class To:
    def __init__(s, w=W, h=H): s.w, s.h = w * S, h * S; s.a = np.full((s.h, s.w, 3), 34, np.uint8); s.z = np.full((s.h, s.w), -1e9, np.float32)
    def mat(s, P, mau, vien=True, dz=0.):
        """Một mặt phẳng: tô, kẻ viền, so độ sâu từng điểm ảnh."""
        q = np.array([sx(*p) for p in P]); d = np.array([-(x + y) / 2 + h * R for x, y, h in P]); x0, y0 = np.maximum(np.floor(q.min(0)).astype(int) - 2, 0); x1, y1 = np.minimum(np.ceil(q.max(0)).astype(int) + 3, (s.w, s.h))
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
    # bộ phận dùng chung: cùng kiểu khung, đèn, ống ở mọi cụm
    def be(s, x0, x1, y0, y1): s.hop(x0, x1, y0, y1, 0, .16, .72)
    def gian(s, x0, x1, y0, y1, h):
        for x in (x0, x1 - .12):
            for y in (y0, y1 - .12): s.hop(x, x + .12, y, y + .12, .16, h, .8)
        for y in (y0, y1 - .12): s.hop(x0, x1, y, y + .12, h, h + .14, .8)
        for x in (x0, x1 - .12): s.hop(x, x + .12, y0, y1, h, h + .14, .8)
    def tu(s, x, y, w, d, h):
        s.hop(x, x + w, y, y + d, .16, h); s.hop(x + .06, x + w - .06, y + .08, y + d - .08, h, h + .1, .85)
        for i in range(max(1, int(w / .5))): s.hop(x + .08 + i * .5, x + .42 + i * .5, y - .04, y, h * .55, h - .12, .55, .3); s.hop(x + .08 + i * .5, x + .42 + i * .5, y - .04, y, .3, h * .45, .8, .3)
    def man(s, x, y, h, w=1.5): s.hop(x + w / 2 - .06, x + w / 2 + .06, y + .1, y + .22, .16, h, .7); [s.hop(x + a * w, x + b * w, y, y + .08, h + c, h + e, 1.45, .3) for a, b, c, e in ((0, .3, .05, .5), (.33, .8, 0, .72), (.83, 1.12, .1, .5))]
    def bang_dk(s, x, y, w=1.): s.hop(x, x + w, y, y + .5, .16, .8); s.khoi([(x, y, -1.2), (x + w, y, -1.2), (x + w, y + .5, -.85), (x, y + .5, -.85), (x, y + .5, -1.2), (x + w, y + .5, -1.2)], [[0, 1, 2, 3], [0, 3, 4], [1, 2, 5]], 1.4); s.bac.append(1.15)
    def binh(s, x, y, h=1.3, r=.3): s.ong((x, y, .16), (x, y, h), r); s.ong((x, y, h), (x, y, h + .16), r * .6, .8); s.ong((x, y, h * .5), (x, y, h * .5 + .1), r * 1.08, .6)
    def thung(s, x, y, a=.16, w=.95, d=.75, h=.6): s.hop(x, x + w, y, y + d, a, a + h); s.hop(x - .03, x + w + .03, y - .03, y + d + .03, a + h - .14, a + h - .04, .75, .3)
    def day(s, x0, x1, y, hs, sau=.32):
        """Hộc kỹ thuật thấp liền dãy, máng cáp chạy dọc trên lưng: thay các hộp nhỏ rời."""
        w = (x1 - x0) / len(hs); [s.hop(x0 + i * w, x0 + (i + 1) * w - .02, y, y + sau, .16, h, .82 + .16 * (i % 2)) for i, h in enumerate(hs)]; [s.hop(x0 + i * w + .06, x0 + (i + 1) * w - .08, y - .03, y, .24, h - .08, .55, .3) for i, h in enumerate(hs)]; s.ong((x0, y + sau - .06, .6), (x1, y + sau - .06, .6), .055, 1.15)
    def day_y(s, x, y0, y1, hs, sau=.32): w = (y1 - y0) / len(hs); [s.hop(x, x + sau, y0 + i * w, y0 + (i + 1) * w - .02, .16, h, .82 + .16 * (i % 2)) for i, h in enumerate(hs)]; s.ong((x + sau - .06, y0, .6), (x + sau - .06, y1, .6), .055, 1.15)
    def song(s, x0, x1, y, h, re=()):
        """Trục ống và máng cáp chung sau lưng cụm, rẽ nhánh xuống từng máy ở re = (x, y, cao)."""
        s.hop(x0, x1, y - .09, y + .09, h, h + .1, 1.05); s.ong((x0, y - .16, h - .1), (x1, y - .16, h - .1), .06, .85); [s.hop(x, x + .1, y - .05, y + .05, .16, h, .8) for x in np.linspace(x0, x1 - .1, max(2, round((x1 - x0) / 1.4) + 1))]
        for a, b, c in re: s.ong((a, y, h - .02), (a, b, h - .02), .05, 1.15); s.ong((a, b, h), (a, b, min(c, h - .1)), .05, 1.15)
    def ban(s, x0, x1, y0, y1): s.hop(x0, x1, y0, y1, .16, .55, .75); s.hop(x0 - .04, x1 + .04, y0 - .04, y1 + .04, .55, .64, 1.2); [s.hop(x, x + .06, y0 + .1, y1 - .1, .64, .68, .8, .3) for x in np.arange(x0 + .12, x1 - .1, .24)]
    def dien(s, x, y): s.hop(x, x + .55, y, y + .32, .16, 1.05, .9); s.hop(x + .08, x + .47, y - .03, y, .4, .9, .5, .3)
    def toi(s, x, y, neo): s.hop(x, x + .16, y, y + .9, .16, 1.15); s.hop(x + 1.2, x + 1.36, y, y + .9, .16, 1.15); s.ong((x + .16, y + .45, .68), (x + 1.2, y + .45, .68), .36, .75); s.hop(x + 1.36, x + 1.75, y + .2, y + .7, .16, .85, .9); s.ong((x + .7, y + .45, .95), (*neo, 2.35), .035, 1.3); s.nen.pop()      # dây kéo lên cọc neo có sẵn ở mặt bay
    def cot(s, x, y, h=2.2): s.ong((x, y, .1), (x, y, h), .09, 1.1); [s.ong((x, y, a), (x, y, a + .08), .13, 1.5) for a in np.linspace(.5, h - .15, 5)]
    def bang(s, A, B, rong=.9, cao=.55):
        """Băng chuyền thẳng theo trục x hoặc y."""
        (xa, ya), (xb, yb) = A, B; doc = abs(xb - xa) > abs(yb - ya); L = abs(xb - xa) if doc else abs(yb - ya); o, c = (min(xa, xb), ya) if doc else (min(ya, yb), xa); f = (lambda a, b, p, q, *k: s.hop(o + a, o + b, c + p, c + q, *k)) if doc else (lambda a, b, p, q, *k: s.hop(c + p, c + q, o + a, o + b, *k)); r = rong / 2; f(0, L, -r, r, cao - .16, cao, .55); f(0, L, -r, -r + .08, cao, cao + .08, 1.1); f(0, L, r - .08, r, cao, cao + .08, 1.1); [f(t, t + .12, -r, r, .0, cao - .16, .7) for t in np.arange(.1, L, 1.1)]; [f(t, t + .05, -r + .1, r - .1, cao, cao + .02, .8) for t in np.arange(.15, L, .28)]
    def cong(s, x, y, h=1.75): [s.hop(x, x + .7, y + a, y + a + .22, .0, h) for a in (-.75, .53)]; s.hop(x, x + .7, y - .75, y + .75, h - .02, h + .24, 1.1); s.hop(x + .1, x + .6, y - .8, y - .75, .7, 1.35, 1.5, .3)
    def cau(s, x, y, dau, h=3.1): s.hop(x - .62, x + .62, y - .62, y + .62, .16, .6, .9); s.ong((x, y, .6), (x, y, 2.2), .36); s.hop(x - .46, x + .46, y - .46, y + .46, 2.2, 2.75, 1.1); g = np.array(((x + dau[0]) / 2, (y + dau[1]) / 2)); s.ong((x, y, 2.6), (*g, h), .19, 1.1); s.ong((*g, h), (*dau, 2.55), .13, 1.1); s.ong((*dau, 2.5), (*dau, 1.4), .025, .5); s.hop(dau[0] - .16, dau[0] + .16, dau[1] - .16, dau[1] + .16, 1.15, 1.4, 1.2, .3); s.nen = s.nen[:-4]
    def thang(s, x0, x1, y0, y1, h=2.5): s.gian(x0, x1, y0, y1, h); s.hop(x0 + .15, x1 - .15, y0 + .15, y1 - .15, .5, .62, .5); s.thung((x0 + x1) / 2 - .5, (y0 + y1) / 2 - .4, .62); s.hop(x0 + .3, x1 - .3, y1 - .5, y1 - .15, h + .14, h + .4, 1.1)
    def drone(s, x, y): s.hop(x, x + 1, y, y + 1, .16, .3, .8); [s.hop(*v, .3, .46, 1.0) for v in ((x, x + 1, y, y + .08), (x, x + 1, y + .92, y + 1), (x, x + .08, y, y + 1), (x + .92, x + 1, y, y + 1))]; s.hop(x + .38, x + .62, y + .86, y + 1.0, .3, .85, 1.1); s.ong((x + .5, y + .5, .36), (x + .5, y + .5, .62), .24, 1.3); [s.ong((x + .5 + a, y + .5 + b, .5), (x + .5 + a, y + .5 + b, .55), .17, 1.1) for a in (-.32, .32) for b in (-.32, .32)]
    def xe(s, x, y): s.hop(x, x + 1.5, y, y + .9, .12, .42, .85); s.hop(x - .03, x + 1.53, y - .03, y + .93, .2, .27, 1.5); s.thung(x + .1, y + .08, .42); s.hop(x + 1.2, x + 1.38, y + .3, y + .6, .42, .75)

def pa1():
    """Theo bảng cụm của kịch bản, mục 3.1: dây chuyền ở mép bắc, điện và sạc ở mép nam."""
    c = {}; mk = lambda m, t, g: c.setdefault(m, Cum(t, g))
    a = mk("02", "02 Cẩu dỡ hàng", 205); a.be(3.3, 8, 39.02, 40.95); a.ban(3.35, 4.5, 39.6, 40.6); a.thung(3.5, 39.75, .64); a.cau(5.35, 40.05, (3.9, 37.75)); a.tu(6.1, 40.2, 1.85, .6, 1.8); a.binh(6.3, 39.78, 1.05, .22); a.binh(6.78, 39.78, 1.05, .22); a.bang_dk(7.05, 39.5, .9); a.day(4.75, 7.95, 39.08, (.28, .3, .4, .5, .55, .45)); a.song(3.35, 7.95, 40.86, 2.0, ((6.3, 39.78, 1.2), (6.78, 39.78, 1.2), (5.35, 40.5, 1.2)))
    a = mk("03", "03 Băng và cổng quét", 140); a.be(-1.05, 3.28, 39.02, 40.95); a.bang((-1.05, 40.1), (3.3, 40.1), 1.0, .64); a.cong(.0, 40.1, 1.85); a.thung(1.05, 39.72, .66); a.thung(2.3, 39.72, .66); a.man(-1.0, 39.38, 1.05, .9); a.day(-1, 3.2, 39.08, (.5, .4, .55, .45, .5, .4, .55), .28); a.song(-1.05, 3.28, 40.86, 1.5, ((.35, 40.6, 1.4),))
    a = mk("04", "04 Hàng chờ và tời bắc", 165); a.be(8.02, 11.8, 39.02, 40.95); a.ban(8.1, 10, 39.45, 40.75); [a.thung(*v) for v in ((8.15, 40.05, .66), (9.08, 40.05, .66), (8.15, 39.5, .66, .9, .5), (8.6, 40.05, 1.26))]; a.toi(10.05, 39.5, (10.4, 41.5)); a.dien(10.7, 40.5); a.day(8.05, 10, 39.08, (.45, .55, .4, .5), .28); a.song(8.05, 11.7, 40.86, 1.3, ((10.95, 40.6, 1.0), (11.55, 40.0, .85)))
    a = mk("05", "05 Thang nâng", 225); a.be(-4, -1.08, 38.25, 41); a.thang(-3.05, -1.12, 39.0, 40.9); a.tu(-3.95, 40.1, .88, .75, 1.75); a.tu(-3.95, 39.25, .88, .75, 1.2); a.hop(-3.07, -2.6, 38.75, 39.0, .16, 1.5, .9); a.cot(-3.8, 38.42); a.day(-3.6, -1.15, 38.32, (.5, .4, .55, .45)); a.ong((-3.5, 40.4, 1.9), (-2.4, 40.8, 2.5), .06, 1.15)
    a = mk("06", "06 Nạp Oxy và drone", 190); a.be(-4, -.15, 31.05, 32.6); a.be(-4, -2.4, 32.6, 33.2); a.hop(-3.95, -2.45, 32.3, 33.15, .16, .5, .8); [a.binh(x, 32.75, 1.45, .32) for x in (-3.55, -2.85)]; a.hop(-3.95, -2.45, 32.68, 32.82, 1.0, 1.15, .65); a.drone(-1.25, 31.45); a.tu(-2.35, 31.95, 1.05, .6, 1.2); a.man(-2.4, 31.75, 1.25, 1.0); a.cot(-3.8, 31.25, 1.6); a.day(-3.6, -1.35, 31.12, (.5, .4, .55, .45)); a.song(-3.9, -.2, 32.5, .85, ((-3.2, 32.4, .5), (-.75, 32.3, .3)))
    a = mk("30", "30 Trụ sạc xe", 120); a.be(1.2, 4.4, 31.05, 32.6); [a.hop(x, x + .12, 32.4, 32.55, .16, 1.0, .8) for x in (1.25, 2.9)]; a.hop(1.25, 3.02, 32.4, 32.55, .9, 1.0, .8); a.xe(1.4, 31.55); a.tu(3.15, 31.85, .55, .6, 1.1); a.ong((3.2, 32.1, 1.0), (2.75, 32.0, 1.0), .06, 1.3); a.ong((2.75, 32.0, 1.0), (2.72, 32.0, .5), .07, 1.3); a.bang_dk(3.72, 31.95, .65); a.day(1.22, 4.38, 31.1, (.45, .4, .3, .5, .45)); a.song(1.2, 4.4, 32.5, .75)
    a = mk("07", "07 Điện và tời nam", 175); a.be(4.8, 10.8, 31.05, 32.6); a.gian(4.9, 7.95, 31.6, 32.55, 1.5); a.tu(5.05, 31.85, 1.4, .6, 1.2); a.tu(6.5, 31.85, 1.4, .6, 1.2); a.bang_dk(8.0, 31.95, .9); a.toi(9.0, 31.45, (10.4, 30.5)); a.day(4.85, 8.95, 31.1, (.5, .4, .55, .45, .5, .4, .55)); a.song(4.8, 9.1, 32.5, .75)
    n = [("01", "02", "vạch LED sàn", [(3.5, 37.95, .02), (4.3, 39.1, .02)]), ("01", "02", "máng cáp sàn", [(4.7, 37.1, .03), (5.6, 39.1, .03)]), ("02", "03", "băng chuyền", [(3.6, 40.1, .76), (1.5, 40.1, .76)]), ("02", "03", "LED mép sàn", [(8, 40.93, .2), (-1, 40.93, .2)]), ("02", "04", "máng cáp", [(6.9, 40.75, 2.0), (10.6, 40.75, 1.2)]), ("02", "04", "bệ chung", [(7.7, 39.14, .18), (8.5, 39.14, .18)]),
         ("03", "05", "băng chuyền", [(1.5, 40.1, .76), (-1.9, 40.1, .76)]), ("03", "05", "LED mép sàn", [(-1, 40.93, .2), (-4, 40.93, .2)]), ("05", "06", "ống vỏ trạm", [(-3.65, 38.4, .3), (-3.65, 33.1, .3)]), ("05", "06", "máng cáp mép tây", [(-3.92, 38.4, .12), (-3.92, 33.1, .12)]), ("06", "30", "ống", [(-.3, 32.2, .28), (1.3, 32.2, .28)]), ("06", "30", "máng cáp", [(-.3, 31.7, .1), (1.3, 31.7, .1)]), ("06", "30", "LED mép sàn", [(-4, 31.07, .2), (1.4, 31.07, .2)]), ("30", "07", "ống", [(4.3, 32.2, .28), (5.1, 32.2, .28)]), ("30", "07", "máng cáp", [(4.3, 31.7, .1), (5.1, 31.7, .1)]), ("30", "07", "LED mép sàn", [(1.4, 31.07, .2), (10.8, 31.07, .2)]), ("05", "trạm", "máng kín", [(-3.6, 39.8, -.4), (-7.2, 39.8, -.4)]), ("05", "trạm", "ray dốc", [(-4, 40.4, .1), (-7.2, 40.4, .1)])]
    return c, n
def pa2():
    """Tự xếp: dây chuyền chạy ở mép nam, gần camera và gần trạm. Mép bắc là vách điện, tời, nạp Oxy và drone."""
    c = {}; mk = lambda m, t, g: c.setdefault(m, Cum(t, g))
    a = mk("A", "A Hàng chờ", 150); a.be(8.65, 11.7, 31.05, 32.6); a.ban(8.7, 11.65, 31.45, 32.5); [a.thung(*v) for v in ((8.75, 31.5, .66), (9.72, 31.5, .66), (10.69, 31.5, .66), (9.25, 31.5, 1.26))]; a.day(8.7, 11.65, 31.1, (.45, .55, .4, .5, .45))
    a = mk("B", "B Cẩu dỡ hàng", 210); a.be(4.0, 8.62, 31.05, 32.6); a.ban(4.05, 5.6, 31.3, 32.3); a.thung(4.3, 31.4, .64); a.cau(6.6, 31.85, (3.9, 33.1), 3.1); a.tu(7.4, 31.9, 1.1, .6, 1.5); a.binh(7.65, 31.62, 1.0, .2); a.binh(8.1, 31.62, 1.0, .2); a.day(5.75, 8.58, 31.1, (.45, .55, .4, .5, .55), .28); a.song(5.7, 8.6, 32.5, 1.65, ((7.65, 31.62, 1.1), (8.1, 31.62, 1.1), (6.6, 32.3, 1.0)))
    a = mk("C", "C Băng và cổng quét", 130); a.be(-1.95, 3.98, 31.05, 32.6); a.bang((-2.4, 31.8), (4.05, 31.8), 1.0, .64); a.cong(1.9, 31.8, 1.7); [a.hop(-1.5, .2, y, y + .1, .64, .98, .9) for y in (31.24, 32.26)]; a.thung(.5, 31.42, .66); a.thung(2.85, 31.42, .66); a.man(2.65, 32.4, 1.0, 1.0); a.day(-1.9, 3.95, 31.08, (.5, .4, .3, .45, .5, .4, .3, .45, .5), .2); a.song(-1.95, 3.98, 32.52, .85, ((2.25, 32.35, .8),))
    a = mk("D", "D Thang nâng", 225); a.be(-4, -1.98, 31.05, 36.2); a.bang((-3.0, 32.3), (-3.0, 33.4), 1.0, .64); a.hop(-3.6, -2.4, 31.2, 32.4, .16, .56, .7); a.ong((-3.0, 31.8, .56), (-3.0, 31.8, .7), .58, 1.2, 16); a.thang(-3.95, -2.05, 33.35, 35.2); a.tu(-3.9, 35.4, 1.75, .7, 1.3); a.cot(-3.8, 31.25, 1.6); a.day_y(-2.35, 32.65, 33.3, (.5, .4), .3); a.hop(-2.4, -2.05, 35.15, 35.4, .16, 1.6, .9); a.day(-3.9, -2.1, 35.2, (.5, .4, .55), .2)
    a = mk("E", "E Trạm drone", 160); a.be(-4, -.98, 38.2, 41); a.hop(-3.95, -1.6, 38.3, 39.5, .16, .3, .9); a.drone(-3.85, 38.4); a.drone(-2.75, 38.4); a.tu(-3.9, 40.15, 1.35, .7, 1.6); a.tu(-2.5, 40.15, 1.35, .7, 1.2); a.man(-3.0, 39.95, 1.1, 1.3); a.day(-3.9, -1.15, 39.65, (.5, .4, .55, .45, .5)); a.song(-3.95, -1.1, 40.92, 1.75, ((-1.9, 40.4, 1.3),))
    a = mk("F", "F Nạp Oxy", 200); a.be(-.96, 3.25, 39.02, 40.95); a.hop(-.94, 1.5, 39.95, 40.85, .16, .5, .8); [a.binh(x, 40.4, 1.6, .34) for x in (-.55, .25, 1.05)]; a.hop(-1, 1.5, 40.33, 40.47, 1.1, 1.25, .65); a.tu(1.6, 40.2, 1.6, .65, 1.4); a.bang_dk(1.75, 39.6, 1.1); a.cot(3.08, 39.3, 1.8); a.day(-.94, 2.9, 39.08, (.45, .55, .4, .5, .55, .45, .4)); a.song(-1.05, 3.25, 40.88, 1.9, ((-.55, 40.4, 1.75), (.25, 40.4, 1.75), (1.05, 40.4, 1.75), (2.4, 40.5, 1.5)))
    a = mk("G", "G Vách điện và màn", 180); a.be(3.28, 7.45, 39.02, 40.95); a.gian(3.4, 7.4, 40.0, 40.9, 2.6); [a.tu(3.6 + i * 1.22, 40.2, 1.2, .6, h) for i, h in enumerate((2.3, 1.8, 2.3))]; a.man(4.3, 39.75, 1.35, 1.9); a.bang_dk(4.6, 39.42, 1.4); a.dien(6.6, 39.5); a.day(3.35, 7.4, 39.08, (.5, .4, .55, .45, .5, .4, .55), .3)
    a = mk("H", "H Tời và cáp neo", 140); a.be(7.48, 11.7, 39.02, 40.95); a.toi(7.65, 39.5, (10.4, 41.5)); a.toi(9.75, 39.5, (11.6, 41.5)); a.tu(8.6, 40.35, 1.2, .5, 1.5); a.dien(10.6, 40.5); a.day(7.55, 11.6, 39.08, (.45, .55, .4, .5, .55, .45, .4)); a.song(7.5, 11.65, 40.88, 1.6, ((9.2, 40.6, 1.55), (10.9, 40.6, 1.1)))
    n = [("vòng", "B", "vạch LED sàn", [(4.3, 34.5, .02), (5.4, 32.6, .02)]), ("vòng", "B", "ray sàn", [(3.6, 34.1, .03), (4.6, 32.6, .03)]), ("A", "B", "ray thùng", [(9.8, 32.35, .75), (7.6, 32.35, .75)]), ("A", "B", "LED mép sàn", [(11.6, 31.07, .2), (4, 31.07, .2)]), ("B", "C", "băng chuyền", [(5.2, 31.8, .76), (1.9, 31.8, .76)]), ("B", "C", "LED mép sàn", [(4, 31.07, .2), (-1.95, 31.07, .2)]), ("C", "D", "băng chuyền", [(1.9, 31.8, .76), (-3, 31.8, .76)]), ("C", "D", "băng chuyền", [(-3, 31.8, .76), (-3, 34.1, .76)]), ("C", "D", "máng cáp", [(2.6, 32.52, 1.0), (-2.3, 32.52, 1.0)]), ("D", "trạm", "máng kín", [(-3.6, 34.3, -.4), (-7.2, 34.3, -.4)]), ("D", "trạm", "ray dốc", [(-4, 33.7, .1), (-7.2, 33.7, .1)]),
         ("D", "E", "ống", [(-3.65, 36.0, .3), (-3.65, 38.4, .3)]), ("D", "E", "LED mép tây", [(-3.93, 31.1, .2), (-3.93, 41, .2)]), ("E", "F", "ống", [(-1.9, 40.92, 1.95), (-.4, 40.92, 1.95)]), ("E", "F", "LED mép sàn", [(-4, 40.93, .2), (-1, 40.93, .2)]), ("F", "G", "máng cáp", [(2.6, 40.88, 2.05), (4.2, 40.88, 2.05)]), ("F", "G", "LED mép sàn", [(-1, 40.93, .2), (3.4, 40.93, .2)]), ("G", "H", "máng cáp", [(6.6, 40.9, 1.75), (8.6, 40.9, 1.75)]), ("G", "H", "LED mép sàn", [(3.4, 40.93, .2), (11.7, 40.93, .2)])]
    return c, n

def kiem(ten, c, n):
    """In số đo, dừng nếu phạm chỗ trống."""
    canh = {"nam": [], "bac": [], "tay": []}; xau = []
    for m, k in c.items():
        x0, x1, y0, y1 = (f(v) for f, v in zip((min, max, min, max), zip(*k.nen))); sau = max(v[3] for v in k.nen) if y0 < 33 else 99
        for a, b, p, q in k.nen:
            xa = lambda x, y, r: np.hypot(max(a - x, x - b, 0), max(p - y, y - q, 0)) < r
            if (a < CUA[1] and b > CUA[0] and p < CUA[3] and q > CUA[2]) or xa(*VONG) or any(xa(*v, 1.2) for v in PHE): xau.append((m, round(a, 2), round(p, 2)))
            if a >= 0 and (32.62 < q < 36 or 36 < p < 38.98): xau.append((m, "quá sâu", round(a, 2), round(p, 2), round(q, 2)))
        if y0 < 32: canh["nam"].append((max(x0, -4), min(x1, 12)))
        if y1 > 40: canh["bac"].append((max(x0, -4), min(x1, 12)))
        if x0 < -3.5: canh["tay"].append((max(y0, 31), min(y1, 41)))
        h = np.array(k.bac); assert ((h >= 1) & (h <= 1.85)).any() and (h < .6).sum() >= 3, (m, "thiếu bậc cao")
    assert not xau, xau; assert any(2.5 <= max(k.bac) <= 3.5 for k in c.values())
    dem = {}; [dem.setdefault((a, b), []).append(t) for a, b, t, _ in n]; thieu = [k for k, v in dem.items() if len(v) < 2 and "trạm" not in k]; assert not thieu, thieu
    # bề rộng đo theo bệ chung (hộp đầu tiên của cụm), cụm 05 theo bảng kịch bản là 2,9 u
    rong = {m: round(float(max(k.nen[0][1] - k.nen[0][0], k.nen[0][3] - k.nen[0][2])), 1) for m, k in c.items()}; assert all(2.9 <= v <= 6 for v in rong.values()), rong; print("  bề rộng cụm (u)", rong)
    def hop_(ds): r, e = 0, -9; return sum((max(0, b - max(a, e)), e := max(e, b))[0] for a, b in sorted(ds))
    d = {k: round(hop_(v), 1) for k, v in canh.items()}; d = {k: float(v) for k, v in d.items()}; t = sum(d.values()); print(ten, "| cụm", len(c), "| mép lấp", d, "| tổng", round(t, 1), "u trên 52 u =", f"{t / 52:.0%} | trừ mép đông để ngỏ: {t / 42:.0%} | cặp nối", len(dem), "| đường nối", len(n)); return t / 52

def phu():
    """Phần cố định: sàn bến, vạch sàn, vòng đáp, hai khoang trạm, hai trụ cửa khí."""
    f = Cum("Sàn bến", 74); f.hop(-4, 12, 31, 41, -.6, 0); o = Cum("Vạch sàn", 92); vong = Cum("01 Vòng đáp", 0); g = np.linspace(0, 2 * np.pi, 33)
    for x in range(-2, 12, 2): o.hop(x - .012, x + .012, 31, 41, 0, .004)
    for y in range(33, 41, 2): o.hop(-4, 12, y - .012, y + .012, 0, .004)
    for r0, r1 in ((1.9, 2.0), (1.45, 1.5)): [vong.m.append((np.array([(3 + r * np.cos(a), 36 + r * np.sin(a), -1.98) for r, a in ((r0, g[i]), (r1, g[i]), (r1, g[i + 1]), (r0, g[i + 1]))]), CAM)) for i in range(0, 32) if r0 > 1.6 or i % 2]
    tram = []      # trạm đúng cỡ: mỗi khoang 6 x 6 u, thấp dần về phía hành lang
    for i, (x1, y0) in enumerate(((-7.05, 32.6), (-7.05, 39.2)), 1): tr = Cum(f"Vỏ trạm DEC-006 khoang {i}", 100); tr.hop(x1 - 6, x1, y0, y0 + 6, -1.5, 2.9, .95); tr.hop(x1 - 6, x1 - 1.2, y0 + .8, y0 + 5.2, 2.9, 4.4, 1.05); tr.hop(x1 - 6, x1 + .04, y0 - .04, y0 + 6.04, 1.9, 2.15, .6); [tr.hop(x1 - 1.0 - i_ * 1.5, x1 - .3 - i_ * 1.5, y0 - .06, y0, .4, 1.3, 1.9) for i_ in range(4)]; tram.append(tr)
    assert all(h - 2 <= 1.4 * (-6 - x) + 1e-6 for x, h in ((-7.05, 2.9), (-8.25, 4.4)))
    cu = Cum("Cửa khí", 118); cu.hop(.0, .8, 34.03, 37.97, 1.95, 2.0, .9)      # trụ và bậu cửa đứng ở mặt bay, cao hơn sàn bến 2 u, đo theo khung va chạm trong file cảnh
    for y in (33.65, 38.35): cu.hop(.02, .78, y - .38, y + .38, 2.0, 3.1); cu.hop(-.02, .82, y - .42, y + .42, 2.75, 3.1, 1.2)
    for y in (41.5, 30.5): neo = Cum("Cọc neo có sẵn (mẫu)", 118); neo.hop(9.9, 12.1, y - .45, y + .45, 2, 2.35); [neo.ong((x, y, 2.35), (x, y, 2.95), .3, 1.1) for x in (10.4, 11.6)]; cu.m += neo.m
    return f, o, vong, tram, cu
def noi_(loai, p, q):
    """Khối của một đường nối."""
    k = Cum(loai, 0); k.noi = True; k.ong(p, q, {"băng chuyền": .1, "máng kín": .28}.get(loai, .045 if "LED" in loai else .065)); return k

def ve(ten, c, n, tieu_de):
    pt = kiem(ten, c, n); t = To(); f, o, vong, tram, cu = phu(); noi = [noi_(loai, *pq) for _, _, loai, pq in n]
    for k in (f, o, *tram, cu, *c.values(), vong, *noi):
        for P, m in k.m: t.mat(P, m, k is not o, .02 if k is o or k is vong or k in noi else 0)
    im = Image.fromarray(t.a).resize((W, H), Image.BOX); im.save(D / f"_{ten}.png"); d = ImageDraw.Draw(im); F = lambda s: ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", s); e = lambda x, y, h=0.: tuple(v / S for v in sx(x, y, h))
    for x, y in PHE: a, b = e(x, y); d.ellipse((a - 1.2 * U, b - 1.2 * U * R, a + 1.2 * U, b + 1.2 * U * R), outline=(150, 150, 150)); d.rectangle((a - 26, b - 20, a + 26, b + 12), fill=(236, 236, 236), outline=(60, 60, 60))
    a, b = e(12, 36); d.ellipse((a - 1.8 * U, b - 1.8 * U * R, a + 1.8 * U, b + 1.8 * U * R), outline=(150, 150, 150)); l = Image.new("RGBA", im.size); q = ImageDraw.Draw(l); q.polygon([e(*v) for v in ((-6, 0), (0, 0), (0, 80), (-6, 80))], fill=(255, 255, 255, 14)); im = Image.alpha_composite(im.convert("RGBA"), l); d = ImageDraw.Draw(im)
    a, b = e(CX, CZ); d.ellipse((a - .4 * U, b - .4 * U * R, a + .4 * U, b + .4 * U * R), outline=(255, 255, 255), width=3); v = Image.open(D / "mon/viet.png").convert("RGBA"); v = v.resize((round(v.width * U / v.height), round(U)), Image.LANCZOS); im.alpha_composite(v, (round(a - v.width / 2), round(b - v.height * .96 - 5)))
    def nhan(x, y, s, co=22, nen=(20, 20, 24, 225)): w = d.textlength(s, font=F(co)); x = min(max(x, 10 + w / 2), W - 16 - w / 2); y = min(max(y, 14), H - 34); d.rounded_rectangle((x - w / 2 - 9, y - 4, x + w / 2 + 9, y + co + 9), 6, fill=nen); d.text((x, y), s, font=F(co), fill=(255, 255, 255), anchor="ma")
    for k in c.values(): ne = [v for v in k.nen]; x = (min(v[0] for v in ne) + max(v[1] for v in ne)) / 2; y = (min(v[2] for v in ne) + max(v[3] for v in ne)) / 2; nam = y < 34; a, b = e(x, y, max(k.bac) - 2 if not nam else -2.2); nhan(a + (50 if nam else 0), b + (44 if nam else -40), k.ten)
    nhan(*e(3, 36, -2), "Vòng đáp", 20); nhan(*e(-7.6, 33.5, .3), "Trạm, khoang 6 x 6 u", 20); nhan(*e(.4, 38.35, 1.2), "Cửa khí", 18)
    for i, (s_, co) in enumerate(((tieu_de, 24), (f"Lấp {pt:.0%} chu vi 52 u, mép đông để ngỏ", 19), ("Cam: đường nối thật giữa các cụm", 19), ("Vòng mảnh: chỗ để trống. Dải sáng mờ: hành lang", 19))): d.text((W - 20, 948 + i * 30 + (i > 0) * 4), s_, font=F(co), fill="white" if not i else (205, 205, 210), anchor="ra")
    im.convert("RGB").save(D / f"{ten}.png")
if __name__ == "__main__":
    for ten, f, td in (("khoi-ben-1", pa1, "Phương án 1: dây chuyền mép bắc"), ("khoi-ben-2", pa2, "Phương án 2: dây chuyền mép nam")):
        if len(sys.argv) < 2 or sys.argv[1] in ten: ve(ten, *f(), td)
