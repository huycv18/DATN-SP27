"""ART-68: đặt dấu hiệu riêng lên nóc phòng Ember (tời, ống khói, cụm bình, ăng ten, giàn quạt), món cắt từ tranh đã duyệt.
python -B -X utf8 noc_dau.py [mã phòng ...]   luôn dựng từ noi-kho-goc.png nên chạy lại không chồng hình. """
import shutil, sys, numpy as np, tach_phong as P
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
E = P.E
def cat(t, b, da):
    im = Image.open(P.D / f"vung/cat/{t}.png").convert("RGBA"); w, h = im.size; im = im.crop([round(b[0] * w), round(b[1] * h), round(b[2] * w), round(b[3] * h)]); m = Image.new("L", (im.width * 4, im.height * 4)); ImageDraw.Draw(m).polygon([(x * 4, y * 4) for x, y in da], fill=255); m = m.resize(im.size, Image.LANCZOS); a = np.asarray(im).copy(); a[..., 3] = np.minimum(a[..., 3], np.asarray(m)); im = Image.fromarray(a); return im.crop(im.getbbox())
def mon(ma, ten, duoi=None):
    G, _, d = P.nap(ma); m = P.mat_na(ma, G, d)[ten]; m = nd.binary_opening(m, iterations=2); ys, xs = np.nonzero(m); z = np.s_[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; a = np.dstack([G, nd.gaussian_filter(m.astype(np.float32), .7) * 255])[z]; return Image.fromarray(np.uint8(np.clip(a, 0, 255)))
def xam(x0, x1):
    """Món trên nền xám phẳng của tờ noc-dau-01."""
    a = np.asarray(Image.open(P.D / "gpt/bo-vo/noc-dau-01.png").convert("RGB"), np.float32); W = a.shape[1]; a = a[:, round(x0 * W):round(x1 * W)]; nen = np.median(a[:40].reshape(-1, 3), 0); m = np.abs(a - nen).max(2) > 26; m = nd.binary_fill_holes(nd.binary_closing(m, iterations=3)); l, _ = nd.label(nd.binary_opening(m, iterations=3)); c = np.bincount(l.ravel()); c[0] = 0; m = nd.binary_erosion(l == c.argmax(), iterations=1); im = Image.fromarray(np.uint8(np.dstack([a, nd.gaussian_filter(m.astype(np.float32), .8) * 255]))); return im.crop(im.getbbox())
def ong_khoi():
    lo = mon("KH05", "Lò tinh chế"); q = lo.crop((40, 0, 102, 118)); m = Image.new("L", q.size); ImageDraw.Draw(m).polygon([(6, 4), (18, 0), (44, 0), (56, 6), (54, 88), (60, 98), (52, 112), (30, 117), (8, 110), (0, 98), (7, 88)], fill=255); a = np.asarray(q).copy(); a[..., 3] = np.minimum(a[..., 3], np.asarray(m)); q = Image.fromarray(a); to = Image.new("RGBA", (190, 200))
    for x, y, k in ((104, 0, 1.25), (22, 30, 1.45)): v = q.resize((round(q.width * k), round(q.height * k)), Image.LANCZOS); to.alpha_composite(v, (x, y))
    return to.crop(to.getbbox())
# tên phòng: (hình, bề ngang u)
def bo():
    return {"KH13": (xam(0, .49), 2.6), "KH03": (xam(.49, 1), 2.6), "KH04": (mon("KH04", "Tời"), 2.0), "KH05": (ong_khoi(), 1.7),
        "KH02": (cat("vg1-nen-man", (.68, 0, .92, .36), [(28, 120), (68, 100), (66, 45), (80, 45), (84, 90), (120, 62), (120, 35), (145, 25), (160, 15), (180, 5), (205, 20), (203, 85), (262, 70), (272, 85), (275, 158), (290, 172), (290, 200), (115, 303), (30, 250), (30, 195), (20, 190)]), 2.5),
        "KH06": (cat("vg1-nen-man", (.38, .24, .62, .6), [(22, 215), (40, 205), (40, 48), (56, 48), (56, 190), (68, 190), (70, 95), (78, 70), (78, 22), (110, 16), (140, 40), (138, 80), (135, 110), (135, 155), (165, 150), (165, 90), (190, 75), (217, 85), (217, 105), (248, 103), (252, 130), (298, 162), (298, 185), (130, 290), (112, 292), (20, 240)]), 2.5),
        "KH01": (cat("vg8-cum-dinh", (.22, .03, .56, .42), [(88, 150), (125, 115), (210, 82), (245, 92), (250, 70), (285, 50), (345, 34), (412, 60), (418, 168), (430, 188), (300, 235), (285, 245), (160, 262), (72, 228), (88, 205)]), 2.3)}
def dat(ma, BO):
    f = P.D / f"gpt/{ma}/noi-kho.png"; g = f.with_name("noi-kho-goc.png")
    if not g.exists(): shutil.copy2(f, g)
    G0, can, d = P.nap(ma); G = np.asarray(Image.open(g).convert("RGB"), np.float32).copy(); H, W = G.shape[:2]; tr = np.zeros((H, W), bool); tr[d[1]:d[1] + 1080, d[0]:d[0] + 1920] = np.asarray(Image.open(P.D / f"gpt/dan-{ma}-phong.png").convert("L")) > 127
    for t in sorted((t for t in BO if t != ma), key=lambda t: -sum(E.tam8(t))):
        im, be = BO[t]; w = round(be * E.U); im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS); bac = sum(E.tam8(t)) > sum(E.tam8(ma)) - .7; h = 2.0 if bac else .35; cx, cy = can(*E.tam8(t), h); x, y = round(cx - w / 2), round(cy + .62 * w * .5 - im.height)
        a = np.asarray(im, np.float32); lum = a[..., :3].mean(2, keepdims=True); al = a[..., 3] / 255; k_ = 92 / np.percentile(lum[al > .9], 92); mau = (lum * .62 * np.array((.98, .87, 1.32)) + a[..., :3] * .38) * k_
        if not bac:      # nóc phía nam nằm gần mắt: đẩy xuống tới khi khỏi che trong phòng
            for _ in range(60):
                X0, Y0, X1, Y1 = max(0, x), max(0, y), min(W, x + w), min(H, y + im.height)
                if X1 <= X0 or Y1 <= Y0 or not (tr[Y0:Y1, X0:X1] & (al[Y0 - y:Y1 - y, X0 - x:X1 - x] > .1)).any(): break
                y += 2
        X0, Y0, X1, Y1 = max(0, x), max(0, y), min(W, x + w), min(H, y + im.height)
        if X1 - X0 < 8 or Y1 - Y0 < 8: continue
        z, q = np.s_[Y0:Y1, X0:X1], np.s_[Y0 - y:Y1 - y, X0 - x:X1 - x]
        b = np.zeros((H, W), np.float32); s = np.roll(np.pad(al, 24), (8, 4), (0, 1)); s = nd.gaussian_filter(s, 7); sx0, sy0 = x - 24, y - 24; A0, B0, A1, B1 = max(0, sx0), max(0, sy0), min(W, sx0 + s.shape[1]), min(H, sy0 + s.shape[0]); b[B0:B1, A0:A1] = s[B0 - sy0:B1 - sy0, A0 - sx0:A1 - sx0]; G *= (1 - .5 * b * ~tr)[..., None]      # bóng đổ
        k = (al[q] * ~tr[z])[..., None]; G[z] = G[z] * (1 - k) + mau[q] * k
    Image.fromarray(np.uint8(np.clip(G, 0, 255))).save(f); print(ma, "xong")
if __name__ == "__main__":
    BO = bo(); [dat(m, BO) for m in (sys.argv[1:] or [m for m in P.PHONG if "-" not in m])]
