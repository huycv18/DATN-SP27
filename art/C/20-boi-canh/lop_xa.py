"""Lớp xa L4 dùng chung: nóc và sườn mạn Cradle lấy từ lớp nền của BEN-EMBER.pcraft, bỏ phần trời để hở ra tinh vân. python -B -X utf8 lop_xa.py -> vung/cat/xa-cradle.png, và biến thể giàn pin của VG1"""
import sys, json, numpy as np
from pathlib import Path
from PIL import Image
from scipy.ndimage import gaussian_filter, label, binary_dilation
D = Path(__file__).resolve().parent; G = D.parents[2]; sys.path.insert(0, str(G / "art/tools/file-ve")); import file_ve as FV
f = G / "file-craft/PhotoCraft/canh/BEN-EMBER.pcraft"; t = json.loads(FV.cli("info", f)); san = next(g for g in t["layers"] if g["name"] == "Sàn"); an = [g["id"] for g in t["layers"] if g is not san and g["visible"]] + [c["id"] for c in san["children"] if c["name"] != "Mạn Cradle và trời"]
a = np.asarray(FV.gop(f, *[("layer.setProps", {"layer": i, "visible": False}) for i in an]).crop((300, 300, 300 + 4186, 300 + 2636)).resize((1836, 1156), Image.LANCZOS)).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]; m = gaussian_filter((b - np.maximum(r, g) * 1.25 > 62).astype(float), 3) > .5; l, n = label(m); to = np.bincount(l.ravel()); to[0] = 0; troi = np.isin(l, np.where(to > 1500)[0]); a[..., 3] *= 1 - gaussian_filter(binary_dilation(troi, iterations=2).astype(float), 1.2)
o = Image.fromarray(np.uint8(np.clip(a, 0, 255))); o = o.crop(o.getbbox()); o.save(D / "vung/cat/xa-cradle.png"); print("xa-cradle", o.size, f"trời bỏ {troi.mean():.1%}")
p = Image.open(D / "vung/cat/vg1-cum-gian-pin.png"); w, h = p.size
for ten, x0, x1 in (("trai", 0, .5), ("phai", .47, 1)):
    q = np.asarray(p).astype(float).copy(); X = np.arange(w)[None]; q[..., 3] *= np.clip((x1 * w - X) / 8, 0, 1) * np.clip((X - x0 * w + (8 if x0 == 0 else 0)) / 8, 0, 1); q = Image.fromarray(np.uint8(q)); q = q.crop(q.getbbox()); q.save(D / f"vung/cat/vg1-cum-gian-pin-{ten}.png"); print(ten, q.size)
