"""Xác tàu của vành đai ngoài (ART-46): biến các khối chữ nhật của bảng khung-map thành thân tàu vỡ, rồi vẽ theo từng px.
Mọi phần vát, mẻ đều cắt vào trong chân va chạm. Chỗ mẻ còn boong thấp phủ đủ chân, nên không có lối đi giả."""
import numpy as np
from math import cos, sin, pi, hypot
from PIL import Image, ImageDraw
from scipy.ndimage import distance_transform_edt, gaussian_filter, maximum_filter
from ghep import D, R
# Số đo trên kit/cinder-than.png (33 px mỗi u), để thân xác tàu cùng tay vẽ với vỏ Cinder
NET, NET_GHEP, DUT = .055, .048, (.42, .08)      # nét viền 1,8 px (trung vị của 9 cạnh), đường ghép tấm, nét đứt dài và hở (u)
MUC_NET = np.array((29, 32, 69), np.float32) * .66 * np.array((.96, .97, 1.06), np.float32)      # mực của Cinder, sau khi hạ sáng như lúc ghép tờ
HAT = {"noc": .016, "vach": .040, "vach phai": .053}      # biên độ hạt, chỉnh cho độ lệch chuẩn độ sáng ở ô cỡ thật bằng vỏ Cinder
# màu mặt chia màu nóc của Cinder: gờ vát và vách, bên trái rồi bên phải
GO, VACH = np.array(((.996, .991, .986), (.736, .717, .822)), np.float32), np.array(((.795, .771, .85), (.531, .525, .696)), np.float32)
NEN = np.array((118, 110, 137), np.float32)      # nóc thân cao, tím xám, tối hơn nóc Cinder để không nổi hơn nhân vật
VO_SANG, LOI = np.array((206, 198, 214), np.float32) * .66, np.array((84, 80, 106), np.float32) * .66      # hai lớp vỏ sáng kẹp lõi tối, như Rạn vụn
_hat = {}
def hat(U, co, goc):
    """Hạt giấy lấy phổ từ một mảng nóc trống của vỏ Cinder, gán pha ngẫu nhiên nên phủ rộng bao nhiêu cũng không thấy lặp. Độ lệch chuẩn bằng 1 ở 33 px mỗi u."""
    if U not in _hat:
        a = np.asarray(Image.open(D / "kit/cinder-than.png").convert("L").crop((560, 275, 660, 345))).astype(float); a -= gaussian_filter(a, 9); a *= np.outer(np.hanning(70), np.hanning(100))
        f = np.fft.fft2(a, (512, 512)); n = np.fft.fft2(np.random.default_rng(5).normal(size=(512, 512))); t = np.fft.ifft2(np.abs(f) * n / np.abs(n)).real; t /= t.std(); k = max(1, round(512 * U / 33))
        _hat[U] = np.asarray(Image.fromarray(np.tile(t, (3, 3)).astype(np.float32)).resize((3 * k, 3 * k), Image.LANCZOS))[k:2 * k, k:2 * k]
    t = _hat[U]; k = len(t); return t[(np.arange(co[1]) - round(goc[1]))[:, None] % k, (np.arange(co[0]) - round(goc[0])) % k]
def ve_da(im, U, xa_=0):
    """Đá cùng tay với thân tàu: viền mực và hạt giấy của Cinder."""
    a = np.asarray(im).astype(np.float32).copy(); xa = distance_transform_edt(np.pad(a[..., 3] > 127, 1))[1:-1, 1:-1]; v = np.clip(NET * U + .5 - xa, 0, 1)[..., None]
    a[..., :3] = a[..., :3] * (1 + HAT["noc"] * hat(U, im.size, (0, 0))[..., None]) * (1 - v) + (MUC_NET * (1 - xa_) + np.array((13, 20, 48)) * xa_) * v; return Image.fromarray(np.clip(a, 0, 255).astype("uint8"), "RGBA")
BOONG = .45      # boong thấp ở chỗ gãy cao bằng 45% thân
MEP = ([(0, .55), (.36, .7), (.45, 1.25), (.66, 1.35), (.74, 1.8), (1, 1.7)], [(0, 1.6), (.24, 1.75), (.34, .95), (.6, 1.05), (.7, .55), (1, .65)])      # hai dáng mép gãy: phần dọc cạnh, độ lùi (u). Lùi ít nhất 0,55 để qua hẳn góc vát của boong

