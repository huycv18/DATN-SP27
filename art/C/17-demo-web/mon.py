"""Các món của đợt D1 (ART-52), mỗi món một hàm trả khối, màu, khung vẽ. Cỡ và chân theo object-nen-va-map.md, dáng theo bộ Concept Art v2."""
from dung import *
# ba tông: sáng, vừa, tối. Số đo trên tranh map đã duyệt sau khi hạ sáng, không lấy điểm ảnh
NGA = ((236, 230, 220), (200, 192, 204), (142, 137, 170)); XAM = ((176, 176, 194), (134, 136, 168), (96, 98, 138)); CAM = ((228, 116, 52), (200, 92, 40), (150, 70, 52)); DA = ((86, 83, 108), (67, 65, 92), (49, 50, 77))
VO = ((150, 136, 160), (116, 104, 140), (74, 68, 108)); VO_L = ((126, 118, 146), (98, 91, 124), (64, 60, 96)); RAN = ((128, 130, 168), (78, 84, 130), (54, 60, 104)); LOI = ((70, 72, 112), (54, 56, 94), (42, 44, 78)); LAM = ((92, 196, 202), (62, 156, 168), (42, 110, 130)); TOI_ = ((44, 46, 80),) * 3
THEP = ((206, 204, 214), (158, 156, 180), (108, 108, 146)); CAM_CU = ((156, 108, 88), (126, 86, 78), (90, 66, 78)); HP = (240, 172, 84)      # HP: hổ phách của đèn xác, thay cho vàng vì vàng dành cho báo đòn
def phang(mau): return (mau,) * 3
def chu_thap(H, m, x, y, cx, cy, r=.035, w=.006): H.ve(m, np.maximum(np.minimum(np.abs(x - cx - (y - cy)), np.abs(x - cx + (y - cy))) * R, np.maximum(np.abs(x - cx), np.abs(y - cy)) - r + w), w)
def dut(H, m, s, doc, w=.006, chu_ky=.09, ho=.02): H.ve(m & (np.mod(doc, chu_ky) > ho), np.abs(s), w)
MON = {}
def mon(ten, **k):
    def gan(f): MON[ten] = (f, k); return f
    return gan

# ---------------------------------------------------------------- đá: sáu dáng, hai bộ cỡ
DANG = (dict(h=1.08, mam=3), dict(h=1.04, mam=14), dict(h=.84, mam=117, lech=(-.05, .06)), dict(h=1.1, mam=37), dict(h=.94, mam=114, lech=(.08, .06)), dict(h=1.02, mam=62))
def tong_da(H, m, r, cao, mau, pha=0.):
    """Ba tông của đá: nóc trái sáng, chân phải tối, ranh tông uốn lượn chứ không theo mặt phẳng."""
    x, y, z = (H.p[m] / r).T; s = H.sang[m] + .55 * (z * r / cao - .42) + .075 * (np.sin(x * 6 + 2 * np.sin(y * 4 + pha) + pha) + np.sin(y * 7 + 3 * z + 2 * pha) + .5 * np.sin(z * 13 + x * 9)); H.bac[m] = np.where(s > .74, 0, np.where(s > -.02, 1, 2)); H.mau[m] = np.array(mau, float)[H.bac[m]]; x = np.flatnonzero(m)[s > 1.08]; H.mau[x] = np.array(mau[0], float) * (1.2, 1.2, 1.16)      # mảng sáng ở vai trái trên, cho đá bớt phẳng
def da(i, r, chi_tiet, mau=DA):
    """Khối đặc gồ ghề, chân gần tròn lấp kín bán kính r. chi_tiet: hố, vết nứt và gạch bóng, chỉ có ở bộ to."""
    c = DANG[i]; g = np.random.default_rng(c["mam"]); H_ = c["h"] * r; lx, ly = c.get("lech", (0, 0)); song = g.normal(size=(20, 3)); song /= np.linalg.norm(song, axis=1)[:, None]; bien = g.uniform(.05, .12, 20) * g.choice([-.6, 1], 20); T0 = H_ * .3
    huong = g.normal(size=(5, 3)); huong[:, 2] = np.abs(huong[:, 2]) * .7 + .25; huong /= np.linalg.norm(huong, axis=1)[:, None]
    ho = [(v3(-.22, .28, .82) + g.normal(0, .14, 3), .17), (v3(.55, .62, .42) + g.normal(0, .1, 3), .1)] if chi_tiet else []; ho = [(q / np.linalg.norm(q), s) for q, s in ho]
    def than(p):
        q = p.copy(); t = np.clip(q[:, 2] / H_, 0, 1) ** 1.5; q[:, 0] -= lx * r * t; q[:, 1] -= ly * r * t; z = q[:, 2] - T0; u = np.stack([q[:, 0] / r, q[:, 1] / r, z / np.where(z > 0, H_ - T0, H_ * .8)], 1); m = np.linalg.norm(u, axis=1) + 1e-9; v = u / m[:, None]
        d = (np.hypot(u[:, 0], u[:, 1]) ** 2.6 + np.abs(u[:, 2]) ** 2.6) ** (1 / 2.6) - 1.0 + (bien * np.exp(10 * (v @ song.T - 1))).sum(1) * (.3 + .7 * np.clip(q[:, 2] / H_ * 2, 0, 1)) - .035; d = d * r * .72
        for a in huong: b = a * (r, r, H_ - T0); d = muot(d, (q @ a - T0 * a[2] - np.linalg.norm(b) * .9) * .9, .16 * r)
        return muot(d, -p[:, 2], .07 * r)
    # tìm tâm hố trên bề mặt
    tam = []
    for q, s in ho:
        o, t = v3(0, 0, H_ * .42), 2.5 * r
        for _ in range(80): t -= than((o + q * t)[None])[0] * .8
        tam.append((o + q * t, s * r, q))
    def canh(p):
        d = than(p)
        for o, s, q in tam: d = np.maximum(d, -(np.linalg.norm((p - o - q * s * .55), axis=1) - s))
        return [("da", "da", d)]
    def son(H):
        q = H.p / r; tong_da(H, H.la("da"), r, H_, mau, i)
        if not chi_tiet:
            a, b = np.random.default_rng(c["mam"]).uniform((-.5, .0), (.1, .6))
            for k in range(3): x, y = q[:, 0] - a - .07 * k, q @ LEN - b; u = np.clip(x * .5 + y * .85, -.05, .05); H.ve(H.p[:, 2] > 0, np.hypot(x - u * .5, y - u * .85) * r, .0055)
            return
        x, y = q[:, 0], q @ LEN; T = np.random.default_rng(c["mam"] + 1)
        if i in (1, 3, 5):      # một vết nứt gãy khúc chạy chéo
            P = np.array([(-.42, .78), (-.34, .52), (-.1, .36), (.06, .1), (.28, -.1), (.36, -.36)]) * ((1 if i != 3 else -1), 1) + T.normal(0, .035, (6, 2)); d = np.full(len(x), 9.)
            for (ax, ay), (bx, by) in zip(P, P[1:]): e = np.array((bx - ax, by - ay)); t = np.clip(((x - ax) * e[0] + (y - ay) * e[1]) / (e @ e), 0, 1); d = np.minimum(d, np.hypot(x - ax - e[0] * t, y - ay - e[1] * t))
            H.ve(d < .1, d * r, .0065 * r * np.clip(1.15 - np.abs(y - .2), .3, 1))
        for _ in range(1):      # một cụm vạch xước ngắn
            a, b = T.uniform(-.6, .6), T.uniform(-.25, .75)
            for k in range(T.integers(2, 4)): u = np.clip((x - a - .05 * k) * .5 + (y - b) * .85, -.045, .045); H.ve(H.p[:, 2] > 0, np.hypot(x - a - .05 * k - u * .5, y - b - u * .85) * r, .0045 * r)
        for k in range(6): a, b = .42 + .055 * k, -.36 + .035 * k; u = np.clip((x - a) * .5 + (y - b) * .85, -.05 - .012 * (k % 3), .05); H.ve(H.p[:, 2] > 0, np.hypot(x - a - u * .5, y - b - u * .85) * r, .0045 * r)      # gạch bóng góc phải dưới
    return canh, {"da": mau}, (-1.25 * r, 1.25 * r, -.95 * r, 2.0 * r), son
