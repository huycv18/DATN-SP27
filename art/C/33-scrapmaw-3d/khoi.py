"""Khối thô Scrapmaw hai pha (GD-163): số đo để dựng 3D và khung cho bảng bốn góc.
python -B -X utf8 khoi.py [thư mục ra]   -> so-do-pha-1.json, so-do-pha-2.json (cạnh script), khoi-<góc>.png, khoi2-<góc>.png (thư mục ra)
Trục: X sang phải màn, Y lên, Z ra xa camera. Gốc ở tâm trụ lõi trên sàn, đơn vị u.
Đổi sang tọa độ game: x = 48 + (X + Z) / căn 2, z = 6 + (Z - X) / căn 2. Pha 2: gốc dưới ngực trên sàn, miệng nhìn về -Z."""
import sys, json, pathlib
import numpy as np
from PIL import Image
D = pathlib.Path(__file__).resolve().parent
PX, TAM_THO = 170, True      # TAM_THO: vẽ đĩa thay tấm neo
DA, DA_TOI, VO, RI, HONG, HONG_TOI, RANG, DOM, KIM, HO, CAP, KHOANG, PHA_LE, GAN, VO_TRONG = [np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], float) for h in
    ("7A6885", "4A3E57", "AA927A", "B06A3A", "C77B7F", "4E2632", "EADCC0", "8E3440", "5C5560", "F0A92E", "8A7A6C", "3A2F45", "B4C5DA", "B9706C", "6E5E60")]

# ---- Số đo. Mỗi mốc: X, Y, Z, bán kính ----
THAN = [(-1.0, .3, -.5, .06), (-1.3, .34, .3, .2), (-.85, .42, 1.1, .34), (.2, .52, 1.42, .46), (1.2, .6, .8, .54), (1.42, .66, -.2, .58), (.82, .7, -1.16, .58), (-.2, .82, -1.38, .6), (-1.12, 1.1, -.88, .66), (-1.42, 1.56, .1, .72), (-1.0, 2.12, 1.02, .78), (.05, 2.7, 1.3, .83), (.38, 3.08, .62, .85), (.12, 3.18, -.12, .85), (0, 3.2, -.72, .86)]
DAU = dict(tam=(0, 3.24, -.74), huong=(0, .5, -1), r=1.)          # tâm miệng, hướng miệng nhìn, bán kính vành
TRU = dict(r=.74, vong=.87, cao=2.45, bac=[(1.2, .35), (.9, .65)])      # theo hình CORE_phong_p1. bac: bán kính và độ cao mặt trên của hai bậc đế
NEO = {"NEO-N": (-4.24, .8, 4.24), "NEO-E": (5.66, .8, 5.66), "NEO-S": (4.24, .8, -4.24)}
GOC_XT = {"NEO-N": (-1.3, 2.0, .85), "NEO-E": (.6, 2.4, 1.3), "NEO-S": (1.3, .68, -.7)}     # chỗ xúc tu mọc khỏi thân
R_THAN_XT = {"NEO-N": .76, "NEO-E": .82, "NEO-S": .58}      # bán kính thân ở chỗ mọc
R_XT = [(.75, .5), (1.05, .43), (1.5, .38), (3, .32), (99, .22)]      # cách chỗ mọc (u), bán kính. Trước 0,75 thì loe dần cho bằng da thân (R_THAN_XT), 99 là tới neo
NGAN_XT = [.68, .9, 1.9, 3.6]      # nếp ở gốc và dọc xúc tu, mỗi nếp chỉ ôm nửa vòng, đừng cho chạy kín vòng kẻo thành ống ruột gà
NGAN = [.33, .405, .48, .56, .64, .715, .79, .86, .925]      # ngấn chạy trọn vòng thân, sâu .035
NEP = dict(cach=.3, sau=.055)      # nếp ở phía trong khúc uốn (sát trụ), mờ hết khi ra mặt ngoài
HONG_SAU = dict(sau=1.15, dau=.8, cuoi=.14, goLoi=(.68, .22, .06))      # họng phễu, tính theo bán kính miệng. goLoi: gờ lợi làm chân răng nhỏ, cách tâm, lùi, nửa bề dày
# Răng (Lead 2026-12-29: phải sắc). Mọi số tính theo bán kính miệng. Mỗi nanh rộng nhất ở lợi rồi thon thẳng tới một điểm, không phình giữa, nằm gần theo mặt miệng.
NANH = dict(to=[(2, .7), (31, .54), (60, .6), (91, .72), (122, .52), (150, .58), (180, .7), (210, .55), (238, .57), (268, .74), (299, .54), (330, .6)],      # góc quanh miệng (độ), dài
            chan=.97, rong=.4, day=0, troi=(.16, .24), nhoRa=.08, cup=-.34, moc=.1,      # chân ở đâu trên vành, bề ngang gốc chia dài, troi: chân chôn trong lợi, tới phần này của chiều dài thì trồi ra trước chừng này, lưng nanh nhô ra trước, mũi chìm vào họng, mũi ngoặt sang bên
            nho=dict(chan=.72, dai=.52, rong=.2, lui=.12, dan=(.62, 1.3)), dan=(.8, 1.18))      # vòng trong mảnh như kim, mỗi cây đứng giữa khe hai nanh ngoài. dan: màu ở chân và ở mũi
