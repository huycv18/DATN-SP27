"""Bỏ tời khỏi tranh nhỏ của khoang KH04 (GD-212): tranh cửa sổ sửa, tranh trạm nhìn từ trên, mảnh che của tranh đó. python -B -X utf8 tranh_nho.py -> xuat/nho/ (tên và cỡ như file trong game, chép đè được)
Chạy trước khi chép đè. Mảnh che giữ nguyên ô trong tram-che.json."""
import json, pathlib
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, sobel
D = pathlib.Path(__file__).resolve().parent; A = D.parents[2] / "projects/game-moi/greybox-web/anh"; R = D / "xuat/nho"; R.mkdir(exist_ok=True); f = lambda i: np.asarray(i).astype(float); u8 = lambda a: Image.fromarray(a.clip(0, 255).astype("u1"))
SAN = [(98, 500), (182, 446), (338, 328), (430, 268), (540, 268), (812, 496), (812, 548), (592, 712), (540, 742), (385, 742), (372, 722), (300, 688), (112, 572), (98, 520)]      # đường bao đo trên tranh GPT thu còn 900 px
MAY = [(324, 517), (345, 508), (338, 465), (355, 450), (368, 386), (386, 365), (455, 337), (456, 306), (478, 294), (501, 306), (503, 334), (527, 314), (557, 323), (566, 345), (582, 363), (590, 381), (615, 382), (644, 418), (647, 478), (649, 522), (465, 667), (437, 665), (320, 567)]      # hai trạng thái cùng một máy, cùng chỗ, cùng cỡ (GDM 2026-12-31)
VOI = {"repaired": [(532, 581), (553, 567), (572, 564), (604, 534), (636, 534), (672, 566), (678, 630), (689, 669), (643, 679), (597, 665), (622, 604), (615, 580), (594, 606), (566, 611), (536, 600)], "broken": [(535, 642), (564, 613), (590, 571), (624, 549), (656, 554), (680, 581), (685, 630), (699, 669), (649, 681), (607, 667), (627, 617), (620, 590), (606, 618), (567, 654), (539, 666)]}
def da(P, co, k, x, y): q = Image.new("L", (co[0] * 4, co[1] * 4)); ImageDraw.Draw(q).polygon([((a * 500 / 900 * k + x) * 4, (b * 500 / 900 * k + y) * 4) for a, b in P], fill=255); return np.clip(gaussian_filter(f(q.resize(co, Image.LANCZOS)) / 255, .8) * 1.6 - .3, 0, 1)[..., None]
def dat(G, co, k, x, y): return f(G.transform(co, Image.AFFINE, (G.width / 500 / k, 0, -x * G.width / 500 / k, 0, G.height / 500 / k, -y * G.height / 500 / k), Image.BICUBIC, fillcolor="#9DB39A")) if k > .9 else f(G.resize((round(500 * k), round(500 * k)), Image.LANCZOS).transform(co, Image.AFFINE, (1, 0, -x, 0, 1, -y), Image.BICUBIC))
canh = lambda a: np.hypot(sobel(gaussian_filter(a.mean(2), 1.), 0), sobel(gaussian_filter(a.mean(2), 1.), 1))
J = json.loads((A / "ui/tranh/tram-che.json").read_text("utf8"))["manh"]
for t, b, che in (("repaired", "da-sua", "da_sua"), ("broken", "hong", "hong")):
    G = Image.open(D / f"goc/nho-{t}.png").convert("RGB"); i = Image.open(A / f"tam-concept/D/KH04_{t}.webp").convert("RGBA"); a = f(i); M = da(SAN, i.size, 1, -8, -18); N = dat(G, i.size, 1, -8, -18); a[..., :3] = a[..., :3] * (1 - M) + N * M; u8(a).save(R / f"KH04_{t}.webp", quality=92, method=6)
    p = Image.open(A / f"ui/tranh/tram-{b}.webp"); q = f(p.convert("RGB")); O = q[660:1020, 780:1140]; e = canh(O)[40:340, 20:340]; tot = (0,)
    for k in np.arange(.62, .67, .0025):      # dò cỡ và chỗ đặt trên tranh trạm
        n = canh(f(G.resize((round(500 * k),) * 2, Image.LANCZOS)))
        w = n.shape[0]; Z = np.zeros((560, 560)); 
        F = np.fft.rfft2(np.pad(canh(O), ((0, 400), (0, 400)))); H = np.fft.rfft2(n - n.mean(), F.shape[:1] + (760,)); c = np.fft.irfft2(F * H.conj(), (760, 760)) / (n.std() * w); y, x = np.unravel_index(c.argmax(), c.shape); y, x = (v - 760 if v > 380 else v for v in (y, x))
        if c.max() > tot[0]: tot = (c.max(), float(k), int(x) + 780, int(y) + 660)
    _, k, x, y = tot; co = p.size; M = da(SAN, co, k, x, y); N = dat(G, co, k, x, y); q = q * (1 - M) + N * M; ra = f(p.convert("RGBA")); ra[..., :3] = q; u8(ra if p.mode == "RGBA" else q).save(R / f"tram-{b}.webp", quality=92, method=6)
    s = Image.open(A / f"ui/tranh/tram-che-{b}.webp").convert("RGBA"); print(t, "cỡ", k, "đặt", x, y)
    for ma, P in (("KH04-toi", MAY), ("KH04-tru", VOI[t])):
        m = next(m for m in J if m["ma"] == ma and m["ban"] == che); X, Y, W, H_ = m["o"]; al = da(P, co, k, x, y); v = np.dstack([q, al * 255])[m["y"]:m["y"] + H_, m["x"]:m["x"] + W]; s.paste(u8(v), (X, Y)); print("  ", ma, "hụt ngoài ô:", round(1 - v[..., 3].sum() / max(1, al.sum() * 255), 3))
    s.save(R / f"tram-che-{b}.webp", quality=92, method=6)
