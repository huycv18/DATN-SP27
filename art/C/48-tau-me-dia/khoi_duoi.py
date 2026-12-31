"""Khối cong tàu mẹ dáng cá đuối (GD-207), làm khung cho GPT vẽ. python -B -X utf8 khoi_duoi.py <thư mục ra> -> khoi-d1..4.png
Mặt bằng là nửa đường viền Bezier rồi lật gương, dày nhất ở giữa, về 0 ở mép."""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
N, TL = 1500, 560      # ô lưới, số ô mỗi đơn vị
# mỗi nửa viền: điểm đầu (mũi), rồi các đoạn cong (điều khiển 1, điều khiển 2, điểm cuối), x tới trước, y sang bên
D = {"d1": dict(v=[(.92, 0), (.88, .15), (.60, .24), (.44, .56), (.37, .84), (.34, 1.12), (.16, 1.42), (.12, 1.08), (-.02, .72), (-.26, .34), (-.38, .16), (-.48, .07), (-.66, .045), (-1.0, .028), (-1.3, .012), (-1.62, 0)], day=.15, vong=.10, song=.14),
     "d2": dict(v=[(1.02, 0), (.84, .13), (.52, .28), (.22, .48), (-.10, .72), (-.46, .92), (-.96, 1.10), (-.62, .84), (-.44, .56), (-.42, .30), (-.42, .16), (-.50, .07), (-.68, .045), (-.96, .028), (-1.24, .012), (-1.5, 0)], day=.17, vong=-.06),
     "d3": dict(v=[(.92, 0), (.86, .14), (.66, .24), (.46, .40), (.30, .54), (.14, .74), (-.24, 1.00), (-.12, .72), (-.14, .42), (-.34, .20), (-.46, .12), (-.62, .075), (-.92, .055), (-1.4, .036), (-1.9, .016), (-2.5, 0)], day=.15, vong=.10, song=.13, ngua=52, quay=58),
     "d4": dict(v=[(.72, 0), (.70, .26), (.56, .56), (.28, .80), (.10, .95), (-.14, 1.08), (-.44, 1.12), (-.26, .88), (-.26, .54), (-.40, .28), (-.48, .15), (-.56, .08), (-.74, .05), (-1.1, .03), (-1.4, .012), (-1.72, 0)], day=.19, vong=-.09)}
def vien(v):
    r = []; t = np.linspace(0, 1, 60)[:, None]
    for k in range(0, len(v) - 1, 3): a, b, c, d = (np.array(p, float) for p in v[k:k + 4]); r.append(a * (1 - t) ** 3 + 3 * b * t * (1 - t) ** 2 + 3 * c * t * t * (1 - t) + d * t ** 3)
    r = np.concatenate(r); return np.concatenate([r, r[::-1] * (1, -1)])
def ve(ten, xa=4.2):
    p = D[ten]; ngua, quay = p.get("ngua", 40), p.get("quay", 36); gx, gy = N * 2, N * 2; o = Image.new("L", (gx, gy)); ImageDraw.Draw(o).polygon([(N + y * TL, N * .72 - x * TL + 0) for x, y in vien(p["v"])], fill=255); m = np.asarray(o) > 128
    # độ dày: cộng nhiều lớp mờ của mặt bằng, nên trơn và về 0 ở mép
    h = sum(w * np.asarray(o.filter(ImageFilter.GaussianBlur(r)), float) / 255 for r, w in ((20, .10), (60, .25), (130, .65))); s = np.asarray(o.filter(ImageFilter.GaussianBlur(9)), float) / 255; h = np.clip(h - .12, 0, 9); h = (h / h.max()) ** 1.5 * np.clip((s - .5) * 2, 0, 1) ** .5 * p["day"] + .004
    xx, yy = (N * .72 - np.arange(gy)[:, None]) / TL, (np.arange(gx)[None] - N) / TL; h = h + p.get("song", 0) * np.exp(-(yy / .17) ** 2) * np.exp(-((xx - .22) / .48) ** 2) * np.clip((s - .5) * 2, 0, 1)      # sống lưng
    J, I = np.nonzero(m); X, Y = (N * .72 - J) / TL, (I - N) / TL; Z0 = p["vong"] * Y ** 2 * 1.2 + .05 * np.clip(-X - .5, 0, 9) ** 2; gJ, gI = np.gradient(h); a, b = np.radians(ngua), np.radians(quay); W, H = 1536, 1024; anh = np.full((H, W), 255.); sau = np.full(H * W, 1e9); kq = []
    for dau in (1, -.55):
        Z = Z0 + dau * h[J, I]; u, w_ = X * np.sin(b) - Y * -np.cos(b), X * np.cos(b) - Y * np.sin(b); d = xa + w_ * np.cos(a) - Z * np.sin(a); kq.append((u / d, (-w_ * np.sin(a) - Z * np.cos(a)) / d, d, dau))
    lo = [min(q[k].min() for q in kq) for k in (0, 1)]; hi = [max(q[k].max() for q in kq) for k in (0, 1)]; s = min(1330 / (hi[0] - lo[0]), 860 / (hi[1] - lo[1])); bong = np.zeros(H * W, bool); mau = np.full(H * W, 255.)
    def chieu(X, Y, Z=0):      # điểm trên mặt bằng ra điểm ảnh, dùng cho canh_xoe.py
        X, Y = np.asarray(X, float), np.asarray(Y, float); Z = Z + p["vong"] * Y ** 2 * 1.2 + .05 * np.clip(-X - .5, 0, 9) ** 2; u, w_ = X * np.sin(b) + Y * np.cos(b), X * np.cos(b) - Y * np.sin(b); d = xa + w_ * np.cos(a) - Z * np.sin(a); return (u / d - (lo[0] + hi[0]) / 2) * s + W / 2, ((-w_ * np.sin(a) - Z * np.cos(a)) / d - (lo[1] + hi[1]) / 2) * s + H / 2
    ve.chieu = chieu
    n = np.stack([gJ[J, I] * TL, -gI[J, I] * TL, np.ones(len(J))], 1); n /= np.linalg.norm(n, axis=1)[:, None]; sang = np.clip(n @ np.array([.35, -.62, .70]), 0, 1)
    for u, v, d, dau in kq:
        x = ((u - (lo[0] + hi[0]) / 2) * s + W / 2).astype(int); y = ((v - (lo[1] + hi[1]) / 2) * s + H / 2).astype(int); k = y * W + x; t = np.argsort(-d); k, d = k[t], d[t]; c = (40 + 185 * sang if dau > 0 else np.full(len(k), 28.))[t]; ok = d < sau[k]; mau[k[ok]] = c[ok]; sau[k[ok]] = d[ok]; bong[k] = True
    return Image.fromarray(mau.reshape(H, W).astype("u1")).filter(ImageFilter.MedianFilter(3)), Image.fromarray((~bong.reshape(H, W) * 255).astype("u1")).filter(ImageFilter.MedianFilter(3))
if __name__ == "__main__":
    for t in D: a, b = ve(t); a.convert("RGB").save(f"{sys.argv[1]}/khoi-{t}.png"); b.save(f"{sys.argv[1]}/bong-{t}.png")