# ---------------------------------------------------------------- hình học
def hop_nhat(ds):
    """Đường bao của các chữ nhật thẳng trục (x0, y0, x1, y1), ngược chiều kim đồng hồ. Lưới nén tọa độ nên khớp tuyệt đối."""
    xs, ys = (sorted({round(d[i], 3) for d in ds for i in k}) for k in ((0, 2), (1, 3))); X, Y = ({v: i for i, v in enumerate(a)} for a in (xs, ys))
    o = np.zeros((len(xs) + 1, len(ys) + 1), bool)      # ô (i, j) nằm giữa mốc i-1 và i
    for x0, y0, x1, y1 in ds: o[X[round(x0, 3)] + 1:X[round(x1, 3)] + 1, Y[round(y0, 3)] + 1:Y[round(y1, 3)] + 1] = 1
    c = {}
    for i in range(len(xs)):
        for j in range(1, len(ys)):
            a, b = o[i, j], o[i + 1, j]      # cạnh đứng ở mốc x i, thân luôn nằm bên trái chiều đi
            if a != b: p, q = ((i, j - 1), (i, j)) if a else ((i, j), (i, j - 1)); c.setdefault(p, []).append(q)
    for j in range(len(ys)):
        for i in range(1, len(xs)):
            a, b = o[i, j], o[i, j + 1]
            if a != b: p, q = ((i, j), (i - 1, j)) if a else ((i - 1, j), (i, j)); c.setdefault(p, []).append(q)
    vong = []
    while c:
        p = s = next(iter(c)); r = []
        while True:
            q = c[p].pop(); r.append((xs[p[0]], ys[p[1]]))
            if not c[p]: del c[p]
            p = q
            if p == s: break
        r = [b for a, b, d in zip(r[-1:] + r, r, r[1:] + r[:1]) if abs((b[0] - a[0]) * (d[1] - b[1]) - (b[1] - a[1]) * (d[0] - b[0])) > 1e-6]; vong.append(r)
    assert len(vong) == 1, "thân có lỗ kín, chưa hỗ trợ"
    return vong[0]

def dt(p): return .5 * sum(a[0] * b[1] - a[1] * b[0] for a, b in zip(p, p[1:] + p[:1]))
def cheo(a, b, c): return (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])
def dai(a, b): return hypot(b[0] - a[0], b[1] - a[1])

def nan(p, dau, vat):
    """p: đường bao. dau: {số cạnh: (dáng, cỡ)} là cạnh bị gãy. Trả (điểm, cờ gãy của cạnh bắt đầu từ mỗi điểm). Góc lồi còn lại vát tối đa vat u, vat là số hoặc hàm theo đỉnh."""
    n, q, g = len(p), [], []
    for i in range(n):
        a, b, c = p[i - 1], p[i], p[(i + 1) % n]; L0, L1 = dai(a, b), dai(b, c); truoc, sau = (i - 1) % n in dau, i in dau
        if not truoc and not sau:
            v = min(vat(b) if callable(vat) else vat, .42 * L0, .42 * L1) if cheo(a, b, c) > 0 else 0
            if v > .06: q += [(b[0] + (a[0] - b[0]) * v / L0, b[1] + (a[1] - b[1]) * v / L0), (b[0] + (c[0] - b[0]) * v / L1, b[1] + (c[1] - b[1]) * v / L1)]; g += [0, 0]
            else: q.append(b); g.append(0)
        if sau:
            k, co = dau[i]; ux, uy = (c[0] - b[0]) / L1, (c[1] - b[1]) / L1
            doan = max(1, round(L1 / 9)) if L1 > 12 else 1; mep = [((s + i_) / doan, l) for i_ in range(doan) for s, l in MEP[(k + i_) % 2]]      # cạnh rộng thì lặp răng gãy, mỗi răng khoảng 9 u
            for j, (s, l) in enumerate(mep): q.append((b[0] + ux * s * L1 - uy * l * co, b[1] + uy * s * L1 + ux * l * co)); g.append(1 if j < len(mep) - 1 else 0)
    return q, g

