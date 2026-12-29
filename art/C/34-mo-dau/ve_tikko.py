"""Tờ hình Tikko vẽ, hiện trong Sổ tay (GD-166). python -X utf8 ve_tikko.py <tờ GPT nền xanh> -> greybox-web/anh/ui/tranh/ve-tikko.webp, 960 x 720, nền trong"""
import sys, pathlib
import numpy as np
from PIL import Image
from scipy.ndimage import binary_fill_holes, gaussian_filter
c = np.asarray(Image.open(sys.argv[1]).convert("RGB"), "f4"); nen = np.median(c[:6].reshape(-1, 3), 0); a = binary_fill_holes(np.abs(c - nen).sum(2) > 60)      # chỉ bỏ xanh ngoài mép giấy
g = np.random.default_rng(4); Y, X = np.mgrid[:c.shape[0], :c.shape[1]]; hat = gaussian_filter(g.normal(size=X.shape), 1.6); hat /= hat.std()
def sap(P, day, mau):      # nét bút sáp: đường gãy hơi run, mép xơ theo hạt giấy
    P = [np.array(q, float) for q in P]; D = [q for u, v in zip(P, P[1:]) for q in u + (v - u) * np.linspace(0, .8, 4)[:, None] + g.normal(size=(4, 2)) * 1.1]; d = np.min([np.hypot(X - u[0] - (t := np.clip(((X - u[0]) * (v - u)[0] + (Y - u[1]) * (v - u)[1]) / max(1e-6, ((v - u) ** 2).sum()), 0, 1)) * (v - u)[0], Y - u[1] - t * (v - u)[1]) for u, v in zip(D, D[1:])], 0)
    m = np.clip(day / 2 - d + hat * 1.3, 0, 1) * np.clip(.93 + hat * .05, 0, 1); c[:] = c * (1 - m)[..., None] + np.array(mau) * m[..., None]
TIM, MUC = (150, 58, 156), (42, 40, 88)      # GD-166: ba chỗ con vật bám, thoại của Ingrid nhắc tới
for net, (x, y), r in (([(196, 392), (138, 350), (100, 324)], (74, 300), 25), ([(640, 452), (712, 424), (770, 408)], (802, 398), 25), ([(578, 966), (660, 962), (742, 944)], (776, 938), 24)): sap(net + net[-1:], 21, TIM); sap([(x - r, y - r + 3), (x + r + 2, y - r - 2), (x + r - 2, y + r), (x - r - 3, y + r - 2), (x - r, y - r + 2), (x - r, y - r + 2)], 13, MUC)
a = np.clip(gaussian_filter(a.astype("f4"), 1) * 2.4 - 1.3, 0, 1); i = Image.fromarray(np.dstack([c, a * 255]).astype("uint8")); i = i.crop(i.getchannel("A").getbbox()); i.thumbnail((948, 708), Image.LANCZOS); o = Image.new("RGBA", (960, 720)); o.paste(i, ((960 - i.width) // 2, (720 - i.height) // 2))
f = pathlib.Path(__file__).resolve().parents[3] / "projects/game-moi/greybox-web/anh/ui/tranh/ve-tikko.webp"; o.save(f, quality=85, method=6); print(i.size, f.stat().st_size // 1024, "KB")
