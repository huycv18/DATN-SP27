"""Cổng đo của map ngoài: python -X utf8 do.py. Từng khu, viền gấp khúc và thân xoay góc nào cũng được: thân tàu nằm trong chân, hụt tối đa 0,4 u, mảnh rìa nằm ngoài vùng chơi, viền và hạt giấy ở cỡ thật khớp vỏ Cinder. Trượt là dừng."""
import numpy as np
from PIL import Image, ImageDraw
from numpy.lib.stride_tricks import sliding_window_view
from scipy.ndimage import binary_dilation, distance_transform_edt, gaussian_filter, map_coordinates
import bai, bo, dang, xac
from ghep import diu, D
from vien import bien
S, SANG = 50, (.299, .587, .114)
NOC = float(xac.NEN @ SANG); vach = lambda phai: float(xac.NEN * (xac.VACH[0] * (1 - phai) + xac.VACH[1] * phai) @ SANG)      # độ sáng từng mặt, để cửa sổ đo không rơi sang mặt khác
chan = lambda v: xac.xoay([(a * v["w"] / 2, b * v["d"] / 2) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))], v["x"], v["y"], v["do"])

def lot(ts, than):
    """Số điểm biên của hình lọt ra ngoài mọi chân va chạm."""
    x, y, w, d, a = np.array([(v["x"], v["y"], v["w"] / 2, v["d"] / 2, -v["do"] * np.pi / 180) for v in than]).T; n = r = 0
    for t in ts:
        for p, q in zip(t["p"], t["p"][1:] + t["p"][:1]):
            for k in np.linspace(0, 1, 9): X, Y = p[0] + (q[0] - p[0]) * k - x, p[1] + (q[1] - p[1]) * k - y; n += 1; r += not ((np.abs(X * np.cos(a) - Y * np.sin(a)) < w + 1e-3) & (np.abs(X * np.sin(a) + Y * np.cos(a)) < d + 1e-3)).any()
    return n, r
def hut(ts, than):
    """Điểm trong chân cách hình xa nhất bao nhiêu u. Thân xoay thì xoay cả cảnh về trục của nó rồi mới đo, nên răng cưa không cộng thêm sai số."""
    xa = phu = tong = 0; W, H, P = 40, 48, 5      # chia ô 40 x 48 u, thêm lề 5 u, để map lớn không tràn bộ nhớ
    for g in sorted({xac.thang(v).get("do") or 0 for v in than}):
        ve = lambda p: xac.xoay(p, 0, 0, -g) if g else p; A = [ve(chan(v)) for v in than if (xac.thang(v).get("do") or 0) == g]; B = [ve(t["p"]) for t in ts]
        hopA, hopB = (np.array([[*np.min(p, 0), *np.max(p, 0)] for p in q]) for q in (A, B)); x0, y0 = np.floor(hopA[:, :2].min(0)).astype(int); x1, y1 = np.ceil(hopA[:, 2:].max(0)).astype(int)
        for x in range(x0, x1, W):
            for y in range(y0, y1, H):
                gan_ = lambda h, le: np.flatnonzero((h[:, 0] < x + W + le) & (h[:, 2] > x - le) & (h[:, 1] < y + H + le) & (h[:, 3] > y - le)); ia = gan_(hopA, 0)
                if not len(ia): continue
                a, b = (Image.new("1", ((W + 2 * P) * S, (H + 2 * P) * S)) for _ in "ab"); q = lambda p: [((i - x + P) * S, (j - y + P) * S) for i, j in p]
                for i in ia: ImageDraw.Draw(a).polygon(q(A[i]), fill=1)
                for i in gan_(hopB, P): ImageDraw.Draw(b).polygon(q(B[i]), fill=1)
                a, b = np.array(a), np.array(b); a[:P * S] = a[-P * S:] = 0; a[:, :P * S] = a[:, -P * S:] = 0
                if a.any(): xa = max(xa, float(distance_transform_edt(~b)[a].max()) / S); phu += (a & b).sum(); tong += a.sum()
    return xa, 100 * phu / tong
def bo_lan():
    """Mọi mảnh bờ phải nằm ngoài viền, đo cả chu vi. Trả (số mảnh, số mảnh lấn, khoảng hở nhỏ nhất u)."""
    ho = [float(dang.VIEN.cach(*bo.chu_vi(v).T).min()) for q in bo.manh()[:2] for v in q]; return len(ho), sum(h < 0 for h in ho), min(ho)
def vien_co_bo(le=2):
    """Phần trăm chiều dài viền ngoài có bờ che: cách mảnh bờ hoặc xác lớn dưới le u. Rạn vụn và Recovery Corridor không tính."""
    p = bien(dang.VIEN.vong[0], .5); d = np.full(len(p), 1e9)
    for v in bo.manh()[0] + bo.manh()[1] + [v for v in dang.VAT if v["nhom"] == "bo_lon"]:
        X, Y = p[:, 0] - v["x"], p[:, 1] - v["y"]; a = np.radians(v.get("do", 0)); d = np.minimum(d, np.hypot(X, Y) - v["r"] if "r" in v else np.hypot(np.maximum(np.abs(X * np.cos(a) + Y * np.sin(a)) - v["w"] / 2, 0), np.maximum(np.abs(-X * np.sin(a) + Y * np.cos(a)) - v["d"] / 2, 0)))
    return 100 * float((d < le).mean())
