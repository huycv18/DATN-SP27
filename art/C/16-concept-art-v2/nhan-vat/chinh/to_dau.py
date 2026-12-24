"""ART-54 vong 8c: dau to 8% tren anh vung dau da sinh (mu, vong co giu nguyen).
Chay: python -X utf8 -I -c "exec(open('to_dau.py',encoding='utf-8').read())"
"""
import numpy as np
from scipy import ndimage
from PIL import Image

K = 1.08

def to(a, cx, cy, r, doi):
    """(cx,cy,r): long kinh. doi: (dx,dy) xe dich de bui khong cham vanh."""
    H, W = a.shape[:2]
    yy, xx = np.mgrid[0:H, 0:W].astype(float)
    R, G, B = a[..., 0], a[..., 1], a[..., 2]
    trong = np.hypot(xx - cx, yy - cy) < r
    hong = (R - G > 60) & (B - G > 20)
    am = trong & (R - B > 8) & ~hong
    lo, n = ndimage.label(am)
    co = ndimage.sum(am, lo, range(1, n + 1))
    dau = np.isin(lo, 1 + np.where(co > .15 * co.max())[0])
    dau = ndimage.binary_fill_holes(ndimage.binary_closing(dau, iterations=6))
    dau = ndimage.binary_dilation(dau, iterations=5) & trong & ~hong   # ca net vien
    dau = (ndimage.gaussian_filter(dau.astype(float), 4) > .5) & trong & ~hong  # mep tron
    # xoa dau cu bang mat mau bac hai khop tu kinh sach
    kinh = trong & ~ndimage.binary_dilation(dau, iterations=6) & (B > R + 4) & (R > 60) & (R < 200)
    u, v = (xx - cx) / r, (yy - cy) / r
    X = np.stack([np.ones_like(u), u, v, u * u, v * v, u * v], -1)
    mat = np.stack([X @ np.linalg.lstsq(X[kinh], a[..., c][kinh], rcond=None)[0] for c in range(3)], -1)
    mat = mat.clip(*np.percentile(a[kinh], (2, 98), axis=0))
    w = ndimage.gaussian_filter(ndimage.binary_dilation(dau, iterations=2).astype(float), 1.2)[..., None]
    nen = a * (1 - w) + mat * w
    ys, xs = np.where(dau)
    hx, hy = (xs.min() + xs.max()) / 2, (ys.min() + ys.max()) / 2
    toa = [hy + (yy - hy - doi[1]) / K, hx + (xx - hx - doi[0]) / K]
    moi = np.stack([ndimage.map_coordinates(a[..., c], toa, order=3) for c in range(3)], -1).clip(0, 255)
    m = ndimage.map_coordinates(dau.astype(float), toa, order=1)
    m = (ndimage.gaussian_filter(m, .8) * ndimage.gaussian_filter(trong.astype(float), 1))[..., None]
    return nen * (1 - m) + moi * m

def lam(vao, ra, ds):
    a = np.array(Image.open(vao).convert("RGB")).astype(float)
    for d in ds:
        a = to(a, *d)
    Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(ra)

lam("gen/niamh-v8c-a-1.png", "gen/niamh-v8c-a-to.png", [(645, 505, 342, (14, -10))])
lam("gen/niamh-v8c-xoay-1.png", "gen/niamh-v8c-xoay-to.png",
    [(304, 262, 166, (3, 1)), (949, 262, 164, (4, 2)), (352, 903, 167, (16, 1))])

# khe mau kinh cat ngang co (cho vanh co trong): noi lai theo tung cot
a = np.array(Image.open("gen/niamh-v8c-xoay-to.png").convert("RGB")).astype(float)
for x0, x1, y0, y1 in ((250, 360, 395, 450), (870, 1010, 395, 450), (290, 400, 1030, 1085)):
    for x in range(x0, x1):
        c = a[y0:y1, x]
        da = np.where((c[:, 0] > 200) & (c[:, 0] - c[:, 2] > 30) & (c[:, 1] > 160))[0]
        for i, j in zip(da[:-1], da[1:]):
            giua = c[i + 1:j]
            if 1 < j - i < 18 and (giua[:, 0] - giua[:, 2] < 25).any() and giua[:, 0].min() > 120:
                for k in range(i + 1, j):
                    t = (k - i) / (j - i)
                    a[y0 + k, x] = c[i] * (1 - t) + c[j] * t
Image.fromarray(a.clip(0, 255).astype(np.uint8)).save("gen/niamh-v8c-xoay-to.png")