# một bộ cỡ cho mọi bán kính: game luôn thu nhỏ từ hình này, tới 4,69 u ở 108 px mỗi u vẫn không phải phóng to
for i, t in enumerate("abcdef"): mon(f"ENV-07_{t}", U=162, base=dict(r=3), dung="Đá lẻ, đá bờ, đá viền, mọi bán kính", net=.02, hat=(.03, .022), nguong=(.56, -.12))(lambda i=i: da(i, 3., True))
for i, t in ((0, "a"), (2, "b"), (3, "c")): mon(f"ENV-09_da_{t}", U=108, base=dict(r=1.5), lop=1, dung="Mảnh nền L2, L3 khu Xa", hat=(.02, .012))(lambda i=i: da(i, 1.5, False, ((118, 114, 138), (94, 91, 118), (70, 70, 98))))

# ---------------------------------------------------------------- phao, Beacon, Oxygen Cache
def phao(ngh=0, ban=False):
    """Phao đèn 12 cạnh: đế, vành cam, thân đèn trắng, nắp. ngh: độ nghiêng. ban: phao cũ của ngách 1."""
    T = xoay(ngh, v3(.55, .83, 0)) if ngh else np.eye(3); o = v3(0, 0, .02 if ngh else 0); L = lambda p, r, a, b, bo=.006: lang(p, deu(12, r, 15), a, b, o, T, bo)
    def canh(p): return [("de", "nga", L(p, .27, 0, .24)), ("vanh", "cam", L(p, .28, .24, .315)), ("den", "den", L(p, .18, .3, .72)), ("nap", "nga", L(p, .225, .7, .79))]
    def son(H):
        q = (H.p - o) @ T.T; g = np.degrees(np.arctan2(q[:, 1], q[:, 0])) - 15; c = np.abs((g + 15) % 30 - 15) * pi / 180; m = H.la("de", "vanh", "den", "nap") & (H.N @ T[2] < .5); H.ve(m, c * np.hypot(q[:, 0], q[:, 1]), .004); H.tron |= H.la("den")
        t = H.N @ T[2] > .8; chu_thap(H, H.la("nap") & t, q[:, 0], q[:, 1], .05, .1, .022, .004)
        if ban: H.ve(H.la("de", "nap"), np.abs(q[:, 0] + .1 + .06 * np.sin(q[:, 2] * 40 + q[:, 1] * 30)) + 9 * (q[:, 2] > .2) * (q[:, 2] < .7), .004); m = H.la("vanh", "de") & (np.sin(q[:, 0] * 31 + 1) + np.sin(q[:, 1] * 27) + np.sin(q[:, 2] * 45) > 1.25); H.mau[m] = np.array(XAM, float)[H.bac[m]] * .82
    return canh, {"nga": tuple(tuple(int(v * .84) for v in c) for c in NGA) if ban else NGA, "cam": CAM_CU if ban else CAM, "den": ((244, 206, 150), (232, 184, 122), (206, 150, 96)) if ban else ((255, 253, 248), (246, 244, 244), (226, 226, 236))}, (-.5, .5, -.36, .86), son
mon("ENV-16_a", U=216, base=dict(r=.27), dung="Phao Recovery Corridor", net=.016, dam=1.5)(phao)
def beacon(bat):
    """Trụ phao cao 2 u: đế vành ba đèn chân, cột thuôn có tay nắm, đầu cầu có mặt kính nhìn về phía người chơi, hai vòng sóng."""
    d = v3(0, .02, 1.6); nk = v3(-.18, .86, .3); nk /= np.linalg.norm(nk); goc = [(cos(rad(a)), sin(rad(a))) for a in (90, 205, 335)]
    def canh(p):
        q = p * v3(1, 1, 1.35); o = [("de", "nga", vanh(q, v3(0, 0, .17), Z, .40, .125)), ("chan", "xam", loe(p, v3(0, 0, .02), v3(0, 0, .26), .24, .15)), ("cot", "nga", loe(p, v3(0, 0, .2), v3(0, 0, 1.36), .115, .078)), ("co", "xam", tru(p, v3(0, 0, 1.385), Z, .105, .03)),
             ("dau", "nga", cau(p, d, .215)), ("vong", "xam", tru(p, d + nk * .165, nk, .165, .035)), ("kinh", "kinh", tru(p, d + nk * .195, nk, .135, .036, .004)), ("nam", "lam", np.minimum(np.minimum(thanh(p, v3(-.2, .1, .72), v3(-.2, .1, 1.0), .028), thanh(p, v3(-.2, .1, .72), v3(-.07, .06, .68), .028)), thanh(p, v3(-.2, .1, 1.0), v3(-.07, .06, 1.04), .028)))]
        for i, (a, b) in enumerate(goc): n = v3(a, b, -.12); n /= np.linalg.norm(n); c = v3(a, b, 0) * .42 + Z * .13; o += [(f"mang{i}", "lam", tru(p, c + n * .06, n, .118, .05)), (f"chup{i}", "xam", loe(p, c + n * .1, c + n * .25, .095, .072)), (f"den{i}", "kinh", tru(p, c + n * .245, n, .048, .012, .003))]
        for i, r_ in enumerate((.30, .365)): t = vanh(p, d, TOI, r_, .0125); o.append((f"song{i}", "bac", np.where(p @ LEN > d @ LEN + .02, t, np.hypot(t, p @ LEN - d @ LEN - .02))))
        return o + [("tai", "xam", np.minimum(tru(p, d - RA * .3, RA, .045, .075), tru(p, d + RA * .3, RA, .045, .075)))]
    def son(H):
        k = H.la("kinh"); r = np.linalg.norm((H.p - d) - ((H.p - d) @ nk)[:, None] * nk, axis=1); s = np.clip(1 - r / .135, 0, 1)[:, None]; H.tron |= H.la("kinh", "den0", "den1", "den2")
        a, b = ((96, 226, 232), (188, 250, 250)) if bat else ((78, 112, 134), (104, 140, 158)); H.mau[k] = (np.array(a) * (1 - s) + np.array(b) * s)[k]
        for i in range(3): H.mau[H.la(f"den{i}")] = (170, 246, 248) if bat else (84, 118, 138)
        for i in range(2): m = H.la(f"song{i}") & (np.abs(H.p[:, 0] - d[0]) < .05); H.mau[m] = LAM[0] if bat else XAM[1]
        g = np.arctan2(H.p[:, 1], H.p[:, 0]); dut(H, H.la("de") & (H.p[:, 2] > .1), np.hypot(H.p[:, 0], H.p[:, 1]) - .47, g * .47, .0045); m = H.la("cot"); dut(H, m, H.p[:, 0] - .045, H.p[:, 2], .004); chu_thap(H, m, H.p[:, 0], H.p[:, 2], -.02, .5, .02, .004)
        for z in (.42, 1.2): H.ve(m, np.abs(H.p[:, 2] - z), .004)
        x, y = (H.p - d) @ RA, (H.p - d) @ LEN
        for u in (-.03, .0): t = np.clip((x + .05 - u) * R + (y - .05) * R, -.03, .03); H.mau[k & (np.hypot(x + .05 - u - t * R, y - .05 - t * R) < .006)] = (232, 255, 255) if bat else (150, 176, 190)
    return canh, {"nga": NGA, "xam": XAM, "lam": LAM if bat else tuple(tuple(int(v * .8) for v in c) for c in LAM), "kinh": phang((96, 226, 232)), "bac": THEP}, (-.85, .85, -.62, 1.55), son
