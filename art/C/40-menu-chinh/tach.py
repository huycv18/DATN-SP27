"""Tách nền menu thành lớp để làm động (GD-200). Nét và bố cục giữ nguyên bản của Thơ, chỉ cắt ra và vá chỗ trống.
python -B -X utf8 tach.py -> xuat-dong/, xem-dong.webp, to-dong.png"""
import json, math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd, sparse
from scipy.sparse.linalg import spsolve
from xuat import D, min_nen
G = Image.open(D / "goc/nen-kho.png").convert("RGB"); A = np.asarray(G).astype(float); RA = D / "xuat-dong"
# con: khung cắt, tâm nùm bông, dời tới chỗ lấy nền vá (cùng trong bình, không có con nào)
CON = {"1": ((1300, 430, 130, 110), (1363, 496), (0, 106)), "2": ((1178, 538, 156, 110), (1250, 599), (0, 100)), "3": ((1304, 628, 130, 110), (1366, 693), (0, -104))}
BINH = (1158, 400, 1466, 776)      # lòng kính, cắt hình trong khung này
tron = lambda r: (lambda y, x: x * x + y * y <= r * r)(*np.mgrid[-r:r + 1, -r:r + 1])

def tach(k):      # -> {than, canh-trai, canh-phai: (ảnh RGBA cỡ khung)}, mặt nạ cả con
    (x, y, w, h), (cx, cy), _ = CON[k]; c = np.asarray(G.crop((x, y, x + w, y + h)).resize((w * 4, h * 4), Image.LANCZOS)).astype(int); cx, cy = (cx - x) * 4, (cy - y) * 4
    def vung(m, diem): L, _ = nd.label(m); return L == L[diem[1], diem[0]]
    sang = c.mean(2) > 118; bong = nd.binary_dilation(nd.binary_fill_holes(vung(nd.binary_opening(c[..., 0] > 150, tron(4)), (cx, cy))), tron(6)); L, n = nd.label(sang & ~bong); s = np.bincount(L.ravel()); ph = []; yy, xx = np.mgrid[:h * 4, :w * 4]
    for i in range(1, n + 1):
        m = L == i; my, mx = nd.center_of_mass(m); mat = c[m][:, 0].mean() > 150      # mắt cánh trắng nằm trong cánh rồi
        if s[i] > 600 and not mat and not (my > cy + 60 and c[m][:, 0].mean() < 60): ph.append((s[i], mx, m))      # bỏ vệt sáng dưới đuôi
    ph.sort(key=lambda t: -t[0]); hai = sorted(ph[:2], key=lambda t: t[1]); no = lambda m: nd.binary_dilation(nd.binary_fill_holes(m), tron(9)); ca = no(np.any([p[2] for p in ph], 0) | bong); canh = [no(p[2]) for p in hai]
    than = ca & (bong | ~(canh[0] | canh[1])); r = {}
    than |= nd.binary_dilation(np.any([p[2] for p in ph[2:]], 0), tron(8)) & ca      # nét viền chung thuộc về thân
    for ten, m, sau in (("than", than, None), ("canh-trai", canh[0], xx < cx + 14), ("canh-phai", canh[1], xx > cx - 14)):
        mau = c
        if sau is not None:      # kéo gốc cánh vào dưới nùm bông để xoay không hở
            lay = m & ~bong; i = nd.distance_transform_edt(~nd.binary_erosion(hai[ten == "canh-phai"][2], tron(3)), return_indices=True)[1]; them = nd.binary_erosion(bong, tron(5)) & sau & (abs(yy - cy) < 34); mau = np.where((them | (m & bong))[..., None], c[i[0], i[1]], c); m = lay | them | (m & bong & sau)
        o = np.dstack([mau, m * 255]).clip(0, 255).astype("uint8"); r[ten] = Image.fromarray(o, "RGBA").convert("RGBa").resize((w, h), Image.BOX).convert("RGBA")
    return r, nd.binary_dilation(ca, tron(12))[::4, ::4]

