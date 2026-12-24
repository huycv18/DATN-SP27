"""ART-67: tách đồ vật cứng thành file vẽ nhiều lớp, theo cách của hòm SLV-111. Mỗi món chỉ khai báo đường viền bộ phận, xem dung_cu.py.

Bộ phận là dict, xếp từ TRÊN xuống:
    ten, P: đường viền đi giữa nét mực, chấm tay lệch vài px cũng được, máy kéo vào giữa nét. Chỗ khuất vẽ tiếp theo hình thật
    lo: viền lỗ thủng thật (lòng vòng phát), hoặc danh sách nhiều lỗ          con: bộ phận nhỏ nằm trên nó, vào cùng nhóm (ốc, đèn)
    tron=k: ép viền thành đường cong trơn k họa âm, 1 là bầu dục đúng (ốc, đèn, vành)     mien=[đa giác]: chia mảng màu khi vẽ bù, mỗi mảng chỉ lấy màu của mình
    chon=hàm(rgb): mảng sơn không có viền (vạch cắt), lấy theo màu trong vùng P. Kèm net_=[(đầu, cuối, bề dày)] và son=rgb thì vẽ lại bằng các nét đó, hoặc hinh_=hàm(khổ) trả độ phủ mới
    lang=[đa giác]: trong vùng này viền kéo theo đường may nhưng không vẽ nét
    nhon=True: cạnh dài nối vào góc gấp thì giữ thẳng, không phồng     ke=px: bề rộng dải sát thứ nằm trên không lấy màu (5), hạ xuống khi khe hẹp
    goc=True: hình răng cưa góc nhọn, dùng thẳng các điểm đã chấm     dung=[đa giác]: trong vùng này viền là mép mềm không có nét, giữ đúng điểm đã chấm     yen=[đa giác]: cũng giữ đúng điểm đã chấm nhưng vẫn có nét
    mep=[đa giác]: mép tan không có nét mực (miệng loa nóng), giữ nguyên độ trong của tranh gốc     nong=True: nét ngả màu nóng, giữ sắc của nét gốc
    gach=True: nét gạch nằm trong vùng bóng đổ cũng đi theo nó
    lan=(ngang, dọc, dốc): hướng kéo màu khi vẽ bù    to=[(đa giác, rgb, bề dày nét)]: tô đè chỗ tranh gốc sai
    bong=px: bóng đổ sát quanh nó, hoặc bong=[đa giác]: vùng bóng đổ nằm trên bộ phận dưới. Bóng tách thành lớp riêng đi theo nó
python -B -X utf8 do_vat.py -> tự kiểm"""
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

MAU_BONG = np.array((.2, .27, .46))  # một màu bóng đổ cho mọi món, đo từ hòm SLV-111. Đo riêng từng chỗ thì bóng trên nền đậm ngả màu nền, dời ra thành vết bẩn
gan = lambda m, n: nd.binary_dilation(m, iterations=n) if n else m


def cong(P, n=10, nhon=False):
    """Đường kín trơn qua các điểm (Catmull-Rom hướng tâm, không thắt nút ở góc gấp)."""
    P = np.array(P, float)
    if nhon:
        v = np.roll(P, -1, 0) - P
        dai, q = np.hypot(*v.T) + 1e-6, []
        gap = (v * np.roll(v, 1, 0)).sum(1) / dai / np.roll(dai, 1) < .8  # góc gấp quá 37 độ ở đỉnh i
        for i in range(len(P)):
            j = (i + 1) % len(P)
            q += [P[i]] + ([P[i] + v[i] * .2] if gap[i] and dai[i] > 24 else []) + ([P[i] + v[i] * .8] if gap[j] and dai[i] > 24 else [])
        P = np.array(q)
    ra = []
    for i in range(len(P)):
        a, b, c, d = P[i - 1], P[i], P[(i + 1) % len(P)], P[(i + 2) % len(P)]
        t1 = np.hypot(*(b - a)) ** .5 + 1e-6
        t2 = t1 + np.hypot(*(c - b)) ** .5 + 1e-6
        t3 = t2 + np.hypot(*(d - c)) ** .5 + 1e-6
        t = np.linspace(t1, t2, n, endpoint=False)[:, None]
        x, y, z = (t1 - t) / t1 * a + t / t1 * b, (t2 - t) / (t2 - t1) * b + (t - t1) / (t2 - t1) * c, (t3 - t) / (t3 - t2) * c + (t - t2) / (t3 - t2) * d
        x, y = (t2 - t) / t2 * x + t / t2 * y, (t3 - t) / (t3 - t1) * y + (t - t1) / (t3 - t1) * z
        ra.append((t2 - t) / (t2 - t1) * x + (t - t1) / (t2 - t1) * y)
    return np.concatenate(ra)


