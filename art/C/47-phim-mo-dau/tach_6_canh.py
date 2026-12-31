"""Lớp cho cảnh 1, 2, 3, 5, 7, 8 (GD-207), từ goc/x*.webp. python -B -X utf8 tach_6_canh.py -> xuat/, in tọa độ miệng lửa của tàu cho phim.mjs"""
import json, numpy as np
from PIL import Image, ImageFilter
from scipy.ndimage import label, gaussian_filter, find_objects, center_of_mass
from lop import lay
from tach_4_6 import luu, D, G
M = lambda n: Image.open(D / f"goc/{n}.webp").convert("RGB")
def mau(i, k, g=1.): a = np.array(i).astype("f4"); a[..., :3] = np.clip((a[..., :3] / 255) ** g * 255 * np.array(k), 0, 255); return Image.fromarray(a.astype("u1"))
def lay2(i):      # hình không có nền xanh ở mép trên: ghép tạm một dải xanh để dò màu
    a = np.asarray(i); m = np.abs(a.astype(int) - (157, 179, 154)).sum(2) < 60; c = np.median(a[m], 0).astype("u1"); o = Image.new("RGB", (i.width, i.height + 20), tuple(int(v) for v in c)); o.paste(i, (0, 20)); return lay(o).crop((0, 20, i.width, i.height + 20))
def gon(i): return i.crop(i.getchannel("A").point(lambda v: 255 * (v > 20)).getbbox())
def nho(i, w): return i.resize((w, round(i.height * w / i.width)), Image.LANCZOS)
luu(M("x1nen"), "c1-nen", 80); luu(lay(M("x1ken")), "c1-ken"); luu(nho(gon(lay(M("x1tay"))), 640), "c1-tay"); luu(nho(mau(M("x1suong"), (1, 1, 1), 1.25), 1200), "c1-suong", 76)
luu(mau(M("x2nen"), (.72, .72, .8), 1.15), "c2-nen", 78)
i = M("x2dat"); a = np.asarray(i).astype("f4").max(2) > 40; y, x = np.nonzero(a); cx, cy, R = (x.min() + x.max()) / 2, (y.min() + y.max()) / 2, (x.max() - x.min()) / 2; q = np.hypot(np.mgrid[:i.height, :i.width][1] - cx, np.mgrid[:i.height, :i.width][0] - cy); o = np.dstack([np.asarray(i), np.clip((R + 1 - q) / 2, 0, 1) * 255]).astype("u1"); luu(nho(gon(Image.fromarray(o)), 560), "c2-dat")
w = lay2(M("x3canh")); luu(w, "c3-canh"); s = nho(w, 900); al = s.getchannel("A"); e = Image.new("RGBA", s.size, "#0E0726"); e.putalpha(al); e = e.filter(ImageFilter.GaussianBlur(3)); luu(e, "c2-mep", 60)
luu(mau(M("x5nen"), (1.3, 1.22, 1.4)), "c5-nen", 80); luu(nho(gon(mau(lay(M("x5tram")), (.82, .74, .95))), 1200), "c5-tram")
d = mau(lay(M("x5da")), (.95, .9, 1.05)); v, n = label(gaussian_filter((np.asarray(d)[..., 3] > 60).astype("f4"), 5) > .08); H = []
for k, z in enumerate(find_objects(v), 1):
    if (v[z] == k).sum() > 6000: p = np.array(d.crop((z[1].start, z[0].start, z[1].stop, z[0].stop))); p[..., 3] = np.where(v[z] == k, p[..., 3], 0); H.append((z[0].start // 512, z[1].start, gon(Image.fromarray(p))))
H.sort(key=lambda t: t[:2]); assert len(H) == 8, len(H); [luu(h[2], f"c5-da-{k}") for k, h in enumerate(H, 1)]
luu(mau(M("x7nen"), (.8, .76, .84), 1.12), "c7-nen", 80); luu(lay2(M("x8phong")), "c8-phong"); luu(nho(gon(lay(M("x8nguoi"))), 480), "c8-nguoi")
r = np.random.default_rng(3); n = sum(gaussian_filter(r.standard_normal((300, 600)), s, mode="wrap") * s for s in (6, 14, 30)); n = (n - n.min()) / (n.max() - n.min()); yy, xx = np.mgrid[-1:1:300j, -1:1:600j]; al = np.clip(n * 1.7 - .55, 0, 1) * np.clip(1 - xx ** 2 - yy ** 2, 0, 1) ** .8; luu(Image.fromarray((np.dstack([np.full((300, 600, 3), (226, 216, 246)), al * 255])).astype("u1")), "suong-mu", 60)
t = np.asarray(Image.open(G / "p3-2-roi.webp").convert("RGB")).astype(int); v, n = label((t[..., 0] > 235) & (t[..., 1] > 170) & (t[..., 2] < 170)); c = [(round(float(x)), round(float(y)), int((v == k).sum())) for k, (y, x) in enumerate(center_of_mass(v > 0, v, range(1, n + 1)), 1) if (v == k).sum() > 90]; print(json.dumps(sorted(c)))
