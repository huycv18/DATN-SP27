"""Xuất tranh màn tải C sáng hơn (Lead 2026-12-31: "C nhưng sáng lên chút"): python -B -X utf8 xuat.py
goc/c.webp phóng 2 lần (vẽ kỹ từng ô bằng GPT đã thử: kim loại thành vân gỗ, mất sương), trạm goc/c-tram.webp to 1,25 lần. Ra xuat/man-tai.webp 4344x1448, man-tai-nhe.webp 2250x750, man-tai-mo.webp 96x32."""
import pathlib
import numpy as np
from PIL import Image
from scipy.ndimage import binary_closing, binary_fill_holes, gaussian_filter as mo
from net import net
D = pathlib.Path(__file__).resolve().parent; (D / "xuat").mkdir(exist_ok=True); doc = lambda t: Image.open(D / "goc" / t).convert("RGB")
n = np.asarray(net(doc("c.webp"))).astype(np.float32); C, R = n.shape[:2]
# Trạm: lấp chỗ cũ bằng màu trời, đặt trạm to hơn, giữ tâm
K, X, Y, w0, h0 = 1.25, 1968, 598, 420, 280; o = n[Y:Y + h0, X:X + w0]; t = np.asarray(doc("c-tram.webp").resize((round(w0 * K), round(h0 * K)), Image.LANCZOS)).astype(np.float32); h1, w1 = t.shape[:2]; vien = lambda h, w, r, m: mo(np.pad(np.ones((h - 2 * r, w - 2 * r)), r), m)[..., None]
cot = lambda v: np.dstack([mo(np.median(v[..., k], 1), 30) for k in range(3)])[0][:, None]; u = np.linspace(0, 1, w0)[None, :, None]; troi = cot(o[:, :24]) * (1 - u) + cot(o[:, -24:]) * u; m = vien(h0, w0, 22, 7); o[:] = o * (1 - m) + troi * m      # xóa trạm cũ, nối sương từ mép trái sang mép phải
# Sáng thêm theo độ sáng: trời đứng yên, mặt kim loại và viền lên, đốm sáng nhất không cháy
def sang(a, cao, tu=11, den=26): l = mo(a.mean(2), 1.2)[..., None]; v = np.clip((l - tu) / (den - tu), 0, 1); return a * (1 + (cao - 1) * v * v * (3 - 2 * v) / (1 + (l / 170) ** 2))
n = sang(n, 2.05); t = sang(t, 1.75); am = np.clip((t[..., :1] - t[..., 2:]) / 80 - .4, 0, 1); t *= 1 + .25 * am      # ô cửa ấm lên thêm
q = np.dstack([mo(am[..., 0], 22) * k for k in (70, 34, 12)]); y1, x1 = Y + h0 // 2 - h1 // 2, X + w0 // 2 - w1 // 2; s = np.s_[y1:y1 + h1, x1:x1 + w1]; vt = np.median(np.concatenate([t[:20].reshape(-1, 3), t[-20:].reshape(-1, 3)]), 0); kin = binary_fill_holes(binary_closing(np.abs(t - vt).max(2) > 9, iterations=2)); m = mo(kin.astype(float), .9)[..., None]; n[s] = (n[s] + q) * (1 - m) + t * m      # chỉ dán thân trạm, không dán nền
n += np.random.default_rng(1).uniform(-.5, .5, n.shape[:2])[..., None]; g = Image.fromarray(np.clip(n.round(), 0, 255).astype("u1")); print("tâm trạm %.1f%% ngang, %.1f%% dọc, rộng %.1f%%" % ((X + w0 / 2) / R * 100, (Y + h0 / 2) / C * 100, 290 * K / R * 100))
for ten, co, cl in (("man-tai", g.size, 93), ("man-tai-nhe", (2250, 750), 90), ("man-tai-mo", (96, 32), 60)): p = D / f"xuat/{ten}.webp"; g.resize(co, Image.LANCZOS).save(p, quality=cl, method=6); print(p.name, co, p.stat().st_size // 1024, "KB")