def tron(x, y, rx, ry=None):
    t = np.linspace(0, 2 * np.pi, 14, endpoint=False)
    return [(x + rx * np.cos(k), y + (ry or rx) * np.sin(k)) for k in t]


def ve(co, P, day=None, S=6):
    """Độ phủ 0..1 của đa giác (day=None) hoặc của nét liền dày `day` px đi theo P."""
    P = np.asarray(P, float)
    le = 8
    x0, y0 = np.maximum(np.floor(P.min(0)).astype(int) - le, 0)
    x1, y1 = np.minimum(np.ceil(P.max(0)).astype(int) + le, co)
    m = Image.new("L", ((x1 - x0) * S, (y1 - y0) * S))
    d = ImageDraw.Draw(m)
    Q = [((x - x0 + .5) * S, (y - y0 + .5) * S) for x, y in P]
    if day is None:
        d.polygon(Q, fill=255)
    else:
        for i, (q, k) in enumerate(zip(Q, np.broadcast_to(day, len(Q)) * S / 2)):
            if k < S * .3:
                continue
            d.ellipse((q[0] - k, q[1] - k, q[0] + k, q[1] + k), fill=255)
            d.line([Q[i - 1], q], fill=255, width=max(1, round(2 * k)))
    ra = np.zeros((co[1], co[0]), "f4")
    ra[y0:y1, x0:x1] = np.asarray(m.resize((x1 - x0, y1 - y0), Image.BOX), "f4") / 255
    return ra


def do_toi(G, al):
    """Độ đậm của nét mực 0..1, so với màu ngay cạnh nên dùng được cả trên mảng sẫm."""
    y = nd.gaussian_filter(np.where(al > .15, G @ (.299, .587, .114), 235), .4)
    q = np.arange(-6, 7)
    k = np.hypot(q[:, None], q) <= 6.3
    dong = np.minimum(nd.grey_closing(y, footprint=k), np.maximum(np.percentile(y[al > .5], 60) * 1.1, y))
    return np.clip((dong - y) / np.maximum(dong - 12, 14), 0, 1) * al


def hut_net(P, toi, khuat, tron=0, yen=None):
    """Kéo đường viền vào đúng giữa nét mực: lượt đầu dò rộng, lượt sau dò hẹp. Chỗ khuất nối tiếp độ lệch của hai đầu thấy được. Trả đường và bề dày nét."""
    for tam in (7, 3.5, 3):
        P = np.concatenate([np.linspace(a, b, max(1, round(np.hypot(*(b - a)) / 1.5)), endpoint=False) for a, b in zip(P, np.roll(P, -1, 0))])
        t = np.roll(P, -2, 0) - np.roll(P, 2, 0)
        n = np.stack([-t[:, 1], t[:, 0]], 1) / (np.hypot(*t.T)[:, None] + 1e-9)
        s = np.arange(-tam, tam + .1, .5)
        q = P[:, None] + n[:, None] * s[None, :, None]
        w = nd.map_coordinates(toi, [q[..., 1], q[..., 0]], order=1) ** 2 * np.exp(-(s / tam) ** 2) + 1e-6
        thay = (w.max(1) > .12) & (nd.map_coordinates(khuat.astype(float), [P[:, 1], P[:, 0]], order=1) < .1)
        if thay.sum() < 8:
            return P, np.full(len(P), 4.)
        i, j = np.arange(len(P)), np.flatnonzero(thay)
        d = nd.median_filter((w * s).sum(1) / w.sum(1), 9, mode="wrap")
        d = np.interp(i, j, d[thay], period=len(P))
        if yen is not None:
            d = d * (nd.map_coordinates(yen, [P[:, 1], P[:, 0]], order=1) < .5)
        P = P + n * nd.gaussian_filter1d(d, 4, mode="wrap")[:, None]
        if tron:
            f = np.fft.fft(P[:, 0] + 1j * P[:, 1])
            f[tron + 1:len(f) - tron] = 0
            f = np.fft.ifft(f)
            P = np.stack([f.real, f.imag], 1)
    q = P[:, None] + n[:, None] * s[None, :, None]
    b = (nd.map_coordinates(toi, [q[..., 1], q[..., 0]], order=1) > .45).sum(1) * .5
    day = nd.gaussian_filter1d(np.interp(i, j, nd.median_filter(b[thay], 15), period=len(P)), 10, mode="wrap")
    # đoạn thấy được mà tranh gốc không có nét thì không tự thêm nét
    co = thay | (nd.map_coordinates(khuat.astype(float), [P[:, 1], P[:, 0]], order=1) >= .1)
    return P, np.clip(day, 2, 6) * nd.gaussian_filter1d(nd.median_filter(co.astype(float), 25, mode="wrap"), 2, mode="wrap")