mon("ENV-26_a", U=216, base=dict(r=.4), dung="Recall Beacon, chưa thấy", net=.0155, dam=1.5)(lambda: beacon(False)); mon("ENV-26_on_a", U=216, base=dict(r=.4), state="on", dung="Recall Beacon, đã thấy", net=.0155, dam=1.5)(lambda: beacon(True))

def cache(dung):
    """Oxygen Cache, cùng khối với map-ngoai/cache.py: đế, thân trắng ngà, van tay quay, đồng hồ, dải đèn. dung: đã dùng, đèn tắt, van bật nghiêng."""
    BK, gd, gn = .355, rad(-27), rad(36); nd = v3(sin(gd), cos(gd), 0); e1 = v3(cos(gd), -sin(gd), 0); c, n, dai = (v3(.205, -.13, .818), (RA * cos(rad(30)) + LEN * sin(rad(30))) * (1 - .42 ** 2) ** .5 + TOI * .42, .13) if dung else (v3(0, 0, .945), Z, .2); T = he(n, RA)
    def canh(p):
        o = [("de", "de", tru(p, Z * .055, Z, .395, .055, .025)), ("than", "than", tru(p, Z * .37, Z, BK, .33, .13)), ("co", "de", tru(p, Z * .72, Z, .125, .055)), ("dh", "de", tru(p, nd * .305 + Z * .37, nd, .165, .062, .014)), ("mat", "mat", tru(p, nd * .32 + Z * .37, nd, .128, .051, .002)),
             ("van", "van", np.min([vanh(p, c, n, .185, .036), tru(p, c, n, .062, .04)] + [thanh(p, c, c + (T[0] * cos(rad(g)) + T[1] * sin(rad(g))) * .185, .023) for g in (90, 210, 330)], 0)), ("truc", "de", thanh(p, c, c - n * dai, .038))]
        return o + [("tay", "de", thanh(p, v3(.1, .02, .72), c - n * .12, .026)), ("lo", "toi", tru(p, Z * .775, Z, .078, .004, .001))] if dung else o
    def son(H):
        g = np.arctan2(H.p[:, 0], H.p[:, 1]); cung, z, t = g * BK, H.p[:, 2], H.la("than"); w = np.hypot(cung - gn * BK, z - np.clip(z, .19, .515)); kh, den = w - .062, w - .043; H.mau[t & (kh < 0)] = np.array(XAM[2]) * .8; s = np.clip(-den / .043 * 1.5, 0, 1)[:, None]; m = t & (den < 0); H.mau[m] = (70, 74, 106) if dung else (np.array((112, 184, 208)) * (1 - s) + np.array((196, 236, 248)) * s)[m]
        H.tron |= m | H.la("mat"); H.ve(t, np.abs(kh), .006); H.ve(t, np.abs(den), .003); dut(H, t & (kh > .02) & (np.abs(g) < 1.2), z - .6, cung, .004, .075, .017)
        for a0, z0 in ((.02, .52), (.045, .52), (.07, .52)): H.ve(t, np.hypot(cung - a0 - (z - z0) * .5, np.maximum(np.abs(z - z0) - .018, 0)), .0045)
        k = H.la("mat") & (H.p @ nd > .365); a, b = H.p @ e1, z - .37; r = np.hypot(a, b); d = np.degrees(np.arctan2(a, b)); H.mau[k & (np.abs(r - .092) < .017) & (np.abs(d) < 125)] = (178, 176, 196) if dung else (112, 184, 208)
        for v in (-125, -62, 0, 62, 125): l = np.clip(r, .075, .112); H.ve(k, np.hypot(a - l * sin(rad(v)), b - l * cos(rad(v))), .005)
        v = rad(-125 if dung else 105); l = np.clip(a * sin(v) + b * cos(v), -.02, .088); H.ve(k, np.hypot(a - l * sin(v), b - l * cos(v)), .0095); H.ve(k, r, .021)
    return canh, {"de": XAM, "than": NGA, "van": ((132, 184, 200), (98, 146, 170), (66, 100, 134)), "mat": ((238, 234, 226), (238, 234, 226), (205, 200, 208)), "toi": TOI_}, (-.55, .55, -.4, 1.0), son
mon("ENV-27_a", U=216, base=dict(r=.4), dung="Oxygen Cache, còn khí", net=.016, dam=1.25)(lambda: cache(False)); mon("ENV-27_used_a", U=216, base=dict(r=.4), state="used", dung="Oxygen Cache, đã dùng", net=.016, dam=1.25)(lambda: cache(True))

# ---------------------------------------------------------------- ba hazard
def cap():
    """Đầu cáp chập: đế tám cạnh, vỏ cáp toác ba múi, lõi kim loại trần."""
    mui = [(rad(a), n) for a, n in ((8, .3), (168, .1), (292, .42))]
    def canh(p):
        o = [("de", "xam", lang(p, deu(8, .35, 22), 0, .13)), ("cap", "toi", loe(p, v3(0, 0, .1), v3(0, 0, .52), .155, .145)), ("loi", "loi", tru(p, v3(0, 0, .6), Z, .074, .2, .012))]
        for i, (g, n) in enumerate(mui):      # múi vỏ mỏng, nhọn đầu, xòe ra ngoài
            u = v3(cos(g), sin(g), 0); doc = u * .24 + Z * n; doc /= np.linalg.norm(doc); ngang = v3(-sin(g), cos(g), 0); q = p.copy(); t = np.clip((p - u * .12 - Z * .46) @ doc / .34, 0, 1.2); q -= np.outer(-.07 * np.sin(t * pi), np.cross(doc, ngang)); o.append((f"mui{i}", "toi", .7 * lang(q, [(-.105, -.03), (.105, -.03), (.09, .1), (.015, .34), (-.03, .33), (-.095, .1)], -.018, .018, u * .125 + Z * .46, np.stack([ngang, doc, np.cross(ngang, doc)]), .005)))
        return o
    def son(H):
        m = H.la("de") & (H.N[:, 2] > .8); chu_thap(H, m, H.p[:, 0], H.p[:, 1], .22, .02, .022, .0045); [H.ve(m, np.hypot(H.p[:, 0] + .17 - .03 * k, H.p[:, 1] - .19) - .005, .005) for k in range(3)]; H.ve(H.la("loi"), np.abs(H.p[:, 0] + .03), .0035)
    return canh, {"xam": VO, "toi": ((116, 112, 150), (86, 84, 124), (60, 60, 98)), "loi": ((238, 242, 252), (206, 216, 238), (158, 170, 206))}, (-.5, .5, -.4, .8), son
