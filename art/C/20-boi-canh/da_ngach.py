"""ART-72: hai tảng đá trong ngách (tinh thể, cụm trứng) lấy mặt đá thật từ be-mat/da-to.png. Giữ cỡ, bóng dáng và phần nằm trên đá. python -B -X utf8 da_ngach.py -> be-mat/ngach/"""
import numpy as np
from pathlib import Path
from PIL import Image
from scipy import ndimage as nd
import than_that as TT
D = Path(__file__).resolve().parent; A = TT.A; RA = D / "be-mat/ngach"; MUC = np.array((30, 28, 58), np.float32)
def goc(ten): f = RA / f"cu-{ten}.webp"; RA.mkdir(exist_ok=True); f.exists() or f.write_bytes((A / f"{ten}.webp").read_bytes()); return np.asarray(Image.open(f).convert("RGBA"), np.float32)
def dung(ten, da, lat):
    a = goc(ten); c, al = a[..., :3], a[..., 3] / 255; H, W = al.shape; ys, xs = np.nonzero(al > .5); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    # phần nằm trên đá: tinh thể tím hoặc trứng lam, kèm nét viền sát nó
    mon = nd.binary_opening((c[..., 2] > 150) & (al > .5), iterations=1); mon = nd.binary_fill_holes(nd.binary_closing(mon, iterations=4)); mon = nd.gaussian_filter(nd.binary_dilation(mon, iterations=4).astype(np.float32), .8)
    t = dict(TT.da())[da]; t = t.crop(t.getbbox()); t = t.transpose(Image.FLIP_LEFT_RIGHT) if lat else t; t = np.asarray(t, np.float32)
    # nắn mặt đá theo bóng dáng cũ: cùng góc nhìn từ tâm thì cùng tỉ lệ bán kính
    def ria(m): m = nd.binary_closing(np.pad(m, 60), iterations=50)[60:-60, 60:-60]; cy, cx = nd.center_of_mass(m); g = np.linspace(-np.pi, np.pi, 361); r = np.arange(0, max(m.shape)); y, x = cy + np.outer(np.sin(g), r), cx + np.outer(np.cos(g), r); return cy, cx, g, nd.gaussian_filter1d((nd.map_coordinates(m.astype(np.float32), [y, x], order=1) > .5).sum(1).astype(float), 2, mode="wrap")
    cy, cx, g_, r1 = ria(al > .5); sy, sx, _, r0 = ria(t[..., 3] > 128); Y, X = np.mgrid[:H, :W]; go, r = np.arctan2(Y - cy, X - cx), np.hypot(Y - cy, X - cx); k = np.minimum(r / np.interp(go, g_, r1), .985) * np.interp(go, g_, r0)
    d = np.dstack([nd.map_coordinates(t[..., q], [sy + np.sin(go) * k, sx + np.cos(go) * k], order=1, mode="nearest") for q in range(3)])
    # khe nứt chứa tinh thể và mặt tối của tranh cũ giữ lại bằng độ sáng
    l = nd.gaussian_filter(c @ (.299, .587, .114), 1.2); g = np.median(l[(al > .9) & (mon < .1)]); d = d * np.clip(l / g, .7, 1.06)[..., None] ** np.where(mon < .02, 1., .6)[..., None]
    sau = nd.gaussian_filter((mon > .5).astype(np.float32), 9); d = d * (1 - .42 * np.clip(sau * 1.6, 0, 1))[..., None]      # tối dần quanh chỗ mọc ra
    xa = nd.distance_transform_edt(al > .5); vien = np.clip((5.2 - xa) / 1.4, 0, 1)[..., None]; d = d * (1 - vien) + MUC * vien
    o = d * (1 - mon[..., None]) + c * mon[..., None]; im = Image.fromarray(np.uint8(np.clip(np.dstack([o, a[..., 3]]), 0, 255))); im.save(RA / f"{ten}.webp", quality=88, method=6); return im
if __name__ == "__main__":
    for ten, da, lat in (("ngach-07", "a", False), ("ngach-08", "f", True)): print(ten, dung(ten, da, lat).size)
