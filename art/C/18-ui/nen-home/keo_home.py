"""GD-155: hai mảnh nối hai bên tranh Home cho khung tới 3:1, tranh cũ không đổi. python -B -X utf8 keo_home.py
Nguồn GPT: rong/trai-01.png (tranh cũ dời phải 600 px), rong/phai-02.png (dời trái 600 px, lượt vá lại mép của phai-01.png). Ra anh/tam-concept/nen/nen-home-{trai,phai}.webp, 590 x 941, và rong/thu-*.jpg để soi."""
import sys, numpy as np
from pathlib import Path
from PIL import Image
from scipy.ndimage import gaussian_filter as gf, gaussian_filter1d as g1, map_coordinates, median_filter
D = Path(__file__).resolve().parent; RA = D.parents[3] / "projects/game-moi/greybox-web/anh/tam-concept/nen"; W, H, R, RONG = 1672, 941, 600, 590      # 3:1 ở cỡ file cần 575 px mỗi bên
lum = np.array((.299, .587, .114)); mo = lambda p: np.asarray(Image.open(p).convert("RGB"), np.float32)
def noi(g, p, ten):
    """g: tranh GPT, p: tranh cũ, cả hai đã lật để phần mới nằm bên PHẢI. Phần mới bắt đầu ở cột W - R của g, ứng với cột W của p. Trả phần mới đã nắn nét và khớp tông."""
    x0 = W - R; a, b = (gf(v @ lum, (.8, 0)).mean(1) for v in (p[:, W - 6:], g[:, x0 - 6:x0])); ys = np.arange(30, H - 29, 10); q = []
    for y in ys: s = max(0, y - 34); A = a[s:y + 34]; q.append(min((np.abs(A - b[s + d:s + d + len(A)]).mean() + .03 * abs(d), d) if s + d >= 0 and s + d + len(A) <= H else (99, 0) for d in range(-12, 13))[1])
    dy = np.interp(np.arange(H), ys, g1(median_filter(np.array(q, float), 5), 1.3)); X = np.arange(W); k = np.clip(1 - (X - x0) / 220, 0, 1); k = k * k * (3 - 2 * k); Y = np.arange(H)[:, None] + dy[:, None] * k[None]
    m = np.dstack([map_coordinates(g[..., c], [Y, np.broadcast_to(X, Y.shape)], order=1, mode="nearest") for c in range(3)]); lech = gf(p[:, W - 5:].mean(1) - m[:, x0 - 5:x0].mean(1), (14, 0)); m = m[:, x0:]
    print(ten, "nắn", dy.min().round(1), "tới", dy.max().round(1), "chênh tông", np.abs(lech).mean().round(1)); m = m + lech[:, None] * np.exp(-np.arange(R) / 70)[None, :, None]
    xa = np.clip(np.arange(R) / RONG, 0, 1)[None, :, None]; return np.clip(m * (1 - .35 * xa ** 1.5), 0, 255)      # tối thêm ra ngoài, để trạm ở giữa vẫn là chỗ sáng nhất
if __name__ == "__main__":
    p = mo(D / "nen-home.png"); f = noi(mo(D / "rong/phai-02.png"), p, "phải")[:, :RONG]; t = noi(mo(D / "rong/trai-01.png")[:, ::-1], p[:, ::-1], "trái")[:, :RONG][:, ::-1]
    for ten, m in (("trai", t), ("phai", f)): i = Image.fromarray(np.uint8(m)); i.save(RA / f"nen-home-{ten}.webp", quality=88, method=6); print(ten, i.size, (RA / f"nen-home-{ten}.webp").stat().st_size // 1024, "KB", round(i.width * i.height * 4 / 1e6, 1), "MB")
    n = np.concatenate([mo(RA / "nen-home-trai.webp"), mo(RA / "nen-home.webp"), mo(RA / "nen-home-phai.webp")], 1); o = Image.fromarray(np.uint8(n))
    for w, h, k in ((962, 325, 2), (2560, 1080, 1)): rg = min(o.width, H * w / h); x = (o.width - rg) / 2; o.crop((round(x), 0, round(x + rg), H)).resize((w * k, h * k), Image.LANCZOS).save(D / f"rong/thu-{w}x{h}.jpg", quality=92)