# Mảnh vỏ: chỗ trên thân (0 đuôi, 1 miệng), góc quanh ống (0 là đỉnh, dương ra ngoài trụ), nửa dài (u), nửa góc (độ)
VO_THAN = [(.53, 35, .5, 45), (.915, -8, .48, 58), (.80, 25, .42, 40)]
DOM_THAN = [(.28, 80), (.36, 70), (.42, 95), (.485, 100), (.565, 80), (.60, 50), (.64, 100), (.69, 70), (.745, 50), (.86, 85), (.895, -80), (.955, 80), (.955, -82)]

# ---- Pha 2: dáng bay nghỉ, ba càng như bộ đang chạy trong game (phải một, trái hai) ----
THAN2 = [(-1.0, 3.7, 1.95, .05), (-1.1, 3.15, 2.2, .22), (-.85, 2.45, 2.2, .44), (-.4, 1.88, 1.6, .67), (-.05, 1.62, .7, .9), (0, 1.7, -.2, 1.08), (0, 2.2, -.78, 1.04), (0, 2.8, -1.1, .95), (0, 3.1, -1.4, .9)]
DAU2 = dict(tam=(0, 3.1, -1.4), huong=(0, .85, -1), r=.9)      # 0,9 nhân 1,2 bằng đúng miệng pha 1 trong game (1,08 u)
CANG2 = {"C1": [(.55, 1.95, -.4, .34), (1.35, 2.3, -.5, .3), (1.95, 1.95, -.75, .27), (2.12, 1.45, -.95, .25), (2.0, .75, -2.05, .02)], "C2": [(-.5, 1.6, -.6, .34), (-1.0, 1.65, -1.05, .3), (-1.32, 1.25, -1.4, .27), (-1.4, .85, -1.55, .25), (-1.25, .1, -2.6, .02)], "C3": [(-.55, 1.7, .25, .34), (-1.4, 1.95, .2, .3), (-1.98, 1.5, .02, .27), (-2.12, 1.05, -.12, .25), (-2.3, .3, -1.15, .02)]}      # vai, khuỷu, cẳng, cổ có vòng kim loại, đầu móng
VO2 = [(.79, 134, .72, 43), (.79, -134, .72, 43), (.86, 62, .3, 24)]      # hai cánh vỏ ngực, tấm vai. Góc dương là bên trái màn
DOM2 = [(.35, 80), (.35, -80), (.47, 55), (.47, -60), (.58, 90), (.60, -85), (.68, 60)]
GAI2 = [(.27, .2), (.34, .28), (.41, .36), (.48, .44), (.55, .52), (.62, .58), (.69, .6)]      # chỗ trên sống lưng, dài
CUT2 = [(.42, 62), (.55, -52), (.63, 40)]      # ba gốc xúc tu đứt
PHONG2 = 1.2      # nhân mọi số đo pha 2 khi đặt vào game, bằng pha 1, ra cỡ GD-167
# Dáng mở ngực: thân ngửa ra sau để camera 45 độ nhìn thẳng vào lõi. Cùng số mốc với THAN2, trộn từng mốc là ra chuyển động.
THAN2_MO = [(-1.9, 2.3, 2.2, .05), (-1.75, 1.7, 2.45, .22), (-1.3, 1.15, 2.4, .44), (-.6, .88, 1.75, .67), (-.05, 1.0, .85, .9), (0, 1.55, .15, 1.08), (0, 2.35, .28, 1.04), (0, 3.1, .55, .95), (0, 3.6, .45, .9)]
DAU2_MO = dict(tam=(0, 3.6, .45), huong=(0, 1, -.62), r=.9)
CANG2_MO = {"C1": [(.6, 2.0, .1, .34), (1.4, 2.5, .2, .3), (2.05, 2.45, -.1, .27), (2.35, 2.1, -.35, .25), (2.55, 1.3, -1.45, .02)], "C2": [(-.55, 1.35, -.2, .34), (-1.15, 1.35, -.7, .3), (-1.55, .95, -.95, .27), (-1.62, .55, -1.1, .25), (-1.5, -.1, -2.15, .02)], "C3": [(-.6, 1.9, .3, .34), (-1.5, 2.3, .35, .3), (-2.15, 2.0, .2, .27), (-2.35, 1.6, .05, .25), (-2.55, .8, -1.0, .02)]}
NGUC = dict(cho=.76, r=.76, sau=.68, vo=64, loi=(.33, .6), loiLui=.1, gan=6)      # khoang ngực: chỗ trên thân, bán kính, sâu. vo: độ cánh vỏ bật quanh mép ngoài. loi: nửa ngang, nửa cao của pha lê, loiLui: tâm nó lùi sau mặt da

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
    """Đám điểm trên mặt khối. Giữ số gọn và dựng từng khúc để đỉnh RAM dưới 1 GB (GDM, 2026-12-29)."""
    def __init__(s): s.p, s.n, s.c = [], [], []
    def them(s, p, n, c): s.p.append(p.reshape(-1, 3).astype("f4")); s.n.append(n.reshape(-1, 3).astype("f2")); s.c.append(np.broadcast_to(c, p.shape).reshape(-1, 3).astype("f2"))
    def ong(s, m, mau, to=None, day=.006, bit=True, ben=False, thung=None):
        _, dai = cong(m, 9); q, dai = cong(m, max(8, int(dai * 2.6 / day))); r = np.maximum(q[:, 3], .004); t = dv(np.gradient(q[:, :3], axis=0)); g = np.linspace(-np.pi, np.pi, int(2 * np.pi * r.max() / day) + 8, endpoint=False)
        len_ = np.array([0, 1., 0]) - t * t[:, 1:2]; doc = np.abs(t[:, 1]) > .97; len_[doc] = np.array([0, 0, -1.]) - t[doc] * -t[doc, 2:3]; len_ = np.cross([1., 0, 0], t) if ben else dv(len_); ngoai = np.cross(len_, t); xa = q[:, [0, 2]]; dau = np.sign((ngoai[:, [0, 2]] * xa).sum(1)); dau[dau == 0] = 1; dau = dau * 0 + 1 if ben else dau; ngoai = ngoai * dau[:, None]
        u = np.linspace(0, 1, len(q)); s.rTo = r.max(); vong = lambda i: len_[i, None] * np.cos(g)[None, :, None] + ngoai[i, None] * np.sin(g)[None, :, None]
        for i in range(0, len(q), 256):
            k = slice(i, i + 256); n = vong(k); p = q[k, None, :3] + n * r[k, None, None]; c = np.broadcast_to(mau, p.shape).copy()
            if to: to(c, u[k], g, dai, r[k], p, n)
            if thung is not None: co = np.linalg.norm(p - thung[0], axis=-1) > thung[1]; p, n, c = p[co], n[co], c[co]
            s.them(p, n, c)
        if bit:
            for i, h in ((0, -1), (-1, 1))[:1 if bit == "duoi" else 2]:
                k = np.linspace(0, 1, int(r[i] / day) + 2)[None, :, None]; ph = vong([i])[0][:, None]; s.them(q[i, :3] + ph * k * r[i], np.broadcast_to(t[i] * h, (len(g), k.shape[1], 3)), mau * .8)
        return q, t, dai
    def dia(s, tam, r0, r1, n, mau, day=.006):
        n = dv(np.array(n, float)); a = dv(np.cross(n, [0, 1., .01])); b = np.cross(n, a); g = np.linspace(0, 2 * np.pi, int(6.3 * r1 / day), endpoint=False)[:, None, None]; k = np.linspace(r0, r1, int((r1 - r0) / day) + 2)[None, :, None]
        p = np.array(tam) + (a * np.cos(g) + b * np.sin(g)) * k; s.them(p, np.broadcast_to(n, p.shape), mau)
    def tru(s, r, y0, y1, mau, day=.006, to=None):
        g = np.linspace(0, 2 * np.pi, int(6.3 * r / day), endpoint=False)[None, :]; y = np.linspace(y0, y1, int((y1 - y0) / day) + 2)[:, None]; n = np.stack(np.broadcast_arrays(np.cos(g), 0 * y, np.sin(g)), -1); p = n * r; p[..., 1] = y; c = np.broadcast_to(mau, p.shape).copy()
        if to is not None: c[to(np.broadcast_to(g, p.shape[:2]), np.broadcast_to(y, p.shape[:2]))] = KIM
        s.them(p, n, c); s.dia((0, y1, 0), 0, r, (0, 1, 0), KIM)