def va(a, k, m, B):      # ghép nền chỗ khác trong bình (ảnh B) vào, san cho liền ở mép. B là mảng 0 thì chỉ san màu
    (x, y, w, h), _, (dx, dy) = CON[k]; M = np.zeros(A.shape[:2], bool); M[y:y + h, x:x + w] = m
    M = nd.binary_dilation(M, tron(9)); ys, xs = np.nonzero(M); so = np.full(M.shape, -1); so[ys, xs] = np.arange(len(ys)); nguon = B[ys + dy, xs + dx]; H, C, V = [], [], []; b = np.zeros((len(ys), 3))
    for oy, ox in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        j = so[ys + oy, xs + ox]; t = j >= 0; H += list(np.nonzero(t)[0]); C += list(j[t]); V += [-1.] * t.sum(); n = ~t; b[n] += a[ys[n] + oy, xs[n] + ox] - B[ys[n] + oy + dy, xs[n] + ox + dx]
    N = len(ys); K = sparse.csr_matrix((V + [4.] * N, (H + list(range(N)), C + list(range(N)))), shape=(N, N)); o = a.copy(); o[ys, xs] = (nguon + np.column_stack([spsolve(K, b[:, i]) for i in range(3)])).clip(0, 255); return o

def tat(hop, kieu):      # miếng phủ làm đèn tắt: alpha 0 là sáng như tranh, 1 là tắt
    x0, y0, x1, y1 = hop; c = A[y0:y1, x0:x1]; L = c.mean(2, keepdims=True)
    if kieu == "cam": m = np.clip((c[..., 0] - c[..., 2] * 1.05 - 6) / 34, 0, 1); mau = L * .34 * np.array([.95, .95, 1.25])
    elif kieu == "xanh": m = np.clip((c[..., 1] - 62) / 50, 0, 1); mau = np.full(c.shape, (12., 38, 52))
    else: q = Image.new("L", ((x1 - x0) * 4, (y1 - y0) * 4)); ImageDraw.Draw(q).polygon([((a - x0) * 4, (b - y0) * 4) for a, b in kieu], fill=255); m = np.asarray(q.resize((x1 - x0, y1 - y0), Image.BOX)) / 255; mau = c * .28 + (2, 6, 12)
    m = nd.gaussian_filter(m, .6); vien = nd.distance_transform_cdt(np.pad(np.ones(m.shape), 1))[1:-1, 1:-1]; m *= np.clip(vien / 5, 0, 1); return Image.fromarray(np.dstack([mau, m * 255]).clip(0, 255).astype("uint8"), "RGBA")
TAT = {"tat-de": ((1210, 790, 1450, 912), "cam"), "tat-den-trai": ((1038, 568, 1082, 602), "cam"), "tat-den-phai": ((1856, 736, 1896, 770), "cam"), "tat-xanh-trai": ((996, 750, 1038, 770), "xanh"), "tat-xanh-cot": ((1056, 608, 1074, 626), "xanh"), "tat-xanh-phai": ((1786, 774, 1818, 790), "xanh"), "tat-man-hinh": ((1016, 690, 1122, 742), ((1021, 695), (1094, 697), (1117, 737), (1043, 737)))}
# chỗ tóe lửa: điểm trên khung 1920, huong là góc bắn (0 sang phải, 90 lên trên)
LUA = [("dây vào nắp bình", 1122, 397, 215), ("dây võng", 1028, 454, 270), ("mép trái nắp bình", 1150, 424, 200), ("mép phải nắp bình", 1478, 418, 340), ("ngã ba vết nứt", 1823, 436, 250), ("chân vết nứt", 1822, 470, 250), ("khớp ống sau cột", 1094, 520, 180), ("mép đế trái", 1146, 800, 160)]

