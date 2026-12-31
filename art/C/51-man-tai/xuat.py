"""Xuất tranh màn tải C (Lead chọn 2026-12-31): python -B -X utf8 xuat.py -> xuat/man-tai.webp 4344x1448, man-tai-nhe.webp 2250x750, man-tai-mo.webp 96x32."""
import pathlib
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as mo
from net import net
D = pathlib.Path(__file__).resolve().parent; (D / "xuat").mkdir(exist_ok=True)
n = np.asarray(net(Image.open(D / "goc/c.webp").convert("RGB"))).astype(float); X, Y, W, H = 1968, 598, 420, 280      # ô trạm ở bản 2 lần
t = np.asarray(Image.open(D / "goc/c-tram.webp").convert("RGB").resize((W, H), Image.LANCZOS)).astype(float); o = n[Y:Y + H, X:X + W].copy()
f = lambda a: (lambda v: v - v.mean())(mo(a.mean(2), 2)); A, B = f(o), f(t); c = np.fft.ifft2(np.fft.fft2(A) * np.conj(np.fft.fft2(B))).real; dy, dx = np.unravel_index(c.argmax(), c.shape); dy, dx = (int(dy) + H // 2) % H - H // 2, (int(dx) + W // 2) % W - W // 2; print("lệch", dx, dy); assert max(abs(dx), abs(dy)) < 12, "GPT dời trạm quá xa"
t = np.roll(t, (dy, dx), (0, 1)); v = np.ones((H, W), bool); v[24:-24, 24:-24] = False; t += np.median(o[v], 0) - np.median(t[v], 0)      # khớp màu trời quanh trạm
m = np.zeros((H, W)); m[26:-26, 26:-26] = 1; m = mo(m, 8)[..., None]; assert m[0].max() < .01; n[Y:Y + H, X:X + W] = o * (1 - m) + t * m
g = Image.fromarray(np.clip(n, 0, 255).astype("u1"))
for ten, co, q in (("man-tai", g.size, 93), ("man-tai-nhe", (2250, 750), 90), ("man-tai-mo", (96, 32), 60)): p = D / f"xuat/{ten}.webp"; g.resize(co, Image.LANCZOS).save(p, quality=q, method=6); print(p.name, co, p.stat().st_size // 1024, "KB")