def mat_thay(v):
    """Góc gần camera nhất và hai vách kề: [(hướng đi từ góc, dài, phần ngả phải của pháp tuyến)], vách phải trước. Vách nhìn quá nghiêng hoặc quay lưng thì None."""
    p = np.array(chan(v)); i = int(np.argmin(np.round(p.sum(1), 6))); C = p[i]; ra = []
    for q in (p[i - 1], p[(i + 1) % 4]):
        L = np.hypot(*(q - C)); e = (q - C) / L; n = np.array((e[1], -e[0])); n = n if n @ (C + (q - C) / 2 - p.mean(0)) > 0 else -n; ra.append((e, L, float(np.clip((n[0] - n[1] + 1) / 2, 0, 1)) if n.sum() < -.2 else None))
    return C, *sorted(ra, key=lambda t: t[0][1] - t[0][0])
def do_net(ds, hinh):
    """Hạt giấy và nét ở cỡ thật, nhìn góc gần camera của từng khối. Trả số đo từng mặt."""
    q = {"nóc": [], "vách phải": [], "vách trái": [], "nét": []}
    for v in ds:
        C, *hai = mat_thay(v); (e1, L1, _), (e2, L2, _) = hai; m = bai.Khu(108, C + e1 + e2, (700, 500), (1400, 1000)); im, _ = xac.ve(m, hinh); A = np.asarray(im).astype(float); L = A[..., :3] @ SANG; L[A[..., 3] < 250] = 0; sang = v.get("noi", 1)
        P = lambda a, b, h: m.p(*(C + e1 * a + e2 * b), h); den = binary_dilation(L < 40, iterations=4); a7, a5 = min(7, L1), min(5, L2)      # den: mực và nền, loại khỏi cửa sổ
        mat = {"nóc": ([P(.8, .8, v["h"]), P(min(6, a7), .8, v["h"]), P(min(6, a7), min(3, a5), v["h"]), P(.8, min(3, a5), v["h"])], NOC)}
        for ten, o, (_, _, phai), f in (("vách phải", a7, hai[0], lambda a, h: P(a, 0, h)), ("vách trái", a5, hai[1], lambda a, h: P(0, a, h))):
            if phai is not None: mat[ten] = ([f(.8, .1), f(o, .1), f(o, 2), f(.8, 2)], vach(phai))
        goc = sorted((c for t in hinh if t["loai"] == "than" and t["h"] == v["h"] for c in t["p"] if np.hypot(*(np.array(c) - C)) < .8), key=lambda c: np.hypot(*(np.array(c) - C)))[:2]      # hai cạnh đứng thật của góc vát
        for c in goc: d = day(np.where(A[..., 3] < 250, 60, L), m.p(*c, .3), m.p(*c, 1.8)); q["nét"] += [d] if d else []
        for k, (da, s0) in mat.items():
            i = Image.new("1", m.co); ImageDraw.Draw(i).polygon(da, fill=1); ma = np.asarray(i) & ~den & (np.abs(gaussian_filter(L, 12) / (s0 * sang) - 1) < .15); w, c = hat(L, ma) if sliding_window_view(ma, (30, 46))[::6, ::6].all((2, 3)).any() else (0, 0)
            if c > 5: q[k].append(w)
    return q
def cong(ten, than, th, hinh, ts, moc, ds):
    """Một dòng kết quả và danh sách chỗ trượt."""
    a, lo = lot(ts, than); h, phu = hut(hinh, th); do = {k: float(np.median(w)) if w else None for k, w in do_net(ds, hinh).items()}
    print(f"{ten}: lọt ngoài {lo}/{a} điểm, hụt {h:.3f} u, phủ {phu:.1f}%, " + ", ".join(f"{k} {w:.2f}" if w else f"{k} không đo được" for k, w in do.items()))
    bo = {"vách phải", "vách trái"} if do["vách phải"] or do["vách trái"] else set()      # thân xoay có thể chỉ hở một vách đủ rộng để đo
    return [f"{ten} {k}" for k, w in do.items() if (w is None and k not in bo) or w and not .85 * min(moc[k].values()) <= w <= 1.15 * max(moc[k].values())] + ([f"{ten} hình học"] if lo or h > .4 else [])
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
    g = bai.the_gioi(); than = g["than"]; hinh = g["hinh"]; moc = cinder(); print("vỏ Cinder ở 108 px mỗi u:", moc); n, lan, ho = bo_lan(); print(f"bờ: {n} mảnh, {lan} mảnh lấn vào vùng chơi, gần nhất cách viền {ho:.2f} u"); che = vien_co_bo(); print(f"viền ngoài có bờ che: {che:.1f}% (cần 40 tới 50%)"); xau = ["bờ lấn vùng chơi"] * (lan > 0) + ["tỉ lệ bờ"] * (not 40 <= che <= 50)
    for i, ten in enumerate(("khu Gần", "khu Giữa", "khu Xa")):
        th = [v for v in than if v["khu"] == i]; ts = [t for t in hinh if t["loai"] != "moc" and dang.khu_cua(*np.mean(t["p"], 0)) == i]
        xau += cong(ten, than, th, hinh, ts, moc, sorted((v for v in th if v["h"] > 2 and v["nhom"] not in ("bo_lon", "song_tau")), key=lambda v: -v["w"] * v["d"])[:8])      # tám thân lớn nhất trong vùng chơi
    print("TRƯỢT:" if xau else "ĐẠT", *xau); raise SystemExit(bool(xau))
