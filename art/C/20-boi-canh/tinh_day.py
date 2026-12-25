"""ART-77: ảnh màn tỉnh dậy (UI-05), Buồng ngủ đông bản hỏng. python -B -X utf8 tinh_day.py -> gpt/TINH-DAY/KH01_broken.webp, cùng tỉ lệ khung với ảnh cũ 318 x 306"""
import numpy as np
from pathlib import Path
from PIL import Image
from scipy import ndimage as nd
D = Path(__file__).resolve().parent; RA = D / "gpt/TINH-DAY"; W, H = 1248, 1200
a = np.asarray(Image.open(RA / "phong-01.png").convert("RGB"), np.float32); xanh = a[..., 1] - np.maximum(a[..., 0], a[..., 2]); v = nd.binary_opening(xanh < 60, iterations=2); l, _ = nd.label(v); v = l == np.bincount(l.ravel())[1:].argmax() + 1; v = nd.binary_erosion(nd.binary_fill_holes(v), iterations=1); mep = nd.binary_dilation(~v, iterations=5); a[..., 1] = np.where(mep, np.minimum(a[..., 1], np.maximum(a[..., 0], a[..., 2])), a[..., 1])
h, w = v.shape; Y, X = np.mgrid[:h, :w].astype(np.float32); lum = a @ np.array((.299, .587, .114), np.float32); am = np.clip((a[..., 0] - a[..., 2] - 25) / 50, 0, 1); lam = np.clip((a[..., 2] - a[..., 0] - 30) / 40, 0, 1) * np.clip((lum - 90) / 60, 0, 1); den = np.maximum(am * np.clip((lum - 60) / 60, 0, 1), lam)
q = lambda x, y, rx, ry: np.exp(-(((X - x * w) / (rx * w)) ** 2 + ((Y - y * h) / (ry * h)) ** 2))      # vũng sáng, tâm theo phần của ảnh
am_ = 1.0 * q(.19, .53, .15, .13) + .55 * q(.10, .39, .09, .11) + .6 * q(.517, .2, .1, .11) + .35 * q(.3, .62, .16, .08); lanh = .35 * q(.36, .65, .2, .1)
goc = np.array((.98, .88, 1.08), np.float32) * a; M = .98 + .12 * q(.45, .5, .4, .4); o = goc * M[..., None] * (1 + am_[..., None] * np.array((.62, .30, -.12)) + lanh[..., None] * np.array((.05, .18, .3))); o = o * (1 - den[..., None]) + a * 1.06 * den[..., None]
s = a * den[..., None]; o = o + sum(np.dstack([nd.gaussian_filter(s[..., i], g) for i in range(3)]) * k for g, k in ((7, .16), (26, .26))); o = np.where(o > 200, 200 + 55 * (1 - np.exp(-(o - 200) / 55)), o)
# hành lang tan dần vào bóng tối: phòng nằm giữa khung như ảnh cũ, và ngoài cửa là chỗ chưa biết
t_ = ((X - 850) * .816 + (Y - 870) * .577) / 150; tan = np.clip(1 - t_, 0, 1); tan = np.where(X > 742, tan * tan * (3 - 2 * tan), 1.); al = nd.gaussian_filter(v.astype(np.float32), .8) * tan; o = o * (.45 + .55 * tan[..., None])
im = Image.fromarray(np.uint8(np.clip(np.dstack([o, al * 255]), 0, 255))); ys, xs = np.nonzero(v & (X < 1036) & (Y < 1016)); x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max(); k = (H - 40) / (y1 - y0); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); t = Image.new("RGBA", (W, H)); t.paste(im, (round(W / 2 - (x0 + x1) / 2 * k), round(8 - y0 * k))); t.save(RA / "KH01_broken.webp", quality=90, method=6); print(t.size, "phóng", round(k, 2), (RA / "KH01_broken.webp").stat().st_size // 1024, "KB")
