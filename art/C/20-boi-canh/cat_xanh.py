"""Cắt món GPT vẽ trên nền xanh lá thành ảnh nền trong suốt. python -B -X utf8 cat_xanh.py vung/a.png ... -> vung/cat/a.png"""
import sys, numpy as np
from pathlib import Path
from PIL import Image
from scipy.ndimage import label, gaussian_filter, binary_dilation, distance_transform_edt
def cat(f):
    a = np.asarray(Image.open(f).convert("RGB")).astype(float); nen = np.median(np.concatenate([a[:12].reshape(-1, 3), a[-12:].reshape(-1, 3), a[:, :12].reshape(-1, 3), a[:, -12:].reshape(-1, 3)]), 0); lo = a[..., 1] - np.maximum(a[..., 0], a[..., 2]); lo_nen = nen[1] - max(nen[0], nen[2]); al = np.clip(1 - (lo - 12) / (lo_nen * .72 - 12), 0, 1)
    b = a.copy(); b[..., 1] = np.minimum(a[..., 1], np.maximum(a[..., 0], a[..., 2]) * 1.02 + 2); m = al > .97; i = distance_transform_edt(~m, return_distances=False, return_indices=True); vien = (al > 0) & ~m; b[vien] = b[i[0], i[1]][vien]      # viền lấy màu của điểm đặc gần nhất để không ám xanh
    gan = distance_transform_edt(al > .5) < 6; tran = (b[..., 0] + b[..., 2]) / 2 + 3; b[..., 1] = np.where(gan & (b[..., 1] > tran), tran, b[..., 1])      # sát mép rách: bỏ hẳn ánh xanh hắt vào dây và cạnh
    l, n = label(al > .5); to = np.bincount(l.ravel()); to[0] = 0; giu = np.isin(l, np.where(to >= 60)[0]); al *= binary_dilation(giu, iterations=2); o = Image.fromarray(np.uint8(np.dstack([np.clip(b, 0, 255), al * 255]) + .5)); q = o.getchannel("A").getbbox(); cham = [k for k, v in zip("trái trên phải dưới".split(), (q[0] < 3, q[1] < 3, q[2] > a.shape[1] - 3, q[3] > a.shape[0] - 3)) if v]; return o.crop(q), nen, cham, (al > .5).mean(), (lo_nen, float(np.percentile((b[..., 1] - np.maximum(b[..., 0], b[..., 2]))[al > .5], 99.9)))
if __name__ == "__main__":
    for f in map(Path, sys.argv[1:]): o, nen, cham, ty, x = cat(f); r = f.parent / "cat"; r.mkdir(exist_ok=True); o.save(r / f.name); print(f"{f.stem}: {o.width} x {o.height}, chiếm {ty:.0%}, nền {nen.astype(int)}, ám xanh còn {x[1]:.0f}" + (f", CHẠM MÉP {cham}" if cham else ""))