def xep(c, s, G, p, n, ngan, nep, nua=False):
    """Ngấn quanh thân và nếp phía trong khúc uốn. Vỏ kim loại phủ lên trên nên không bị xếp."""
    da = np.abs(c - DA).sum(-1) < 1; k = np.zeros(s.shape); w = np.clip(-np.sin(G), 0, 1) ** .7
    for i, v in enumerate(ngan): k = np.maximum(k, np.exp(-((s - v - .03 * np.sin(G * 3)) / .035) ** 2) * .035 * (np.clip(.6 + 1.2 * np.sin(G + i * 2.3), 0, 1) if nua else 1))
    if nep: q = np.abs((s / nep["cach"] + .12 * np.sin(G * 2)) % 1 - .5) * 2; k = np.maximum(k, np.exp(-((1 - q) / .16) ** 2) * nep["sau"] * w)
    k = k * da; p -= n * k[..., None]; c[(k > .022) & da] = DA_TOI

def to_than(c, u, g, dai, r, p, n, vo=VO_THAN, dom=DOM_THAN):
    G, U = np.meshgrid(g, u); R = r[:, None]
    for v, a, l, w in vo:
        du, dg = np.abs(U - v) * dai / l, np.abs((np.degrees(G) - a + 180) % 360 - 180) / w; o = (np.maximum(du, dg) + .25 * np.minimum(du, dg)) < 1.08; c[o] = VO; p[o] += n[o] * .05; c[o & (np.maximum(du, dg) > .93)] = VO * .6
    if vo is VO_THAN: xep(c, U * dai, G, p, n, [v * dai for v in NGAN], NEP)
    for v, a in dom:
        kc = np.hypot((U - v) * dai, np.radians((np.degrees(G) - a + 180) % 360 - 180) * R); c[kc < .11] = DOM; c[(kc >= .11) & (kc < .14)] = DA_TOI