def thut(p, w):
    """Dời mỗi đỉnh vào trong để cạnh i lùi w[i] u."""
    n = len(p); N = []
    for i in range(n): a, b = p[i], p[(i + 1) % n]; L = dai(a, b) or 1; N.append((-(b[1] - a[1]) / L, (b[0] - a[0]) / L))
    r = []
    for i in range(n):
        (a, b), (c, d) = N[i - 1], N[i]; u, v = w[i - 1], w[i]; D_ = a * d - b * c
        r.append(((u * d - v * b) / D_, (a * v - c * u) / D_) if abs(D_) > .25 else ((a * u + c * v) / 2, (b * u + d * v) / 2))
    return r, N

def xoay(p, x, y, do):
    c, s = cos(do * pi / 180), sin(do * pi / 180); return [(x + a * c - b * s, y + a * s + b * c) for a, b in p]

def lui(p, a=.15): return [(x + c, y + d) for (x, y), (c, d) in zip(p, thut(p, [a] * len(p))[0])]      # boong lùi nhẹ để vách thân không tranh chỗ với vách boong

def bat_giac(x, y, w, d, v): return [(x - w / 2 + v, y - d / 2), (x + w / 2 - v, y - d / 2), (x + w / 2, y - d / 2 + v), (x + w / 2, y + d / 2 - v), (x + w / 2 - v, y + d / 2), (x - w / 2 + v, y + d / 2), (x - w / 2, y + d / 2 - v), (x - w / 2, y - d / 2 + v)]

def thang(v):
    """Khối xoay đưa về góc trong khoảng -45 tới 45 độ, đổi rộng và sâu khi cần. Xoay 90 độ thành khối thẳng, 70 độ thành -20 độ."""
    k = round((v.get("do") or 0) / 90); g = round((v.get("do") or 0) - 90 * k, 6)
    return v if not k else v | dict(do=g) | (dict(w=v["d"], d=v["w"]) if k % 2 else {})
