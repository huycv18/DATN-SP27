"""Bờ và nền của vành đai ngoài. Bờ đặc chỉ có ở chỗ JSON ghi bo_dac: gộp thành mảnh lớn rời nhau, khu Gần và Giữa là tấm vỏ tàu, khu Xa là đá.
Khoảng đặc giữa map (vien.lo) lấp bằng xác vỏ chồng lên nhau. Chỗ còn lại là viền mở, nhìn thẳng ra trời sao với vài mảnh nhỏ.
Mọi mảnh nằm ngoài viền ít nhất HO u, nên mép bờ khớp chỗ người chơi bị chặn."""
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import map_coordinates
import dang, xac
from ghep import R
from vien import bien
HO = .15
hop = lambda v: xac.xoay([(a * v["w"] / 2, b * v["d"] / 2) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))], v["x"], v["y"], v["do"])
chu_vi = lambda v: bien(hop(v), .5) if "w" in v else np.array([(v["x"] + v["r"] * np.cos(a), v["y"] + v["r"] * np.sin(a)) for a in np.linspace(0, 2 * np.pi, 24, endpoint=False)])
def day_ra(v, V=None, xa=6):
    """Đẩy một mảnh ra khỏi vùng chơi, đẩy không nổi thì thu nhỏ. Quá nhỏ hoặc phải dời quá xa thì trả None."""
    V = V or dang.VIEN; v = dict(v); x0, y0 = v["x"], v["y"]
    for _ in range(40):
        q = chu_vi(v); d = V.cach(*q.T); i = int(d.argmin())
        if d[i] >= HO: return v
        e = .2; g = np.array([V.cach([q[i][0] + e], [q[i][1]])[0] - V.cach([q[i][0] - e], [q[i][1]])[0], V.cach([q[i][0]], [q[i][1] + e])[0] - V.cach([q[i][0]], [q[i][1] - e])[0]]); n = np.hypot(*g)
        if n > 1e-6: v["x"] += g[0] / n * (HO + .05 - d[i]); v["y"] += g[1] / n * (HO + .05 - d[i])
        if np.hypot(v["x"] - x0, v["y"] - y0) > xa or _ % 5 == 4:
            for k in ("w", "d", "r"):
                if k in v: v[k] *= .88
            if v.get("d", v.get("r", 9) * 2) < 1.6: return None
    return None
