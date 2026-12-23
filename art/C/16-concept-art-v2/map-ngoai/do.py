"""Cổng đo của ART-46: python -X utf8 do.py. Từng khu: thân tàu nằm trong chân, hụt tối đa 0,4 u, mảnh rìa nằm ngoài vùng chơi, viền và hạt giấy ở cỡ thật khớp vỏ Cinder. Trượt là dừng."""
import numpy as np
from PIL import Image, ImageDraw
from numpy.lib.stride_tricks import sliding_window_view
from scipy.ndimage import binary_dilation, distance_transform_edt, gaussian_filter, map_coordinates
import bai, xac
from ghep import diu, D
S, SANG = 50, (.299, .587, .114)
KHU = {"khu Gần": (0, 80), "khu Giữa": (80, 160), "khu Xa": (160, 248)}
NOC = float(xac.NEN @ SANG); SANG_MAT = {"nóc": NOC, "vách phải": float(xac.NEN * xac.VACH[1] @ SANG), "vách trái": float(xac.NEN * xac.VACH[0] @ SANG)}      # để cửa sổ đo không rơi sang mặt khác
chan = lambda v: xac.xoay([(a * v["w"] / 2, b * v["d"] / 2) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))], v["x"], v["y"], v["do"])

def lot(ts, than):
    """Số điểm biên của hình lọt ra ngoài mọi chân va chạm."""
    x, y, w, d, a = np.array([(v["x"], v["y"], v["w"] / 2, v["d"] / 2, -v["do"] * np.pi / 180) for v in than]).T; n = r = 0
    for t in ts:
        for p, q in zip(t["p"], t["p"][1:] + t["p"][:1]):
            for k in np.linspace(0, 1, 9): X, Y = p[0] + (q[0] - p[0]) * k - x, p[1] + (q[1] - p[1]) * k - y; n += 1; r += not ((np.abs(X * np.cos(a) - Y * np.sin(a)) < w + 1e-3) & (np.abs(X * np.sin(a) + Y * np.cos(a)) < d + 1e-3)).any()
    return n, r
def hut(ts, than, x0, x1):
    """Điểm trong chân cách hình xa nhất bao nhiêu u."""
    a, b = (Image.new("1", ((x1 - x0) * S, 106 * S)) for _ in "ab"); q = lambda p: [((x - x0) * S, (y + 5) * S) for x, y in p]
    for v in than: ImageDraw.Draw(a).polygon(q(chan(v)), fill=1)
    for t in ts: ImageDraw.Draw(b).polygon(q(t["p"]), fill=1)
    a, b = np.asarray(a), np.asarray(b); return float(distance_transform_edt(~b)[a].max()) / S, 100 * (a & b).sum() / a.sum()
def hat(L, mat, h=30, w=46):
    """Độ lệch chuẩn chia trung bình của độ sáng, trung vị các cửa sổ nằm trọn trong mặt nạ."""
    s, c = sliding_window_view(L, (h, w))[::6, ::6], sliding_window_view(mat, (h, w))[::6, ::6].all((2, 3)); r = s[c]; return 100 * float(np.median(r.std((1, 2)) / r.mean((1, 2)))), int(c.sum())
def day(L, a, b, r=14):
    """Bề dày nét đứng từ a tới b (px), đo ở nửa độ tương phản."""
    x = np.arange(-r, r + .01, .1) + a[0]; w = []
    for y in np.linspace(a[1], b[1], 40):
        l = map_coordinates(L, [np.full_like(x, y), x], order=1); n = min(l[:60].mean(), l[-60:].mean()); i = l.argmin()
        if l[i] < .7 * n: w.append((l[max(0, i - 60):i + 60] < (n + l[i]) / 2).sum() * .1)
    return float(np.median(w)) if len(w) > 9 else None

MANG = {"vách phải": {"V1": [(120, 720), (178, 682), (178, 720), (120, 760)], "V2 tây": [(312, 722), (590, 528), (590, 552), (312, 746)], "V2 đông": [(720, 440), (990, 252), (990, 268), (720, 458)], "V3": [(940, 108), (996, 72), (996, 100), (940, 145)]},
        "vách trái": {"V1": [(8, 690), (84, 742), (84, 764), (8, 711)], "V2": [(188, 682), (246, 722), (246, 745), (188, 706)], "V3": [(848, 90), (905, 126), (905, 145), (848, 106)]}}