def dung(ds):
    """Danh sách khối (x, y, w, d, do, h) thành danh sách lăng trụ {p, g, h, vat, ha, loai, sang, do}. do: độ, dương quay từ +x sang +y (RotationDeg).
    Khối chạm nhau, cùng cao, cùng góc thì liền một thân. Mỗi thân dựng trong hệ trục của chính nó rồi mới xoay về map, nên góc nào cũng cùng một kiểu vát, gãy.
    Dãy ngang dài qua nhiều mảnh ghép 40 u thì gãy ở chỗ giáp mảnh, boong thấp vẫn liền nên không hở. Luật này chỉ cho thân không xoay."""
    ds = [thang(v) for v in ds]; goc_ = [v.get("do") or 0 for v in ds]
    tam_ = [xoay([(v["x"], v["y"])], 0, 0, -g)[0] if g else (v["x"], v["y"]) for v, g in zip(ds, goc_)]      # tâm khối trong hệ trục của nó
    hopb = [(x - v["w"] / 2, y - v["d"] / 2, x + v["w"] / 2, y + v["d"] / 2) for v, (x, y) in zip(ds, tam_)]; ra, moc = [], []; dem = 0
    def trong(x, y):      # điểm của map có nằm trong khối nào không
        for b, g in zip(hopb, goc_):
            X, Y = xoay([(x, y)], 0, 0, -g)[0] if g else (x, y)
            if b[0] < X < b[2] and b[1] < Y < b[3]: return True
        return False
    def giap(i, j):
        a, b = hopb[i], hopb[j]; e = 1e-6
        if goc_[i] != goc_[j] or ds[i]["h"] != ds[j]["h"]: return False, False
        gx, gy = min(a[2], b[2]) - max(a[0], b[0]), min(a[3], b[3]) - max(a[1], b[1])
        if gx < -e or gy < -e or max(gx, gy) < .3: return False, False
        m = max(a[0], b[0]); sai = .21 if ("noi" in ds[i]) != ("noi" in ds[j]) else e / 40      # cụm mốc lấn tối đa 0,2 u mỗi bên qua ranh 40 u, vẫn gãy ở đó
        cat = not goc_[i] and abs(gx) < 2 * sai + e and abs(m - 40 * round(m / 40)) < sai + e and all(ds[k]["w"] > ds[k]["d"] for k in (i, j))
        return True, not cat
    def nhom(tap, k):
        tap, r = set(tap), []
        while tap:
            q, c = [tap.pop()], []
            while q: i = q.pop(); c.append(i); m = {j for j in tap if giap(i, j)[k]}; tap -= m; q += m
            r.append(sorted(c))
        return r
    for tap in nhom(range(len(ds)), 0):
        v = ds[tap[0]]; h, cao = v["h"], v["h"] > 2; sang = 1 if cao else .76
        do = goc_[tap[0]]; dem_, moc_ = dem, sum(not m[2] for m in moc); f = (lambda q: xoay(q, 0, 0, do)) if do else (lambda q: q)      # từ hệ trục của thân về map
        chung = hop_nhat([hopb[i] for i in tap]); dau_, coi = [], []
        for than in nhom(tap, 1):
            sang = (1 if cao else .76) * max(ds[i].get("noi", 1) for i in than)      # noi: cụm mốc sáng hơn một chút
            p = hop_nhat([hopb[i] for i in than]); n = len(p); ung = []; X, Y = zip(*p); L = max(max(X) - min(X), max(Y) - min(Y))
            for i in range(n):
                a, b, c, e = p[i - 1], p[i], p[(i + 1) % n], p[(i + 2) % n]; l = dai(b, c); canh = min(dai(a, b), dai(c, e))
                if cheo(a, b, c) <= 0 or cheo(b, c, e) <= 0 or (l > 11 and "lon" not in v) or canh < max(2, .5 * l) or l > .8 * L: continue
                nx, ny = (c[1] - b[1]) / l, -(c[0] - b[0]) / l; (x, y), (nx_, ny_) = f([((b[0] + c[0]) / 2 + nx * .4, (b[1] + c[1]) / 2 + ny * .4), (nx, ny)]); ho = not trong(x, y)
                cat = not do and abs(nx) > .5 and abs(b[0] - 40 * round(b[0] / 40)) < .21 and not ho
                if ho or cat: ung.append((not cat, round(nx_ + ny_, 6), i, min(1, l / 2.6, canh / 5) * (1.7 if "lon" in v else 1)))      # mặt quay về camera được ưu tiên
            ung.sort(); so_dau = 2 if L >= 8 else 1 if L >= 5 else 0; dau = {}
            for k, (tu_do, _, i, co) in enumerate(ung):
                if (k < so_dau or not tu_do) and all((i - j) % n not in (1, n - 1) for j in dau): dau[i] = (dem % 2, co); dem += 1
            dau_ += [(p[i], p[(i + 1) % n]) for i in dau]; coi += [c for _, c in dau.values()]; hep_ = min([1] + [c for _, c in dau.values()]); q, g = nan(p, dau, min(.54 if cao else .45, .5 * hep_ + .08)); ra.append({k: v[k] for k in ("lon", "mau") if k in v} | dict(p=f(q), g=g, h=h, do=do, vat=.36 if cao else .26, ha=.3 if cao else .2, loai="than", sang=sang, dai=L, so_dau=len(dau)))
            # một điểm nhận diện mỗi thân, đặt ở khối rộng nhất, cách cái khác ít nhất 9 u
            if L < 6 or (not cao and L < 10) or "lon" in v: continue
            con = 2 if L > 45 else 1
            for i in sorted(than, key=lambda i: -min(ds[i]["w"], ds[i]["d"])):
                o = ds[i]; hep = min(o["w"], o["d"]); x, y = tam_[i]; ngang = o["w"] >= o["d"]
                if any(hypot(o["x"] - a, o["y"] - b) < 9 for a, b, _ in moc) or max(o["w"], o["d"]) < 5: continue
                moc.append((o["x"], o["y"], do)); moc_ += 1; t = ({"mau": v["mau"]} if "mau" in v else {}) | dict(loai="moc", sang=sang, vat=.12, ha=.1)
                if hep >= 5: w, d = (min(6, .5 * o["w"]), min(4, .52 * o["d"])) if ngang else (min(4, .52 * o["w"]), min(6, .5 * o["d"])); ra.append(t | dict(p=f(bat_giac(x, y, w, d, .3 * min(w, d))), h=h + .3, day=h))
                elif hep >= 2.6 and moc_ % 2: r = min(1.9, .56 * hep); ra.append(t | dict(p=f(bat_giac(x, y, r, r, .29 * r)), h=h + .22, day=h)); ra.append(t | dict(p=f(bat_giac(x, y, r * .5, r * .5, .145 * r)), h=h + .34, vat=.06, day=h + .22))
                else:
                    for e in (-.62, .62): ra.append(t | dict(p=f(bat_giac(x + e, y, .5, o["d"] - .1, .06) if ngang else bat_giac(x, y + e, o["w"] - .1, .5, .06)), h=h + .24, vat=.09, day=h))
                con -= 1
                if not con: break
        sang = 1 if cao else .76; hep_ = min([1] + coi); goc = {b for c in dau_ for b in c}      # góc boong ở đầu gãy vát ít để đỡ mép gãy, góc khác vát như thân nên khuất hẳn bên trong
        ra.append(dict(p=f(lui(nan(chung, {}, lambda b: min(.3, .5 * hep_) if b in goc else .55)[0])), h=h * BOONG, loai="boong", sang=sang))
        if do: dem = dem_ + (max(v["w"], v["d"]) >= 6)      # thân xoay không làm đổi dáng mép gãy của thân thẳng dựng sau nó
    return sorted(ra, key=lambda t: t["h"])