_m = {}
def manh():
    """Tấm vỏ và đá của bờ, dựng một lần: (tấm, đá, mảnh nhỏ ở viền mở)."""
    if _m: return _m["ra"]
    r = np.random.default_rng(23); tam, da = [], []; bd = [v for v in dang.VAT if v["nhom"] == "bo_dac"]
    lo = [dang.Vien(v) for v in dang.VIEN.vong[1:]]; trong_lo = lambda x, y: any(L.cach([x], [y])[0] < 0 for L in lo)
    def them(v, khu):
        v = day_ra(v)
        if v and (v["w"] * v["d"] if "w" in v else 9) > 5: (tam if "w" in v else da).append(v | {"khu": khu})
    def tam_vo(x, y, w, d, do, h): return dict(x=x, y=y, w=w, d=d, do=do, h=h)
    for v in bd:
        if "w" in v: them(v | dict(h=float(r.choice([1.1, 1.5, 1.9]))) if v["khu"] < 2 else dict(x=v["x"], y=v["y"], r=min(4.6, .36 * v["w"] + .8), h=1), v["khu"])
    con = [v for v in bd if "r" in v]      # viên nhỏ gần nhau gộp thành một mảnh
    while con:
        a = con.pop(0); nhom = [a] + [b for b in con if b["khu"] == a["khu"] and np.hypot(a["x"] - b["x"], a["y"] - b["y"]) < 6.5]; con = [b for b in con if b not in nhom]; p = np.array([(b["x"], b["y"]) for b in nhom]); c = p.mean(0); q = p - c
        g = .5 * np.degrees(np.arctan2(2 * (q[:, 0] * q[:, 1]).sum(), (q[:, 0] ** 2).sum() - (q[:, 1] ** 2).sum())) if len(p) > 1 else r.uniform(-60, 60); e = np.abs(np.array(xac.xoay([tuple(t) for t in q], 0, 0, -g))).max(0) + max(b["r"] for b in nhom)
        if a["khu"] < 2: them(tam_vo(*c, max(4.5, 1.7 * e[0]), np.clip(1.8 * e[1], 2.6, 6), g + r.uniform(-9, 9), float(r.choice([.8, 1.2, 1.6]))), a["khu"])
        else: them(dict(x=c[0], y=c[1], r=float(np.clip(.8 * e[0], 1.8, 4.4)), h=1), 2)
    for g in [dict(p=[(m["x"], m["y"]) for m in n["mieng"]], khu=dang.TEN_KHU[n["khu"]]) for n in dang.NGACH] + [dict(p=[tuple(q) for q in h["duong"]], khu=1) for h in dang.J["hem"]]:      # hai bên miệng ngách và hẻm dày hơn
        for a, b in zip(g["p"], g["p"][1:]):
            a, b = np.array(a, float), np.array(b, float); t = (b - a) / np.hypot(*(b - a)); s = np.array((-t[1], t[0])); do = np.degrees(np.arctan2(t[1], t[0]))
            for u in np.arange(1, np.hypot(*(b - a)) + 5, 6.5):
                for e in (-1, 1):
                    q = next((a + t * u + s * e * k for k in np.arange(0, 15, .5) if dang.VIEN.cach(*[[z] for z in a + t * u + s * e * k])[0] > 2.4), None)
                    if q is None: continue
                    khu = dang.khu_cua(*q)
                    them(tam_vo(*q, r.uniform(6, 9), r.uniform(3.4, 5), do + r.uniform(-16, 16), float(r.choice([1.3, 1.7, 2.1]))) if khu < 2 else dict(x=q[0], y=q[1], r=r.uniform(2.2, 3.4), h=1), khu)
    for L in lo:      # khoảng đặc: xác vỏ chồng lớp, tấm lớn nằm thấp, tấm nhỏ đè lên
        S = (L.x1 - L.x0) * (L.y1 - L.y0)
        for lop, (w0, w1, d0, d1, h, day) in enumerate(((20, 32, 9, 13, .5, 95), (13, 22, 5, 8, 1.05, 150), (7, 12, 3, 4.6, 1.6, 520))):
            for _ in range(int(S / day)):
                x, y = r.uniform(L.x0, L.x1), r.uniform(L.y0, L.y1)
                if L.cach([x], [y])[0] < -1.5: them(tam_vo(x, y, r.uniform(w0, w1), r.uniform(d0, d1), 30 + r.choice([0, 0, 90, 48, -40]) + r.uniform(-14, 14), h + r.uniform(0, .4)) | {"noi": (.52, .68, .84)[lop]}, 1)
    mo = [v | {"r": min(v["r"], 1.9)} for v in dang.VAT if v["nhom"] == "vien_mo"][::2]
    _m["ra"] = (tam, da, mo); return _m["ra"]
def khoang(m):
    """Khoảng cách tới viền và khu ở từng px (mặt sàn)."""
    W, H = m.co; buoc = 4 if m.U > 30 else 2; X, Y = np.meshgrid(np.arange(0, W + 2 * buoc, buoc), np.arange(0, H + 2 * buoc, buoc)); A = (X - m.x0) / (m.U * R); B = (m.y0 - Y) * 2 / m.U; x, y = (A + B) / 2, (B - A) / 2
    yy, xx = np.meshgrid(np.arange(H) / buoc, np.arange(W) / buoc, indexing="ij"); no = lambda q: map_coordinates(q.astype(np.float32), [yy, xx], order=1); return no(dang.VIEN.cach_nhanh(x, y, 60)), [no(q) for q in dang.cach_khu(x, y)]
def ve_nen(m):
    """Nền vùng chơi ngả màu theo khu, đậm dần từ viền vào. Khoảng đặc tối và có màu vỏ tàu để không thành hố rỗng. Trả khoảng cách theo khu."""
    d, dk = khoang(m); t = np.asarray(m.to.convert("RGB")).astype(np.float32); s = np.stack([np.clip(1 - (q - np.minimum.reduce(dk)) / 14, 0, 1) for q in dk]); s = s / s.sum(0); mau = np.tensordot(s, np.array(((5, 9, 20), (9, 7, 21), (7, 9, 15)), np.float32), (0, 0))      # hai khu kề nhau chuyển màu dần
    t = t * (1 - .2 * np.clip(d / 12, 0, 1))[..., None] + np.clip((2 - d) / 12, 0, 1)[..., None] * mau; m.to = Image.fromarray(np.clip(t, 0, 255).astype("uint8")).convert("RGBA")
    l = Image.new("L", m.co); q = ImageDraw.Draw(l)
    for v in dang.VIEN.vong[1:]: q.polygon([m.p(*c) for c in v], fill=255)
    m.to.paste((30, 29, 54), (0, 0), l); return dk