mon("ENV-29_a", U=216, base=dict(r=.35), dung="Đầu cáp chập H02", net=.016, dam=1.5)(cap)
def ong(do):
    """Miệng ống xì dài 1,4 u, loe về hướng do (độ, 0 là +x, dương quay sang +y của map)."""
    X, Y = w2(cos(rad(do)), sin(rad(do))), w2(-sin(rad(do)), cos(rad(do))); P = lambda x, y, z: X * x + Y * y + Z * z; T = np.stack([X, Y, Z]); T = T if np.linalg.det(T) > 0 else np.stack([X, -Y, Z])
    def canh(p):
        o = [("de", "xam", lang(p, [(-.62, -.42), (-.5, -.54), (.38, -.54), (.5, -.42), (.5, .42), (.38, .54), (-.5, .54), (-.62, .42)], 0, .14, T=T)), ("ong", "than", tru(p, P(-.15, 0, .5), X, .34, .53, .02)), ("dai1", "xam", tru(p, P(-.54, 0, .5), X, .39, .075)), ("dai2", "xam", tru(p, P(.28, 0, .5), X, .39, .075)), ("loe", "nga", loe(p, P(.36, 0, .5), P(.7, 0, .5), .34, .5, .045)), ("long", "toi", tru(p, P(.42, 0, .5), X, .31, .03))]
        return o
    def son(H):
        q = H.p @ T.T; g = np.arctan2(q[:, 2] - .5, q[:, 1]); m = H.la("ong"); dut(H, m, q[:, 0] + .13, g * .34, .005); n = H.la("ong") & (H.N @ X < -.8); chu_thap(H, n, q[:, 1], q[:, 2], .08, .56, .03, .005)
        for k in range(8): a = rad(45 * k + 10); [H.ve(H.la(t), np.linalg.norm(q - (x, .39 * cos(a), .5 + .39 * sin(a)), axis=1) - .014, .006) for t, x in (("dai1", -.54), ("dai2", .28))]
        chu_thap(H, H.la("de") & (H.N[:, 2] > .8), q[:, 0], q[:, 1], -.42, -.42, .03, .005)
    return canh, {"xam": VO, "than": ((176, 168, 184), (138, 130, 158), (90, 88, 128)), "nga": ((206, 198, 200), (166, 158, 176), (112, 108, 144)), "toi": TOI_}, (-1.15, 1.15, -.9, 1.3), son
for t, g in (("x", 0), ("xz", 45), ("z", 90), ("nxz", 135), ("nx", 180), ("nxnz", 225), ("nz", 270), ("xnz", 315)): mon(f"ENV-31_{t}_a", U=216, base=dict(w=1.4, d=1.1) if g % 180 == 0 else dict(w=1.1, d=1.4) if g % 90 == 0 else dict(r=.7), dung=f"Miệng ống xì H03 thổi {g} độ", net=.016, dam=1.4)(lambda g=g: ong(g))
def manh_troi():
    """Khối xác vo tròn bán kính 1 u: tấm sàn vỡ hai lớp, vách cụt ở mép, đoạn ống cong có đai, một tấm vỏ bật nghiêng."""
    P0 = [(-.93, .1), (-.78, -.38), (-.42, -.62), (-.16, -.9), (.3, -.86), (.44, -.6), (.84, -.4), (.95, .06), (.7, .34), (.72, .6), (.3, .92), (-.08, .78), (-.36, .84), (-.62, .58)]; P1 = [(x * .8 + .02, y * .8 + .03) for x, y in P0]; ong_ = [v3(-.12, -.72, .56), v3(.2, -.5, .56), v3(.46, -.24, .54), v3(.6, .08, .5), v3(.6, .34, .42)]
    g = np.random.default_rng(8); rang = lambda P, e: [q for (a, b), (c, d) in zip(P, P[1:] + P[:1]) for q in ((a, b), (a + (c - a) * .38 + g.normal(0, e), b + (d - b) * .38 + g.normal(0, e)), (a + (c - a) * .66 + g.normal(0, e), b + (d - b) * .66 + g.normal(0, e)))]; P0, P1 = rang(P0, .03), rang(P1, .045)      # mép gãy lởm chởm
    Tt = xoay(-14, v3(.8, .6, 0)) @ xoay(20); Tv = [(v3(.02, -.78, .62), (.42, .09, .24), 12), (v3(-.6, -.42, .56), (.26, .1, .2), 44), (v3(.62, .5, .5), (.38, .1, .17), -46)]
    def canh(p):
        o = [("day", "loi", lang(p, P1, 0, .3, bo=.02)), ("loi_", "toi", lang(p, [(x * .965, y * .965) for x, y in P0], .3, .36, bo=.004)), ("san", "vo", np.minimum(lang(p, P0, .35, .44, bo=.01), lang(p, P0, .2, .31, bo=.01))), ("tam", "sang", lang(p, [(-.4, -.22), (.02, -.32), (.34, -.12), (.22, .2), (-.2, .28), (-.44, .1)], -.035, .035, v3(-.42, -.04, .62), Tt)), ("ong", "ong", np.min([thanh(p, a, b, .13) for a, b in zip(ong_, ong_[1:])], 0)), ("dai", "sang", tru(p, (ong_[2] + ong_[3]) / 2, (ong_[3] - ong_[2]) / np.linalg.norm(ong_[3] - ong_[2]), .165, .07))]
        return o + [(f"vach{i}", "vo", np.maximum(hop(p, c, n, xoay(g), .01), (p - c) @ (v3(.35, 0, 1) if i % 2 else v3(-.5, 0, 1)) - n[2] * .7)) for i, (c, n, g) in enumerate(Tv)] + [("dam", "ong", np.minimum(hop(p, v3(-.86, .3, .3), (.2, .05, .07), xoay(30)), hop(p, v3(.2, .92, .28), (.05, .16, .06), xoay(-15))))]
    def son(H):
        m = H.la("san") & (H.N[:, 2] > .8); dut(H, m, H.p[:, 0] * .86 + H.p[:, 1] * .5 - .1, H.p[:, 1] * .86 - H.p[:, 0] * .5, .006); dut(H, m, H.p[:, 1] * .86 - H.p[:, 0] * .5 - .34, H.p[:, 0], .006); q = (H.p - v3(-.42, -.04, .62)) @ Tt.T
        [H.ve(H.la("tam"), np.hypot(q[:, 0] - x, q[:, 1] - y) - .016, .006) for x, y in ((-.3, -.12), (.2, -.1), (-.14, .18))]; H.ve(H.la("tam") & (q[:, 0] > -.1), np.abs(q[:, 1] - .3 * q[:, 0] - .03 * np.sin(q[:, 0] * 30)), .005)
    return canh, {"vo": VO, "loi": LOI, "toi": TOI_, "ong": ((110, 100, 138), (86, 78, 118), (58, 54, 94)), "sang": ((168, 154, 174), (130, 118, 150), (84, 78, 118))}, (-1.15, 1.15, -.85, 1.25), son
mon("ENV-28_a", U=216, base=dict(r=1), dung="Mảnh trôi H01", net=.017, dam=1.5)(manh_troi)

# ---------------------------------------------------------------- Shatterline: hai cụm 8 x 12 u, đặt nối đuôi theo y
# mỗi tấm: x, y, rộng, dày, cao, ngả x, ngả y, xoay, độ xiên đỉnh, chỗ gãy (1, -1 là mẻ một đầu, 2 là cả mép trên lộ lõi)
CHAN = [(0, 0), (8, 0), (7.85, 6), (8, 12), (0, 12), (.15, 6)]      # hai đầu phẳng và kín 8 u để nối đuôi không lộ mạch
TAM = {"a": [(5.6, 10.6, 4.6, 1.5, 3.6, .5, .6, -30, .5, 0), (2.4, 9.6, 5.2, 1.6, 5.0, -.7, .5, -58, -.45, 1), (5.9, 7.2, 5.0, 1.6, 4.6, .8, .3, -38, .55, 0), (2.2, 5.6, 4.4, 1.5, 3.4, -.5, .2, -50, .5, 0), (5.4, 3.9, 5.4, 1.7, 5.0, .4, .6, -62, -.5, -1), (2.6, 1.7, 4.6, 1.5, 3.6, -.6, -.2, -34, .5, 2)],
       "b": [(5.4, 10.4, 5.2, 1.6, 4.4, .4, .5, -56, .3, 2), (2.2, 9.9, 4.2, 1.5, 3.2, -.5, .4, -36, -.5, 0), (5.8, 6.6, 4.4, 1.5, 3.4, .6, .3, -48, -.5, 0), (2.6, 6.2, 5.6, 1.7, 5.2, -.6, .5, -32, .5, 1), (5.6, 3.0, 5.0, 1.6, 4.2, .7, .2, -40, .5, 0), (2.2, 2.0, 4.6, 1.6, 4.0, -.4, .3, -60, -.45, -1)]}
