"""Khối dẫn Cradle đã chọn (GD-207, Lead 2026-12-30): vành mỏng nghiêng, hở một đoạn, cầu nối vào tháp giữa. python -B -X utf8 khung_thap.py <thư mục ra> -> khung-t1.png, khung-t2.png
Đơn vị: bán kính vành = 1. Bề ngang vành = 18 Ember, Ember rộng 0,8 cửa khoang."""
import sys, numpy as np
from PIL import Image, ImageDraw
W, H, PX, CX, CY = 1536, 1024, 620, 768, 520; E = np.radians(28); CUA = 2 / 18 / .8; TRONG, CAO = .865, CUA * 1.36
# nghiêng (độ), trục nghiêng (độ), giữa đoạn hở và nửa bề hở (độ), số cầu
KIEU = {"t1": (15, 60, 48, 27, 6), "t2": (27, 118, 122, 30, 5)}
def chieu(p): x, y, z = np.moveaxis(np.asarray(p, float), -1, 0); return np.stack([CX + x * PX, CY - (y * np.cos(E) - z * np.sin(E)) * PX], -1), z * np.cos(E) + y * np.sin(E)      # z về phía người xem
def xoay(nghieng, truc):
    a, t = np.radians(nghieng), np.radians(truc); k = np.array([np.cos(t), 0, np.sin(t)]); K = np.array([[0, -k[2], k[1]], [k[2], 0, -k[0]], [-k[1], k[0], 0]]); return np.eye(3) + np.sin(a) * K + (1 - np.cos(a)) * K @ K
def khung(k):
    ng, tr, ho, nua, cau = KIEU[k]; M = xoay(ng, tr); mat = []; P = lambda r, a, y: M @ np.array([r * np.cos(a), y, r * np.sin(a)])
    def tam(ps, mau, vien="#1D1A3A", lech=0): q, s = chieu(np.array(ps)); mat.append((s.mean() + lech, [tuple(v) for v in q], mau, vien))
    goc = np.radians(np.linspace(ho + nua, ho + 360 - nua, 121))
    for a, b in zip(goc, goc[1:]):
        ngoai = (M @ np.array([np.cos((a + b) / 2), 0, np.sin((a + b) / 2)])); nhin = lambda n: n[2] * np.cos(E) + n[1] * np.sin(E) > 0
        tam([P(1, a, CAO / 2), P(1, b, CAO / 2), P(TRONG, b, CAO / 2), P(TRONG, a, CAO / 2)], "#A092BC", None); tam([P(1, a, CAO / 2), P(1, b, CAO / 2), P(.972, b, CAO / 2), P(.972, a, CAO / 2)], "#EC782C", None, .002)
        if nhin(ngoai): tam([P(1, a, CAO / 2), P(1, b, CAO / 2), P(1, b, -CAO / 2), P(1, a, -CAO / 2)], "#5C507A", None)
        else: tam([P(TRONG, a, CAO / 2), P(TRONG, b, CAO / 2), P(TRONG, b, -CAO / 2), P(TRONG, a, -CAO / 2)], "#4A4068", None)
    for a in (goc[0], goc[-1]): tam([P(1, a, CAO / 2), P(TRONG, a, CAO / 2), P(TRONG, a, -CAO / 2), P(1, a, -CAO / 2)], "#776A96", lech=.01)
    n = int((360 - 2 * nua) / np.degrees(CUA * 1.2))
    for i in range(n):
        a = np.radians(ho + nua + (360 - 2 * nua) * (i + .5) / n)
        if (M @ np.array([np.cos(a), 0, np.sin(a)]))[2] < .12: continue
        q = np.linspace(0, 2 * np.pi, 25)[:-1]; tam([P(1.001, a + np.cos(v) * CUA / 2, np.sin(v) * CUA / 2) for v in q], "#B9ABD0", lech=.03)
    for i in range(cau):      # cầu chia đều trong phần có vành
        a = np.radians(ho + nua + 14 + (332 - 2 * nua) * i / (cau - 1)); r = np.array([np.cos(a), 0, np.sin(a)]); t = np.array([-np.sin(a), 0, np.cos(a)]) * .036; y = np.array([0, .026, 0]); f = lambda u, s, h: M @ (r * u + t * s + y * h)
        for u in np.linspace(.12, .87, 9)[:-1]: v = u + .094; tam([f(u, -1, 1), f(v, -1, 1), f(v, 1, 1), f(u, 1, 1)], "#8C7EAA", None); s = 1 if t[2] > 0 else -1; tam([f(u, s, 1), f(v, s, 1), f(v, s, -1), f(u, s, -1)], "#54496F", None)
    ys = np.array([-.64, -.6, -.52, -.36, -.16, -.09, -.05, .05, .09, .2, .42, .6, .72, .8]); rs = np.array([.09, .1, .085, .12, .15, .15, .22, .22, .155, .145, .11, .075, .035, .004])      # tháp đứng thẳng, thuôn hai đầu, thắt ở cổ động cơ
    for (y0, r0), (y1, r1) in zip(zip(ys, rs), zip(ys[1:], rs[1:])):
        for a in np.arange(0, np.pi, np.pi / 12): v = lambda r, b, y: (r * np.cos(b), y, r * np.sin(b)); c = .7 + .3 * np.sin(a * .9 + .75); tam([v(r0, a, y0), v(r0, a + .27, y0), v(r1, a + .27, y1), v(r1, a, y1)], tuple(int(w * c) for w in ((168, 154, 196) if r0 < .2 else (214, 128, 72))), None)
    o = Image.new("RGB", (W, H), "#9DB39A"); d = ImageDraw.Draw(o)
    for _, q, m, v in sorted(mat, key=lambda x: x[0]): d.polygon(q, m, v)
    return o
if __name__ == "__main__": [khung(k).save(f"{sys.argv[1]}/khung-{k}.png") for k in KIEU]