def mieng(m, tam, h, r):
    h = dv(h); o1 = dv(np.cross([0, 1., 0], h)); o2 = np.cross(h, o1)
    vong = lambda R, tien, g: tam + h * tien + (o1 * np.cos(g) + o2 * np.sin(g)) * R
    m.ong([(*vong(r * .92, .06, g), .17) for g in np.linspace(0, 2 * np.pi, 25)], HONG, bit=False)
    H = HONG_SAU; g = np.linspace(0, 2 * np.pi, 1000, endpoint=False)[None, :, None]; k = np.linspace(0, 1, 300)[:, None, None]; R = r * (H["dau"] + .06 + (H["cuoi"] - H["dau"] - .06) * k ** .7); ra = o1 * np.cos(g) + o2 * np.sin(g)
    c = HONG * .8 * (1 - k ** .35) + HONG_TOI * k ** .35 * (1 - .6 * k); c = c * np.where(np.abs((k * 7 + .15 * np.sin(g * 5)) % 1 - .5) < .08, .6, 1.); m.them(tam + h * (.1 - k * H["sau"] * r) + ra * R, np.broadcast_to(-ra * .8 + h * .6, (300, 1000, 3)), np.broadcast_to(c, (300, 1000, 3)))
    m.dia(tam + h * (.12 - H["sau"] * r), 0, r * .2, h, HONG_TOI * .4)
    R, lui, b = H["goLoi"]; m.ong([(*vong(r * R, .1 - lui, g), b) for g in np.linspace(0, 2 * np.pi, 25)], HONG * .7, bit=False)
    V = NANH; S = V["nho"]
    def nanh(g, chan, dai, rong, lui, nho, cup, moc, mau, tr):      # đường giữa cong nhẹ, bán kính giảm thẳng tới 0
        q = [(*vong(r * (chan - dai * u), r * (tr * np.sin(np.pi / 2 * min(1, u / V["troi"][0])) + nho * np.sin(np.pi * u) + cup * u ** 2 - lui), g + moc * u ** 2 / max(chan - dai * u, .2)), max(r * dai * rong / 2 * (1 - u), .003)) for u in np.linspace(0, 1, 13)]
        m.ong(q, RANG, lambda c, u, *_: c.__imul__(np.interp(u, (0, 1), mau)[:, None, None]), day=.006, bit=False)
    for a, dai in V["to"]: nanh(np.radians(a), V["chan"], dai, V["rong"], V["day"], V["nhoRa"], V["cup"], V["moc"], V["dan"], V["troi"][1])
    goc = [a for a, _ in V["to"]]
    for a, b in zip(goc, goc[1:] + [goc[0] + 360]): nanh(np.radians((a + b) / 2 + 4), S["chan"], S["dai"], S["rong"], S["lui"], .06, .02, .05, S["dan"], 0)