def cinder():
    """Mốc: hạt giấy từng mảng phẳng và nét đứng của vỏ Cinder, phóng lên 108 px mỗi u như lúc ghép. Trả (nhỏ nhất, lớn nhất) mỗi loại mặt."""
    im = Image.open(D / "kit/cinder-than.png"); f = 108 / 33; im = im.resize((round(im.width * f), round(im.height * f)), Image.LANCZOS); L = np.asarray(diu(im, k=.66).convert("RGB")).astype(float) @ SANG; L[np.asarray(im)[..., 3] < 250] = 0; ra = {}
    for k, ds in MANG.items():
        ra[k] = {}
        for t, d in ds.items():
            i = Image.new("1", im.size); ImageDraw.Draw(i).polygon([(x * f, y * f) for x, y in d], fill=1); w, c = hat(L, np.asarray(i) & ~binary_dilation(L < 40, iterations=4))
            if c > 5: ra[k][t] = round(w, 2)
    ra["nóc"] = {"cả nóc sáng": round(hat(L, (gaussian_filter(L, 12) >= 140) & ~binary_dilation(L < 40, iterations=4))[0], 2)}      # trọn nóc, không chọn mảng
    ra["nét"] = {t: round(day(L, (x * f, a * f), (x * f, b * f)), 2) for t, x, a, b in (("V1 trái", 89, 712, 764), ("V1 phải", 116, 712, 764), ("V2 trái", 250, 722, 748), ("V2 phải", 305, 722, 748))}
    return ra

if __name__ == "__main__":
    g = bai.the_gioi(); than = g["than"]; moc = cinder(); print("vỏ Cinder ở 108 px mỗi u:", moc); xau = []
    n, dn = bai.ria(0, None, 0, bai.DAI, 11); b, db = bai.ria(None, 96, 0, bai.DAI, 12)
    ria = [(v["x"], -max(y for _, y in chan(v))) for v in n] + [(x, -y - r) for x, y, r, _ in dn] + [(v["x"], min(y for _, y in chan(v)) - 96) for v in b] + [(x, y - r - 96) for x, y, r, _ in db]      # (x, khoảng hở tới vùng chơi)
    hinh = xac.dung(than)
    for ten, (x0, x1) in KHU.items():
        th = [v for v in than if x0 <= v["x"] < x1]; tam = lambda t: (min(p[0] for p in t["p"]) + max(p[0] for p in t["p"])) / 2; ts = [t for t in hinh if x0 <= tam(t) < x1]
        a, lo = lot(ts, than); h, phu = hut(hinh, th, x0 - 42, x1 + 42); r = [k for x, k in ria if x0 <= x < x1]
        q = {"nóc": [], "vách phải": [], "vách trái": [], "nét": []}
        for v in sorted((v for v in th if v["h"] > 2 and not v["do"]), key=lambda v: -v["w"] * v["d"])[:8]:      # tám khối lớn nhất, nhìn góc nam ở cỡ thật
            X, Y = v["x"] - v["w"] / 2, v["y"] - v["d"] / 2; m = bai.Khu(108, (X + 1, Y + 1), (700, 500), (1400, 1000)); im, _ = xac.ve(m, hinh); A = np.asarray(im).astype(float); L = A[..., :3] @ SANG; L[A[..., 3] < 250] = 0
            p = lambda *c: m.p(*c); den = binary_dilation(L < 40, iterations=4)      # mực và nền: loại khỏi cửa sổ
            for k, da in {"nóc": [p(X + .8, Y + .8, 2.4), p(X + 6, Y + .8, 2.4), p(X + 6, Y + 3, 2.4), p(X + .8, Y + 3, 2.4)], "vách phải": [p(X + .8, Y, .1), p(X + 7, Y, .1), p(X + 7, Y, 2), p(X + .8, Y, 2)], "vách trái": [p(X, Y + .8, .1), p(X, Y + 5, .1), p(X, Y + 5, 2), p(X, Y + .8, 2)]}.items():
                i = Image.new("1", m.co); ImageDraw.Draw(i).polygon(da, fill=1); ma = np.asarray(i) & ~den & (np.abs(gaussian_filter(L, 12) / SANG_MAT[k] - 1) < .15); w, c = hat(L, ma) if sliding_window_view(ma, (30, 46))[::6, ::6].all((2, 3)).any() else (0, 0)
                if c > 5: q[k].append(w)
            for c in ((X + .54, Y), (X, Y + .54)): d = day(np.where(A[..., 3] < 250, 60, L), p(*c, .3), p(*c, 1.8)); q["nét"] += [d] if d else []
        do = {k: float(np.median(w)) if w else None for k, w in q.items()}
        print(f"{ten}: lọt ngoài {lo}/{a} điểm, hụt {h:.3f} u, phủ {phu:.1f}%, rìa {len(r)} mảnh, lấn {sum(k < 0 for k in r)}, gần nhất {min(r):.2f} u, " + ", ".join(f"{k} {w:.2f}" if w else f"{k} không đo được" for k, w in do.items()))
        xau += [f"{ten} {k}" for k, w in do.items() if w is None or not .85 * min(moc[k].values()) <= w <= 1.15 * max(moc[k].values())] + ([f"{ten} hình học"] if lo or h > .4 or min(r) < 0 else [])
    print("TRƯỢT:" if xau else "ĐẠT", *xau); raise SystemExit(bool(xau))
