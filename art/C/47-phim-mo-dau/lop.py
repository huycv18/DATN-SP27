"""Tách nền xanh phẳng, dùng chung cho phim mở đầu (GD-207)."""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, label, sum_labels, mean, find_objects
def lay(im):
    c = np.asarray(im.convert("RGB"), "f4"); q = gaussian_filter(np.abs(c - np.median(c[:16].reshape(-1, 3), 0)).sum(2), .8); v, n = label(q < 40); i = np.arange(1, n + 1); bo = np.isin(v, i[(sum_labels(np.ones_like(q), v, i) > 12) & (mean(q, v, i) < 27)]); v, n = label(~bo); i = np.arange(1, n + 1); bo |= np.isin(v, i[sum_labels(np.ones_like(q), v, i) < 200])
    g = c[..., 1]; ria = gaussian_filter(bo.astype("f4"), 2) > .04; c[..., 1] = np.where(ria, np.minimum(g, np.maximum(c[..., 0], c[..., 2]) + 2), g); a = np.clip(gaussian_filter((~bo).astype("f4"), 1.1) * 3 - 1.9, 0, 1); return Image.fromarray(np.dstack([c, a * 255]).astype("uint8"))
def vat(im, it=2500):      # từng vật rời trên tờ, từ trái sang phải
    o = lay(im); a = np.asarray(o)[..., 3] > 100; v, n = label(gaussian_filter(a.astype("f4"), 3) > .05); r = []
    for k, s in enumerate(find_objects(v), 1):
        if ((v[s] == k) & a[s]).sum() > it: p = np.array(o.crop((s[1].start, s[0].start, s[1].stop, s[0].stop))); p[..., 3] = np.where(v[s] == k, p[..., 3], 0); r.append((s[1].start, Image.fromarray(p)))
    return [i for _, i in sorted(r, key=lambda t: t[0])]
