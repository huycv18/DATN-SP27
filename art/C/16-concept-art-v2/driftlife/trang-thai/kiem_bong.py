"""Đo sáu dáng của mỗi loài có lẫn nhau khi tô đen không: tỉ lệ chồng (IoU) lớn nhất sau khi dịch. python -X utf8 kiem_bong.py. Trên 0,75 là dễ lẫn."""
from itertools import combinations
import numpy as np
from PIL import Image
import dung
bat = {}
def thay(tep, ten, phu, cot, U, nen, ghi, den=1): bat[ten] = [(t if len(h) == 1 or t == "Chết" else k, im) for _, t, _, _, _, h in cot for k, im, *_ in h if t != "Chết"]
dung.to_loai = thay
for f in ("arc_eel", "sting_krill", "skitter_ray", "driftmoth"):
    if hasattr(dung, f): getattr(dung, f)()
def bong(im, k): a = im.getchannel("A").resize((max(1, round(im.width * k)), max(1, round(im.height * k)))); o = np.zeros((160, 160), bool); y, x = (160 - a.height) // 2, (160 - a.width) // 2; o[y:y + a.height, x:x + a.width] = np.asarray(a) > 128; return o
for ten, ds in bat.items():
    k = 78 / max(max(im.size) for _, im in ds); b = [(t, bong(im, k)) for t, im in ds]; kq = []
    for (t, p), (u, q) in combinations(b, 2):
        c = np.fft.irfft2(np.fft.rfft2(p) * np.conj(np.fft.rfft2(q)), (160, 160)).max(); kq.append((c / (p.sum() + q.sum() - c), t, u))
    kq.sort(reverse=True); print(ten, "; ".join(f"{t} / {u} {v:.2f}" for v, t, u in kq[:3])); assert kq[0][0] < .75, ten