def khop(P, toi, tam=14):
    """Dời và co nhẹ đường viền mượn từ món khác cho trùng nét mực của món này. toi: bản đồ mực đã làm nhòe."""
    P = np.array(P, float)
    c, v = P.mean(0), cong(P, 4)
    tot = (-1, None)
    for buoc, tam_, ti in ((3, tam, (.96, .98, 1, 1.02, 1.04)), (1, 3, (.99, 1, 1.01))):
        g = tot[1] or (0, 0, 1, 1)
        for kx in ti:
            for ky in ti:
                q = (v - c) * (g[2] * kx, g[3] * ky) + c
                for dx in np.arange(-tam_, tam_ + .1, buoc):
                    for dy in np.arange(-tam_, tam_ + .1, buoc):
                        x, y = (q + (g[0] + dx, g[1] + dy)).round().astype(int).T
                        d = toi[y.clip(0, toi.shape[0] - 1), x.clip(0, toi.shape[1] - 1)].mean() - .0008 * np.hypot(dx, dy)
                        if d > tot[0]:
                            tot = (d, (g[0] + dx, g[1] + dy, g[2] * kx, g[3] * ky))
    dx, dy, kx, ky = tot[1]
    return (P - c) * (kx, ky) + c + (dx, dy)


def lap(G, biet, lan):
    """Màu vẽ bù ở mọi điểm, lấy từ chỗ đã biết, kéo theo hướng `lan`. Xa quá tầm thì lấy màu gần nhất."""
    sx, sy, doc = lan
    yy, xx = np.mgrid[:G.shape[0], :G.shape[1]].astype(float)

    def nghieng(a, k):
        return nd.map_coordinates(a, [yy + k * xx, xx], order=1, mode="nearest") if doc else a

    b = biet.astype(float)
    ra = np.zeros_like(G)
    con = np.ones(biet.shape)
    for m in (1, 2.5, 6):
        w = nd.gaussian_filter(nghieng(b, doc), (sy * m, sx * m))
        tu = np.dstack([nghieng(nd.gaussian_filter(nghieng(G[..., c] * b, doc), (sy * m, sx * m)) / (w + 1e-6), -doc) for c in range(3)])
        q = np.clip(nghieng(w, -doc) / .06, 0, 1) * con
        ra += tu * q[..., None]
        con = con - q
    i = nd.distance_transform_edt(~biet, return_distances=False, return_indices=True)
    g = nd.gaussian_filter(G[i[0], i[1]], (4, 4, 0))
    return ra + g * con[..., None]


def hat(G, biet):
    """Hạt giấy bốc từ chính vùng thấy được."""
    r = G - nd.gaussian_filter(G, (1.5, 1.5, 0))
    y, x = np.nonzero(nd.binary_erosion(biet, iterations=3))
    if len(y) < 60:
        return 0
    k = np.random.default_rng(3).integers(0, len(y), biet.shape)
    n = r[y[k], x[k]].mean(2)
    n = nd.gaussian_filter(n, .7)
    return (n / n.std() * np.clip(r[y, x].mean(1), -12, 12).std())[..., None]


def trai(bo, cha=None):
    """Cây bộ phận -> danh sách phẳng từ trên xuống, con đứng trước cha."""
    for p in bo:
        yield from trai(p.get("con", ()), p)
        p["cha"] = cha
        p.setdefault("yen", [])
        p.setdefault("dung", [])
        yield p