if __name__ == "__main__":
    RA.mkdir(exist_ok=True); X, a = {}, A.copy()      # X: tên -> (ảnh, góc trái trên trên khung 1920, tâm xoay)
    L = {k: tach(k) for k in CON}
    for k in CON: a = va(a, k, L[k][1], A * 0)
    B = a.copy()      # lượt đầu san phẳng để chỗ lấy nền không còn dính con bên cạnh
    for k in CON: a = va(a, k, L[k][1], B)
    for k, ((x, y, _, _), tam, _) in CON.items():
        r = L[k][0]
        for t, i in r.items(): b = i.getchannel("A").point(lambda v: 255 * (v > 6)).getbbox(); X[f"con{k}-{t}"] = (i.crop(b), (x + b[0], y + b[1]), tam)
    for t in ("than", "canh-trai", "canh-phai"):      # con ở xa: con 2 thu nhỏ, mờ, ngả màu nước trong bình
        i, g, tam = X[f"con2-{t}"]; o = Image.new("RGBA", (i.width + 12, i.height + 12)); o.paste(i, (6, 6)); o = o.convert("RGBa").resize((round(o.width * .5), round(o.height * .5)), Image.LANCZOS).filter(ImageFilter.GaussianBlur(.7)).convert("RGBA"); p = np.asarray(o).astype(float); p[..., :3] = p[..., :3] * .5 + np.array([8, 122, 124]) * .5; p[..., 3] *= .8
        X[f"xa-{t}"] = (Image.fromarray(p.astype("uint8"), "RGBA"), (tam[0] + (g[0] - 6 - tam[0]) * .5, tam[1] + (g[1] - 6 - tam[1]) * .5), tam)
    for t, (hop, kieu) in TAT.items(): X[t] = (tat(hop, kieu), hop[:2], None)
    q = Image.new("L", (460, 540)); ImageDraw.Draw(q).rectangle((76, 72, 384, 448), fill=255); q = np.asarray(q.filter(ImageFilter.GaussianBlur(24))) / 255 * (.55 + .45 * np.linspace(0, 1, 540)[:, None]); X["sang-binh"] = (Image.fromarray(np.dstack([np.full(q.shape, v) for v in (46, 236, 212)] + [q * 255]).astype("uint8"), "RGBA").resize((115, 135), Image.LANCZOS), (1082, 328), None)
    # nền
    nen = min_nen(Image.fromarray(a.round().astype("uint8"))); nen.save(RA / "menu-nen.webp", quality=92, method=6); nen.resize((1280, 720), Image.LANCZOS).save(RA / "menu-nen-nhe.webp", quality=88, method=6)
    # atlas: xếp hàng theo chiều cao, hở 2 px
    W, x, y, cao, cho = 512, 2, 2, 0, {}
    for t in sorted(X, key=lambda t: -X[t][0].height):
        i = X[t][0]
        if x + i.width + 2 > W: x, y, cao = 2, y + cao + 2, 0
        cho[t] = (x, y); x += i.width + 2; cao = max(cao, i.height)
    T = Image.new("RGBA", (W, y + cao + 2)); [T.paste(X[t][0], p) for t, p in cho.items()]; T.save(RA / "menu-dong.webp", quality=95, alpha_quality=100, method=6, use_sharp_yuv=True)
    J = dict(ghi_chu="GD-200. Mọi số theo khung 1920 x 1080. o: ô trong menu-dong.webp [x, y, rộng, cao]. tai: góc trái trên khi đặt lên nền. truc: tâm xoay cánh. to: phóng khi đặt (không ghi là 1).", atlas=list(T.size), binh=list(BINH),
             hinh={t: dict(o=[*cho[t], *X[t][0].size], tai=[round(float(v), 1) for v in X[t][1]], **({"truc": list(X[t][2])} if X[t][2] else {}), **({"to": 4} if t == "sang-binh" else {})) for t in X},
             xa=[dict(tai=[1398, 588], to=1), dict(tai=[1234, 474], to=.75, lat=True)], lua=[dict(ten=t, tai=[x, y], huong=h) for t, x, y, h in LUA])
    (RA / "vi-tri-dong.json").write_text(json.dumps(J, ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n")
    # kiểm: dựng lại từ đúng file đã xuất, đứng yên phải giống tranh gốc
    N = Image.open(RA / "menu-nen.webp").convert("RGB"); T = Image.open(RA / "menu-dong.webp").convert("RGBA")
    def dat(o, t, goc=0, doi=(0, 0), mo=1., tam=None, to=1., lat=False):
        h = J["hinh"][t]; a, b, w, c = h["o"]; i = T.crop((a, b, a + w, b + c)); s = 3; k = to * h.get("to", 1); tr = h.get("truc", h["tai"]); tx, ty = tam or tr; dx, dy = (h["tai"][0] - tr[0]) * to, (h["tai"][1] - tr[1]) * to
        L = Image.new("RGBA", (260 * s, 260 * s)) if h.get("truc") else None
        if L is None: i = i.resize((round(w * k), round(c * k)), Image.BICUBIC); p = (round(h["tai"][0]), round(h["tai"][1]))
        else:
            L.paste(i.resize((max(1, round(w * k * s)), max(1, round(c * k * s))), Image.BICUBIC), (round((130 + dx) * s), round((130 + dy) * s))); L = L.rotate(goc, Image.BICUBIC); L = L.transpose(Image.FLIP_LEFT_RIGHT) if lat else L; i = L.convert("RGBa").resize((260, 260), Image.BOX).convert("RGBA"); p = (round(tx + doi[0]) - 130, round(ty + doi[1]) - 130)
        if mo < 1: i.putalpha(i.getchannel("A").point(lambda v: round(v * mo)))
        if t == "sang-binh":      # cộng sáng kiểu screen
            v = o.crop((*p, p[0] + i.width, p[1] + i.height)).convert("RGB"); al = np.asarray(i.getchannel("A"))[..., None] / 255; u = np.asarray(v) / 255.; m = np.asarray(i.convert("RGB")) / 255.; o.paste(Image.fromarray(((1 - (1 - u) * (1 - m * al)) * 255).round().astype("uint8")), p)
        else: o.alpha_composite(i, p) if p[0] >= 0 else None
    def canh(o, ten, g, **k): dat(o, f"{ten}-canh-trai", -g, **k); dat(o, f"{ten}-canh-phai", g, **k); dat(o, f"{ten}-than", **k)
    dung = N.convert("RGBA"); [canh(dung, f"con{k}", 0) for k in "123"]; rong = Image.new("RGBA", N.size); [canh(rong, f"con{k}", 0) for k in "123"]; con = np.asarray(rong)[..., 3] > 250
    e = np.abs(np.asarray(dung.convert("RGB")).astype(float) - A).mean(2)[con]; print("lệch của ba con khi đứng yên so với tranh gốc: trung bình", round(e.mean(), 2), "p99", round(np.percentile(e, 99), 1)); assert e.mean() < 9
    ks = []
    for n in range(36):
        t = n / 36 * 2 * math.pi; o = N.convert("RGBA"); dat(o, "sang-binh", mo=.16 + .12 * math.sin(t))
        for j, x in enumerate(J["xa"]): canh(o, "xa", 7 * math.sin(3 * t + j), tam=(x["tai"][0] + 7 * math.sin(t + j), x["tai"][1] + 5 * math.cos(t + j)), to=x["to"], lat=x.get("lat", False))
        for j, k in enumerate("123"): canh(o, f"con{k}", 9 * math.sin(2 * t + j * 2), doi=(5 * math.sin(t + j * 2), 7 * math.cos(t + j * 2)))
        dat(o, "tat-de", mo=.18 + .18 * math.sin(4 * t)); [dat(o, m, mo=float(v)) for m, v in (("tat-den-trai", n in (9, 11, 12)), ("tat-den-phai", n in (22, 24)), ("tat-man-hinh", .45 * (n in (4, 5, 29))), ("tat-xanh-trai", n % 18 < 3), ("tat-xanh-phai", 9 < n % 18 < 13), ("tat-xanh-cot", n % 12 < 4)) if v]
        ks.append(o.convert("RGB").crop((900, 260, 1920, 960)))
    ks[0].save(D / "xem-dong.webp", save_all=True, append_images=ks[1:], duration=110, loop=0, quality=80)
    tatca = N.convert("RGBA"); [dat(tatca, t) for t in TAT]; to = Image.new("RGB", (2060, 1420)); [to.paste(i.convert("RGB"), p) for i, p in ((N.crop((900, 260, 1920, 960)), (0, 0)), (ks[7], (1040, 0)), (tatca.crop((900, 260, 1920, 960)), (0, 720)))]; z = Image.new("RGBA", T.size, (70, 40, 60, 255)); z.alpha_composite(T); to.paste(z.convert("RGB").resize((T.width * 2, T.height * 2)).crop((0, 0, 1020, 700)), (1040, 720)); to.save(D / "to-dong.png"); print(T.size, {f.name: f.stat().st_size for f in RA.iterdir()})