def tam_vo(x, y, w, d, h, nx, ny, do, lech, gay, goc=(0, 0)):
    """Tấm vỏ dựng nghiêng: gốc, hệ trục (ngang, đứng, dày) và đường bao."""
    c = w2(x - goc[0], y - goc[1]); len_ = w2(nx, ny, h); L = np.linalg.norm(len_); len_ = len_ / L; ngang = w2(cos(rad(do)), sin(rad(do))); ngang -= (ngang @ len_) * len_; ngang /= np.linalg.norm(ngang); t = lambda s: 1 - lech * s
    dinh = [(-.5, t(-.5)), (.5, t(.5))] if abs(gay) != 1 else [(-.5, t(-.5)), (.02, t(.02)), (.14, t(.14) * .74), (.33, t(.33) * .7), (.5, t(.5) * .52)]
    if gay == -1: dinh = [(-.5, t(-.5) * .52), (-.33, t(-.33) * .7), (-.14, t(-.14) * .74), (-.02, t(-.02)), (.5, t(.5))]
    return c, np.stack([ngang, len_, np.cross(ngang, len_)]), [(-.5 * w, 0)] + [(.5 * w, 0)] + [(s * w, v * L * .92) for s, v in dinh[::-1]], w, d
def ran(k, goc=(4, 6)):
    ds = []
    for v in TAM[k]:      # kéo tấm vào trong để đáy không thò khỏi chân
        c, T, P, w, d = tam_vo(*v, goc=goc); q = np.array([c + T[0] * a * w / 2 + T[2] * b * d / 2 for a in (-1, 1) for b in (-1, 1)]); x, y = R * (q[:, 0] - q[:, 1]) + goc[0], -R * (q[:, 0] + q[:, 1]) + goc[1]; lech = [max(.1 - t.min(), 0) - max(t.max() - m + .1, 0) for t, m in ((x, 8), (y, 12))]; ds.append((c + w2(*lech), T, P, w, d))
    de = [tuple(w2(x - goc[0], y - goc[1])[:2]) for x, y in CHAN]
    def canh(p): return [("de", "de", lang(p, de, 0, 1.25, bo=.05))] + [(f"tam{i}", "vo", lang(p, P, -d / 2, d / 2, c, T, .03)) for i, (c, T, P, w, d) in enumerate(ds)]
    def son(H):
        for i, (c, T, P, w, d) in enumerate(ds):
            m = H.la(f"tam{i}"); q = (H.p - c) @ T.T; mep = np.abs(H.N @ T[2]) < .7; gay = TAM[k][i][9]; dinh = m & mep & (H.N @ T[1] > .1) & (q[:, 1] > 1); H.mau[dinh] = np.array(RAN[0], float) * np.where(H.bac[dinh] == 0, 1.03, .92)[:, None]
            lo = dinh & (np.abs(q[:, 2]) < .24 * d) & ((gay == 2) | ((gay == 1) & (q[:, 0] > .0)) | ((gay == -1) & (q[:, 0] < .0))); H.mau[lo] = (52, 56, 96); H.ve(dinh & ((gay == 2) | ((gay == 1) & (q[:, 0] > -.03)) | ((gay == -1) & (q[:, 0] < .03))), np.abs(np.abs(q[:, 2]) - .24 * d), .014)
            mat = m & ~mep; [dut(H, mat, q[:, 0] - s * w, q[:, 1], .011, .5, .14) for s in ((-.22,) if i % 2 else (.2,))]
            if i % 2 == 0: chu_thap(H, mat, q[:, 0], q[:, 1], .02 * w, 1.6, .1, .012)
    return canh, {"vo": RAN, "de": ((66, 70, 116), (52, 56, 100), (40, 44, 84))}, (-7.6, 7.6, -4.6, 7.6), son
for k in "ab": mon(f"ENV-33_{k}", U=108, base=dict(w=8, d=12), dung=f"Shatterline, cụm {k}: chân 8 x 12 u, đặt xen kẽ theo y, neo ở tâm chân", net=.03, hat=(.03, .02), sau=16)(lambda k=k: ran(k))

# ---------------------------------------------------------------- dấu hiệu miệng ngách, neo ở chân, đặt trên bờ cạnh miệng
mon("ngach-01", U=216, dung="Túi Phao: phao cũ nghiêng, đèn hổ phách", net=.016, dam=1.5)(lambda: phao(13, True))
def tam_mong(P, day, c, T, bo=.02): return lambda p: lang(p, P, -day / 2, day / 2, c, T, bo)
def ngach02():
    """Mảnh cánh gãy sơn cam cũ, nằm chéo, gốc gãy trơ ba xương."""
    T = xoay(24) @ xoay(-17, v3(1, 0, 0)); P = [(-2.2, -.95), (-1.9, -.55), (-2.1, -.15), (-1.75, .25), (-1.95, .75), (1.5, .45), (2.7, .02), (1.9, -.62)]; f = tam_mong(P, .24, Z * .55, T)
    def canh(p): return [("canh", "cam", f(p))] + [(f"xuong{i}", "thep", hop(p, Z * .55 + v3(-2.25 - .12 * i, -.62 + .55 * i, 0) @ T, (.42, .07, .06), T)) for i in range(3)] + [("ke", "vo", hop(p, v3(.4, .1, .18), (.5, .4, .19), xoay(-20), .04))]
    def son(H):
        q = (H.p - Z * .55) @ T.T; m = H.la("canh") & (H.N @ T[2] > .7); tr = m & (np.abs(q[:, 0] - .75 + .25 * q[:, 1]) < .16); H.mau[tr] = np.array(NGA, float)[H.bac[tr]] * .8; dut(H, m, q[:, 0] + .75, q[:, 1], .013, .24, .07); [H.ve(m, np.abs(q[:, 0] - .75 + .25 * q[:, 1] - s) * .97, .01) for s in (-.16, .16)]
        x = m & (-da_giac(q[:, 0], q[:, 1], P) < .05 + .06 * np.maximum(0, np.sin(q[:, 0] * 6) + np.sin(q[:, 0] * 17 + q[:, 1] * 9) - .5)); H.mau[x] = np.array(VO, float)[H.bac[x]]
    return canh, {"cam": CAM_CU, "thep": VO_L, "vo": VO_L}, (-3.4, 3.4, -1.9, 2.6), son