def tach_vat(goc, bo):
    """goc: ảnh RGBA. Thêm vào từng bộ phận: phu, mau, net, chi_tiet, muc, bong_rgb, bong_a (float, cả khổ)."""
    A = np.asarray(goc.convert("RGBA")).astype(float)
    al, G = A[..., 3] / 255, A[..., :3]
    co = goc.size
    i = nd.distance_transform_edt(al < .9, return_distances=False, return_indices=True)
    G = np.where((al < .9)[..., None], G[i[0], i[1]], G)
    toi = do_toi(G, al)
    ds = list(trai(bo))
    che = np.zeros(al.shape, bool)
    vien_moi = np.zeros(al.shape, "f4")
    # lỗ nhìn xuyên nằm kín trong hình: mọi bộ phận đi qua đó đều phải thủng theo
    l, n = nd.label(al < .3)
    ngoai = np.unique(np.concatenate([l[0], l[-1], l[:, 0], l[:, -1]]))
    lo = gan((l > 0) & ~np.isin(l, ngoai) & (np.bincount(l.ravel())[l] > 6), 2)
    for p in ds:
        khuat = gan(che, 5) | np.any([ve(co, q) > .5 for q in p["dung"]] or [che], 0)
        if "chon" in p:
            p["vien"], p["day"] = np.array(p["P"], float), np.zeros(len(p["P"]))
            k = nd.binary_fill_holes(nd.binary_opening(p["chon"](G) & (ve(co, p["P"]) > .5)))
            p["phu"], p["net"] = nd.gaussian_filter(nd.binary_dilation(k).astype(float), .7), np.zeros(al.shape)
            p["xoa"] = k
            if "hinh_" in p:
                p["phu"] = p["hinh_"](co)
            if "net_" in p:
                p["phu"] = np.max([ve(co, [(np.array(a) + b) / 2 + u * np.array((np.subtract(b, a) / 2)) + v * d / 2 * np.array((-(b[1] - a[1]), b[0] - a[0])) / np.hypot(*np.subtract(b, a)) for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1))]) for a, b, d in p["net_"]], 0)
        elif p.get("goc"):
            p["vien"], p["day"] = np.array(p["P"], float), np.full(len(p["P"]), 3.2)
        else:
            p["vien"], p["day"] = hut_net(cong(p["P"], nhon=p.get("nhon", False)), toi, khuat, p.get("tron", 0), np.max([ve(co, q) for q in [*p["yen"], *p["dung"]]], 0) if p["yen"] or p["dung"] else None)
        cv = [c["vien"] for c in p.get("con", ()) if "chon" not in c and not c.get("tron")]
        if cv and p.get("nhon"):  # mép cha chạy trùng mép con thì theo đúng mép con, không thò ra ngoài
            q = np.concatenate(cv)
            d = np.hypot(*(p["vien"][:, None] - q[None]).transpose(2, 0, 1))
            k = (d.min(1) < 9) & (nd.map_coordinates(gan(che, 5).astype(float), p["vien"].T[::-1], order=1) > .5)
            p["vien"] = p["vien"] + nd.gaussian_filter1d((q[d.argmin(1)] - p["vien"]) * k[:, None], 5, axis=0, mode="wrap")
        if p["dung"]:
            x, y = p["vien"].T
            k = nd.map_coordinates(np.max([ve(co, q) for q in p["dung"]], 0), [y, x], order=1) > .5
            p["day"] = p["day"] * nd.gaussian_filter1d(1. - k, 2, mode="wrap")
        if "chon" not in p:
            p["phu"], p["net"] = ve(co, p["vien"]), ve(co, p["vien"], p["day"])
        for q in [] if "lo" not in p else p["lo"] if isinstance(p["lo"][0], list) else [p["lo"]]:
            v, d = hut_net(cong(q), toi, khuat, p.get("tron", 0))
            p["phu"], p["net"] = p["phu"] - ve(co, v), np.maximum(p["net"], ve(co, v, d))
        if "lang" in p:
            p["net"] = p["net"] * (1 - np.max([ve(co, q) for q in p["lang"]], 0))
        k = lo & (p["phu"] > .3)
        if k.any() and p.get("nhon"):
            p["phu"], p["net"] = np.where(k, al, p["phu"]), np.where(k, np.minimum(p["net"], al), p["net"])
        x, y = np.clip(p["vien"].round().astype(int), 0, np.array(co) - 1).T
        k = (toi[y, x] > .5) & ~khuat[y, x]
        p["muc"] = np.median(G[y, x][k], 0) if k.sum() > 8 else None
        p["vung"] = p["phu"] > .5
        p["thay"] = p["vung"] & ~che & (al > .9)
        vien_moi = np.maximum(vien_moi, p["net"] * ~che)  # chỉ nét thấy được, nét khuất không được cắt vào hình nằm trên
        che |= p["vung"] | gan(p.get("xoa", ~al.astype(bool) & False), p.get("no_", 1))
        p["bong_a"], p["bong_rgb"], p["gach_a"] = np.zeros(al.shape), np.zeros_like(G), np.zeros(al.shape)
    chung = np.median([p["muc"] for p in ds if p["muc"] is not None], 0)
    sat = gan(vien_moi > .02, 2)
    muc_goc = gan(toi > .3, 2) | sat
    for n, p in enumerate(ds):
        # nét đậm nhạt gần nhau dùng chung một màu mực, chỉ giữ riêng khi khác hẳn (viền mắt sáng)
        p["muc"] = chung if p["muc"] is None or np.abs(p["muc"] - chung).max() < 30 else p["muc"]
        yy, xx = np.nonzero(p["phu"] > 0)
        o = np.s_[max(yy.min() - 24, 0):yy.max() + 25, max(xx.min() - 24, 0):xx.max() + 25]
        g, thay, vung, t = G[o], p["thay"][o], p["vung"][o], toi[o]
        ke = gan(p["vung"] & ~p["thay"] & (al > .9), p.get("ke", 5))[o]  # sát mép thứ nằm trên: tranh gốc có vành sáng quanh nét, giữ lại thì nhấc ra còn in hình
        biet = thay & ~muc_goc[o] & ~ke
        lan = p.get("lan", (10, 10, 0))
        # vùng bóng do bộ phận nằm trên đổ xuống: coi như chưa biết màu
        do = []
        for u in ds[:n]:
            b = u.get("bong")
            if b is None:
                continue
            v = gan(u["vung"][o], b) & ~u["vung"][o] if isinstance(b, int) else gan(np.any([ve(co, q)[o] > .5 for q in b], 0), 7)
            v &= thay
            if v.sum() > 10:
                do.append((u, v))
        bi = np.any([v for _, v in do], 0) if do else np.zeros_like(thay)
        if (biet & ~bi).sum() < 30:
            biet = biet | nd.binary_erosion(thay, iterations=1)
        nen, con = lap(g, biet & ~bi, lan), np.ones_like(thay)
        mien = [P if isinstance(P[0], list) else (P, lan) for P in p.get("mien", ())]  # mảng có hướng kéo màu riêng thì ghi (đa giác, lan)
        for P, h in mien:
            k = ve(co, P)
            con &= ~(k[o] > 0)
            q = lap(g, biet & ~bi & (k[o] > .99), h)
            nen = nen * (1 - k[o][..., None]) + q * k[o][..., None]
        if "mien" in p:
            k = np.max([ve(co, P)[o] for P, _ in mien], 0)[..., None]
            nen = nen * k + lap(g, biet & ~bi & con, lan) * (1 - k)
        # chỗ giáp phần thấy được thì chỉnh cho liền màu, càng vào sâu càng về màu vẽ bù
        k = (biet & ~bi).astype(float)
        w = nd.gaussian_filter(k, 7)
        nen = nen + np.dstack([nd.gaussian_filter(((nd.gaussian_filter(g[..., c] * k, 1.5) / (nd.gaussian_filter(k, 1.5) + 1e-6)) - nen[..., c]) * k, 7) for c in range(3)]) / (w[..., None] + .06)
        # màu sát nét: lấp bằng màu ngay cạnh, còn điểm sạch thì giữ nguyên tranh gốc
        m = lap(g, biet, (2.5, 2.5, 0))
        giu = biet | thay & (t < .2) & ((np.abs(g - m).max(2) < 18) | (g.min(2) >= m.min(2) - 6) & ~ke) & (~ke | (np.abs(g - m).max(2) < 9))
        m = np.where(giu[..., None], g, m)
        ti = nd.gaussian_filter(m, (.7, .7, 0)) / np.maximum(nen, 1)
        dam = np.zeros_like(thay)
        for u, v in do:
            r = 1 - ti.mean(2)
            loi = v & (r > .08)
            if not loi.any():
                continue
            mau = MAU_BONG
            a = np.clip(r / max((1 - mau).mean(), .05), 0, 1) * nd.gaussian_filter(nd.binary_opening(loi, iterations=1).astype(float), .8)
            if u.get("gach"):  # giữa các nét gạch không đo được bóng, lấy theo chỗ bóng gần nhất
                i = nd.distance_transform_edt(~(v & biet), return_distances=False, return_indices=True)
                a = np.where(biet, a, a[i[0], i[1]])
            a = a * v
            dam |= a > .02
            u["bong_a"][o] = np.where(v, a, u["bong_a"][o])
            u["bong_rgb"][o] = np.where(v[..., None], mau * 255, u["bong_rgb"][o])
        bi = dam
        thieu = ~thay | bi | gan(~thay & vung, 3) & ~giu
        m = np.where(thieu[..., None], nen + hat(g, biet), m)
        # nét mực trong lòng bộ phận: giải G = mực trộn màu. Nét dài hoặc dính viền là Nét, còn lại là Chi tiết
        kd = p["muc"] - (m if not do else np.where(bi[..., None], m * (1 - sum(u["bong_a"][o][..., None] * (1 - u["bong_rgb"][o] / 255) for u, _ in do).clip(0, 1)), m))
        q = ((g - (p["muc"] - kd)) * kd).sum(2) / np.maximum((kd ** 2).sum(2), 60)
        q = np.where(gan(t > .25, 1) & thay & ~(vien_moi[o] > .3), np.clip(q * 1.08 - .08, 0, 1), 0)
        l, kmax = nd.label(q > .2, np.ones((3, 3)))
        q = np.where(gan(np.bincount(l.ravel())[l] * (l > 0) > 4, 1), q, 0)
        k = np.bincount(l.ravel(), ke.ravel()) > .75 * np.bincount(l.ravel())  # rìa nét của thứ nằm trên, không phải nét của bộ phận này
        k[0] = False
        q = np.where(gan(k[l], 2) & ke, 0, q)
        for u, v in do:
            if not u.get("gach"):  # vệt mờ ở rìa bóng không phải nét
                k = (np.bincount(l.ravel(), v.ravel()) > .8 * np.bincount(l.ravel())) & (nd.maximum(q, l, range(kmax + 1)) < (.85 if isinstance(u.get("bong"), int) else .6))
                k[0] = False
                q = np.where(gan(k[l], 1), 0, q)
        dai = np.zeros(kmax + 1, bool)
        for c, h in enumerate(nd.find_objects(l), 1):
            dai[c] = np.hypot(h[0].stop - h[0].start, h[1].stop - h[1].start) > 90
        dai = gan(dai[l], 2)
        p["net"][o] = np.maximum(p["net"][o], np.where(dai, q, 0))
        ct = np.where(dai, 0, q)
        for u, v in do:
            if u.get("gach"):
                k = np.bincount(l.ravel(), v.ravel()) > .5 * np.bincount(l.ravel())
                k[0] = False
                k = gan(k[l], 1)
                u["gach_a"][o], ct = np.where(k, ct, u["gach_a"][o]), np.where(k, 0, ct)
        for P, mau, day in p.get("to", ()):
            w = cong(P) if len(P) > 4 else np.array(P, float)
            k = ve(co, w)[o][..., None]
            m = m * (1 - k) + (np.array(mau, float) + hat(g, biet)) * k
            ct = ct * (1 - k[..., 0])
            p["net"][o] = np.maximum(p["net"][o] * (1 - (k[..., 0] > .5) * (cha_net(p, co)[o] < .02)), ve(co, w, day)[o]) if day else p["net"][o]
        if p.get("nong"):
            k = np.clip(q, 0, .8)[..., None]
            m = np.where(thay[..., None] & (q[..., None] < .8), (g - p["muc"] * k) / (1 - k), m)
        for P in p.get("mep", ()):
            k = (ve(co, P)[o] > .5) & ~np.any([u["vung"][o] for u in ds[:n]] or [np.zeros_like(thay)], 0)
            m = np.where(k[..., None], A[o][..., :3], m)
            ct = np.where(k, 0, ct)
            p["net"][o], p["phu"][o] = np.where(k, 0, p["net"][o]), np.where(k, al[o], p["phu"][o])
        if "son" in p:
            m, ct = np.array(p["son"], float) + hat(g, biet) * .5, ct * 0
            p["net"][o] = 0
        p["mau"], p["chi_tiet"] = np.zeros_like(G), np.zeros(al.shape)
        p["mau"][o], p["chi_tiet"][o] = m.clip(0, 255), np.minimum(ct, 1 - p["net"][o])
    return ds