def dung(xoay=0., nga=0., xt=1.35):
    m = May(); th = [list(t) for t in THAN]; h = np.array(DAU["huong"], float)
    a = np.radians(xoay); tam = np.array(DAU["tam"], float)
    if xoay:      # quay cổ quanh trục đứng qua giữa cổ
        goc = np.array([.05, 0, .3]); q = lambda v: np.array([v[0] * np.cos(a) - v[2] * np.sin(a), v[1], v[0] * np.sin(a) + v[2] * np.cos(a)])
        h = q(h); tam = q(tam - goc) + goc
        for i, k in ((-2, .8), (-1, 1.)): th[i][:3] = np.array(th[i][:3]) * (1 - k) + (q(np.array(th[i][:3]) - goc) + goc) * k
    h = dv(h); th[-1][:3], th[-2][:3] = tam - h * .12, tam - h * .7; m.ong(th, DA, to_than, bit="duoi"); mieng(m, tam, h, DAU["r"])
    # cáp và hộp trên gáy
    m.ong([(-.75, 2.9, 1.5, .06), (-.6, 3.6, 1.1, .06), (-.3, 4.02, .6, .06), (0, 4.08, .35, .06)], CAP); m.ong([(0, 4.08, .35, .06), (.35, 4.0, .55, .06), (.72, 3.6, .85, .06), (.75, 2.8, 1.2, .06)], CAP)
    m.ong([(-.4, 3.55, .15, .05), (-.82, 3.15, 0, .05), (-.9, 2.65, -.2, .05), (-.74, 2.3, -.35, .05)], CAP); m.ong([(-.17, 4.08, .35, .16), (.2, 4.08, .35, .16)], VO)
    # trụ lõi
    t = TRU; m.tru(t["r"], .6, t["cao"], HO, to=lambda g, y: np.abs((g * 6 / (2 * np.pi)) % 1 - .5) * t["r"] * 1.05 < .06); [m.tru(R, 0, y, KIM) for R, y in t["bac"]]; [m.tru(t["vong"], y - .13, y, KIM) for y in (1.62, t["cao"])]
    # ba xúc tu, cắt ngắn trong bảng góc
    for k, g0 in GOC_XT.items():
        g0, n0 = np.array(g0), np.array(NEO[k]); v = n0 - g0; L = np.linalg.norm(v); f = min(1, xt / L); r0 = R_THAN_XT[k]; het = min(xt, L); q = [(-.05, r0 * .9), (.2, r0 * .96), (.45, (r0 + .5) / 2)] + [(s, r) for s, r in R_XT if s < het]; q.append((het, np.interp(het, *zip(*[(min(a, L), b) for a, b in R_XT]))))
        cu = lambda c, u, g, dai, r, p, n: xep(c, np.meshgrid(g, u)[1] * dai - .05, np.meshgrid(g, u)[0], p, n, NGAN_XT, None, True); m.ong([(*(g0 + v / L * s), r) for s, r in q], DA, cu, day=.007)
        if f == 1 and TAM_THO: m.dia(n0 - v / L * .02, 0, .62, -v / L, VO); m.dia(n0 - v / L * .06, .2, .42, -v / L, np.array([190., 215, 245]))
    return m

