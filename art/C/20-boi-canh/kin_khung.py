"""ART-68: C1 kín khung. Đặt tranh trong phòng đã duyệt vào khổ lớn, dựng khối phần ngoài vách, cắt ô cho GPT vẽ nới, ghép ô, kiểm năm khung camera.
python -B -X utf8 kin_khung.py dan        -> gpt/c1-ngoai/dan.png (cả khổ) và o-<ô>-dan.png
python -B -X utf8 kin_khung.py ghep <ô>   -> ghép tranh gpt/c1-ngoai/<ô>-xx.png mới nhất vào gpt/c1-ngoai/kho.png, phần trong phòng luôn theo tranh đã duyệt
python -B -X utf8 kin_khung.py xong       -> C1-kin.png, năm khung C1-kin-*.png có người
Ngoài vách theo boi-canh-tung-noi.md mục 1.1 và 3.2. Phòng bên chỉ có nóc."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
import khoi_phong as P
import khop_khung as KH
from khung_phong import BANG
D, R, U = P.D, P.R, 1080 / 11.4; N = D / "gpt/c1-ngoai"; CO = (2880, 1760); OX, OY = 23.3 * U * R, 31 * U / 2
# tâm camera kẹp ở x từ 3, y từ 3 trở lên (bảng khung biên camera): góc phòng và giữa phòng
NAM = {"giua": (4, 6), "tay-nam": (.8, 1.3), "tay-bac": (.9, 10.5), "dong-nam": (7.4, 1.4), "dong-bac": (6.7, 10.6)}
O = {"tt": (0, 0), "tp": (CO[0] - 1920, 0), "dt": (0, CO[1] - 1080), "dp": (CO[0] - 1920, CO[1] - 1080)}      # trên trái, trên phải, dưới trái, dưới phải
can = lambda x, y, h=0.: (OX + (x - y) * U * R, OY - (x + y) * U / 2 - U * R * h)
cam = lambda x, y: (max(3, x), min(21, max(3, y)))


def mat_na(P_, mem=0):
    m = Image.new("L", (CO[0] * 2, CO[1] * 2)); ImageDraw.Draw(m).polygon([tuple(2 * v for v in can(*p)) for p in P_], fill=255); m = m.resize(CO, Image.BOX); return m.filter(ImageFilter.GaussianBlur(mem)) if mem else m


C1 = [(-.5, -.5, -.02), (8.5, -.5, -.02), (8.5, -.5, 2.42), (8.5, 12.5, 2.42), (-.5, 12.5, 2.42), (-.5, 12.5, -.02), (-.5, 8.7, -.02), (-.82, 8.7, -.02), (-.82, 8, -.02), (-.35, 7.9, -.12), (-.35, 4.1, -.12), (-.82, 4, -.02), (-.82, 3.3, -.02), (-.5, 3.3, -.02)]
C2 = [(7.5, -.5, -.02), (40.5, -.5, -.02), (40.5, -.5, .55), (40.5, 12.5, 2.42), (7.5, 12.5, 2.42), (7.5, 12.5, 0)]


def dat(im, tam, tan=0):
    """Đặt một tranh 1920 x 1080 có tâm khung ở `tam` lên khổ lớn. tan: mép tranh tan dần, px."""
    x, y = can(*tam); o = Image.new("RGBA", CO); im = im.convert("RGBA")
    if tan: Y, X = np.mgrid[:1080, :1920]; im.putalpha(Image.fromarray(np.uint8(np.clip((np.minimum(np.minimum(X, 1919 - X), np.minimum(Y, 1079 - Y)) - 3) / tan, 0, 1) * 255)))
    a = (round(x - 960), round(y - 540)); o.paste(im.crop((max(0, -a[0]), max(0, -a[1]), 1920, 1080)), (max(0, a[0]), max(0, a[1]))); return o


def trong_phong():
    """Phần đã duyệt: C2 nằm dưới, C1 nằm trên. Trả (tranh, mặt nạ C1, mặt nạ cả hai)."""
    to = Image.new("RGBA", CO); m2 = mat_na(C2); a, b = dat(Image.open(D / "gpt/C2-1-nen.png"), P.PHONG["C2"]["cam"][0]), dat(Image.open(D / "gpt/C2-2-nen.png"), P.PHONG["C2"]["cam"][1])
    a = dat(Image.open(D / "gpt/C2-1-nen.png"), P.PHONG["C2"]["cam"][0], 40); q = Image.composite(a, b, a.getchannel("A")); q.putalpha(Image.fromarray(np.maximum(np.asarray(a)[..., 3], np.asarray(b)[..., 3])))      # khung một của C2 phủ gần hết chỗ này, khung hai chỉ lấp phần nó không tới
    al = Image.fromarray(np.minimum(np.asarray(m2), np.asarray(q)[..., 3])); q.putalpha(al); to.alpha_composite(q); m1 = mat_na(C1); den = Image.new("L", CO)      # hai đèn báo trên vòng cửa cao hơn vách
    for q_, r_ in (((7.86, 7.55, 3.05), 62), ((7.86, 4.45, 3.05), 34)): x, y = can(*q_); ImageDraw.Draw(den).ellipse((x - r_, y - r_, x + r_, y + r_), fill=255)
    t_ = np.linspace(0, np.pi, 40); vc = mat_na([(x_, 6 + 2.86 * np.cos(a), .8 + 2.68 * np.sin(a)) for x_, q in ((7.5, t_), (8.1, t_[::-1])) for a in q] ); v2 = mat_na([(7.5, 6 + 2.86 * np.cos(a), .8 + 2.68 * np.sin(a)) for a in t_]); vc = Image.fromarray(np.maximum(np.asarray(vc), np.asarray(v2)))      # vòng cửa nhô cao hơn vách
    m1 = Image.fromarray(np.maximum(np.asarray(m1), np.asarray(vc))); m1 = Image.fromarray(np.maximum(np.asarray(m1), np.asarray(den.filter(ImageFilter.GaussianBlur(9))))); r = dat(Image.open(D / "gpt/C1-nen.png"), P.PHONG["C1"]["cam"][0], 45); a1 = Image.fromarray(np.minimum(np.asarray(m1), np.asarray(r)[..., 3])); r.putalpha(a1); to.alpha_composite(r)
    return to, a1, to.getchannel("A")


def khoi_ngoai():
    """Khối xám phần ngoài vách. Mỗi mục là một món, vẽ từ xa tới gần."""
    ds = []; M = lambda t, g: (ds.append(P.Mon("ngoai", t, g)), ds[-1])[1]
    m = M("Mạn Cradle bên dưới", 40); [m.tam([(x, y, -5), (x + 3.9, y, -5), (x + 3.9, y + 3.9, -5), (x, y + 3.9, -5)], .05, .9 + .15 * ((x + y) // 4 % 2)) for x in range(-22, 26, 4) for y in range(-22, 26, 4)]
    m = M("Khoang chứa đồ đã sập, thân", 74); m.hop(-.5, 8.2, 14.0, 24, -5, 2.3); m = M("Nóc khoang sập, bị ép lõm", 92); [m.hop(x, x + 1.95, y, y + 1.95, 2.3 - l, 2.45 - l, 1 + .1 * ((x + y) % 3 - 1)) for x, l_ in ((-.5, 0), (1.5, .5), (3.5, .9), (5.5, .3)) for y, k in ((14, 0), (16, .3), (18, .5), (20, .2), (22, 0)) for l in (l_ + k,)]
    m = M("Giá treo và ống gãy lòi ra", 120); [m.ong(a, b, .09) for a, b in (((1.8, 14.4, 1.2), (2.4, 15.6, 3.1)), ((3.9, 15, 1), (3.5, 16.4, 2.9)), ((4.6, 16.2, 1), (5.6, 17, 2.7)), ((2.9, 18, 1), (2.2, 18.8, 2.8)))]; m.hop(1.2, 3.6, 16.9, 17.05, 1.6, 2.9)
    m = M("Khoang kỹ thuật bắc C1", 84); m.hop(-.5, 8.2, 12.55, 13.95, 1.3, 1.5, .7); [m.ong((-.5, y, h), (8.2, y, h), r) for y, h, r in ((12.85, 2.1, .16), (13.2, 2.0, .11), (13.65, 2.15, .2))]; [m.hop(x, x + .12, 12.6, 13.9, 1.5, 2.45, .85) for x in np.arange(-.3, 8, 1.5)]; m.hop(1.6, 2.6, 13.3, 13.9, 1.5, 2.6, 1.1); m.hop(5.2, 6.0, 13.3, 13.9, 1.5, 2.6, 1.1)
    m = M("Nóc phòng C3, thân", 70); m.hop(8.4, 26, 14.0, 24, 1.9, 2.35); m = M("Nóc phòng C3", 96); [m.hop(x, x + 1.95, y, y + 1.95, 2.35, 2.45, 1 + .08 * ((x // 2 + y // 2) % 2)) for x in np.arange(8.4, 25, 2) for y in range(14, 24, 2)]; [m.ong((8.4, y, 2.62), (26, y, 2.62), .13) for y in (15.4, 19.2)]; [m.hop(x, x + 1.2, y, y + .9, 2.45, 2.95, 1.15) for x, y in ((10.2, 16.4), (14.6, 17.2), (17.6, 15.9), (21, 17))]; m.ong((12.9, 15.9, 2.45), (12.9, 15.9, 3.1), .16)
    m = M("Khoang kỹ thuật bắc C2", 84); m.hop(8.2, 26, 12.55, 13.95, 1.3, 1.5, .7); [m.ong((8.2, y, h), (26, y, h), r) for y, h, r in ((12.85, 2.1, .16), (13.25, 2.0, .11), (13.65, 2.15, .2))]; [m.hop(x, x + .12, 12.6, 13.9, 1.5, 2.45, .85) for x in np.arange(8.6, 26, 1.5)]
    m = M("Vỏ ngoài phía tây, đoạn bắc", 88); m.hop(-2.2, -.52, 8.9, 24, -5, -.05); [m.ong((x, 8.9, h), (x, 24, h), r) for x, h, r in ((-1.0, .1, .14), (-1.5, .06, .1))]; [m.hop(-2.1, -.6, y, y + .14, -.05, .3, 1.1) for y in np.arange(9.4, 23, 1.7)]; m.hop(-1.9, -.7, 10.4, 11.4, -.05, .5, 1.2)
    m = M("Mép vỏ rách ở cửa", 100); [m.tam([(-.6, y, -.1), (-.6, y + .8, -.1), (-1.3 - d, y + .7, -.5), (-1.1 - d, y + .1, -.45)], .08) for y, d in ((4.0, .2), (5.1, .7), (6.3, .3), (7.2, .9))]
    m = M("Vỏ ngoài phía tây, đoạn nam", 88); m.hop(-2.2, -.52, -2.2, 3.1, -5, -.05); [m.ong((x, -2, h), (x, 3.1, h), r) for x, h, r in ((-1.0, .1, .14), (-1.5, .06, .1))]; m.hop(-1.9, -.8, .6, 1.7, -.05, .4, 1.2)
    m = M("Vỏ ngoài phía nam", 88); m.hop(-.5, 30, -2.2, -.52, -5, -.05); [m.ong((-.5, y, h), (30, y, h), r) for y, h, r in ((-1.0, .1, .14), (-1.55, .06, .1))]; [m.hop(x, x + .14, -2.1, -.6, -.05, .3, 1.1) for x in np.arange(.5, 28, 1.9)]; m.hop(3.0, 4.6, -1.9, -.7, -.05, .22, 1.3); m.hop(12.6, 14.2, -1.9, -.7, -.05, .22, 1.3)
    m = M("Bờ xác tàu phía The Keel", 58); g = np.random.default_rng(4); [m.tam([(x, y, h), (x + a, y + .3, h + .4), (x + a - .4, y + b, h + .9), (x - .3, y + b - .3, h + .3)], .15, k) for x, y, h, a, b, k in zip(g.uniform(-14, 22, 60), g.uniform(-15, -4.2, 60), g.uniform(-4.5, -2.4, 60), g.uniform(1.2, 3.4, 60), g.uniform(1, 2.8, 60), g.uniform(.8, 1.3, 60))]; [m.ong(a, b, .14, 1.2) for a, b in (((-6, -6, -4), (3, -4.6, -2.2)), ((5, -5, -3), (14, -6.4, -2)), ((9, -9, -4), (12, -4.4, -1.6)), ((-3, -10, -4), (-1, -4.6, -1.8)))]
    return ds


def dan():
    to = Image.new("RGBA", CO, (13, 12, 40, 255)); k = U / P.PX
    for m in khoi_ngoai(): im, x, y = m.ve(); im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS); l = Image.new("RGBA", CO); X, Y = round(x * k + OX), round(y * k + OY); l.paste(im.crop((max(0, -X), max(0, -Y), min(im.width, CO[0] - X), min(im.height, CO[1] - Y))), (max(0, X), max(0, Y))); to.alpha_composite(l)
    # góc tây nam phòng nằm ngoài khung tranh đã duyệt: lót vách, sàn của game và khối của cụm
    ph = P.lop_phong("C1"); p, c, so, ph_, nhom, lop, xa = P.dung("C1"); gan, nam, _, _, _, san = P.thu_tu(p, c, ph_, nhom, xa); dan_ = lambda im, x, y: (lambda q: to.alpha_composite(q, (round(x * k + OX), round(y * k + OY))))(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS))
    for t in san: "nen" in t[0] and dan_(*t[1:4])
    for n in nam[::-1]: [dan_(*lop[id(m)]) for m in nhom[n][::-1]]
    for t in gan[::-1]: t[0] in ("PH-C1_nam", "PH-C1_tay-nam") and dan_(*t[1:4])
    to.alpha_composite(trong_phong()[0])
    # cánh cửa bung đang trôi: hình của game, đặt lại lên trên vỏ tàu bên dưới
    for t, im, x, y, _, _ in ph:
        if "canh-cua-troi" in t: im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); to.alpha_composite(im, (round(x * k + OX), round(y * k + OY)))
    to.convert("RGB").save(N / "dan.png"); [to.convert("RGB").crop((x, y, x + 1920, y + 1080)).save(N / f"o-{t}-dan.png") for t, (x, y) in O.items()]


def moi():
    """Khổ đang ghép: có kho.png thì lấy, chưa có thì lấy hình dẫn."""
    return Image.open(N / "kho.png" if (N / "kho.png").exists() else N / "dan.png").convert("RGB")


def ghep(o, f):
    """Ghép một ô GPT vừa vẽ. Phần trong phòng giữ tranh đã duyệt, mép ô tan dần vào phần đã có."""
    x, y = O[o]; cu = moi(); d = cu.crop((x, y, x + 1920, y + 1080)); d.save(N / "_o.png"); im, M, e = KH.khop(f, N / "_o.png"); m = Image.new("L", (1920, 1080), 255).transform((1920, 1080), Image.AFFINE, M.ravel()).filter(ImageFilter.MinFilter(5)); g = Image.open(f).convert("RGB").resize((1920, 1080), Image.LANCZOS); g.paste(im, (0, 0), m)
    xong = N / "_da-ve.png"; dv = np.asarray(Image.open(xong)) if xong.exists() else np.zeros((CO[1], CO[0]), np.uint8); w = np.ones((1080, 1920)); q = dv[y:y + 1080, x:x + 1920] > 0
    if q.any() and (~q).any(): w = np.where(q, np.clip(1 - nd.distance_transform_edt(q) / 70, 0, 1), 1)      # ô trước giữ nguyên, mép tan 70 px sang ô mới
    cu.paste(g, (x, y), Image.fromarray(np.uint8(w * 255))); t = trong_phong()[0]; cu.paste(t.convert("RGB"), (0, 0), t.getchannel("A")); dv = dv.copy(); dv[y:y + 1080, x:x + 1920] = 255; Image.fromarray(dv).save(xong); cu.save(N / "kho.png"); print(o, f"ghép xong, lệch giữa {np.median(e):.1f} px"); [cu.crop((a, b, a + 1920, b + 1080)).save(N / f"o-{t_}-dan.png") for t_, (a, b) in O.items()]


def cua_c3(to):
    """Lòng cửa sang C3: sàn phòng tối chạy hun hút, không lộ gì bên trong."""
    m = np.asarray(mat_na([(9.9, 11.55, -.1), (13.1, 11.55, -.1), (13.1, 12.0, 2.4), (9.9, 12.0, 2.4)])) > 0; a = np.asarray(to.convert("RGB")).astype(float); m &= (a[..., 2] - a[..., 0] > 26) & (a.mean(2) < 48) & (a[..., 0] < 34); m = nd.binary_closing(nd.binary_opening(m, iterations=2), iterations=3); Y, X = np.nonzero(m); d = ((OY - Y) / (U / 2) + (X - OX) / (U * R)); x, y = d / 2, (OY - Y) / (U / 2) - d / 2
    sang = np.clip(1 - (y - 11.5) / 4.8, 0, 1) ** 1.3; h = nd.gaussian_filter(np.random.default_rng(2).normal(size=m.shape), 1.2)[Y, X]; c = np.array((60, 48, 92.)) * (.2 + .8 * sang[:, None]) + (h / h.std() * 1.6)[:, None]; ke = (np.abs(x - 11.5) < .014) | (np.abs(y - 12.05) < .02) | (np.abs(y - 13.6) < .02) | (np.abs(y - 15.2) < .02); c[ke] *= .6; v = x > 12.86 - (y - 11.5) * .02; c[v] = c[v] * .5 + np.array((24, 20, 42.)); trai = np.abs(x - 10.25) < .03; c[trai] *= .5; a[Y, X] = c; g = nd.gaussian_filter(m.astype(float), .8)[..., None]; b = np.asarray(to.convert("RGB")).astype(float); return Image.fromarray(np.uint8(np.clip(b * (1 - g) + a * g, 0, 255))).convert("RGBA")


def xong():
    """C1-kin.png là cả khổ. Năm khung đúng camera, có người, Beacon. Còn ô chưa vẽ thì để trong gpt/c1-ngoai, không ra ngoài. In chỗ còn trống nếu có."""
    to = cua_c3(moi()); dv = np.asarray(Image.open(N / "_da-ve.png")) if (N / "_da-ve.png").exists() else np.zeros((CO[1], CO[0]), np.uint8); ph = np.asarray(trong_phong()[2]) > 0; du = bool(((dv > 0) | ph).all()); ra = D if du else N; to.convert("RGB").save(ra / "C1-kin.png")
    bc = BANG["ENV-26_on_a"]; k = U / bc["pxPerU"]; b = Image.open(P.KG / bc["file"]).convert("RGBA"); b = b.resize((round(b.width * k), round(b.height * k)), Image.LANCZOS); v = Image.open(D / "mon/viet.png").convert("RGBA"); v = v.resize((round(v.width * U / v.height), round(U)), Image.LANCZOS)
    for t, (x, y) in NAM.items():
        f = to.copy(); l = Image.new("RGBA", CO); d = ImageDraw.Draw(l); a, q = can(x, y); A, Q = can(4, 4); d.ellipse((a - 34, q - 16, a + 34, q + 24), fill=(16, 14, 44, 150)); d.ellipse((A - 30, Q - 18, A + 30, Q + 18), fill=(16, 14, 44, 150)); f.alpha_composite(l.filter(ImageFilter.GaussianBlur(4)))
        ds = [(x + y, v, a - v.width / 2, q - U * .93), (8, b, A - b.width / 2, Q - b.height + bc.get("anchorUp", 0) * k)]; [f.alpha_composite(im, (round(X), round(Y))) for _, im, X, Y in sorted(ds, key=lambda w: -w[0])]
        cx, cy = can(*cam(x, y)); o = (round(cx - 960), round(cy - 540)); assert o[0] >= 0 and o[1] >= 0 and o[0] + 1920 <= CO[0] and o[1] + 1080 <= CO[1], (t, o); s = f.crop((*o, o[0] + 1920, o[1] + 1080)); trong = ~((dv > 0) | ph)[o[1]:o[1] + 1080, o[0]:o[0] + 1920]
        s.convert("RGB").save(ra / f"C1-kin-{t}.png"); print(f"{t}: người ({x}, {y}), chưa vẽ {trong.mean():.0%} khung")


if __name__ == "__main__":
    if sys.argv[1] == "dan": dan()
    if sys.argv[1] == "ghep": ghep(*sys.argv[2:4])
    if sys.argv[1] == "xong": xong()
