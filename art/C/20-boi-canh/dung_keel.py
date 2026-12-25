"""ART-78: ghép tranh lòng The Keel thành một tấm sàn phủ cả vùng, 94,7 px mỗi u. python -B -X utf8 dung_keel.py -> gpt/KEEL/keel-san.webp, tâm hình là (230; 34)
Mỗi tranh vẽ quanh một mốc s trên trục tàu, cách nhau bội số BUOC nên sườn nối đúng sườn. Chỗ nối đi giữa hai sườn, ngang trục tàu."""
import sys, numpy as np
from pathlib import Path
from PIL import Image, ImageFilter
import khoi_keel as Q
D = Path(__file__).resolve().parent; G = D / "gpt/KEEL"; PX = 94.7; RW, RH = 35, 49; W, H = round(RW * PX), round(RH * PX); k = PX / Q.U
TRANH = [("giua-01", 0, 0)]      # (tranh, mốc s lúc vẽ theo số sườn, đặt ở số sườn)
LAP = [-10, -6, -2, 2, 6, 10, -8, -4, 4, 8]      # chưa có tranh riêng thì mượn tranh giữa, dời theo số sườn. Lượt đầu chỉ để lấp hai mép mà tranh sau không phủ tới
def tam(n): a, b = Q.man(*Q.the(n * Q.BUOC, 0)); c, d = Q.man(230, 34); return W / 2 + (a - c) * PX, H / 2 + (b - d) * PX
def tranh(t):
    a = Image.open(G / f"{t}.png").convert("RGB"); return np.asarray(a.resize((round(a.width * k), round(a.height * k)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2.2, 70, 2)), np.float32)
def ghep():
    o = np.zeros((H, W, 3), np.float32); o[:] = (16, 14, 38); Y, X = np.mgrid[:H, :W].astype(np.float32); u, v = (X - W / 2) / PX, (Y - H / 2) / PX; ax, ay = Q.C * Q.R - Q.N * Q.R, -(Q.C + Q.N) / 2
    # đường ngang trục qua sườn n: toạ độ dọc trục của điểm ảnh, tính trên sàn
    m = np.linalg.inv(np.array([[Q.C * Q.R - Q.N * Q.R, -(Q.N + Q.C) * Q.R], [-(Q.C + Q.N) / 2, (Q.N - Q.C) / 2]])); s = (m[0, 0] * u + m[0, 1] * v) / Q.BUOC; t = m[1, 0] * u + m[1, 1] * v; cong = s - (4.4 * np.clip((abs(t) - 1) / 12.6, 0, 1) ** 1.9) * Q.R / -ay / Q.BUOC      # rãnh nối cong theo sườn
    ds = [(TRANH[0][0], n) for n in LAP if n not in [d for *_, d in TRANH]] + [(t_, d) for t_, _, d in TRANH]
    for t_, n in ds:
        im = tranh(t_); cx, cy = tam(n); x0, y0 = round(cx - im.shape[1] / 2), round(cy - im.shape[0] / 2); a0, b0, a1, b1 = max(x0, 0), max(y0, 0), min(x0 + im.shape[1], W), min(y0 + im.shape[0], H)
        if a1 <= a0 or b1 <= b0: continue
        c = cong[b0:b1, a0:a1]; w = np.clip((2.08 - abs(c - n)) / .16, 0, 1); lx, ly = X[b0:b1, a0:a1] - x0, Y[b0:b1, a0:a1] - y0; w = w * np.clip(np.minimum(np.minimum(lx, im.shape[1] - 1 - lx), np.minimum(ly, im.shape[0] - 1 - ly)) / 30, 0, 1); w = w[..., None]; o[b0:b1, a0:a1] = o[b0:b1, a0:a1] * (1 - w) + im[b0 - y0:b1 - y0, a0 - x0:a1 - x0] * w
    return o
def tong(o):
    """Hạ sườn xuống dưới độ sáng của vật nhặt, sàn giữ tối, ngả chàm theo vỏ The Keel."""
    l = o @ np.array((.299, .587, .114), np.float32); g = np.where(l < 90, 1., 90 / np.maximum(l, 1) + (1 - 90 / np.maximum(l, 1)) * .45); return o * g[..., None] * (.86, .86, .96)
if __name__ == "__main__": im = Image.fromarray(np.uint8(np.clip(tong(ghep()), 0, 255))); im.save(G / "keel-san.webp", quality=88, method=4); print(im.size, (G / "keel-san.webp").stat().st_size // 1024, "KB")