# ---------------------------------------------------------------- vẽ
def ghep_tam(t):
    """Đường ghép tấm vỏ của một thân: chỉ kẻ ngang trục dài, thân ngắn cách khoảng 3,5 u, thân từ 9 u cách khoảng 7 u. Trả (gốc x, y, cos, sin, mốc đầu và bước theo từng trục), bước 0 là không có."""
    a = t.get("do", 0) * pi / 180; c, s = cos(a), sin(a); u = [x * c + y * s for x, y in t["p"]], [-x * s + y * c for x, y in t["p"]]; ra = [c, s]
    Ls = [max(q) - min(q) for q in u]
    for q, L in zip(u, Ls): n = round(L / (3.4 if L < 9 else 7 if "lon" not in t else 17)); ra += [min(q), L / n if n > 1 and L == max(Ls) and t["loai"] == "than" else 0]
    return ra

def cat_hop(p, v):
    """Phần đa giác p nằm trong hộp xoay v, kèm cờ cạnh nào chạy trùng thành hộp."""
    q = xoay([(x - v["x"], y - v["y"]) for x, y in p], 0, 0, -v["do"])
    for k, dau, gh in ((0, 1, v["w"] / 2), (0, -1, v["w"] / 2), (1, 1, v["d"] / 2), (1, -1, v["d"] / 2)):
        r = []
        for a, b in zip(q, q[1:] + q[:1]):
            A, B = dau * a[k] <= gh, dau * b[k] <= gh
            if A: r.append(a)
            if A != B: t = (dau * gh - a[k]) / (b[k] - a[k]); r.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t))
        q = r
    mep = [any(abs(abs(a[k]) - g) < 1e-6 and abs(a[k] - b[k]) < 1e-6 for k, g in ((0, v["w"] / 2), (1, v["d"] / 2))) for a, b in zip(q, q[1:] + q[:1])]; return [(x + v["x"], y + v["y"]) for x, y in xoay(q, 0, 0, v["do"])], mep

