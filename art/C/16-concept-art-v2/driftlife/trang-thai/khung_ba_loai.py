"""Khung dáng Skitter Ray, Sting Krill, Driftmoth nhìn xiên 45 độ từ trên xuống. python -X utf8 khung_ba_loai.py -> khung/{loài}.png và bản tô đen.
Toạ độ con vật: x tới trước, y sang trái, z lên. Lưới 4 x 2 ô: năm dáng, ô mảnh vỡ rộng gấp đôi, khay mẫu chết."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
T = Path(__file__).resolve().parent
W, H, K, NEN, MUC = 1672, 941, 3, (157, 179, 154), (24, 26, 56)
O = [(209 + 418 * i, 235) for i in range(4)] + [(209, 705), (730, 705), (1463, 705)]
rad = np.radians


class Hinh:
    def __init__(s, yaw, roll=0, pitch=0, dx=0, dy=0):
        c, n = np.cos, np.sin; y, r, p = rad(yaw), rad(roll), rad(pitch); s.v = []; s.d = np.array([dx, dy, 0.])
        s.R = np.array([[c(y), -n(y), 0], [n(y), c(y), 0], [0, 0, 1]]) @ np.array([[c(p), 0, -n(p)], [0, 1, 0], [n(p), 0, c(p)]]) @ np.array([[1, 0, 0], [0, c(r), -n(r)], [0, n(r), c(r)]])
    def g(s, p): return np.asarray(p, float) @ s.R.T + s.d
    def da(s, p, mau, them=0, net=1): q = s.g(p); s.v.append(((-q[:, 1] + q[:, 2]).mean() + them, "da" if net else "dai", q, mau, 0))
    def ong(s, p, bk, mau):
        q = s.g(cong(p)); bk = np.interp(np.linspace(0, 1, len(q)), np.linspace(0, 1, len(bk)), bk)
        for a, r in zip(q, bk): s.v.append((-a[1] + a[2], "tron", a, mau, r))


def cong(d, n=70):
    d = np.array(d, float); p = np.vstack([2 * d[0] - d[1], d, 2 * d[-1] - d[-2]]); q = []
    for i in range(1, len(p) - 2):
        t = np.linspace(0, 1, 24)[:, None]; a, b, c, e = p[i - 1:i + 3]; q.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - e) * t ** 2 + (3 * b - a - 3 * c + e) * t ** 3))
    return np.vstack(q)


def la(goc, huong, dai, rong, len_=(0, 0, 1), n=14, lech=.42):
    """Phiến lá: từ gốc theo hướng, chỗ rộng nhất ở `lech`."""
    h = np.array(huong, float); h /= np.linalg.norm(h); b = np.cross(len_, h); b /= np.linalg.norm(b); t = np.linspace(0, 1, n); w = np.sin(np.pi * t ** (np.log(.5) / np.log(lech))) * rong / 2
    p = np.array(goc) + np.outer(t * dai, h); return np.vstack([p + np.outer(w, b), (p - np.outer(w, b))[::-1]])


def ve(ds, U, den, nen=NEN, khay=True):
    to = Image.new("RGB", (W * K, H * K), nen); d = ImageDraw.Draw(to)
    for hs, tam in ds:
        v = [x for h in hs for x in h.v]; P = lambda q: np.stack([q[..., 0], -(q[..., 1] + q[..., 2]) * .7071], -1) * U
        m = np.vstack([P(np.atleast_2d(q)) + s * r * U for _, _, q, _, r in v for s in (-1, 1)]); o = np.array(tam) - (m.min(0) + m.max(0)) / 2
        co = (m.max(0) - m.min(0)).round(); print("  cỡ", co) if not den else None
        for vien in ((1,) if den else (1, 0)):
            for _, loai, q, mau, r in sorted(v, key=lambda x: x[0]):
                q = (P(q) + o) * K; f = MUC if vien and not den else 0 if den else mau
                if loai == "tron": R = (r * U + (3 if vien and not den else 0)) * K; d.ellipse((q[0] - R, q[1] - R, q[0] + R, q[1] + R), fill=f)
                else:
                    d.polygon([tuple(x) for x in q], fill=f)
                    if not den and (vien or loai == "da"): d.line([tuple(x) for x in np.vstack([q, q[:1]])], fill=MUC, width=(6 if vien else 3) * K, joint="curve")
    if khay: x, y = O[6]; d.rounded_rectangle([k * K for k in (x - 120, y - 80, x + 120, y + 80)], 40 * K, fill=0 if den else (150, 170, 190))
    return to.resize((W, H), Image.LANCZOS)


# ---- Skitter Ray, sải cánh 0,9 u
XANH, TRANG, DAM = (107, 154, 212), (243, 239, 230), (36, 58, 110)


def ray(yaw, goc=(8, 8), cuon=(5, 5), xuoi=0, hep=1, duoi=None, roll=0, pitch=0, chi=("trai", "phai", "than", "duoi"), **k):
    h = Hinh(yaw, roll, pitch, **k); s = np.linspace(0, 1, 13)
    for ben, a0, ak in ((1, goc[0], cuon[0]), (-1, goc[1], cuon[1])):
        if ("trai" if ben > 0 else "phai") not in chi: continue
        a = rad(a0 + ak * s); ds = .45 * hep / 12; y = np.r_[0, np.cumsum(np.cos(a[1:]) * ds)]; z = np.r_[0, np.cumsum(np.sin(a[1:]) * ds)]
        tr = .33 * (1 - s) ** 1.05 - .05 * s - xuoi * s ** 1.15; sau = -.3 * (1 - s) ** 1.1 - .06 * s - xuoi * s ** 1.15; p = lambda x: np.stack([x, ben * y, z], 1)
        for i in range(12): h.da(np.vstack([p(tr)[i:i + 2], p(sau)[i:i + 2][::-1]]), XANH, net=0)
        h.da(np.vstack([p(tr * .35 + sau * .65)[1:11], p(tr * .15 + sau * .85)[1:11][::-1]]), TRANG, .02)
    if "than" in chi:
        h.da([(.4, 0, 0), (.24, .09, .01), (-.18, .07, .02), (-.22, 0, .02), (-.18, -.07, .02), (.24, -.09, .01)], XANH, .01)
        for b in (1, -1): h.ong([(.3, .06 * b, 0), (.36, .15 * b, .02), (.44, .13 * b, .03)], (.022, .018, .008), XANH); 
    if "than" in chi:      # ba mắt thoi tối, lòng trắng, của hình đã duyệt, phóng to
        for y in (-.085, 0, .085):
            x = .25 - abs(y) * .5
            for k, m, t in ((1, DAM, 1), (.5, TRANG, 1.1)): h.da([(x + .042 * k, y, .05), (x, y + .032 * k, .05), (x - .042 * k, y, .05), (x, y - .032 * k, .05)], m, t)
    if "duoi" in chi:
        d = duoi or [(-.18, 0, .02), (-.38, .05, .02), (-.56, -.02, .02), (-.74, .04, .02)]; h.ong(d, (.05, .028, .018, .012), XANH); q = cong(d); h.da(la(q[-1], q[-1] - q[-6], .13, .08), DAM)
    return h


RAY = [[ray(222)],
       [ray(222, (25, 25), (75, 75), duoi=[(-.18, 0, .02), (-.42, 0, .06), (-.55, 0, .3), (-.42, 0, .52), (-.24, 0, .5)], pitch=14)],
       [ray(222, (4, 4), (6, 6), xuoi=.5, hep=.62, duoi=[(-.18, 0, .02), (-.42, 0, .02), (-.65, 0, .02), (-.86, 0, .02)])],
       [ray(222, (-20, -20), (-150, -150), duoi=[(-.18, 0, .0), (-.34, .05, 0), (-.42, .2, 0), (-.3, .3, 0), (-.2, .22, 0)])],
       [ray(40, (5, 5), (55, -55), roll=-34, duoi=[(-.18, 0, .02), (-.4, 0, .02), (-.64, .02, .02), (-.74, .13, .02), (-.64, .2, .02)])],
       [ray(222, chi=("than",), dx=-.55, dy=-.25), ray(190, chi=("trai",), dx=-.05, dy=-.1), ray(262, chi=("phai",), dx=.1, dy=.15), ray(205, chi=("duoi",), dx=.12, dy=-.5)]]

# ---- Driftmoth, sải cánh 0,5 u
NGOC, NHAT, DAMN = (150, 226, 232), (205, 228, 215), (20, 130, 150)


def moth(yaw, nhi=(8, 8), xep=(0, 0), rau=0, roll=0, pitch=0, chi=("t", "p", "than"), co=1, **k):
    h = Hinh(yaw, roll, pitch, **k)
    for b, c, n, x in ((1, "t", nhi[0], xep[0]), (-1, "p", nhi[1], xep[1])):
        if c not in chi: continue
        hg = lambda a: np.array([np.cos(rad(a + x)), b * np.sin(rad(a + x)) * np.cos(rad(n)), np.sin(rad(a + x)) * np.sin(rad(n))]); phap = np.array([0, -b * np.sin(rad(n)), np.cos(rad(n))])
        h.da(la((-.02, .02 * b, .01), hg(118), .15 * co, .11, phap, lech=.6), NHAT, -.01); h.da(la((.02, .025 * b, .02), hg(72), .25 * co, .19, phap, lech=.62), NGOC)
        t = np.array((.02, .025 * b, .02)) + hg(72) * .165 * co; u = hg(72); v = np.cross(phap, u); a = np.linspace(0, 2 * np.pi, 20)
        for r, m in ((.04, DAMN), (.02, TRANG)): h.da(t + phap * .004 + np.outer(np.cos(a) * r, u) + np.outer(np.sin(a) * r, v), m, .03 + (.01 if r < .03 else 0))
    if "than" in chi:
        h.ong([(.05, 0, .02), (0, 0, .03), (-.07, 0, .01)], (.03, .045, .03), TRANG)
        for b in (1, -1):
            d = [(.06, .015 * b, .04), (.1, .03 * b, .05 + rau * .03), (.13 - rau * .03, .05 * b, .06 + rau * .09)] if rau >= 0 else [(.06, .015 * b, .04), (.1, .04 * b, .04), (.085, .065 * b, .03), (.06, .05 * b, .03)]
            h.ong(d, (.005, .005, .011), DAMN)
    return h


MOTH = [[moth(235)], [moth(235, (62, 62), (-8, -8), 1, pitch=10)], [moth(40, (10, 10), (86, 86), .3)], [moth(228, (-62, -62), (6, 6), -1, co=.9)],
        [moth(40, (18, 18), (-52, -52), .4)],
        [moth(235, chi=("than",), dx=-.02, dy=-.08), moth(215, chi=("t",), dx=.02, dy=-.2), moth(300, chi=("p",), dx=-.12, dy=.02), moth(80, chi=("t",), dx=.12, dy=.1)]]

# ---- Sting Krill, thân 0,4 u
TIM, TIMN, KHOI = (184, 106, 222), (222, 196, 238), (150, 80, 190)


def krill(yaw, than, cang, canh, rau, duoi=.1, vang=False, chi=("than", "cang", "canh", "rau"), roll=0, pitch=0, **k):
    """than: các điểm từ đầu tới gốc đuôi. cang: [(vai, khuỷu, mút, mở)]. canh: [(hướng, dài)]. rau: hai đường."""
    h = Hinh(yaw, roll, pitch, **k); q = cong(than)
    if "than" in chi:
        h.ong(than, (.028, .05, .046, .038, .028, .018), TIM); e = q[-1] - q[-5]
        for a in (-38, 0, 38): c, s = np.cos(rad(a)), np.sin(rad(a)); h.da(la(q[-1], (e[0] * c - e[1] * s, e[0] * s + e[1] * c, e[2]), duoi, .05), TIMN)
        for b in (1, -1): h.ong([q[2] + (0, .025 * b, .035), q[3] + (0, .025 * b, .035)], (.01, .01), (244, 239, 230))
    if "canh" in chi:
        g = q[len(q) // 3] + (0, 0, .035)
        for hg, dai in canh: h.da(la(g, hg, dai, .075, lech=.6), TIMN, .02)
    if "cang" in chi:
        for a, b, c, mo in cang:
            m = (255, 201, 60) if vang else KHOI; h.ong([a, b, c], (.012, .014, .02), TIM); u = np.array(c) - b; u = u / np.linalg.norm(u)
            for s in (1, -1): w = rad(mo * s); h.da(la(c, (u[0] * np.cos(w) - u[1] * np.sin(w), u[0] * np.sin(w) + u[1] * np.cos(w), u[2]), .1, .045, lech=.4), m)
    if "rau" in chi:
        for r in rau: h.ong(r, (.006, .005, .003), KHOI)
    return h


T0 = [(.17, 0, 0), (.1, 0, .01), (.02, 0, .02), (-.07, 0, .015), (-.15, 0, 0), (-.2, 0, -.01)]
KRILL = [[krill(215, T0, [((.13, .04 * b, 0), (.2, .09 * b, -.01), (.25, .05 * b, -.01), 14) for b in (1, -1)], [((-1, .38 * b, .12), .2) for b in (1, -1)], [[(.17, .02 * b, .03), (.02, .09 * b, .1), (-.2, .13 * b, .1)] for b in (1, -1)])],
         [krill(215, [(.12, 0, .16), (.09, 0, .11), (.03, 0, .05), (-.05, 0, .01), (-.13, 0, 0), (-.18, 0, .0)], [((.09, .04 * b, .11), (.13, .15 * b, .13), (.24, .2 * b, .19), 34) for b in (1, -1)], [((-.55, .8 * b, .5), .17) for b in (1, -1)], [[(.12, .02 * b, .19), (.14, .08 * b, .3), (.06, .16 * b, .4)] for b in (1, -1)])],
         [krill(215, [(.1, 0, .06), (.08, 0, .13), (.0, 0, .18), (-.08, 0, .13), (-.09, 0, .04), (-.02, 0, -.02)], [((.08, .04 * b, .09), (.04, .13 * b, .06), (.15, .1 * b, .02), 30) for b in (1, -1)], [((-.35, .22 * b, 1), .19) for b in (1, -1)], [[(.1, .02 * b, .1), (.0, .07 * b, .26), (-.16, .1 * b, .3)] for b in (1, -1)], vang=True)],
         [krill(215, [(.03, -.11, 0), (.11, -.03, 0), (.08, .08, 0), (-.03, .11, 0), (-.1, .04, 0), (-.07, -.05, 0)], [((.03, -.12, 0), (-.02, -.13, .01), (-.05, -.1, .02), 6), ((.06, -.1, .02), (.02, -.09, .04), (.0, -.05, .04), 6)], [((-.6, .8, .1), .12), ((.2, 1, .1), .12)], [[(.06, -.12, .02), (.15, -.2, .02), (.24, -.27, .02)], [(.09, -.09, .02), (.2, -.12, .02), (.31, -.14, .02)]], duoi=.06)],
         [krill(40, [(.2, 0, .03), (.12, 0, .02), (.03, 0, .01), (-.07, 0, 0), (-.16, 0, 0), (-.23, .02, 0)], [((.15, .04 * b, 0), (.24, .08 * b, .02), (.33, .05 * b + .03, .03), 22) for b in (1, -1)], [((.1, b, .25), .2) for b in (1, -1)] + [((-.5, b, .1), .15) for b in (1, -1)], [[(.2, .02 * b, .04), (.1, .1 * b, .1), (-.12, .17 * b, .06)] for b in (1, -1)], duoi=.08)],
         [krill(215, [(.17, 0, 0), (.13, 0, 0), (.1, 0, 0), (.07, 0, 0), (.05, 0, 0), (.04, 0, 0)], [], [], [[(.17, .02 * b, .03), (.08, .08 * b, .06), (-.02, .1 * b, .06)] for b in (1, -1)], duoi=.001, chi=("than", "rau"), dx=-.12, dy=-.06),
          krill(195, [(-.05, 0, 0), (-.08, 0, 0), (-.12, 0, 0), (-.15, 0, 0), (-.18, 0, 0), (-.2, 0, 0)], [], [], [], chi=("than",), dx=.05, dy=.02),
          krill(215, T0, [], [((-1, .1, 0), .19)], [], chi=("canh",), dx=-.12, dy=.2), krill(150, T0, [], [((-1, .1, 0), .19)], [], chi=("canh",), dx=-.02, dy=-.22),
          krill(215, T0, [((.1, 0, 0), (.14, 0, 0), (.17, 0, 0), 20)], [], [], chi=("cang",), dx=-.12, dy=-.12), krill(330, T0, [((.1, 0, 0), (.14, 0, 0), (.17, 0, 0), 20)], [], [], chi=("cang",), dx=.02, dy=.3)]]

if __name__ == "__main__":
    for ten, ds, U in (("skitter-ray", RAY, 335), ("driftmoth", MOTH, 800), ("sting-krill", KRILL, 640)):
        print(ten)
        for den in (False, True): ve(list(zip(ds, O)), U, den, (201, 150, 162) if ten == "driftmoth" else NEN).save(T / f"khung/{ten}{'-den' if den else ''}.png")