mon("ngach-02", U=108, dung="Hốc Cánh Gãy: mảnh cánh sơn cam cũ", net=.026)(ngach02)
def ngach03():
    """Cửa khoang kẹt: khung chữ U, một cánh hé lệch. Khe giữa để trong suốt, ánh sáng do code vẽ."""
    def canh(p):
        T = xoay(28); o = [("nguong", "vo", hop(p, v3(0, 0, .1), (2.0, .42, .1), bo=.03))]; o += [(f"tru{i}", "vo", hop(p, v3(s * 1.78, 0, 1.15), (.24, .36, 1.1), bo=.04)) for i, s in enumerate((-1, 1))]; return o + [("xa", "vo", hop(p, v3(0, 0, 2.3), (2.02, .4, .17), bo=.04)), ("canh1", "thep", hop(p, v3(-.93, .02, 1.17), (.62, .12, .96), bo=.05)), ("canh2", "thep", hop(p, v3(.86, .36, 1.12), (.66, .12, .94), T @ xoay(4, v3(0, 1, 0)), .05))]
    def son(H):
        T = xoay(28) @ xoay(4, v3(0, 1, 0)); a, b = H.p - v3(-.93, .02, 1.17), (H.p - v3(.86, .36, 1.12)) @ T.T
        for t, q in (("canh1", a), ("canh2", b)):
            m = H.la(t); k = da_giac(q[:, 0], q[:, 2], [(-.3, .2), (.3, .2), (.3, .62), (-.3, .62)]); H.mau[m & (k < 0) & (np.abs(q[:, 1]) > .1)] = LOI[1]; H.ve(m, np.abs(k), .014); dut(H, m, q[:, 2] + .18, q[:, 0], .011, .2, .05)
        m = H.la("xa"); [H.ve(m, np.hypot(H.p[:, 0] - x, H.p[:, 2] - 2.3) - .035, .012) for x in (-1.6, -.8, 0, .8, 1.6)]
    return canh, {"vo": VO, "thep": THEP}, (-2.5, 2.5, -.9, 2.4), son
mon("ngach-03", U=108, dung="Khoang Kẹt: cửa khoang hé, code chiếu sáng qua khe", net=.026)(ngach03)
def ngach04():
    """Mép lỗ thủng của The Keel: nửa vành vỏ rách, bốn bóng đèn hổ phách chưa phát quầng."""
    r = np.random.default_rng(4); G_ = np.linspace(8, 172, 13); ngoai = [(2.1 * cos(rad(a)) * (1 + r.uniform(-.05, .07)), 2.1 * sin(rad(a)) * (1 + r.uniform(-.05, .07))) for a in G_]; trong = [(1.42 * cos(rad(a)) * (1 + r.uniform(-.09, .05)), 1.42 * sin(rad(a)) * (1 + r.uniform(-.09, .05))) for a in G_[::-1]]; T = np.stack([RA, Z, v3(0, 1, 0)]); D = [(1.78 * cos(rad(a)), 1.78 * sin(rad(a))) for a in (24, 68, 112, 156)]
    def canh(p): return [("vanh", "vo", lang(p, ngoai + trong, -.16, .16, v3(0, 0, .02), T, .03)), ("lop", "sang", lang(p, [(x * .97, y * .97) for x, y in ngoai] + [(x * 1.05, y * 1.05) for x, y in trong], .16, .21, v3(0, 0, .02), T, .01))] + [("chup", "toi", np.min([tru(p, v3(x, .22, y + .02), v3(0, 1, 0), .13, .05) for x, y in D], 0)), ("den", "den", np.min([cau(p, v3(x, .27, y + .02), .09) for x, y in D], 0))]
    def son(H): H.tron |= H.la("den"); m = H.la("lop"); g = np.degrees(np.arctan2(H.p[:, 2], H.p[:, 0])); [H.ve(m, np.abs(g - a) * .03, .012) for a in (46, 90, 134)]
    return canh, {"vo": VO_L, "sang": VO, "toi": LOI, "den": phang((252, 206, 150))}, (-2.5, 2.5, -.5, 2.0), son
mon("ngach-04", U=108, dung="Bụng Tàu: mép lỗ thủng có đèn viền, đặt ở hai miệng", net=.024)(ngach04)
def ngach05():
    """Dây đèn boong đứt: hai cột, dây võng đứt thõng, bốn bóng."""
    a, b = v3(-1.6, 0, 2.1), v3(1.35, .1, 1.7); d = [a + (b - a) * t * .74 + Z * (-1.5 * t * (1 - t) - .55 * t ** 3) for t in np.linspace(0, 1, 12)]; d += [d[-1] + v3(.05, 0, -.32), d[-1] + v3(.0, .02, -.6)]; e = [b, b + v3(-.14, 0, -.3), b + v3(-.1, 0, -.62)]; bong = [d[2], d[5], d[8], d[11]]
    def canh(p): return [("cot", "vo", np.minimum(loe(p, v3(-1.6, 0, 0), a, .085, .06), loe(p, v3(1.6, .1, 0), b + v3(0, 0, .02), .085, .06))), ("chan", "vo", np.minimum(tru(p, v3(-1.6, 0, .06), Z, .24, .07), tru(p, v3(1.6, .1, .06), Z, .24, .07))), ("day", "toi", np.min([thanh(p, x, y, .026) for q in (d, e) for x, y in zip(q, q[1:])], 0)), ("chup", "thep", np.min([tru(p, x - Z * .07, Z, .07, .045) for x in bong], 0)), ("den", "den", np.min([cau(p, x - Z * .16, .085) for x in bong], 0))]
    return canh, {"vo": VO, "toi": ((92, 88, 122),) * 3, "thep": THEP, "den": phang((252, 206, 150))}, (-2.1, 2.1, -.4, 1.7), lambda H: H.tron.__ior__(H.la("den"))
mon("ngach-05", U=108, dung="Boong Dưới: dây đèn đứt", net=.018)(ngach05)
def ngach06():
    """Tháp ăng ten đổ nghiêng: thân giàn ba thanh, ba xà ngang, chảo nhỏ ở đỉnh, bệ gãy."""
    c0, c1 = v3(-1.7, 0, .3), v3(2.0, -.4, 3.7); n = (c1 - c0) / np.linalg.norm(c1 - c0); T = he(n, v3(0, 1, 0)); L = np.linalg.norm(c1 - c0); chan = [T[0] * cos(rad(g)) * .26 + T[1] * sin(rad(g)) * .26 for g in (90, 210, 330)]; dk = c1 - n * .5 - T[1] * .3
    def canh(p):
        o = [("thanh", "thep", np.min([thanh(p, c0 + k, c1 + k * .45, .05) for k in chan], 0)), ("cheo", "vo", np.min([thanh(p, c0 + n * L * i / 7 + chan[i % 3] * (1 - .55 * i / 7), c0 + n * L * (i + 1) / 7 + chan[(i + 1) % 3] * (1 - .55 * (i + 1) / 7), .032) for i in range(7)], 0)), ("be", "vo", lang(p, [(-2.5, -.45), (-1.1, -.55), (-.95, .3), (-1.4, .55), (-2.35, .5)], 0, .42, bo=.03)), ("chao", "nga", np.maximum((np.abs(cau(p, dk + v3(-.35, .75, .55), .92)) - .03) * .8, (p - dk) @ v3(-.35, .75, .55) / .994 - .22)), ("kim", "thep", thanh(p, dk, dk + v3(-.16, .34, .25), .03)), ("den", "den", cau(p, c1 + n * .12, .1))]
        return o + [("xa", "vo", np.min([thanh(p, c0 + n * L * t - T[0] * w, c0 + n * L * t + T[0] * w, .045) for t, w in ((.5, .85), (.68, .65))], 0))]
    def son(H):
        H.tron |= H.la("den"); v = v3(-.35, .75, .55); v /= np.linalg.norm(v); q = H.p - dk; r = np.linalg.norm(q - (q @ v)[:, None] * v, axis=1); m = H.la("chao"); H.mau[m & (r < .44)] = NGA[1]; H.mau[m & (r < .44) & (q[:, 0] < -.12)] = NGA[2]; [H.ve(m, np.abs(r - a), .01) for a in (.44, .2)]
    return canh, {"thep": THEP, "vo": VO, "nga": NGA, "den": phang((252, 206, 150))}, (-2.9, 2.9, -.7, 3.4), son
mon("ngach-06", U=108, dung="Tháp Nghiêng: tháp ăng ten đổ, neo ở giữa hình, bệ lệch trái", net=.022)(ngach06)
def tinh_the(p, c, t, r, h):
    """Tinh thể sáu cạnh nhọn đầu, trục t."""
    T = he(t); q = (p - c) @ T.T; w = np.abs(np.stack([q[:, 0] * cos(g) + q[:, 1] * sin(g) for g in (0, pi / 3, 2 * pi / 3)], 1)).max(1); return np.maximum(np.maximum(w - r, (w + (q[:, 2] - h) * .42) * .92), -q[:, 2] - .3)