def ve(m, ts, mo=None, S=2, dut=True, khoet=()):
    """Trả (ảnh RGBA, x + y của mặt đầu tiên mỗi px). Tia nhìn 45 độ: điểm cao h hiện ở đúng px của điểm sàn thấp hơn h x 0,7071 u trên màn,
    nên chỉ cần bản đồ độ cao trên mặt sàn rồi dò lên theo cột px. mo(x, y): phần giữ lại của màu, còn lại chìm vào nền trời. dut=False bỏ mọi nét đứt, cho tờ quá nhỏ.
    khoet: [(đa giác, cờ cạnh hở, cao nóc)] là lòng tàu cắt mái, nhìn thấy sàn và vách trong."""
    U = m.U * S; W, H = m.co[0] * S, m.co[1] * S; b = U * R; hm = max(t["h"] for t in ts); K = int(hm * b) + 2
    cao, ma = Image.new("F", (W, H + K)), Image.new("I", (W, H + K)); dc, dm = ImageDraw.Draw(cao), ImageDraw.Draw(ma); P = lambda c: tuple(S * v for v in m.p(*c)); vl, tam, net = [(0,) * 9], [], []
    # vl: loại (0 mặt trên, 1 vát, 2 mép gãy, 3 boong, 4 mép boong), pháp tuyến, một điểm trên cạnh, bề rộng, cao ở mép ngoài, sắc, mã thân
    for k, t in enumerate(ts):
        tam.append(ghep_tam(t)); q = [P(c) for c in t["p"]]; X, Y = zip(*q)
        if max(X) < 0 or min(X) > W or max(Y) < 0 or min(Y) > H + K: continue
        p, n, ha = t["p"], len(t["p"]), t.get("ha", .0); g = t.get("g") or [0] * n; bo = t["loai"] == "boong"; w = [.2 if bo else .62 if f else t["vat"] for f in g]; r, N = thut(p, w); hb = t["h"] - ha; day = t.get("day", 0)
        for i in range(n):
            j = (i + 1) % n; vl.append((4 if bo else 2 if g[i] else 1, -N[i][0], -N[i][1], *p[i], w[i], hb, t["sang"], k)); dm.polygon([q[i], q[j], P((p[j][0] + r[j][0], p[j][1] + r[j][1])), P((p[i][0] + r[i][0], p[i][1] + r[i][1]))], fill=len(vl) - 1)
            e = lambda v, s_: (p[v][0] + r[v][0] * s_, p[v][1] + r[v][1] * s_, hb + ha * s_); sau = N[i][0] + N[i][1] < 0; dac = t["loai"] == "moc" or bo or g[i]      # cạnh gờ vát nét đứt như Cinder, viền ngoài nét liền
            net += [(e(i, 1), e(j, 1), dac or sau), ((*p[i], day), (*p[j], day), 1), ((*p[i], day), e(i, 0), 1), (e(i, 0), e(i, 1), dac or g[i - 1])]
            if hb > day: net.append((e(i, 0), e(j, 0), dac))
            if g[i]: net += [(e(i, s_), e(j, s_), 1) for s_ in (.3, .74)]
        s_ = max(1, min(24, int(ha * b))) if ha else 1
        for i in range(s_ + 1): e = i / s_; dc.polygon([P((a + c * e, d + f * e)) for (a, d), (c, f) in zip(p, r)], fill=hb + ha * e)
        vl.append((3 if bo else 0, 0, 0, *p[0], 1, t["h"], t["sang"] * (.94 if t["loai"] == "moc" else 1), k)); dm.polygon([P((a + c, d + f)) for (a, d), (c, f) in zip(p, r)], fill=len(vl) - 1)
    ts = list(ts)
    for p, hos, hn in khoet:      # mép vỏ sáng quanh lỗ, rồi sàn
        q = [P(c) for c in p]; tam += [[1, 0, 0, 0, 0, 0]] * 2; ts += [dict(loai="long")] * 2; vl.append((6, 0, 0, *p[0], 1, hn, 1, len(ts) - 2)); vl.append((5, 0, 0, *p[0], 1, .03, 1, len(ts) - 1))
        for i, h_ in enumerate(hos):
            j = (i + 1) % len(p)
            if not h_: dm.line((q[i], q[j]), fill=len(vl) - 2, width=round(1.3 * U)); net += [((*p[i], hn), (*p[j], hn), 1), ((*p[i], .03), (*p[j], .03), 1)]
        dc.polygon(q, fill=.03); dm.polygon(q, fill=len(vl) - 1)
    cao, ma = np.asarray(cao), np.asarray(ma); k_ = np.full((H, W), -1, np.int16); con = np.ones((H, W), bool)
    for k in range(K - 1, -1, -1): c = con & (cao[k:k + H] > k / b); k_[c] = k; con &= ~c
    Y, X = np.nonzero(k_ >= 0); k = k_[Y, X]; h = cao[Y + k, X]; j = ma[Y + k, X]; z = k / b; V = np.array(vl, np.float32)[j]; loai, nx, ny, ax, ay, w, hb, sang, than = V.T
    A = (X / S - m.x0) / (m.U * R); B = (m.y0 - (Y + k) / S) * 2 / m.U; x, y = (A + B) / 2, (B - A) / 2; f = lambda c, gt: np.where(c[:, None], gt, mau)
    tuong = (z < np.where((loai == 1) | (loai == 2), hb, h) - 1.6 / b) & ((loai == 1) | (loai == 2) | (loai == 4) | (h - z > 2.5 / b)); sau_ = np.clip(-((x - ax) * nx + (y - ay) * ny) / np.maximum(w, .01), 0, 1)
    phai = np.clip((nx - ny + 1) / 2, 0, 1)[:, None]; go, vach = (NEN * (q[0] * (1 - phai) + q[1] * phai) for q in (GO, VACH)); vat = (loai == 1) & ~tuong
    mau = np.where((vat & (sau_ < .3) & (sau_ > .1))[:, None], go * 1.16, go)      # vệt sáng ở mép, nằm trong viền mực
    mau = f(loai == 0, NEN); mau = f(loai == 2, np.where(((sau_ < .3) | (sau_ > .74))[:, None], VO_SANG, LOI)); mau = f(loai == 3, LOI * 1.12); mau = f(loai == 4, VO_SANG * .86); o_ = np.abs((x * .866 + y * .5) % 6 - 3) > 3 - max(.05, .7 / m.U); mau = f(loai == 5, np.array((74, 74, 112), np.float32) * np.where(o_, .74, 1)[:, None])      # sàn lòng tàu có sườn ngang cách 6 u, theo hướng Sống Tàu
    mau = f(loai == 6, VO_SANG * 1.05); mau = f(tuong, vach)
    mau = mau * (sang * (1 + np.where(tuong | (loai != 0), HAT["vach"] + (HAT["vach phai"] - HAT["vach"]) * phai[:, 0], HAT["noc"]) * np.kron(hat(m.U, m.co, (m.x0, m.y0)), np.ones((S, S), np.float32))[Y, X]))[:, None]
    mau *= np.array([t.get("mau", (1, 1, 1)) for t in ts], np.float32)[than.astype(int)]      # mau: sơn riêng của một thân
    # đường ghép tấm vỏ: nét đứt tối, chạy ngang nóc rồi xuống vách
    tm = np.array(tam, np.float32)[than.astype(int)].T; u, v = x * tm[0] + y * tm[1], y * tm[0] - x * tm[1]; ghep = np.zeros(len(x), bool); than_ = np.array([t["loai"] == "than" for t in ts])[than.astype(int)] & (loai < 2)
    manh = lambda a, b: (np.hypot(R, .5) / np.hypot((a - b) * R, (a + b) * .5), np.maximum(np.abs(b + a), .05))      # camera ép nét khác nhau theo hướng (a, b) của nét: trên nóc, trên vách
    lon = np.array([t.get("lon", 1) for t in ts], np.float32)[than.astype(int)]      # thân khổng lồ: đường ghép dày và liền, thấy được cả ở tờ nhỏ
    for q, o, a0, buoc, n_, (day_n, day_v) in ((u, v, tm[2], tm[3], nx * tm[0] + ny * tm[1], manh(-tm[1], tm[0])), (v, u, tm[4], tm[5], ny * tm[0] - nx * tm[1], manh(tm[0], tm[1]))):
        c = np.round((q - a0) / np.maximum(buoc, .01)); xa = np.abs(q - a0 - c * buoc); doc = np.where(tuong, z, o); ghep |= than_ & (buoc > 0) & (c > 0) & (np.abs(n_) < .5) & (xa < NET_GHEP / 2 * lon / np.where(tuong, .707 * day_v, .816 * day_n)) & ((doc % sum(DUT) < DUT[0]) | (lon > 1))
    # dấu nhỏ trên nóc như Cinder: chữ thập hoặc ba đinh tán, thưa, khoảng 40% ô 6 u
    cx, cy = np.floor(u / 6), np.floor(v / 6); ng = lambda k: np.modf(np.abs(np.sin(cx * 12.9898 + cy * 78.233 + k) * 43758.5453))[0]; dx, dy = (u - (cx + .25 + .5 * ng(1)) * 6), (v - (cy + .25 + .5 * ng(2)) * 6); r_ = lambda e: np.hypot(dx - e, dy)
    thap = (np.minimum(np.abs(dx), np.abs(dy)) < .024) & (np.maximum(np.abs(dx), np.abs(dy)) < .16); dinh = np.any([np.abs(r_(e) - .055) < .022 for e in (-.24, 0, .24)], 0); ghep |= (loai == 0) & than_ & ((thap & (ng(3) < .2)) | (dinh & (ng(3) > .8)))
    mau = f(ghep & (dut | (lon > 1)), MUC_NET * 1.15 * np.where(lon > 1, 1.7, 1)[:, None]); o = np.zeros((H, W, 4), np.float32); o[Y, X, :3] = mau; o[Y, X, 3] = 255; sd = np.full((H, W), 1e6, np.float32); sd[Y, X] = B
    # nét mực theo cạnh khối: lấy mẫu dọc cạnh, chỗ bị che thì bỏ
    l = Image.new("L", (W, H)); d = ImageDraw.Draw(l); thay = maximum_filter(sd, 3); day_ = max(1, round(NET * U))
    for a, c, lien in net:
        L = hypot(*(p - q for p, q in zip(a, c))); n = max(2, int(L / .07) + 1); e = np.linspace(0, 1, n); q = np.outer(1 - e, a) + np.outer(e, c); X, Y = (S * v for v in m.p(*q.T)); iX, iY = X.astype(int), Y.astype(int); hien = (iX >= 0) & (iY >= 0) & (iX < W) & (iY < H); hien[hien] = thay[iY[hien], iX[hien]] >= (q[:, 0] + q[:, 1])[hien] - .06
        if not lien and not dut: continue
        if not lien: hien &= (e * L) % sum(DUT) < DUT[0]
        for i in np.flatnonzero(hien[:-1] & hien[1:]): d.line((X[i], Y[i], X[i + 1], Y[i + 1]), fill=255, width=day_)
    v = np.asarray(l)[..., None] / 255.; o[..., :3] = o[..., :3] * (1 - v) + MUC_NET * v; o[..., 3] = np.maximum(o[..., 3], v[..., 0] * 255)
    if mo:
        yy, xx = np.nonzero(o[..., 3]); kk = np.maximum(k_[yy, xx], 0); a = (xx / S - m.x0) / (m.U * R); bb = (m.y0 - (yy + kk) / S) * 2 / m.U; o[yy, xx, 3] *= mo((a + bb) / 2, (bb - a) / 2)
    return Image.fromarray(np.clip(o, 0, 255).astype("uint8")).resize(m.co, Image.BOX), sd[::S, ::S]