def cha_net(p, co):
    return ve(co, p["vien"], p["day"])


def phang(p):
    """Màu phẳng của bộ phận: lấy ở quãng sáng vừa. Lấy màu giữa thì chỗ sáng phải bù bằng lớp Sáng, đổi màu sẽ ám màu cũ."""
    k = p["mau"][p["phu"] > .98]
    y = k.mean(1)
    a, b = np.percentile(y, (60, 88))
    return np.round(np.median(k[(y >= a) & (y <= b)], 0))


def lop(rgb, duc):
    return Image.fromarray(np.dstack([np.broadcast_to(rgb, duc.shape + (3,)), duc * 255]).round().clip(0, 255).astype("uint8"))


def bong_sang(mau, F):
    """Tách màu thật thành lớp Bóng (nhân) và Sáng (screen) đặt trên màu phẳng F."""
    mau = np.round(mau)
    bong = np.clip(mau / np.maximum(F, 1), 0, 1)
    bong = np.round(np.maximum(bong, .7 * np.clip((120 - F) / 120, 0, 1) * bong.max(2, keepdims=True)) * 255)  # kênh màu vốn tối thì không cho bóng ép về 0, để đổi màu bộ phận mặt tối theo màu mới
    d = np.round(F * bong / 255)
    return bong, 255 * np.clip(1 - (255 - mau) / np.maximum(255 - d, 1), 0, 1)