def ngach07():
    """Quặng phát sáng trong khe đá: tảng đá chẻ đôi, chùm tinh thể tím trắng mọc từ khe."""
    f, ch, _, sn = da(4, 1.15, False); ds = [(v3(.0, .14, .3), v3(-.16, .1, 1), .15, 1.15), (v3(.12, -.14, .3), v3(.2, .0, 1), .17, 1.25), (v3(.16, .32, .28), v3(.5, .3, 1), .115, .82), (v3(-.02, .42, .3), v3(-.24, .42, 1), .12, .62), (v3(.03, .62, .2), v3(.06, .6, 1), .1, .55)]
    def canh(p): d = f(p)[0][2]; khe = np.abs(p[:, 0] - p[:, 1] * .15 - .05) - .3 * np.clip(p[:, 2] / .6, .15, 1.3); return [("da", "da", np.maximum(d, -np.maximum(khe, .25 - p[:, 2]) * .85))] + [(f"quang{i}", "quang", tinh_the(p, *x)) for i, x in enumerate(ds)]
    def son(H): tong_da(H, H.la("da"), 1.15, 1.08, DA, 4); H.tron |= ~H.la("da")
    return canh, {"da": DA, "quang": ((240, 234, 255), (206, 194, 250), (158, 144, 222))}, (-1.5, 1.5, -1.1, 1.75), son
mon("ngach-07", U=216, dung="Mắt Đá: quặng phát sáng trong khe đá", net=.017, dam=1.5)(ngach07)
def ngach08():
    """Ổ Arc Eel: tảng đá có ba cụm túi sáng xanh lam bám sát mặt, to nhỏ xen nhau."""
    f, *_ = da(2, 1.1, False); r = np.random.default_rng(12); tui = []
    for cx, cy, n in ((-.42, .52, 5), (.3, .66, 5), (.62, .05, 3)):
        for k in range(n):
            x, y = cx + r.normal(0, .17), cy + r.normal(0, .13); z = 1.6
            while z > 0 and f(np.array([[x, y, z]]))[0][2][0] > .0: z -= .02
            s = (.2, .15, .13, .1, .085)[k]; tui.append((v3(x, y, z + s * .55), s))
    def canh(p): return [("da", "da", f(p)[0][2])] + [(f"tui{i}", "tui", np.linalg.norm((p - t) * v3(1, 1, .8), axis=1) - k) for i, (t, k) in enumerate(tui)]
    def son(H):
        tong_da(H, H.la("da"), 1.1, .92, DA, 2); m = ~H.la("da"); H.tron |= m; s = np.clip(H.N @ TOI, 0, 1)[:, None] ** 2; H.mau[m] = (np.array((58, 78, 168)) * (1 - s) + np.array((146, 178, 240)) * s)[m]
        for t, k in tui: x, y = (H.p - t) @ RA / k, (H.p - t) @ LEN / k; H.mau[m & (np.hypot(x + .35, y - .4) < .16)] = (222, 234, 255)
    return canh, {"da": DA, "tui": phang((110, 148, 248))}, (-1.5, 1.5, -1.0, 1.7), son
mon("ngach-08", U=216, dung="Hang Sáng: túi sáng xanh lam của Driftlife", net=.017, dam=1.5)(ngach08)
def ngach09():
    """Hộp cáp vỡ: nắp bật, ba đầu cáp thò ra. Tia chập do code vẽ."""
    c = [([v3(-.2, .3, .5), v3(-.35, .55, .75), v3(-.62, .7, .7), v3(-.8, .78, .42)], .06), ([v3(.1, .3, .55), v3(.1, .5, 1.0), v3(.28, .6, 1.25)], .065), ([v3(.35, .28, .5), v3(.62, .45, .8), v3(.92, .52, .86)], .06)]; dau = [(q[-1], (q[-1] - q[-2]) / np.linalg.norm(q[-1] - q[-2]), r) for q, r in c]
    def canh(p): return [("hop", "vo", np.maximum(hop(p, v3(0, 0, .45), (.72, .42, .45), bo=.04), -hop(p, v3(0, .3, .62), (.52, .4, .26), bo=.02))), ("long", "toi", hop(p, v3(0, -.02, .6), (.5, .05, .24))), ("nap", "sang", hop(p, v3(-.62, .42, 1.0), (.5, .035, .3), xoay(-52) @ xoay(12, v3(0, 1, 0)), .02)), ("cap", "cap", np.min([thanh(p, a, b, r) for q, r in c for a, b in zip(q, q[1:])], 0)), ("loi", "loi", np.min([tru(p, t + n * .07, n, r * .62, .09, .006) for t, n, r in dau], 0))]
    def son(H): m = H.la("hop") & (H.N[:, 1] > .8); [H.ve(m, np.hypot(H.p[:, 0] - x, H.p[:, 2] - .12) - .025, .008) for x in (-.58, .58)]; chu_thap(H, m, H.p[:, 0], H.p[:, 2], .25, .16, .04, .006)
    return canh, {"vo": VO, "toi": TOI_, "sang": ((176, 164, 184), (138, 126, 158), (90, 84, 122)), "cap": ((86, 84, 118), (64, 63, 98), (46, 46, 80)), "loi": ((238, 242, 252), (206, 216, 238), (158, 170, 206))}, (-1.4, 1.4, -.6, 1.2), son
mon("ngach-09", U=216, dung="Đuôi Móc: hộp cáp vỡ, code vẽ tia chập", net=.017, dam=1.5)(ngach09)
def ngach10():
    """Khe nứt của Shatterline: hai tấm vỏ đứng sát nhau, khe răng cưa ở giữa lộ dải sáng lam trắng."""
    A = [(-2.45, 0), (-.12, 0), (-.34, .7), (.0, 1.35), (-.22, 2.0), (.02, 2.75), (-1.1, 3.1), (-2.3, 2.45)]; B = [(.14, 0), (2.45, 0), (2.3, 1.75), (1.35, 2.05), (1.1, 2.5), (.36, 2.7), (.12, 2.0), (.34, 1.35), (.0, .7)]
    TA, TB = (np.stack([RA, Z, v3(0, -1, 0)]) @ xoay(g) for g in (7, -9)); O = v3(0, 0, .1); P = ((A, TA, v3(0, .1, .1)), (B, TB, v3(.02, -.05, .1)))
    def canh(p): return [(f"tam{i}", "vo", lang(p, q, -.32, .32, c, T, .03)) for i, (q, T, c) in enumerate(P)] + [("de", "de", hop(p, v3(0, 0, .12), (2.5, .78, .12), bo=.05)), ("khe", "khe", hop(p, v3(0, -.36, 1.2), (.42, .05, 1.15), bo=.03))]
    def son(H):
        m = H.la("khe"); H.tron |= m; s = np.clip(1 - np.abs(H.p[:, 0]) / .3, 0, 1)[:, None]; H.mau[m] = (np.array((150, 178, 236)) * (1 - s) + np.array((232, 240, 255)) * s)[m]
        for i, (q, T, c) in enumerate(P): n = H.la(f"tam{i}"); x = n & (H.N[:, 2] > .3); H.mau[x] = np.array(RAN[0], float) * 1.1; u = (H.p - c) @ T.T; dut(H, n & (H.N[:, 1] > .7), u[:, 0] - (1.4 if i else -1.35), u[:, 1], .011, .4, .11); chu_thap(H, n & (H.N[:, 1] > .7), u[:, 0], u[:, 1], .8 if i else -.75, .75, .07, .01)
    return canh, {"vo": RAN, "de": ((66, 70, 116), (52, 56, 100), (40, 44, 84)), "khe": phang((190, 208, 250))}, (-3.2, 3.2, -1.3, 2.7), son
