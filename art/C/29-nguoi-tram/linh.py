"""ART-83: Linh đứng trong trạm, cắt từ tranh đã duyệt. python -B -X utf8 linh.py -> xuat/linh-tram.webp, so-linh.png
Làm ở cỡ tờ xoay (người cao 650 px) rồi thu một lần về 227 px. Cột: 0 thân dưới, 1 thân trên nghỉ, 2 tới 4 ba khung chỉnh tai nghe."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
D = Path(__file__).resolve().parent; NG = D.parent / "16-concept-art-v2/nguoi/chinh"; O, CX, CY, CAO = 288, 144, 270, 227; MUC = np.array((52, 42, 78.))


def tach(im, nen, ke=(), xanh=False):
    """Bỏ nền phẳng nối với mép. Viền răng cưa lẫn màu giấy được gỡ về màu mực, nên không còn viền sáng."""
    a = np.asarray(im.convert("RGB")).astype(float); g = np.abs(a - nen).max(2) < 14
    for y in ke: g[y - 2:y + 3] |= (np.ptp(a[y - 2:y + 3], 2) < 22) & (a[y - 2:y + 3].min(2) > 150)
    n, _ = nd.label(g); mep = np.unique(np.r_[n[0], n[-1], n[:, 0], n[:, -1]]); ng = np.isin(n, mep[mep > 0]) if not xanh else (a[..., 1] - np.maximum(a[..., 0], a[..., 2]) > 90); d = nd.distance_transform_edt(~ng); al = np.where(ng, 0., 1.); v = (d > 0) & (d <= 2.3)
    al[v] = np.clip(((nen - a[v]) @ (nen - MUC)) / ((nen - MUC) @ (nen - MUC)), 0, 1); al[v & (d > 1.2)] = np.maximum(al[v & (d > 1.2)], .92); a[v] = np.clip((a[v] - (1 - al[v, None]) * nen) / np.maximum(al[v, None], .25), 0, 255)
    if xanh: q = d < 6; a[q, 1] = np.minimum(a[q, 1], np.maximum(a[q, 0], a[q, 2]))
    k, m = nd.label(al > .5)
    if m > 1: to = nd.sum(al > .5, k, range(1, m + 1)); al *= nd.binary_dilation(k == 1 + int(np.argmax(to)), iterations=3)
    return np.dstack([a, al * 255])


def da(P, wh, S=3): m = Image.new("L", (wh[0] * S, wh[1] * S)); ImageDraw.Draw(m).polygon([(x * S, y * S) for x, y in P], fill=255); return np.asarray(m.resize(wh, Image.BOX)) / 255.
def cat(a, m): b = a.copy(); b[..., 3] *= m; return b
def chong(*ds):
    """Xếp các lớp từ dưới lên, alpha thường."""
    r = np.zeros_like(ds[0])
    for b in ds: k = b[..., 3:] / 255; t = r[..., 3:] / 255 * (1 - k); s = k + t; r = np.dstack([np.where(s > 0, (b[..., :3] * k + r[..., :3] * t) / np.maximum(s, 1e-6), 0), s * 255])
    return r


def xoay(a, goc, tam, toi=None, phong=1., lat=False):
    """Xoay quanh điểm tam (độ, dương là thuận kim đồng hồ), đưa điểm đó tới toi. Làm trên màu nhân alpha để mép không ám."""
    toi = toi or tam; t = np.radians(goc); c, s = np.cos(t) / phong, np.sin(t) / phong; f = -1 if lat else 1; M = (f * c, f * s, tam[0] - f * (c * toi[0] + s * toi[1]), -s, c, tam[1] + s * toi[0] - c * toi[1]); p = a.copy(); p[..., :3] *= a[..., 3:] / 255
    h, w = a.shape[:2]; q = np.dstack([np.asarray(Image.fromarray(p[..., i].astype(np.float32)).transform((w, h), Image.AFFINE, M, Image.BICUBIC)) for i in range(4)]); al = np.clip(q[..., 3:], 0, 255); return np.dstack([np.clip(q[..., :3] / np.maximum(al / 255, 1e-3), 0, 255) * (al > 1), al])


def ke_vay(a, bang, n=40):
    """Dải tay áo và máy bảng sát váy, để lại ở thân dưới: thân trên nhấc lên không hở khe giữa máy bảng và váy."""
    return nd.binary_dilation((a[..., 3] > 128) & (bang < .02), iterations=n) * 1.


def net(wh, P, day=3., kin=None, mau=None):
    """Mảng màu có nét mực, vẽ 4 lần rồi thu."""
    S = 4; im = Image.new("RGBA", (wh[0] * S, wh[1] * S)); d = ImageDraw.Draw(im); q = [(x * S, y * S) for x, y in P]
    if mau: d.polygon(q, fill=(*mau, 255))
    d.line(q + (q[:1] if kin else []), fill=(*(int(v) for v in MUC), 255), width=round(day * S), joint="curve"); return np.asarray(im.resize(wh, Image.BOX)).astype(float)


def o_khung(a, chan, k):
    """Thu về ô 288, đặt điểm chân đúng (144, 270)."""
    p = a.copy(); p[..., :3] *= a[..., 3:] / 255; h, w = a.shape[:2]; hop = (chan[0] - CX / k, chan[1] - CY / k, chan[0] + (O - CX) / k, chan[1] + (O - CY) / k); le = 500; p = np.pad(p, ((le, le), (le, le), (0, 0))); hop = tuple(v + le for v in hop)
    q = np.dstack([np.asarray(Image.fromarray(p[..., i].astype(np.float32)).resize((O, O), Image.LANCZOS, box=hop)) for i in range(4)]); al = np.clip(q[..., 3:], 0, 255); r = np.clip(q[..., :3] / np.maximum(al / 255, 1e-3), 0, 255) * (al > 1); m = (r.min(2) > 185) & (al[..., 0] < 200) & (np.arange(O)[:, None] > 76); al[m] = np.where(al[m] > 110, 255, 0); return np.uint8(np.dstack([r, al]).round())      # mép cắt ngang vải không có nét mực: đục hẳn hoặc trong hẳn, khỏi thành viền sáng


KG, K = (304 - 110, 324 - 140), 650 / 535      # khuỷu trong hình cắt của tờ dáng, tỉ lệ sang tờ xoay


def cang_dang(W):
    """Cẳng tay và bàn tay của tờ dáng, khuỷu bo tròn để bỏ mũi nhọn chỗ khăn cắt."""
    g = Image.open(NG / "dang-linh-v6.png").convert("RGB"); g = tach(g.crop((110, 140, 110 + W[0], 140 + W[1])), np.array(g.getpixel((420, 500)), float), (700 - 140,)); m = da([(x - 110, y - 140) for x, y in ((297, 309), (329, 271), (333, 262), (341, 252), (378, 246), (396, 260), (392, 268), (348, 277), (347, 290), (325, 318), (301, 344), (298, 330))], W); yy, xx = np.mgrid[:W[1], :W[0]]
    return cat(g, m * ((((xx - KG[0]) * .66 - (yy - KG[1]) * .75) > 0) | (np.hypot(xx - KG[0], yy - KG[1]) < 9.8)))


def tay_dung(W, bap, cang, cg, VAI, KHUYU, e, kieu, goc, mau):
    """Cả cánh tay: bắp tay gốc xoay từ vai tới khuỷu mới e, cẳng tay gốc ('goc') hay của tờ dáng ('dang', 'lat')."""
    v = np.subtract(e, VAI); b = xoay(bap, -np.degrees(np.arctan2(*v)) + np.degrees(np.arctan2(*np.subtract(KHUYU, VAI))), VAI); yy, xx = np.mgrid[:W[1], :W[0]]; b = cat(b, (((xx - VAI[0]) * v[0] + (yy - VAI[1]) * v[1]) / (v @ v) < 1) * 1.); r = 14. if kieu != "goc" else 11.5
    khop = net(W, [(e[0] + r * np.cos(t), e[1] + r * np.sin(t)) for t in np.linspace(0, 2 * np.pi, 40)], 3., True, tuple(int(q) for q in mau)); return chong(khop, b, xoay(cang, goc, KHUYU, e) if kieu == "goc" else xoay(cg, goc, KG, e, K, kieu == "lat"))


# ---- 3/4 trước ----
def truoc():
    X, Y = 640, 130; t = Image.open(NG / "turnaround-linh-v6.png").convert("RGB"); W = (420, 720); im = t.crop((X, Y, X + W[0], Y + W[1])); nen = np.array(t.getpixel((600, 500)), float); a = tach(im, nen, (170 - Y, 820 - Y)); D_ = lambda *p: [(x - X, y - Y) for x, y in p]; P = lambda *p: da(D_(*p), W)
    CATNGANG = 388
    khan = P((831, 290), (833, 400), (832, 458), (800, 452), (795, 444), (800, 300), (806, 284), (831, 284))      # đầu khăn thả trước ngực
    tay = P((833, 284), (850, 288), (853, 340), (861, 400), (863, 466), (861, 500), (846, 520), (836, 516), (833, 503), (831, 470), (833, 458), (832, 400), (833, 330))
    bang = P((728, 300), (754, 316), (755, 350), (752, 380), (744, 420), (737, 440), (731, 455), (726, 495), (722, 505), (706, 495), (708, 470), (714, 418), (727, 405), (735, 360), (740, 318))
    dau = P((760, 166), (835, 166), (836, 242), (820, 242), (806, 243), (790, 249), (787, 252), (770, 245), (760, 240)); co = P((786, 236), (808, 230), (808, 262), (786, 262))
    # váy phần khuất sau tay, đầu khăn: màu và ô chần lấy từ khoảng váy thấy được, viền mực nối thẳng từ thắt lưng xuống gấu
    v = np.zeros((*a.shape[:2], 4)); mau = a[500 - Y:560 - Y, 780 - X:832 - X, :3]; mau = np.concatenate([mau, mau[::-1]], 0); mau = np.concatenate([mau, mau[:, ::-1]], 1); o = np.tile(mau, (W[1] // mau.shape[0] + 1, W[0] // mau.shape[1] + 1, 1))[:W[1], :W[0]]; bien = [(836, 360), (838, 384), (845, 420), (858.5, 468), (864, 484)]
    y, x = np.mgrid[:W[1], :W[0]]; bx = np.interp(y + Y, [p[1] for p in bien], [p[0] for p in bien]); toi = np.clip(1 - (bx - x - X) / 16, 0, 1)[..., None] * .22; v[..., :3] = o * (1 - toi) + np.array((150, 132, 190.)) * toi; v[..., 3] = P((790, 360), *bien, (884, 545), (790, 545)) * 255; v = chong(v, net(W, D_(*bien, (871, 504)), 3.2), net(W, D_((829, 456), (834, 456), (836, 493), (829, 496)), 2., True, (152, 122, 196))); dai = P((790, 362), (836, 362), (838, 383), (790, 383)); v[..., :3] = np.where(dai[..., None] > .5, (108, 98, 104), v[..., :3])
    khuat = (nd.binary_dilation(tay > .02, iterations=6) | nd.binary_dilation(khan > .02, iterations=2)).astype(float); than = chong(v, cat(a, 1 - khuat)); y_ = np.arange(W[1])[:, None] + Y
    duoi = cat(than, (y_ >= CATNGANG - 28) * (1 - bang * (1 - ke_vay(a, bang)))); tren0 = cat(a, (y_ < CATNGANG) * 1.)
    # bỏ tay và đầu khỏi thân trên để dựng khung động tác
    phu = [cat(a, khan), cat(a, bang)]; nghi = chong(tren0, *phu, cat(a, nd.binary_dilation(tay > .02, iterations=8) * 1.)); lung = cat(a, (y_ < CATNGANG) * (1 - nd.binary_dilation(tay > .02, iterations=2)) * (1 - np.maximum(dau, 0)))
    hong = P((828, 292), (836, 292), (837, 388), (828, 388)); lung = chong(cat(np.dstack([np.full((*a.shape[:2], 3), (222, 208, 206.)), np.full(a.shape[:2], 255.)]), hong), net(W, D_((836, 300), (837, 388)), 3.), lung); vai = cat(a, P((840, 262), (866, 290), (866, 312), (852, 330), (849, 312), (838, 292), (826, 284)))
    dau_ = cat(a, np.maximum(dau, co)); lung = cat(lung, 1 - co * (1 - P((786, 252), (789, 249), (808, 243), (822, 240), (822, 262), (786, 262))))
    # tay: bắp tay và cẳng tay gốc, cẳng tay cùng bàn tay của tờ dáng
    VAI, KHUYU = (846 - X, 296 - Y), (849 - X, 376 - Y); bap = cat(a, tay * (y_ < 384)); cang = cat(a, tay * (y_ > 370) * nd.gaussian_filter(nd.binary_opening((y_ < 464) | (a[..., 0] - a[..., 2] > 38) | (a[..., :3].mean(2) < 105)).astype(float), .5)); cg = cang_dang(W)
    KH = [("goc", -52, (862, 366), 1.), ("lat", 47, (880, 346), 2.5), ("lat", 20, (884, 322), 4.)]; ao = a[340 - Y:350 - Y, 838 - X:848 - X, :3].reshape(-1, 3).mean(0); dong = [chong(xoay(dau_, ng, (798 - X, 246 - Y)), lung, *phu, tay_dung(W, bap, cang, cg, VAI, KHUYU, (e[0] - X, e[1] - Y), kieu, goc, ao), vai) for kieu, goc, e, ng in KH]
    return a, [duoi, nghi, *dong], (771 - X, 820 - Y), 650


# ---- 3/4 sau, hình GPT dựng từ ba góc đã duyệt ----
def sau():
    X, Y, W = 60, 20, (420, 720); t = Image.open(D / "gpt-linh/sau-01.png").convert("RGB"); b = tach(t, np.array(t.getpixel((20, 20)), float), xanh=True); yy, xx = np.nonzero(b[..., 3] > 128); k = 650 / (yy.max() - yy.min() + 1); b[..., :3] *= b[..., 3:] / 255
    q = np.dstack([np.asarray(Image.fromarray(b[..., i].astype(np.float32)).resize((round(t.width * k), round(t.height * k)), Image.LANCZOS)) for i in range(4)]); a = np.zeros((W[1], W[0], 4)); q = q[Y:Y + W[1], X:X + W[0]]; al = np.clip(q[..., 3:], 0, 255); a[:q.shape[0], :q.shape[1]] = np.dstack([np.clip(q[..., :3] / np.maximum(al / 255, 1e-3), 0, 255) * (al > 1), al])
    D_ = lambda *p: [(x - X, y - Y) for x, y in p]; P = lambda *p: da(D_(*p), W); CATNGANG = 247; y_ = np.arange(W[1])[:, None] + Y
    tay = P((192, 168), (227, 172), (223, 215), (220, 240), (215, 280), (207, 312), (205, 325), (196, 328), (197, 350), (196, 373), (188, 379), (184, 381), (173, 373), (171, 345), (177, 324), (173, 319), (174, 308), (179, 300), (185.5, 262), (191, 225)); bang = P((277, 200), (303, 186), (331, 318), (332, 345), (323, 363), (312, 359), (305, 335), (297, 305), (294, 290), (284, 250)); dau = P((198, 24), (292, 24), (292, 103), (262, 106), (240, 104), (224, 110), (216, 104), (198, 106)); co = P((226, 98), (264, 98), (264, 118), (226, 118))
    # phần khuất sau tay trái: đầu khăn kéo ngang vào, sườn áo và váy lấy ô chần của lưng, viền mực nối từ vai tới gấu
    bien = [(204, 172), (210, 200), (213, 226), (209, 242), (198.5, 285), (188, 335), (177.5, 372), (172.5, 388)]; o = a[345 - Y:400 - Y, 236 - X:270 - X, :3]; o = np.concatenate([o, o[::-1]], 0); o = np.concatenate([o, o[:, ::-1]], 1); o = np.tile(o, (W[1] // o.shape[0] + 1, W[0] // o.shape[1] + 1, 1))[:W[1], :W[0]]; gy, gx = np.mgrid[:W[1], :W[0]]; bx = np.interp(gy + Y, [p[1] for p in bien], [p[0] for p in bien]); toi = np.clip(1 - (gx + X - bx) / 16, 0, 1)[..., None] * .22
    v = np.dstack([o * (1 - toi) + np.array((150, 132, 190.)) * toi, P(*bien, (240, 388), (240, 172)) * 255]); v[..., :3] = np.where(((gy + Y > 226) & (gy + Y < 240))[..., None], (104, 94, 100), v[..., :3]); f = Image.open(NG / "turnaround-linh-v6.png").convert("RGB"); f = tach(f.crop((640, 130, 1060, 850)), np.array(f.getpixel((600, 500)), float), (40, 690)); f = cat(f, da([(x - 640, y - 130) for x, y in ((806, 296), (832, 296), (835, 400), (834, 456), (800, 449), (795, 443), (799, 380))], W)); kh = xoay(f, 0, (800 - 640, 390 - 130), (181 - X, 240 - Y))      # đầu khăn thả: lấy đúng của hình 3/4 trước
    v = chong(kh, v, net(W, D_(*bien), 3.))
    khuat = nd.binary_dilation(tay > .02, iterations=4).astype(float); than = chong(v, cat(a, 1 - khuat)); tren = (y_ < CATNGANG) * 1.; khan = P((176, 170), (193, 170), (190, 230), (183, 262), (178, 300), (172, 300)) * (1 - tay); duoi = cat(than, (y_ >= CATNGANG - 28) * (1 - bang * (1 - ke_vay(a, bang)))); phu = [cat(a, bang), cat(a, khan)]; nghi = chong(cat(a, tren), *phu, cat(a, nd.binary_dilation(tay > .02, iterations=7) * 1.))
    lung = cat(than, tren * (1 - np.maximum(dau, 0)) * (1 - co * (1 - P((226, 111), (242, 105), (264, 106), (264, 120), (226, 120))))); vai = cat(a, P((196, 114), (232, 114), (234, 121), (262, 122), (296, 118), (300, 184), (285, 191), (268, 191), (250, 187), (228, 179), (212, 173.5), (197, 173.5), (191, 178), (186, 191), (172, 180), (180, 150))); dau_ = cat(a, np.maximum(dau, co))
    VAI, KHUYU = (208 - X, 180 - Y), (201 - X, 250 - Y); bap = cat(a, tay * (y_ > 172) * (y_ < 258)); cang = cat(a, tay * (y_ > 244) * nd.gaussian_filter(nd.binary_opening((y_ < 322) | (a[..., 0] - a[..., 2] > 38) | (a[..., :3].mean(2) < 105)).astype(float), .5)); cg = cang_dang(W); ao = a[210 - Y:222 - Y, 200 - X:212 - X, :3].reshape(-1, 3).mean(0)
    KH = [("goc", 50, (180, 243), -1.), ("dang", -47, (156, 214), -2.5), ("dang", -20, (152, 190), -4.)]; dong = [chong(xoay(dau_, ng, (248 - X, 108 - Y)), lung, *phu, tay_dung(W, bap, cang, cg, VAI, KHUYU, (e[0] - X, e[1] - Y), kieu, goc, ao), vai) for kieu, goc, e, ng in KH]
    dy, dx = np.nonzero(a[..., 3] > 128); day = dy.max(); c = dx[dy > day - 22]; return a, [duoi, nghi, *dong], ((c.min() + c.max()) / 2, day + 1), 650


def xuat(ra, ds):
    to = Image.new("RGBA", (O * 5, O * len(ds)))
    for r, (cot, chan, cao) in enumerate(ds): [to.paste(Image.fromarray(o_khung(c, chan, CAO / cao)), (i * O, r * O)) for i, c in enumerate(cot)]
    to.save(ra, "WEBP", quality=92, method=6, alpha_quality=100); return to


if __name__ == "__main__":
    ds = [truoc(), sau()]; w = xuat(D / "xuat/linh-tram.webp", [d[1:] for d in ds]); print("webp", (D / "xuat/linh-tram.webp").stat().st_size // 1024, "KB")
    for ten, (a, cot, _, _) in zip(("3/4 trước", "3/4 sau"), ds): l = np.abs(chong(cot[0], cot[1]) - a); q = l[a[..., 3] > 250]; print(ten, "chồng cột 0, 1 so với tranh gốc: lệch giữa", q.mean().round(2), ", điểm lệch quá 20 mức:", (q.max(1) > 20).mean().round(4))
    from PIL import ImageFont
    g = Image.open(NG / "turnaround-linh-v6.png").convert("RGB"); ph = lambda n: ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", n); so = Image.new("RGB", (1500, 760), (230, 230, 230)); d = ImageDraw.Draw(so)
    for i, (chu, h) in enumerate((("Tờ xoay, 3/4", g.crop((690, 172, 910, 819))), ("Hình cắt, 3/4 trước", ds[0]), ("Tờ xoay, nghiêng", g.crop((1090, 172, 1270, 819))), ("Hình GPT, 3/4 sau", ds[1]), ("Tờ xoay, sau", g.crop((1430, 172, 1690, 819))))):
        if isinstance(h, tuple): c = chong(h[1][0], h[1][1]); x0 = round(h[2][0]) - 150; q = Image.fromarray(np.uint8(c.round())).crop((x0, round(h[2][1]) - 648, x0 + 300, round(h[2][1]))); so.paste(q, (i * 300, 60), q)
        else: so.paste(h, (i * 300 + 150 - h.width // 2, 61))
        d.text((i * 300 + 150, 16), chu, "#1E2040", ph(24), anchor="ma")
    d.text((16, 722), "Ảnh AI, concept. Cùng chiều cao 650 px", "#1E2040", ph(18)); so.save(D / "so-linh.png")
    if len(sys.argv) > 1:      # tờ soi khi đang làm
        r = Image.new("RGB", (340 * 6, 720 * 2), (92, 88, 120))
        for j, (a, cot, _, _) in enumerate(ds):
            for i, c in enumerate([chong(cot[0], cot[1]), cot[0], cot[1], *[chong(cot[0], v) for v in cot[2:]]]): q = Image.fromarray(np.uint8(c.round())); r.paste(q, (i * 340 - 40, j * 720), q)
        r.save(sys.argv[1])