def nhom(p, le):
    """Bộ phận -> nhóm lớp cho file_ve.ghi. Pass Through để bóng đổ ăn xuống thứ bên dưới."""
    F = phang(p)
    bong, sang = bong_sang(p["mau"], F)
    co = (p["phu"] > 0).astype(float)
    tren, duoi = co * (sang.max(2) > 1.5), co * (bong.min(2) < 253.5)  # chỗ không sáng không tối thì bỏ trống cho nhẹ file
    con = [nhom(c, le) for c in p.get("con", ())]
    for ten, im, k in (("Nét", lop(p["muc"], p["net"]), {}), ("Chi tiết", lop(p["muc"], p["chi_tiet"]), {}), ("Sáng", lop(sang, tren), dict(hoa_tron="Screen", kep=True)), ("Bóng", lop(bong, duoi), dict(hoa_tron="Multiply", kep=True)),
                       ("Màu phẳng", lop(F, p["phu"]), {}), ("Gạch bóng đổ", lop(p["muc"], p["gach_a"]), {}), ("Bóng đổ", lop(p["bong_rgb"], p["bong_a"]), dict(hoa_tron="Multiply"))):
        b = im.getbbox(alpha_only=True)
        if b and im.getchannel("A").getextrema()[1] > 20:
            con.append(dict(ten=ten, anh=im.crop(b), x=b[0] + le, y=b[1] + le, **k))
    return dict(ten=p["ten"], hoa_tron="Pass Through", con=con)