def nhon(a, b, c, r):
    """Đường cong từ gốc a, kéo về phía b, tới mũi c, bán kính giảm thẳng từ r về 0. Dùng cho móng và gai."""
    return [(*(a * (1 - u) ** 2 + b * 2 * u * (1 - u) + c * u * u), max(r * (1 - u), .003)) for u in np.linspace(0, 1, 9)]
def sang_mui(c, u, *_): c *= np.interp(u, (0, 1), NANH["dan"])[:, None, None]

def dung2(mo=False):
    m = May(); than, dau, cang = (THAN2_MO, DAU2_MO, CANG2_MO) if mo else (THAN2, DAU2, CANG2); than = [list(v) for v in than]; h_ = dv(np.array(dau['huong'], float)); than[-1][:3] = np.array(dau['tam']) - h_ * .12; q, dai = cong(than, 2401); tt = dv(np.gradient(q[:, :3], axis=0))
    def cho(u, g, r=None):      # điểm và pháp tuyến trên da, góc 0 là sống lưng
        i = int(u * (len(q) - 1)); t = tt[i]; l = np.cross([1., 0, 0], t); n = l * np.cos(np.radians(g)) + np.cross(l, t) * np.sin(np.radians(g)); return q[i, :3] + n * (q[i, 3] if r is None else r), n, t
    tam, na, ta = cho(NGUC["cho"], 180); R = NGUC["r"]; ngang = np.array([1., 0, 0])
    m.ong(than, DA, lambda *a: to_than(*a, vo=VO2[2:] if mo else VO2, dom=DOM2), ben=True, bit="duoi", thung=(tam, R) if mo else None); mieng(m, np.array(dau["tam"], float), np.array(dau["huong"], float), dau["r"])
    for u, l in GAI2: p, n, t = cho(u, 0); m.ong(nhon(p - n * .08, p + n * l * .6 - t * l * .08, p + n * l * 1.1 - t * l * .55, l * .27), RANG, sang_mui, bit=False)
    for u, g in CUT2: p, n, t = cho(u, g); m.ong([(*(p - n * .1), .16), (*(p + n * .16), .15)], HONG)
    for c in cang.values():
        k = np.array(c); m.ong(c[:4], DA); a = dv(k[4, :3] - k[3, :3]); m.ong([(*(k[3, :3] - a * .14), .31), (*(k[3, :3] + a * .14), .3)], VO); g = k[3, :3] + a * .1; tay = dv(k[3, :3] - k[2, :3]); m.ong(nhon(g, g + tay * .5, k[4, :3], .25), RANG, sang_mui)
    if not mo: return m
    # khoang ngực: chỏm lõm sau mặt da, gờ mép, pha lê treo giữa sáu sợi gân
    g = np.linspace(0, 2 * np.pi, 900, endpoint=False)[None, :, None]; k = np.linspace(0, np.pi / 2, 260)[:, None, None]; ra = ngang * np.cos(g) + ta * np.sin(g); m.them(tam + ra * R * np.sin(k) - na * (.1 + NGUC["sau"] * np.cos(k)), -ra * np.sin(k) + na * np.cos(k), KHOANG)
    m.ong([(*(tam + (ngang * np.cos(a) + ta * np.sin(a)) * R - na * .12), .07) for a in np.linspace(0, 2 * np.pi, 25)], DA * .8, bit=False)
    w, h = NGUC["loi"]; o = tam - na * (NGUC["loiLui"] + .16); v = [o + ta * h, *(o + (ngang * np.cos(a) + na * np.sin(a)) * w + ta * h * .12 for a in np.arange(6) * np.pi / 3), o - ta * h]
    for i in range(6):
        for dinh in (0, 7): a, b, c = v[dinh], v[1 + i], v[1 + (i + 1) % 6]; n = dv(np.cross(b - a, c - a)); n = n if n @ ((a + b + c) / 3 - o) > 0 else -n; x, y = np.meshgrid(np.linspace(0, 1, 110), np.linspace(0, 1, 110)); x, y = x[x + y <= 1][:, None], y[(np.add(*np.meshgrid(np.linspace(0, 1, 110), np.linspace(0, 1, 110)))) <= 1][:, None]; p = a + (b - a) * x + (c - a) * y; m.them(p, np.broadcast_to(n, p.shape), PHA_LE * (1.12 if i % 2 else .94))
    for i in range(NGUC["gan"]): s = 1 if i % 2 else -1; y = (i // 2 - 1) * .3; e = tam + ngang * s * (R * .93) * np.cos(y) + ta * y * 1.5 - na * .2; f = o + ngang * s * w * .7 + ta * y * .9; m.ong([(*e, .1), (*(e * .75 + f * .25), .055), (*(e * .25 + f * .75), .05), (*f, .08)], GAN)
    # hai cánh vỏ bật ra quanh mép ngoài
    for u0, g0, l, rong in VO2[:2]:
        s = np.sign(g0); ban = np.abs(g0) - rong; tr, pt, tt_ = cho(u0, s * ban); goc = np.radians(NGUC["vo"]) * s; U = np.linspace(-l, l, 330)[:, None]; G = np.linspace(0, 1, 330)[None, :]; bo = np.maximum(np.abs(U) / l, np.abs(G - .5) * 2) + .25 * np.minimum(np.abs(U) / l, np.abs(G - .5) * 2) < 1.08
        P = np.stack([np.stack([cho(np.clip(u0 + x / dai, 0, 1), s * (ban + y * rong * 2))[0] for y in np.linspace(0, 1, 33)]) for x in np.linspace(-l, l, 33)]); lay = lambda A: np.stack([_noi(A[..., c], U[:, 0], G[0], l) for c in range(3)], -1); P = lay(P); v_ = P - tr
        P = tr + v_ * np.cos(goc) + np.cross(tt_, v_) * np.sin(goc) + tt_ * (v_ @ tt_)[..., None] * (1 - np.cos(goc)); n = dv(np.cross(np.gradient(P, axis=0), np.gradient(P, axis=1))); giua = P[165, 165]; n = n if n[165, 165] @ (giua - tam) > 0 else -n
        m.them((P + n * .035)[bo], n[bo], VO); m.them((P - n * .035)[bo], -n[bo], VO_TRONG)
    return m

def _noi(a, u, g, l):
    i = np.interp(u, np.linspace(-l, l, 33), np.arange(33)); j = np.interp(g, np.linspace(0, 1, 33), np.arange(33)); I, J = np.meshgrid(i, j, indexing="ij"); a0, b0 = np.minimum(I.astype(int), 31), np.minimum(J.astype(int), 31); x, y = I - a0, J - b0
    return a[a0, b0] * (1 - x) * (1 - y) + a[a0 + 1, b0] * x * (1 - y) + a[a0, b0 + 1] * (1 - x) * y + a[a0 + 1, b0 + 1] * x * y

def quet(m, chieu, W, H):
    """Vẽ từng phần vào bộ đệm sâu. Trả độ sâu, chỗ, pháp tuyến, màu, số thứ tự phần của từng điểm ảnh."""
    Z = np.full(H * W, 99., "f4"); P, N, C = (np.zeros((H * W, 3), "f4") for _ in range(3)); Q = np.full(H * W, -1, "i4"); tam = np.empty(H * W, "i4")
    for so, (p, n, c) in enumerate(zip(m.p, m.n, m.c)):
        x, y, z = chieu(p); i, j = np.round(x).astype("i4"), np.round(y).astype("i4"); ok = np.nonzero((i >= 0) & (i < W) & (j >= 0) & (j < H))[0]; o = ok[np.argsort(-z[ok])]; k = j[o] * W + i[o]; tam.fill(-1); tam[k] = o; k = np.nonzero(tam >= 0)[0]; o = tam[k]; g = z[o] < Z[k]; k, o = k[g], o[g]; Z[k], P[k], N[k], C[k], Q[k] = z[o], p[o], n[o], c[o], so
    for buoc in (1, W):      # lưới thưa hơn điểm ảnh: điểm hở lấy điểm gần camera hơn ở ngay cạnh
        k = np.nonzero(Z[:-buoc] < Z[buoc:] - .05)[0]; k = k[(k % W < W - 1) | (buoc > 1)]
        for a in (Z, P, N, C, Q): a[k + buoc] = a[k]
    return Z, P, N, C, Q

def chup(m, xoay, cui, w=6., h=5., giua=2.1, px=PX, xa=0.):
    """xoay: camera đi quanh trục đứng (0 trước, 90 bên phải màn, 180 sau). cui: 0 ngang, 90 từ trên xuống."""
    a, b = np.radians(xoay), np.radians(cui); W, H = int(w * px), int(h * px); q = lambda v: (v[:, 0] * np.cos(a) + v[:, 2] * np.sin(a), v[:, 1], -v[:, 0] * np.sin(a) + v[:, 2] * np.cos(a))
    def chieu(p): x, y, z = q(p - np.float32([0, 0, xa])); return W / 2 + x * px, H / 2 - (y * np.cos(b) + z * np.sin(b) - giua * np.cos(b)) * px, z * np.cos(b) - y * np.sin(b)
    zz, _, n, c, _ = quet(m, chieu, W, H); nx, ny, nz = q(n); s = -.55 * nx + .62 * (ny * np.cos(b) + nz * np.sin(b)) - .56 * (nz * np.cos(b) - ny * np.sin(b)); a_ = np.where((zz < 90)[:, None], c * np.where(s > .12, 1.05, .72)[:, None], (157, 179, 154.)).reshape(H, W, 3); zz = zz.reshape(H, W)
    e = np.zeros((H, W), bool)      # nét ở chỗ đứt độ sâu
    for ax in (0, 1): d = np.abs(np.diff(zz, axis=ax)) > .09; e[(slice(None, -1), slice(None))[::1 if ax == 0 else -1]] |= d
    for _ in range(1): e[1:] |= e[:-1]; e[:, 1:] |= e[:, :-1]
    a_[e] = (22, 24, 48); return Image.fromarray(np.clip(a_, 0, 255).astype("uint8"))

GOC = {"truoc": (0, 0), "nghieng": (90, 0), "sau": (180, 0), "tren": (0, 90)}
if __name__ == "__main__":
    ra = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else D; ra.mkdir(exist_ok=True, parents=True); m = dung()
    for t, (x, c) in GOC.items(): chup(m, x, c).save(ra / f"khoi-{t}.png")
    chup(dung(xoay=25), 0, 45).save(ra / "khoi-game.png"); chup(dung(xoay=25, xt=99), 0, 45, 15, 10, px=90).save(ra / "khoi-canh.png")
    m2 = dung2(); [chup(m2, x, c, 6.4, 6.4, 2.1, xa=.65).save(ra / f"khoi2-{t}.png") for t, (x, c) in GOC.items()]; [chup(dung2(v), -25, 45, 6.8, 6.8, 2.1, xa=.65).save(ra / f"khoi2-{t}.png") for t, v in (("game", False), ("mo", True))]
    q, dai = cong(THAN, 25); y = max(v[:, 1].max() for v in m.p)
    json.dump(dict(ghi_chu=__doc__, thanDai=round(float(dai), 2), than=THAN, dau=DAU, tru=TRU, neo=NEO, gocXucTu=GOC_XT, rThanChoMoc=R_THAN_XT, rXucTu=R_XT, nganXucTu=NGAN_XT, ngan=NGAN, nep=NEP, hong=HONG_SAU, nanh=NANH, voThan=VO_THAN, domThan=DOM_THAN), open(D / "so-do-pha-1.json", "w", encoding="utf8", newline="\n"), ensure_ascii=False, indent=1); print("thân dài", round(float(dai), 2), "cao", round(float(y), 2))
    json.dump(dict(ghi_chu=__doc__, thanDai=round(float(cong(THAN2, 9)[1]), 2), than=THAN2, dau=DAU2, cang=CANG2, voThan=VO2, domThan=DOM2, gai=GAI2, gocDut=CUT2, phong=PHONG2, thanMoNguc=THAN2_MO, dauMoNguc=DAU2_MO, cangMoNguc=CANG2_MO, nguc=NGUC, nanh=NANH), open(D / "so-do-pha-2.json", "w", encoding="utf8", newline="\n"), ensure_ascii=False, indent=1); print("pha 2 thân dài", round(float(cong(THAN2, 9)[1]), 2))