mon("ngach-10", U=108, dung="Khe Rạn: khe nứt có vệt sáng rò", net=.026)(ngach10)

# ---------------------------------------------------------------- vật bịt miệng ngách đóng: cụm mảnh vỡ, không đèn
def plug(k):
    """Cụm mảnh vỡ chèn chặt, chân tròn 1,5 u, cao khoảng 1,6 u: nền vụn, hai tảng đá, ba tấm vỏ cắm nghiêng, một dầm gãy. k: 0 đến 3, bốn cách xếp, 2 và 3 không có dầm để một dãy dài không lặp vạch chéo."""
    dam, k0, k = k < 2, k, k % 2; g = np.random.default_rng(5 + k0); e = -1 if k else 1; nen = [(1.46 * cos(rad(a)) * q, 1.46 * sin(rad(a)) * q) for a, q in zip(range(0, 360, 15), np.where(np.arange(24) % 2, g.uniform(.97, 1.02, 24), g.uniform(.84, .95, 24)))]; i0, i1, r0, r1 = (1 + k, 3 - k, .66, .5) if dam else (5 - k, 4 * k, .84, .6); d0, d1 = da(i0, r0, False)[0], da(i1, r1, False)[0]; c0, c1 = (v3(-.76 * e, .3, .1), v3(.8 * e, .66, .1)) if dam else (v3(.42 * e, .5, .1), v3(-.72 * e, .72, .1))
    P = [(-.62, 0), (.6, 0), (.66, .8), (.3, 1.02), (.12, .84), (-.2, 1.34), (-.56, 1.2)]; V = [(v3(.5 * e, -.5, .18), xoay(24 * e) @ xoay(-14, RA), 1.12, .2), (v3(-.5 * e, -.62, .2), xoay(-30 * e) @ xoay(16, RA), .92, .17), (v3(-.1 * e, .98, .1), xoay(16 * e) @ xoay(38, RA), .84, .16)]
    if not dam: V = [(v3(-.62 * e, -.3, .16), xoay(-14 * e) @ xoay(-10, RA), 1.05, .2), (v3(.75 * e, -.6, .2), xoay(34 * e) @ xoay(12, RA), .78, .17), (v3(-.12 * e, 1.16, .08), xoay(-12 * e) @ xoay(40, RA), .5, .14)]
    U = np.stack([RA, Z, v3(0, -1, 0)]); D = (v3(-1.0 * e, .82, .36), v3(.52 * e, .2, 1.12)); T = he(D[1] - D[0], Z)
    def canh(p):
        o = [("nen", "loi", lang(p, nen, 0, .2, bo=.03)), ("da0", "da", d0(p - c0)[0][2]), ("da1", "da", d1(p - c1)[0][2])]
        for i, (c, X, f, day) in enumerate(V): o.append((f"tam{i}", "vo" if i else "sang", lang(p, [(x * f, y * f) for x, y in P], -day / 2, day / 2, c, U @ X.T, .015)))
        q = (p - (D[0] + D[1]) / 2) @ T.T; L = np.linalg.norm(D[1] - D[0]) / 2; I = np.minimum(np.minimum(hop(q, v3(0, .13, 0), (.13, .028, L)), hop(q, v3(0, -.13, 0), (.13, .028, L))), hop(q, v3(0, 0, 0), (.026, .13, L))); return o + [("dam", "thep", I)] * dam
    def son(H):
        for t, c, r, i in (("da0", c0, r0, i0), ("da1", c1, r1, i1)): x = H.p.copy(); H.p = x - c; tong_da(H, H.la(t), r, DANG[i]["h"] * r, DA, i); H.p = x
        for i, (c, X, f, day) in enumerate(V): q = (H.p - c) @ (U @ X.T).T; m = H.la(f"tam{i}"); mat = m & (np.abs(H.N @ (U @ X.T)[2]) > .7); dut(H, mat, q[:, 1] - .45 * f, q[:, 0], .007, .16, .04)
    return canh, {"loi": ((56, 57, 90), (46, 47, 78), (36, 37, 66)), "da": DA, "vo": VO_L, "sang": VO, "thep": ((134, 130, 158), (102, 99, 132), (68, 67, 102))}, (-1.8, 1.8, -1.3, 1.6), son
for k, t in enumerate("abcd"): mon(f"plug_{t}", U=108, base=dict(r=1.5), dung="Vật bịt miệng ngách đóng, không đèn", net=.022, nguong=(.56, -.05))(lambda k=k: plug(k))

# ---------------------------------------------------------------- mảnh vụn nền L2, L3, neo ở tâm mặt trên. Ít chi tiết vì code làm mờ
def tam_nen(P, day, do=0, gap=0):
    """Tấm vỏ vỡ: mặt trên trống để nhận bóng, viền gãy lộ lõi."""
    def canh(p): q = p.copy(); q[:, 2] += gap * np.clip(q[:, 0] - .5, 0, 9) ** 2; return [("tren", "vo", lang(q, P, -.13, 0, bo=.015) * .85), ("duoi", "loi", lang(q, [(x * .95, y * .95) for x, y in P], -day, -.1, bo=.02) * .85)]
    return canh, {"vo": VO_L, "loi": LOI}, (-2.6, 2.6, -1.9, 1.9), lambda H: dut(H, H.la("tren") & (H.N[:, 2] > .8), H.p[:, 0] * cos(rad(do)) + H.p[:, 1] * sin(rad(do)), H.p[:, 1] * cos(rad(do)) - H.p[:, 0] * sin(rad(do)), .012, .3, .08)
for t, P, g, u in (("a", [(-1.1, -.35), (-.5, -.8), (.35, -.7), (1.1, -.25), (.8, .45), (.1, .62), (-.35, .8), (-.95, .4)], 28, -.12), ("b", [(-1.6, -.2), (-1.3, -.62), (.2, -.72), (1.55, -.5), (1.65, .05), (1.0, .3), (.7, .7), (-.9, .55)], -14, 0), ("c", [(-.8, -.9), (.3, -1.0), (.95, -.3), (.7, .2), (.85, .8), (-.1, .95), (-.55, .5), (-1.0, .3)], 62, 0)):
    mon(f"ENV-09_{t}", U=108, base=dict(w=2 * max(abs(x) for x, _ in P), d=2 * max(abs(y) for _, y in P)), lop=1, dung="Mảnh nền L2, L3 khu Gần và Giữa", net=.022, hat=(.02, .012))(lambda P=P, g=g, u=u: tam_nen(P, .4, g, u))
def dam_nen(g1, g2):
    def I(p, c, L, T): return np.minimum(np.minimum(hop(p, c + Z * .17, (L, .17, .035), T), hop(p, c - Z * .17, (L, .17, .035), T)), hop(p, c, (L, .035, .17), T))
    def canh(p): return [("dam1", "vo", I(p, v3(0, 0, -.2), 1.55, xoay(g1))), ("dam2", "vo2", I(p, v3(.15, .05, -.62), 1.25, xoay(g2)))]
    return canh, {"vo": VO_L, "vo2": ((108, 101, 132), (84, 79, 112), (56, 53, 88))}, (-2, 2, -1.7, 1.5), None
for t, g in (("a", (18, -32)), ("b", (-40, 12))): mon(f"ENV-11_{t}", U=108, base=dict(w=3, d=1), lop=1, dung="Bó dầm nền L2, L3", net=.02, hat=(.02, .012))(lambda g=g: dam_nen(*g))