if __name__ == "__main__":
    # hình thử: thân chữ nhật, nắp tròn che một góc
    n = Image.new("RGBA", (1200, 800))
    d = ImageDraw.Draw(n)
    d.rectangle((200, 240, 1000, 640), fill="#77A9A4", outline="#292E41", width=20)
    d.ellipse((120, 160, 480, 520), fill="#E4D9D2", outline="#292E41", width=20)
    n = n.resize((300, 200), Image.LANCZOS)
    bo = [dict(ten="Nắp", P=tron(74, 86, 43)), dict(ten="Thân", P=[(54, 62), (54, 62), (247, 64), (247, 64), (249, 157), (249, 157), (53, 156), (53, 156)])]
    nap, than = tach_vat(n, bo)
    x, y = than["vien"].T
    assert abs(nap["vien"][:, 0].min() - 32) < 1 and np.abs(x[(x > 200) & (y > 85) & (y < 135)] - 247).max() < 1, "đường viền không vào giữa nét"
    assert np.abs(than["mau"][90, 80] - (119, 169, 164)).max() < 6, "phần khuất vẽ bù sai màu"
    assert than["phu"][90, 80] == 1 and nap["phu"][90, 200] == 0
    assert np.abs(phang(nap) - (228, 217, 210)).max() <= 2, phang(nap)
    print("ĐẠT")
