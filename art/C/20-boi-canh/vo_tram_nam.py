"""ART-68: vỏ trạm Ember nối tiếp xuống phía nam trong tranh bến, phủ kín khối station-hull (x tới -6, z từ 14, cao 3,2 u) để hình cũ ENV-12_a bên dưới không lộ.
Mái: gpt/bo-vo/noc.png. Vách nam: mạn tàu vg1-nen-man. Khoang vòm: chép khoang Cửa khí trong canh-chot. python -B -X utf8 vo_tram_nam.py <ảnh soi>"""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
import canh_ben as C, cinder as CD
from canh_ben import RONG, CAO
from khoi_ben import D
K = C.K; THEM = 1250; H = 3.2; MUC = (24, 20, 46); LEN = 16      # THEM: px mở thêm dưới tranh bến. LEN: kéo khoang chép lên cho đai cam khớp khoang Kho


def dung(P, ma, ten, sang=None):
    """Trả ảnh RGBA cỡ (RONG, CAO + THEM), cùng gốc với tranh bến. sang: tranh còn đủ đèn, cho khoang thêm mới vì lớp Ánh sáng không có đèn của nó."""
    K.S = 1; co = (RONG, CAO + THEM); sx = lambda x, z, h=0.: tuple(float(v) for v in K.sx(x, z, h)); to = Image.new("RGBA", co); so = {t: i for i, t in enumerate(ten, 1)}
    da = lambda ds, mem=0: (lambda m: m.filter(ImageFilter.GaussianBlur(mem)) if mem else m)((lambda m: (ImageDraw.Draw(m).polygon(ds, fill=255), m)[1])(Image.new("L", co)))
    vom = P[np.isin(ma, [so["Khoang trạm Cửa khí"]])].mean(0)
    class k: can = staticmethod(sx)
    k.co = co; k.dan = lambda t, im, x, y: CD.Kho.dan(k, t, im, x, y); k.da = lambda p, mem=0: CD.Kho.da(k, p, mem)
    l = Image.new("RGBA", co, (60, 50, 80, 255)); CD.lat(k, l, CD.NOC, (-34, -5.5, 13.5, 35), H); a = np.asarray(l.convert("RGB"), np.float32); L = a.mean(2, keepdims=True); a = (L / L.mean()) ** .8 * vom * np.array((.68, .63, .84))      # mái cùng họ màu với vòm, tối hơn một bậc
    mai = [sx(-34, 14, H), sx(-6, 14, H), sx(-6, 25, H), sx(-12, 25, H), sx(-12, 29, H), sx(-34, 29, H)]; to.paste(Image.fromarray(np.uint8(np.clip(a, 0, 255))), (0, 0), da(mai))
    man = Image.open(D / "vung/cat/vg1-nen-man.png").convert("RGB"); s = man.width / 800; p0, p1, p2 = [np.array(v) * s for v in ((352, 374), (722, 129), (352, 500))]      # mép trên trái, mép trên phải, chân trái của vách trong tranh mạn
    for x0 in (-36, -26, -16):
        q0, q1, q2 = (np.array(v) for v in (sx(x0, 14, H), sx(x0 + 10, 14, H), sx(x0, 14, 0))); A = np.linalg.solve(np.array([[*q0, 1], [*q1, 1], [*q2, 1]]), np.array([p0, p1, p2])).T; v = np.asarray(man.transform(co, Image.AFFINE, tuple(A.ravel()), Image.BICUBIC), np.float32)
        m = da([sx(x0, 14, H), sx(x0 + 10, 14, H), sx(x0 + 10, 14, -.14), sx(x0, 14, -.14)]); b = np.asarray(m) > 0; v = v * (vom * np.array((.62, .6, .72)) / v[b].mean(0)); to.paste(Image.fromarray(np.uint8(np.clip(v, 0, 255))), (0, 0), m)
    d = ImageDraw.Draw(to); dai = lambda h0, h1, c: d.polygon([sx(-34, 14, h0), sx(-6, 14, h0), sx(-6, 14, h1), sx(-34, 14, h1)], fill=tuple(int(v) for v in c) + (255,), outline=MUC + (255,))
    bo_ = [sx(-34, 14, H), sx(-6, 14, H), sx(-6, 25, H), sx(-6.35, 25, H), sx(-6.35, 14.35, H), sx(-34, 14.35, H)]; d.polygon(bo_, fill=tuple(int(v) for v in vom * 1.08) + (255,), outline=MUC + (255,)); dai(H - .42, H - .2, (222, 112, 52)); dai(-.14, .22, vom * .5)
    [d.line([sx(x, 14, H - .42), sx(x, 14, .22)], fill=MUC + (255,), width=4) for x in np.arange(-34, -6, 3.5)]
    d.line([sx(-34, 14, -.14), sx(-6, 14, -.14), sx(-6, 14, H), sx(-6, 25, H)], fill=MUC + (255,), width=6)
    # khoang vòm: bỏ phần dưới đai cam, vì chân khoang nằm dưới mái
    i = so["Khoang trạm Cửa khí"]; m = ma == i; ys, xs = np.nonzero(m); x0, x1, y0 = xs.min(), xs.max(), ys.min(); cam = m & (P[..., 0] > 170) & (P[..., 0] - P[..., 2] > 70) & (P[..., 1] < 150); day = np.full(RONG, 0)
    for x in range(x0, x1 + 1): c = np.nonzero(cam[y0 + 330:, x])[0]; c = c[c < 200]; day[x] = y0 + 330 + c.max() if len(c) else 0
    # nửa phải khoang có cửa: chân đai lấy gương nửa trái
    q = np.nonzero(day)[0]; day = np.interp(np.arange(RONG), q, nd.median_filter(day[q], 41)); giua = (x0 + x1) // 2; day[giua + 1:x1 + 1] = day[x0:giua + 1][::-1][:x1 - giua]; m &= np.arange(CAO)[:, None] <= day + 5; m = nd.binary_opening(m, iterations=2); g = Image.fromarray(np.uint8(np.dstack([np.clip(P, 0, 255), nd.gaussian_filter(m.astype(np.float32), .7) * 255]))); hop = (int(x0) - 4, int(y0) - 4, int(x1) + 5, int(day.max()) + 10); g = g.crop(hop)
    j = so["Khoang trạm Kho"]; ys, xs = np.nonzero(ma == j); kx, ky = (xs.min() + xs.max()) / 2, ys.min(); cx = (x0 + x1) / 2; top = lambda im, X: im
    kho = np.uint8(np.dstack([np.clip(P, 0, 255), (ma == j) * 255.]))[ys.min():, xs.min():xs.max() + 1]; rk = np.arange(kho.shape[0])[:, None]; dk = day[np.clip(np.arange(kho.shape[1]) + round(cx - kho.shape[1] / 2), 0, RONG - 1)][None] - y0 + 4 - LEN; kho[..., 3] = np.uint8(kho[..., 3] * np.clip((436 - rk) / 10, 0, 1) * (rk <= dk))
    for n, (dx, dy) in enumerate(((0, 0), (663, 448))):
        Pn = P if n == 0 or sang is None else sang; g = Image.merge("RGBA", (*Image.fromarray(np.uint8(np.clip(Pn, 0, 255))).crop(hop).split(), g.getchannel("A"))); kho[..., :3] = np.clip(Pn[ys.min():, xs.min():xs.max() + 1], 0, 255)
        X, Y = round(kx + dx - g.width / 2), round(ky + dy - 4 - LEN); bong = Image.new("RGBA", co); bong.paste((16, 12, 34, 150), (X + 14, Y + 26), g.getchannel("A")); bong = bong.filter(ImageFilter.GaussianBlur(9)); mm = np.asarray(bong).copy(); mm[..., 3] = np.minimum(mm[..., 3], np.asarray(to)[..., 3]); to.alpha_composite(Image.fromarray(mm)); to.alpha_composite(g, (X, Y))
        to.alpha_composite(Image.fromarray(kho), (round(kx + dx - kho.shape[1] / 2), round(ky + dy)))
    return to


