"""ART-68: dựng bản HỎNG của phòng Ember từ tranh bản đã sửa, cùng khổ, cùng mốc, cùng chỗ máy. python -B -X utf8 hong_phong.py HUB -> gpt/HUB-hong/noi-kho.png, HUB-hong-kin.png
Tọa độ khai theo px của <mã>-kin.png."""
import sys, numpy as np
from pathlib import Path
from PIL import Image, ImageDraw
from scipy import ndimage as nd
import tach_phong as P, tach_c1 as T
D = Path(__file__).resolve().parent; S = 3; MUC = (22, 19, 44)
class Tranh:
    def __init__(k, ma):
        k.ma = ma; k.ds = []; k.p = P.PHONG[ma]; k.G, k.can, k.d = P.nap(ma); k.h, k.w = k.G.shape[:2]; k.goc = k.G.copy(); k.ms = P.mat_na(ma, k.G, k.d); k.g = np.random.default_rng(11)
        t = np.zeros((k.h, k.w), bool); t[k.d[1]:k.d[1] + 1080, k.d[0]:k.d[0] + 1920] = np.asarray(Image.open(D / f"gpt/dan-{ma}-phong.png").convert("L")) > 127
        for m in k.ms.values(): t |= m
        k.trong = nd.gaussian_filter(nd.binary_dilation(t, iterations=3).astype(np.float32), 2.5); k.Y, k.X = np.mgrid[:k.h, :k.w].astype(np.float32); k.X -= k.d[0]; k.Y -= k.d[1]
    def hop(k, b, mem=3.): m = ((k.X > b[0]) & (k.Y > b[1]) & (k.X < b[2]) & (k.Y < b[3])).astype(np.float32); return nd.gaussian_filter(m, mem) if mem else m
    def tron(k, x, y, r, ep=1.): return np.exp(-(((k.X - x) ** 2 + ((k.Y - y) / ep) ** 2) / r ** 2))
    def tat_den(k, am_giu, sang=.74, trang=-8, mat=None):
        """Tắt đèn, màn; hạ tông lạnh. am_giu: các vùng (x, y, r) còn ánh ấm. trang: ngưỡng ngả lam của lõi LED trắng. mat: mặt nạ mặt bàn sáng, không phải màn hình."""
        G = k.G; l = G @ np.array((.299, .587, .114), np.float32); br, rb = G[..., 2] - G[..., 0], G[..., 0] - G[..., 2]; giu = np.zeros_like(l)
        for x, y, r in am_giu: giu = np.maximum(giu, np.clip(1.5 * k.tron(x, y, r), 0, 1))
        lam = nd.gaussian_filter(np.clip((br - 44) / 26, 0, 1) * np.clip((l - 52) / 34, 0, 1), 1.); loi = np.clip((br - trang) / 10, 0, 1) * np.clip((l - 138) / 30, 0, 1); lam = np.maximum(lam, nd.gaussian_filter(loi, .7)); ban = 0 if mat is None else nd.gaussian_filter(mat.astype(np.float32), 1.5); lam = lam * (1 - ban); am = nd.gaussian_filter(np.clip((rb - 40) / 32, 0, 1), 1.6) * (1 - giu)      # lõi trắng của dải LED cũng tắt
        toi = G * np.array((.84, .90, 1.03), np.float32) * sang; xam = l[..., None] * np.array((.80, .80, 1.10), np.float32) * .50; man = l[..., None] * np.array((.55, .66, 1.05), np.float32) * .24 + np.array((9, 10, 24), np.float32)
        am_ = G * np.array((.96, .92, .90), np.float32) * .92; r = toi * (1 - giu[..., None]) + am_ * giu[..., None]; r = r * (1 - am[..., None]) + xam * am[..., None]; r = r * (1 - lam[..., None]) + man * lam[..., None]; r = r * (1 - .42 * ban[..., None]) if mat is not None else r; t = k.trong[..., None]; k.G = G * (1 - t) + r * t
    def giu_den(k, b, muc=.75, mem=2.): m = (k.hop(b, mem) * muc)[..., None]; k.G = np.maximum(k.G, k.goc * m)      # còn sáng sót
    def chep(k, tu, den, mem=8):
        """Chép mảng sàn hộp tu sang góc den, mép tan."""
        x0, y0, x1, y1 = (int(v) for v in tu); w, h = x1 - x0, y1 - y0; a = k.G[y0 + k.d[1]:y1 + k.d[1], x0 + k.d[0]:x1 + k.d[0]].copy(); m = np.minimum(np.minimum(np.arange(w)[None] + 1, np.arange(w)[None, ::-1] + 1), np.minimum(np.arange(h)[:, None] + 1, np.arange(h)[::-1, None] + 1)); m = np.clip(m / mem, 0, 1)[..., None]; o = np.zeros((k.h, k.w), bool); o[den[1] + k.d[1]:den[1] + k.d[1] + h, den[0] + k.d[0]:den[0] + k.d[0] + w] = True; vung = np.s_[den[1] + k.d[1] - 90:den[1] + k.d[1] + h + 90, den[0] + k.d[0] - 130:den[0] + k.d[0] + w + 130]; l = k.G.mean(2)[vung]; biet = ~nd.binary_dilation(o, iterations=6)[vung]; che = np.zeros_like(biet)
        for v in k.ms.values(): che |= nd.binary_dilation(v[vung], iterations=14)
        biet &= ~che; giua = np.median(l[biet]); biet &= np.abs(nd.gaussian_filter(l, 3) - giua) < 14; nen = T.lap(np.dstack([nd.gaussian_filter(k.G[vung][..., i], 2) for i in range(3)]), biet, o[vung], np.zeros((*l.shape, 3), np.float32))[90:90 + h, 130:130 + w]; g_ = lambda e: np.dstack([nd.gaussian_filter(a[..., i], e, mode='nearest') for i in range(3)]); vua = np.clip(np.minimum(np.arange(w), np.arange(w)[::-1]) / 70, 0, 1)[None, :, None]; a = (a - g_(3)) + (g_(3) - g_(13)) * vua + nen; z = np.s_[den[1] + k.d[1]:den[1] + k.d[1] + h, den[0] + k.d[0]:den[0] + k.d[0] + w]; k.G[z] = k.G[z] * (1 - m) + a * m
    def lap(k, m, r=5):
        """Lấp chỗ vừa nhấc món đi bằng màu sàn quanh nó."""
        m = nd.binary_dilation(m, iterations=r); vong = nd.binary_dilation(m, iterations=40) & ~m; ys, xs = np.nonzero(nd.binary_dilation(m, iterations=42)); z = np.s_[ys.min():ys.max(), xs.min():xs.max()]; hat = k.g.normal(0, 2.2, (*m[z].shape, 1)).astype(np.float32); k.G[z] = np.where(m[z][..., None], T.lap(k.G[z], vong[z], m[z], nd.gaussian_filter(np.repeat(hat, 3, 2), (.7, .7, 0))), k.G[z]).astype(np.float32)
    def lap_tu(k, m, biet):
        """Lấp m chỉ bằng màu của vùng biet (cùng một mặt vách)."""
        biet = biet & ~m; ys, xs = np.nonzero(m | biet); z = np.s_[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; hat = nd.gaussian_filter(k.g.normal(0, 2.0, (*m[z].shape, 1)).astype(np.float32).repeat(3, 2), (.7, .7, 0)); mem = nd.gaussian_filter(m[z].astype(np.float32), .8)[..., None]; k.G[z] = (k.G[z] * (1 - mem) + T.lap(k.G[z], biet[z], nd.binary_dilation(m[z], iterations=3), hat) * mem).astype(np.float32)
    def ve(k, ham, mo=1., nhoe=0.):
        """ham(d): vẽ lên lớp phủ, tọa độ kin nhân S."""
        x = Image.new("RGBA", (1920 * S, 1080 * S)); ham(ImageDraw.Draw(x)); k.dan(x.resize((1920, 1080), Image.LANCZOS), 0, 0, mo, nhoe)
    def dan(k, im, x, y, mo=1., nhoe=0.):
        a = np.asarray(im.convert("RGBA"), np.float32); m = a[..., 3] / 255; m = (nd.gaussian_filter(m, nhoe) if nhoe else m) * mo; x = round(x) + k.d[0]; y = round(y) + k.d[1]; z = np.s_[y:y + a.shape[0], x:x + a.shape[1]]; k.G[z] = k.G[z] * (1 - m[..., None]) + a[..., :3] * m[..., None]
    def den(k, x, y, r, mau, muc, ep=.75): f = (k.tron(x, y, r, ep) * muc)[..., None]; l = (k.G @ np.array((.299, .587, .114), np.float32))[..., None] / 90; k.G = k.G + f * np.array(mau, np.float32) * np.clip(l, .25, 1.4)
    def sot(k, hop):
        """Ánh sáng của các đoạn còn sót điện. Chỉ lấy chỗ là đèn và quầng sát nó: lấy cả ô thì nền tối đi sẽ lộ mảng sàn vuông."""
        den = T.den_sang(k.goc); den = np.clip(np.maximum(den, nd.grey_closing(den, size=(5, 5))) + nd.gaussian_filter(den, 5) * .5, 0, 1)[..., None]; return np.clip(sum(k.goc * (k.hop(b, 1.6) * m)[..., None] for b, m in hop) - k.G * .35, 0, 255) * den
    def quang(k, x, y, r, mau, muc): return k.tron(x, y, r, .75)[..., None] * np.array(mau, np.float32) * muc
    def hoi(k, x, y, n=5, dai=66, nghieng=.35):
        """Hơi rò: n khung hình, cụm mờ bay lên và loãng dần."""
        ra = []
        for i in range(n):
            L = np.zeros_like(k.G)
            for j in range(4): t = ((i + j * n / 4) % n) / n; L += k.tron(x + dai * t * nghieng + 3 * np.sin(j * 2.1 + t * 5), y - dai * t, 5 + 13 * t)[..., None] * np.array((150, 162, 190), np.float32) * (.42 * (1 - t) * min(1, t * 6))
            ra.append(L)
        return ra
    def dong(k, ten, khung): k.ds.append((ten, khung if isinstance(khung, list) else [khung]))
    def luu(k):
        import json, shutil
        r = D / f"gpt/{k.ma}-hong"; r.mkdir(exist_ok=True); q = r / "dong"; shutil.rmtree(q, ignore_errors=True); q.mkdir(); bang_ = []
        for i, (t, ks) in enumerate(k.ds): [Image.fromarray(np.uint8(np.clip(v, 0, 255))).save(q / f"{i}-{j}.png") for j, v in enumerate(ks)]; bang_.append([t, [f"{i}-{j}.png" for j in range(len(ks))]])
        (q / "bang.json").write_text(json.dumps(bang_, ensure_ascii=False), "utf8"); im = Image.fromarray(np.uint8(np.clip(k.G, 0, 255))); im.save(r / "noi-kho.png"); im.crop((k.d[0], k.d[1], k.d[0] + 1920, k.d[1] + 1080)).save(D / f"{k.ma}-hong-kin.png")
s_ = lambda ds: [(x * S, y * S) for x, y in ds]
def cap(d, ds, rong=3.2, mau=(46, 42, 66), dau=True):
    """Dây thõng qua các điểm, có viền mực, đầu tòe đồng."""
    p = np.array(ds, float); t = np.linspace(0, 1, 40); n = len(p) - 1; q = np.zeros((40, 2)); from_ = 1.
    from math import comb
    for i in range(n + 1): q += comb(n, i) * (t[:, None] ** i) * ((1 - t[:, None]) ** (n - i)) * p[i]
    q = [tuple(v) for v in q]; d.line(s_(q), fill=MUC, width=round((rong + 2.4) * S), joint="curve"); d.line(s_(q), fill=mau, width=round(rong * S), joint="curve"); d.line(s_([(x - .7, y - .7) for x, y in q]), fill=tuple(min(255, v + 34) for v in mau), width=S, joint="curve")
    if dau:
        x, y = q[-1]
        for e in (-3, 0, 3): d.line(s_([(x, y), (x + e, y + 6)]), fill=(196, 122, 66), width=round(1.3 * S))
def manh_vun(d, g, x, y, n, rx, ry, co=(4, 13)):
    """Vụn vỏ tàu dồn góc: mảnh dẹt có mặt trên sáng, cạnh dưới tối."""
    for _ in range(n):
        a, b, c = x + g.normal(0, rx), y + g.normal(0, ry), g.uniform(*co); m = g.integers(4, 6); goc = np.sort(g.uniform(0, 2 * np.pi, m)); p = [(a + np.cos(v) * c, b + np.sin(v) * c * .55) for v in goc]; l = int(g.integers(74, 112)); d.polygon(s_([(u, v + 2.4) for u, v in p]), fill=MUC); d.polygon(s_(p), fill=(l, l - 6, l + 18)); d.line(s_(p + p[:1]), fill=MUC, width=round(1.5 * S), joint="curve")
def bang_that():
    """Băng sàn vẽ trong tranh C5: màu và mặt nạ."""
    a = np.asarray(Image.open(D / "C5-kin.png").convert("RGB").crop((794, 337, 1910, 1010)), np.float32); br = a[..., 2] - a[..., 0]; m = nd.binary_opening(nd.gaussian_filter(((br > 26) & (a[..., 1] > a[..., 0] + 4)).astype(np.float32), 2) > .5, iterations=3); l, _ = nd.label(m); t = np.bincount(l.ravel()); t[0] = 0; return a, nd.binary_fill_holes(l == t.argmax())
def bang_goc(k, x, y, ti=.36, lat=False, toi=.74, sau=()):
    """Băng bám góc vách: mảng góc có gai và mép dày. x, y là đỉnh góc."""
    a, m = bang_that(); z = np.s_[78:334, 636:1078]; im = Image.fromarray(np.uint8(np.dstack([a[z] * toi, nd.gaussian_filter(m[z].astype(np.float32), .8) * 235 * np.clip(np.arange(442) / 110, 0, 1)[None]]))); im = im.transpose(Image.FLIP_LEFT_RIGHT) if lat else im; w = round(im.width * ti); im = im.resize((w, round(im.height * ti)), Image.LANCZOS); cu = k.G.copy(); k.dan(im, x - round(w * (.45 if lat else .55)), y)
    for t in sau: m = nd.binary_dilation(k.ms[t], iterations=2)[..., None]; k.G = np.where(m, cu, k.G)      # món đứng trước băng
def bang_vung(k, da, toi=.70):
    """Vũng băng giữa sàn: mặt băng thật, mép gãy có bề dày ở phía gần."""
    a, m = bang_that(); p = np.array(da, float); x0, y0 = p.min(0); x1, y1 = p.max(0); w, h = int(x1 - x0) + 2, int(y1 - y0) + 10; mat = Image.fromarray(np.uint8(np.clip(a[176:286, 762:966] * toi, 0, 255))).resize((w, h), Image.LANCZOS); f = [(x - x0, y - y0) for x, y in da]; nh = lambda dy, mau, them=0: mau
    def lop(dy): q = Image.new("L", (w * S, h * S)); ImageDraw.Draw(q).polygon([(x * S, (y + dy) * S) for x, y in f], fill=255); return q.resize((w, h), Image.LANCZOS)
    k.ve(lambda d: d.polygon(s_([(x + 2, y + 9) for x, y in da]), fill=(8, 7, 22, 130)), .6, 2.5); day = Image.new("RGB", (w, h), tuple(int(v * toi) for v in (150, 176, 214))); day.putalpha(lop(6)); k.dan(day, x0, y0); mat.putalpha(lop(0)); k.dan(mat, x0, y0); k.ve(lambda d: d.line(s_(da + da[:1]), fill=tuple(int(v * toi) for v in (196, 216, 244)), width=round(1.3 * S), joint="curve"), .8)
def tam_tran(k, p, day, cam=()):
    """Tấm trần rơi: mặt lấy từ vân vỏ tàu, cạnh dày, mép rách hở lõi cam."""
    v = Image.open(D / "be-mat/than-top-tam.png").convert("RGB").crop((60, 700, 460, 960)); q = np.array(p, float); x0, y0 = q.min(0); x1, y1 = q.max(0); w, h = int(x1 - x0) + 2, int(y1 - y0) + 2; a = np.asarray(v.resize((w, h), Image.LANCZOS), np.float32) * np.array((.72, .72, .80)); m = Image.new("L", (w * S, h * S)); ImageDraw.Draw(m).polygon([((x - x0) * S, (y - y0) * S) for x, y in p], fill=255); t = Image.fromarray(np.uint8(np.dstack([np.clip(a, 0, 255), np.asarray(m.resize((w, h), Image.LANCZOS))])))
    k.ve(lambda d: d.polygon(s_([(x + 7, y + day + 7) for x, y in p]), fill=(8, 7, 22, 150)), .8, 3.); k.ve(lambda d: (d.polygon(s_([(x, y + day) for x, y in p]), fill=(52, 47, 72)), [d.polygon(s_([p[i], p[(i + 1) % len(p)], (p[(i + 1) % len(p)][0], p[(i + 1) % len(p)][1] + day), (p[i][0], p[i][1] + day)]), fill=(58, 52, 78)) for i in range(len(p))])); k.dan(t, int(x0), int(y0))
    k.ve(lambda d: ([d.line(s_([(p[i][0], p[i][1] + 2), (p[i + 1][0], p[i + 1][1] + 2)]), fill=(204, 116, 44), width=3 * S) for i in cam], d.line(s_(p + p[:1]), fill=MUC, width=round(2.2 * S), joint="curve")))
def den_khan(k, x, y, r=105, muc=.55):
    """Đèn khẩn hổ phách: lấy cái đèn lồng trong Khoang neo tời, thêm quầng."""
    im = Image.open(D / "KH04-kin.png").convert("RGB").crop((926, 303, 953, 351)); m = Image.new("L", (27 * 4, 48 * 4)); ImageDraw.Draw(m).rounded_rectangle((12, 10, 96, 182), 34, fill=255); im.putalpha(m.resize((27, 48), Image.LANCZOS)); k.dan(im, x - 13, y - 24); k.den(x, y + 14, r, (255, 140, 48), muc)
def nga(k, ten, goc, dx, dy):
    """Nhấc một ghế, lấp sàn, đặt lại nằm đổ."""
    m = k.ms[ten]; ys, xs = np.nonzero(m); x0, y0, x1, y1 = xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3; a = np.dstack([k.G[y0:y1, x0:x1], nd.gaussian_filter(m[y0:y1, x0:x1].astype(np.float32), .6) * 255]); im = Image.fromarray(np.uint8(np.clip(a, 0, 255))).rotate(goc, Image.BICUBIC, expand=True); k.lap(m, 7); X, Y = x0 - k.d[0] + dx, y0 - k.d[1] + dy; bong = Image.new("RGBA", im.size, (8, 7, 22, 0)); bong.putalpha(im.getchannel("A")); k.dan(bong, X + 3, Y + 5, .5, 2.5); k.dan(im, X, Y)
def hub():
    k = Tranh("HUB"); sheet = lambda x, y: (470 + x / 1.75, 30 + y / 1.75)      # điểm đọc trên tờ luoi.py
    k.chep((872, 690, 1010, 780), (886, 436), 10); k.chep((872, 688, 1098, 866), (892, 286), 7); k.chep((872, 688, 1098, 866), (892, 286), 40)      # sàn dưới bản đồ nổi
    k.tat_den([(538, 345, 62), (1212, 160, 62), (1424, 335, 74)])
    # mặt bàn: kính tối, gờ sau vẽ lại vì trước bị bản đồ nổi che
    A, B, C, E_ = (873, 552), (1010, 459), (1108, 503), (956, 603); g4 = [(882, 552), (1010, 466), (1097, 505), (956, 595)]
    k.ve(lambda d: (d.polygon(s_([A, B, C, E_]), fill=(104, 97, 122)), d.line(s_([A, B, C]), fill=MUC, width=round(2.4 * S), joint="curve"), d.polygon(s_(g4), fill=(20, 23, 46)), d.polygon(s_([(905, 541), (985, 487), (1003, 495), (925, 551)]), fill=(33, 39, 68)), d.polygon(s_([(1000, 566), (1062, 526), (1070, 530), (1009, 571)]), fill=(28, 33, 60)), d.line(s_(g4 + g4[:1]), fill=MUC, width=round(1.8 * S), joint="curve"), [d.line(s_(v), fill=(82, 94, 132), width=S, joint="curve") for v in ([(1010, 512), (985, 525), (968, 522), (940, 545), (921, 544)], [(985, 525), (978, 548), (990, 566)], [(968, 522), (962, 505), (975, 492)], [(1010, 512), (1000, 535), (1012, 548)])]))
    for t, a, dx, dy in (("Ghế 3", 96, -14, 16), ("Ghế 4", -98, 22, 10)): nga(k, t, a, dx, dy)
    tam_tran(k, [(1026, 452), (1066, 437), (1078, 446), (1140, 470), (1131, 482), (1146, 492), (1108, 545), (1092, 536), (1083, 543), (1040, 520), (1046, 508), (1014, 494)], 7, (5, 6, 7, 8, 10))
    k.ve(lambda d: (cap(d, [(1052, 526), (1040, 560), (1010, 574), (986, 560)]), cap(d, [(1090, 540), (1100, 590), (1070, 622), (1040, 640)], 3.2, (70, 58, 60)), cap(d, [(1124, 512), (1160, 540), (1172, 566), (1150, 590)], 2.8)))
    for b in ((917, 74, 971, 112), (917, 116, 971, 151), (917, 153, 971, 190)): k.giu_den(b, 1.25 if b[1] == 74 else .72, 1.5)      # ba ô của ba phòng còn chạy: ngủ, kho, khoang neo
    k.ve(lambda d: [d.line(s_(v), fill=(120, 132, 168), width=round(1.2 * S), joint="curve") for v in ([(1034, 76), (1052, 92), (1047, 101), (1066, 112)], [(1052, 92), (1070, 84), (1088, 90)], [(1052, 92), (1040, 104), (1035, 111)], [(1052, 92), (1060, 77)])])
    k.giu_den((937, 203, 988, 226), .42, 1.2); k.giu_den((1290, 248, 1352, 300), .30, 1.2)      # hai màn nhiễu mờ
    k.dong("Máng sàn chập chờn 1 (chớp 3)", k.sot([((744, 816, 772, 846), .9)])); k.dong("Máng sàn chập chờn 2 (chớp 5)", k.sot([((845, 724, 867, 752), .9)])); k.dong("Sơ đồ trạm lập lòe (chớp 4)", k.sot([((917, 116, 971, 151), 1.), ((937, 203, 988, 226), .8)])); k.dong("Hơi rò (chạy 2)", k.hoi(806, 300)); k.giu_den((845, 724, 867, 752), .30, 2)
    for x, y in ((577, 687), (603, 699), (653, 742), (677, 757), (674, 770), (651, 719)): k.giu_den((x - 4, y - 4, x + 4, y + 4), .9, .8)
    bang_vung(k, [(884, 706), (902, 692), (921, 696), (938, 687), (966, 690), (979, 683), (1004, 691), (1022, 704), (1008, 713), (1012, 722), (984, 726), (969, 737), (941, 731), (926, 739), (903, 729), (906, 718)]); bang_goc(k, 862, 238, .27, sau=("Máy thở của trạm", "Vách trạng thái"))
    oc_cheo(k, 1262, 428, 50, 40); g = k.g
    k.ve(lambda d: (manh_vun(d, g, 1120, 548, 7, 26, 12, (3, 8)), manh_vun(d, g, 905, 882, 16, 26, 7, (5, 17)), manh_vun(d, g, 1055, 884, 9, 20, 6, (4, 12)), manh_vun(d, g, 1150, 288, 13, 24, 8, (5, 16)), manh_vun(d, g, 690, 478, 12, 30, 8, (4, 14)), manh_vun(d, g, 1345, 428, 10, 24, 9, (4, 12)), manh_vun(d, g, 782, 806, 9, 12, 9, (4, 12)), manh_vun(d, g, 1190, 806, 7, 9, 9, (4, 11))))
    k.ve(lambda d: (cap(d, [(760, 150), (742, 215), (768, 250), (752, 290)]), cap(d, [(1216, 92), (1196, 170), (1232, 214), (1214, 262)], 3.4), cap(d, [(1222, 96), (1240, 160), (1226, 190), (1243, 226)], 2.6, (78, 62, 58)), cap(d, [(588, 285), (604, 330), (590, 352), (603, 384)], 3.)))
    coc = Image.open(D / "KH06-kin.png").convert("RGB").crop((1037, 441, 1061, 466)); m = Image.new("L", (96, 100)); ImageDraw.Draw(m).rounded_rectangle((10, 8, 76, 92), 22, fill=255); ImageDraw.Draw(m).ellipse((58, 26, 92, 66), fill=255); coc.putalpha(m.resize((24, 25), Image.LANCZOS)); k.dan(coc, 884, 606)
    k.den(990, 540, 150, (120, 150, 220), .16, .7); den_khan(k, 625, 362)
    # đèn dẫn hướng ở mép lối sang Cảng (GD-120): thanh hổ phách trong ô lõm của trụ bắc
    o_ = lambda d, r, v, mau: d.rounded_rectangle([q * S for q in (1510 - r, 493 - v, 1510 + r, 493 + v)], r * S, fill=mau)
    k.ve(lambda d: (o_(d, 5.6, 18, MUC), o_(d, 4.2, 16.4, (232, 136, 44)), o_(d, 2.6, 14, (255, 206, 128)))); k.den(1510, 512, 74, (255, 140, 48), .42); k.luu()
def oc_cheo(k, x, y, a=42, b=34):
    """Ô sàn bật nắp ở phòng lát chéo: x, y là đỉnh trên của ô, a, b là hai cạnh (px)."""
    u, v = np.array((.8165, .5774)), np.array((-.8165, .5774)); o = np.array((x, y), float); q = [tuple(o), tuple(o + u * a), tuple(o + u * a + v * b), tuple(o + v * b)]; f = lambda s, t: tuple(o + u * a * s + v * b * t)
    k.ve(lambda d: (d.polygon(s_(q), fill=(14, 13, 32)), d.polygon(s_([q[3], q[0], q[1], (q[1][0], q[1][1] + 9), (q[0][0], q[0][1] + 9), (q[3][0], q[3][1] + 9)]), fill=(56, 51, 80)), d.line(s_([(q[3][0], q[3][1] + 9), (q[0][0], q[0][1] + 9), (q[1][0], q[1][1] + 9)]), fill=MUC, width=round(1.4 * S), joint="curve"), cap(d, [f(.05, .3), f(.35, .1), f(.6, .8), f(.95, .55)], 2.4, (96, 74, 58), False), cap(d, [f(.05, .7), f(.4, .95), f(.6, .2), f(.95, .3)], 2.4, (52, 66, 98), False), d.line(s_(q + q[:1]), fill=MUC, width=round(2.2 * S), joint="curve")))
    n = [tuple(np.array(c) + (a * .82 + 4, 10)) for c in q]; t = [(c, e - 0) for c, e in n]; k.ve(lambda d: d.polygon(s_([(c + 4, e + 9) for c, e in t]), fill=(8, 7, 22, 150)), .7, 2.5); k.ve(lambda d: (d.polygon(s_([t[3], t[2], t[1], (t[1][0], t[1][1] + 7), (t[2][0], t[2][1] + 7), (t[3][0], t[3][1] + 7)]), fill=(50, 45, 68)), d.line(s_([t[3], (t[3][0], t[3][1] + 7), (t[2][0], t[2][1] + 7), (t[1][0], t[1][1] + 7), t[1]]), fill=MUC, width=round(1.8 * S), joint="curve"), d.line(s_([t[2], (t[2][0], t[2][1] + 7)]), fill=MUC, width=round(1.4 * S)), d.polygon(s_(t), fill=(88, 81, 108)), d.line(s_([tuple(np.mean(t, 0) + (np.array(v) - np.mean(t, 0)) * .78) for v in t + t[:1]]), fill=(64, 58, 84), width=round(1.3 * S), joint="curve"), [d.ellipse(((v[0] - 1.4) * S, (v[1] - 1.2) * S, (v[0] + 1.4) * S, (v[1] + 1.2) * S), fill=(48, 43, 66)) for v in [np.mean(t, 0) + (np.array(v) - np.mean(t, 0)) * .88 for v in t]], d.line(s_(t + t[:1]), fill=MUC, width=round(2 * S), joint="curve")))
def kh05():
    k = Tranh("KH05"); f = lambda *q: [(550 + x / 1.75, 160 + y / 1.75) for x, y in q]; dich = lambda q: [(x + k.d[0], y + k.d[1]) for x, y in q]; md = lambda q: T.dac(dich(q)); g = k.g
    tay = T.got(md(f((446, 330), (500, 306), (508, 246), (556, 218), (586, 176), (626, 168), (664, 188), (668, 240), (686, 300), (678, 332), (642, 328), (636, 286), (622, 250), (600, 250), (572, 280), (546, 304), (502, 372), (480, 400), (440, 396), (424, 366))), k.G.mean(2), 6)      # cánh tay từ vai trở lên
    ve_tay = np.dstack([k.G, nd.gaussian_filter(tay.astype(np.float32), .6) * 255])
    k.tat_den([], .80, 6, md(f((322, 612), (415, 548), (418, 476), (540, 402), (690, 380), (762, 432), (756, 446), (330, 622))) & ~tay)
    for (x0, y0), (x1, y1) in ((f((430, 691))[0], f((730, 553))[0]), (f((778, 597))[0], f((928, 673))[0]), (f((948, 683))[0], f((1080, 749))[0]), (f((262, 443))[0], f((446, 348))[0])):      # dải LED đứt nguồn
        n = np.array((x1 - x0, y1 - y0)); L = np.hypot(*n); t = ((k.X - x0) * n[0] + (k.Y - y0) * n[1]) / L ** 2; xa = np.abs((k.X - x0) * n[1] - (k.Y - y0) * n[0]) / L; l = k.G.mean(2); m = (np.clip((7 - xa) / 3, 0, 1) * ((t > -.03) & (t < 1.03)) * np.clip((l - 70) / 40, 0, 1) * ~tay)[..., None]; k.G = k.G * (1 - m) + (l[..., None] * .16 * np.array((.8, .9, 1.2)) + np.array((26, 26, 44))) * m; k.G = k.G.astype(np.float32)
    lap = lambda q, r=2: k.lap(md(q), r); rong = nd.binary_dilation(tay, iterations=6); gia = md(f((440, 252), (521, 206), (521, 352), (440, 398))); vach = md(f((525, 204), (570, 172), (655, 160), (704, 188), (704, 330), (690, 372), (574, 392), (525, 372)))      # giá dụng cụ và vách sau cánh tay lấp riêng từng mặt
    k.lap_tu((rong | md(f((525, 204), (562, 176), (562, 384), (525, 372)))) & vach, md(f((672, 200), (700, 196), (756, 240), (756, 372), (690, 368)))); k.lap_tu(rong & gia, md(f((420, 262), (468, 236), (468, 380), (420, 400)))); k.lap_tu(rong & ~gia & ~vach & ~md(f((418, 420), (560, 420), (560, 500), (418, 500))), nd.binary_dilation(rong, iterations=9) & ~gia & ~vach)
    k.ve(lambda d: (d.line(s_(f((522, 204), (522, 372))), fill=MUC, width=round(2.4 * S)), d.line(s_(f((526, 200), (526, 374))), fill=(96, 86, 112), width=round(1.4 * S)), d.line(s_(f((612, 156), (612, 336))), fill=(58, 51, 74), width=round(1.3 * S))))
    lap(f((574, 396), (598, 390), (598, 340), (660, 340), (660, 388), (672, 392), (672, 404), (606, 440), (574, 418)))      # bản vẽ nổi đã tắt
    # tay máy gục quanh vai xuống mặt bàn
    ox, oy = f((458, 378))[0]; ox += k.d[0]; oy += k.d[1]; im = Image.fromarray(np.uint8(np.clip(ve_tay * np.array((.50, .52, .62, 1)), 0, 255))); xo = im.crop((int(ox) - 200, int(oy) - 200, int(ox) + 200, int(oy) + 200)).rotate(-57, Image.BICUBIC); bong = Image.new("RGBA", xo.size, (8, 7, 22, 0)); bong.putalpha(xo.getchannel("A")); X, Y = int(ox) - 200 - k.d[0], int(oy) - 200 - k.d[1]; k.dan(bong, X + 4, Y + 9, .55, 3.); k.dan(xo, X, Y)
    # lò nguội, màn và cửa máy in nứt
    e = lambda x, y, a, b: tuple(v * S for v in (*f((x - a, y - b))[0], *f((x + a, y + b))[0])); k.ve(lambda d: (d.ellipse(e(253, 572, 34, 38), fill=(20, 18, 34)), d.arc(e(253, 572, 30, 34), 190, 300, fill=(74, 66, 88), width=2 * S)))
    nut = lambda d, *ds: [d.line(s_(f(*v)), fill=(120, 132, 166), width=round(1.1 * S), joint="curve") for v in ds]
    k.ve(lambda d: (nut(d, [(350, 480), (368, 502), (362, 524)], [(368, 502), (392, 492), (404, 498)], [(368, 502), (380, 520), (376, 538)]), nut(d, [(800, 370), (836, 430), (822, 480), (846, 520)], [(836, 430), (872, 414), (908, 440)], [(836, 430), (812, 440), (790, 430)], [(822, 480), (870, 492), (900, 540)])))
    for x, y0, y1, dx, dy, a in ((318, 300, 404, 846, 598, 58), (407, 246, 356, 905, 640, -70), (467, 212, 322, 742, 494, 100)):      # cờ lê rơi khỏi giá
        x0, ya = f((x - 14, y0))[0]; x1, yb = f((x + 14, y1))[0]; z = np.s_[int(ya) + k.d[1]:int(yb) + k.d[1], int(x0) + k.d[0]:int(x1) + k.d[0]]; c = k.G[z]; l = c.mean(2); m = nd.binary_dilation(nd.binary_opening(l > np.percentile(l, 72)), iterations=1); sp = Image.fromarray(np.uint8(np.clip(np.dstack([c * 1.12, nd.gaussian_filter(m.astype(np.float32), .5) * 255]), 0, 255))).rotate(a, Image.BICUBIC, expand=True); M = np.zeros((k.h, k.w), bool); M[z] = m; k.lap(M, 2); bg = Image.new("RGBA", sp.size, (8, 7, 22, 0)); bg.putalpha(sp.getchannel("A")); k.dan(bg, dx + 2, dy + 3, .6, 1.2); k.dan(sp, dx, dy)
    k.ve(lambda d: d.ellipse(e(706, 236, 46, 58), fill=(10, 8, 18, 170)), .75, 9.)      # vết cháy sau hộp điện trên ray
    k.ve(lambda d: (cap(d, f((716, 200), (690, 290), (735, 330), (712, 400))), cap(d, f((760, 170), (800, 240), (772, 280), (790, 316)), 2.8, (78, 62, 58)), cap(d, f((226, 300), (212, 360), (246, 380), (232, 440)), 2.8)))
    tam_tran(k, f((436, 712), (520, 664), (546, 676), (612, 700), (596, 724), (620, 748), (548, 806), (526, 792), (506, 820), (446, 792), (460, 764)), 7, (5, 6, 7, 8))
    k.ve(lambda d: (cap(d, f((600, 744), (640, 780), (628, 830), (668, 846))), cap(d, f((520, 800), (540, 850), (590, 838), (604, 872)), 2.8, (70, 58, 60))))
    oc_cheo(k, *f((842, 742))[0]); k.ve(lambda d: (manh_vun(d, g, *f((1010, 772))[0], 12, 20, 9, (4, 12)), manh_vun(d, g, *f((560, 884))[0], 10, 30, 7, (4, 12)), manh_vun(d, g, *f((780, 640))[0], 7, 18, 7, (3, 8)), manh_vun(d, g, *f((640, 560))[0], 0, 1, 1)))
    k.giu_den((*f((690, 540))[0], *f((738, 572))[0]), .8, 1.6); k.dong("Màn lò nhiễu (chớp 5)", k.sot([((*f((330, 470))[0], *f((404, 540))[0]), .7)])); k.dong("Tàn lửa hộp điện (chớp 4)", k.quang(*f((716, 214))[0], 26, (255, 150, 60), .55) + k.quang(*f((722, 232))[0], 3.2, (255, 214, 150), 1.) + k.quang(*f((710, 250))[0], 2., (255, 190, 110), 1.) + k.quang(*f((730, 262))[0], 1.6, (255, 170, 90), 1.)); k.dong("Dải LED sót (chớp 3)", k.sot([((*f((956, 676))[0], *f((1004, 706))[0]), .8)]))
    den_khan(k, *f((722, 330))[0], 150, .62); k.den(*f((600, 470))[0], 120, (120, 150, 220), .20, .7); k.luu()
def bo(ma, ox, oy, le=0):
    """Đồ nghề cho một phòng: tranh, hàm đổi điểm đọc trên tờ luoi.py, và các tay thợ quen dùng."""
    k = Tranh(ma); f = lambda *q: [(ox + (x - le) / 1.75, oy + y / 1.75) for x, y in q]; k.f = f; k.md = lambda q: T.dac([(x + k.d[0], y + k.d[1]) for x, y in q])
    k.nut = lambda *ds, mau=(120, 132, 166), day=1.1: k.ve(lambda d: [d.line(s_(f(*v)), fill=mau, width=round(day * S), joint="curve") for v in ds])
    k.nut_vach = lambda *ds: (k.nut(*ds, mau=MUC, day=2.6), k.nut(*[[(x + 2, y + 2) for x, y in v] for v in ds], mau=(150, 138, 160), day=.8))
    k.o = lambda x0, y0, x1, y1: (*f((x0, y0))[0], *f((x1, y1))[0]); k.vun = lambda *ds: k.ve(lambda d: [manh_vun(d, k.g, *f((x, y))[0], n, rx, ry, (4, 13)) for x, y, n, rx, ry in ds]); k.day = lambda *ds: k.ve(lambda d: [cap(d, f(*v)) for v in ds])
    def led(*ds):
        for u, v in ds:
            (x0, y0), (x1, y1) = f(u, v); n = np.array((x1 - x0, y1 - y0)); L = np.hypot(*n); t = ((k.X - x0) * n[0] + (k.Y - y0) * n[1]) / L ** 2; xa = np.abs((k.X - x0) * n[1] - (k.Y - y0) * n[0]) / L; l = k.G.mean(2); m = (np.clip((7 - xa) / 3, 0, 1) * ((t > -.04) & (t < 1.04)) * np.clip((l - 70) / 40, 0, 1))[..., None]; k.G = (k.G * (1 - m) + (l[..., None] * .16 * np.array((.8, .9, 1.2)) + np.array((26, 26, 44))) * m).astype(np.float32)
    k.led = led; return k
def kh04():
    k = bo("KH04", 710, 210); f = k.f; k.tat_den([(938, 327, 46), (1040, 512, 40)], .80, 6); k.led(((318, 396), (452, 327)), ((452, 327), (584, 327)), ((592, 404), (906, 577)), ((108, 612), (170, 566)), ((316, 690), (498, 799)), ((498, 799), (656, 705)))
    k.nut([(785, 330), (818, 372), (806, 410), (834, 440)], [(818, 372), (850, 362), (868, 372)], [(806, 410), (782, 402)]); k.nut_vach([(520, 150), (508, 182), (526, 206), (512, 246), (522, 282), (510, 310)], [(526, 206), (546, 222), (552, 250)]); k.ve(lambda d: d.ellipse(tuple(v * S for v in k.o(672, 300, 760, 420)), fill=(10, 8, 18, 150)), .7, 9.)
    cam = (138, 74, 46); k.ve(lambda d: [cap(d, f(*v), 4.2, cam, False) for v in ([(650, 720), (560, 850), (420, 800), (500, 850)], [(500, 850), (600, 900), (660, 820), (560, 800)], [(300, 700), (200, 760), (260, 640), (330, 730)], [(330, 730), (420, 830), (300, 800), (240, 720)], [(560, 800), (480, 760), (470, 860), (590, 850)])])
    bang_goc(k, *map(round, f((455, 318))[0]), .27, sau=("Tời",)); tam_tran(k, f((180, 560), (250, 512), (268, 522), (306, 536), (300, 556), (322, 580), (262, 612), (246, 600), (232, 626), (190, 608), (198, 588)), 6, (5, 6, 7, 8)); k.day([(214, 600), (240, 660), (220, 690), (262, 700)], [(700, 180), (690, 260), (724, 300), (706, 350)])
    k.vun((420, 850, 10, 30, 7), (860, 640, 9, 16, 12), (200, 480, 7, 14, 8)); k.giu_den(k.o(700, 455, 760, 495), .6); k.dong("Màn lực kéo nhiễu (chớp 5)", k.sot([(k.o(785, 310, 870, 450), .55)])); k.dong("Dải LED sót (chớp 3)", k.sot([(k.o(330, 370, 372, 398), .9)])); k.dong("Đèn tủ điện (chớp 4)", k.sot([(k.o(790, 430, 855, 480), .9)])); k.den(*f((520, 600))[0], 120, (120, 150, 220), .16, .7); k.luu()
def kh06():
    k = bo("KH06", 640, 250); f = k.f; k.tat_den([(969, 323, 62)], .80, 6); k.led(((262, 672), (462, 808)), ((638, 463), (830, 590)), ((500, 852), (546, 884)), ((546, 884), (597, 850)))
    # cửa cuốn sập kín quầy
    A, B, C, E_ = f((284, 466), (596, 652), (596, 772), (270, 584)); n = 9; L = lambda t: (tuple(np.add(A, np.subtract(E_, A) * t)), tuple(np.add(B, np.subtract(C, B) * t)))
    k.ve(lambda d: (d.polygon(s_([A, B, C, E_]), fill=(74, 68, 92)), [d.line(s_(L(i / n)), fill=(98, 90, 116) if i % 2 else (52, 47, 70), width=round(2.2 * S)) for i in range(1, n)], d.line(s_([A, B, C, E_, A]), fill=MUC, width=round(2.2 * S), joint="curve"), d.ellipse((s_([(np.mean([A[0], C[0]]) - 13, np.mean([A[1], C[1]]) - 10)])[0], s_([(np.mean([A[0], C[0]]) + 13, np.mean([A[1], C[1]]) + 10)])[0]), fill=(54, 49, 72)), d.arc((s_([(np.mean([A[0], C[0]]) - 13, np.mean([A[1], C[1]]) - 10)])[0], s_([(np.mean([A[0], C[0]]) + 13, np.mean([A[1], C[1]]) + 10)])[0]), 20, 170, fill=(118, 110, 138), width=2 * S)))
    k.nut([(800, 200), (850, 262), (838, 300), (900, 330)], [(850, 262), (900, 240), (930, 262)], [(838, 300), (800, 282)], [(900, 330), (960, 350)]); k.nut([(880, 120), (905, 160), (940, 176)], [(905, 160), (890, 190)]); k.nut([(1050, 300), (1068, 340), (1096, 360)], [(1068, 340), (1044, 352)])
    giay = lambda d, x, y, a: (lambda q: (d.polygon(s_([(u + 1.5, v + 2.5) for u, v in q]), fill=(8, 7, 22)), d.polygon(s_(q), fill=(150, 146, 160)), d.line(s_(q + q[:1]), fill=(70, 64, 88), width=S)))([(x + np.cos(a + b) * 9.5, y + np.sin(a + b) * 6.2) for b in (.5, 2.64, 3.64, 5.78)]); k.ve(lambda d: [giay(d, *f((x, y))[0], a) for x, y, a in ((420, 430, .3), (468, 470, 1.2), (560, 540, .1), (640, 560, 2.2), (600, 610, .8), (690, 640, 1.7), (520, 440, 2.6))])
    k.day([(760, 190), (742, 270), (776, 300), (752, 330)], [(745, 185), (720, 250), (736, 270), (722, 300)], [(1075, 250), (1060, 290), (1080, 300), (1066, 318)]); oc_cheo(k, *f((668, 700))[0], 30, 26); k.vun((420, 400, 7, 16, 8), (690, 610, 6, 14, 7), (560, 470, 5, 16, 6))
    for x, y in ((885, 700), (820, 760), (1012, 595)): k.giu_den(k.o(x - 7, y - 7, x + 7, y + 7), .9, .8)
    k.dong("Màn liên lạc nhiễu (chớp 5)", k.sot([(k.o(785, 160, 1000, 390), .5)])); k.dong("Dải LED sót (chớp 3)", k.sot([(k.o(660, 480, 706, 512), .9)])); k.dong("Đèn bộ đàm (chớp 4)", k.sot([(k.o(828, 385, 850, 405), 1.), (k.o(760, 455, 805, 490), .8)])); k.den(*f((820, 440))[0], 120, (120, 150, 220), .18, .7); k.luu()
def kh07():
    k = bo("KH07", 290, 120); f = k.f; k.tat_den([(861, 347, 82)], .78, 4)
    k.led(((393, 667), (560, 548)), ((560, 548), (612, 548)), ((853, 548), (1187, 548)), ((1488, 548), (1857, 548)), ((1857, 548), (1997, 667)), ((558, 1104), (632, 1159)), ((632, 1159), (1182, 1159)), ((1503, 1159), (1872, 1159)), ((1872, 1159), (2008, 1042)), ((2008, 1042), (2008, 998)), ((558, 1240), (606, 1271)), ((606, 1271), (1130, 1271)), ((1553, 1271), (1927, 1271)))
    k.nut_vach([(1620, 330), (1604, 372), (1630, 400), (1612, 446), (1626, 500), (1610, 540)], [(1630, 400), (1662, 418), (1672, 452)], [(1604, 372), (1584, 390)]); k.nut([(985, 622), (1008, 650), (1000, 682)], [(1008, 650), (1050, 640), (1068, 656)], [(1008, 650), (1030, 684)])
    tam_tran(k, f((1740, 590), (1830, 556), (1852, 570), (1940, 600), (1926, 628), (1950, 654), (1868, 712), (1846, 696), (1826, 722), (1758, 690), (1772, 660)), 8, (5, 6, 7, 8)); k.day([(1810, 710), (1790, 770), (1840, 790), (1816, 830)], [(1250, 300), (1236, 360), (1262, 380), (1246, 430)], [(940, 330), (920, 420), (952, 450), (930, 500)])
    v = Image.open(D / "KH03-kin.png").convert("RGB"); x0, y0 = 730 + (1590 - 1058) / 1.75, 240 + 600 / 1.75; hop = np.asarray(v.crop((round(x0), round(y0), round(x0) + 80, round(y0) + 70)), np.float32) * np.array((.72, .74, .86)); m = Image.new("L", (320, 280)); ImageDraw.Draw(m).polygon([(((x - 1590) / 1.75) * 4, ((y - 600) / 1.75) * 4) for x, y in ((1593, 650), (1665, 603), (1727, 630), (1727, 672), (1640, 720), (1593, 697))], fill=255); im = Image.fromarray(np.uint8(np.dstack([np.clip(hop, 0, 255), np.asarray(m.resize((80, 70), Image.LANCZOS))])))
    for x, y, a in ((1120, 830, 0), (1180, 900, 62), (1110, 960, -28)): q = im.rotate(a, Image.BICUBIC, expand=True); b = Image.new("RGBA", q.size, (8, 7, 22, 0)); b.putalpha(q.getchannel("A")); X, Y = f((x, y))[0]; k.dan(b, X + 3, Y + 6, .55, 2.5); k.dan(q, X, Y)
    oc_cheo(k, *f((1560, 900))[0], 46, 38); k.vun((1690, 760, 9, 26, 9), (900, 1130, 8, 30, 5), (1640, 580, 9, 20, 7), (480, 740, 7, 12, 16)); k.giu_den(k.o(1015, 1020, 1045, 1040), .8)
    k.dong("Màn đơn hàng nhiễu (chớp 5)", k.sot([(k.o(962, 625, 1070, 685), .6)])); k.dong("Dải LED sót 1 (chớp 3)", k.sot([(k.o(900, 540, 965, 556), .9)])); k.dong("Dải LED sót 2 (chớp 4)", k.sot([(k.o(1560, 1150, 1640, 1168), .9), (k.o(1955, 1040, 2005, 1092), .8)])); k.dong("Đèn cổng dock (chớp 5)", k.sot([(k.o(1290, 358, 1390, 384), .8)])); k.den(*f((760, 760))[0], 170, (120, 150, 220), .16, .8); k.luu()
def kh13():
    k = bo("KH13", 560, 150, 1146); f = k.f; g_ = k.ms["Ghế gấp"]; k.tat_den([(1082, 303, 58)], .80, 6); k.lap(g_, 6)
    k.led(((1283, 687), (1362, 640)), ((1376, 643), (1768, 418)), ((1852, 376), (1928, 345)), ((2018, 377), (2096, 423)), ((2096, 423), (2142, 394)), ((2298, 556), (2367, 602)), ((2380, 662), (2404, 682)))
    k.nut([(1465, 415), (1488, 440), (1480, 465)], [(1488, 440), (1520, 425)]); k.nut([(1820, 225), (1856, 256), (1846, 296)], [(1856, 256), (1900, 238)], [(1856, 256), (1888, 290)])
    ho = f((1684, 262), (1704, 226), (1722, 232), (1742, 208), (1764, 224), (1776, 262), (1768, 300), (1780, 326), (1752, 356), (1732, 344), (1712, 362), (1692, 330), (1698, 300)); G0 = np.array(ho).mean(0)      # lỗ rách trên vách sau
    k.ve(lambda d: (d.polygon(s_(ho), fill=(9, 8, 22)), [d.line(s_(v), fill=(40, 36, 60), width=3 * S) for v in ([(G0[0] - 20, G0[1] + 26), (G0[0] + 14, G0[1] - 30)], [(G0[0] - 6, G0[1] + 34), (G0[0] + 22, G0[1] - 8)], [(G0[0] - 22, G0[1] - 2), (G0[0] + 20, G0[1] + 14)])], [d.polygon(s_([ho[i], ho[(i + 1) % len(ho)], tuple(np.add(ho[i], np.subtract(ho[i], G0) * r))]), fill=c) for i, r, c in ((0, .34, (118, 108, 132)), (3, .30, (132, 120, 144)), (5, .36, (112, 102, 128)), (7, .34, (104, 95, 120)), (9, .30, (92, 84, 110)), (11, .32, (110, 100, 126)))], d.line(s_(ho + ho[:1]), fill=(196, 110, 44), width=round(2.2 * S), joint="curve"), d.line(s_(ho + ho[:1]), fill=MUC, width=round(1.1 * S), joint="curve")))
    bang_goc(k, *map(round, f((1770, 372))[0]), .46, sau=("Tủ đang chạy", "Tủ làm mát 1")); x, y = map(round, f((1560, 505))[0]); bang_goc(k, x, y, .30, True, sau=("Động cơ xa",))
    b = T.got(k.md(f((1566, 320), (1596, 296), (1624, 322), (1626, 470), (1597, 486), (1566, 470))), k.goc.mean(2), 5); ys, xs = np.nonzero(b); z = np.s_[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; q = Image.fromarray(np.uint8(np.clip(np.dstack([k.G[z], nd.gaussian_filter(b[z].astype(np.float32), .6) * 255]), 0, 255))).rotate(-68, Image.BICUBIC, expand=True); k.lap_tu(nd.binary_dilation(b, iterations=2), nd.binary_dilation(b, iterations=9)); e = Image.new("RGBA", q.size, (8, 7, 22, 0)); e.putalpha(q.getchannel("A")); X, Y = f((1690, 560))[0]; k.dan(e, X + 3, Y + 6, .55, 2.5); k.dan(q, X, Y)
    k.day([(1560, 230), (1540, 330), (1572, 350), (1552, 400)], [(2000, 190), (1984, 280), (2012, 300), (1996, 350)], [(1772, 240), (1800, 300), (1790, 330), (1806, 360)]); oc_cheo(k, *f((2180, 440))[0], 34, 28); k.vun((1960, 1010, 0, 1, 1), (2240, 560, 7, 18, 8), (1700, 470, 10, 24, 9), (2330, 760, 7, 12, 14))
    k.dong("Màn bơm nhiễu (chớp 5)", k.sot([(k.o(1815, 205, 1910, 305), .55)])); k.dong("Dải LED sót (chớp 3)", k.sot([(k.o(1560, 505, 1610, 545), .9)])); k.dong("Hơi lạnh từ lỗ rách (chạy 3)", k.hoi(*f((1732, 372))[0], 6, 46, -.25)); k.den(*f((1900, 520))[0], 130, (120, 150, 220), .20, .7); k.luu()
if __name__ == "__main__": {"HUB": hub, "KH05": kh05, "KH04": kh04, "KH06": kh06, "KH07": kh07, "KH13": kh13}[sys.argv[1]]()