if __name__ == "__main__":      # tự kiểm: hợp khối đúng diện tích, mọi hình nằm trong chân va chạm
    p = hop_nhat([(0, 0, 4, 2), (4, .5, 9, 3)]); assert abs(dt(p) - 20.5) < 1e-6
    for t in dung([dict(x=5, y=1, w=10, d=4, do=0, h=2.4), dict(x=15, y=1, w=10, d=3, do=0, h=2.4)]): assert all(-1e-6 <= x <= 20 + 1e-6 and -1 - 1e-6 <= y <= 3 + 1e-6 for x, y in t["p"]), t
    khoi = ((5, 1, 10, 4), (5, 4, 4, 2)); goc0 = dung([dict(x=x, y=y, w=w, d=d, do=0, h=2.4) for x, y, w, d in khoi])
    for do in (25, 45, 70, 90, -160):      # xoay cả cụm khối: vẫn liền một thân, đủ phần, nằm trọn trong chân đã xoay
        b = dung([dict(zip("xy", xoay([(x, y)], 0, 0, do)[0]), w=w, d=d, do=do, h=2.4) for x, y, w, d in khoi]); assert [t["loai"] for t in goc0] == [t["loai"] for t in b], do
        for t in b: assert all(any(abs(X - x) < w / 2 + 1e-4 and abs(Y - y) < d / 2 + 1e-4 for x, y, w, d in khoi) for X, Y in xoay(t["p"], 0, 0, -do)), do
    print("ổn")