if __name__ == "__main__":
    z = np.load(D / "canh-ben/ban-do.npz"); P = np.asarray(Image.open(D / "canh-ben/canh-chot.png").convert("RGB"), np.float32); to = dung(P, z["ma"], [str(t) for t in z["ten"]]); n = Image.new("RGB", to.size, (75, 68, 90)); n.paste(Image.open(D / "canh-ben/canh-chot.png").convert("RGB"), (0, 0)); k = K.U / 33.2; X0, Y0 = K.sx(-23, 30.5, 0)
    e = Image.open(D.parents[2] / "projects/game-moi/greybox-web/anh/tam-concept/A/ENV-12_a.webp").convert("RGBA"); e = e.resize((round(e.width * k), round(e.height * k))); n.paste((255, 0, 0), (round(X0 - e.width / 2), round(Y0 + 385.7 * k - e.height)), e.getchannel("A")); n.paste(to, (0, 0), to); g = np.asarray(Image.open(D / "canh-ben/canh-chot.png").convert("RGB")); t = [i for i, v in enumerate(z["ten"], 1) if str(v).startswith(("Khoang trạm Cửa", "Khoang trạm sau", "Nền trạm", "Ngưỡng", "Trụ", "Sàn", "Cụm", "Đường"))]; v = Image.fromarray(np.uint8(np.dstack([g, np.isin(z["ma"], t) * 255]))); n.paste(v, (0, 0), v); n.crop((900, 1500, 3100, 3400)).save(sys.argv[1], quality=90)
