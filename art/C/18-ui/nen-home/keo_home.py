"""GD-155: hai mảnh nối hai bên tranh Home cho khung tới 3:1, tranh cũ không đổi. python -B -X utf8 keo_home.py
Nguồn GPT: rong/trai-01.png (tranh cũ dời phải 600 px), rong/phai-02.png (dời trái 600 px, lượt vá lại mép của phai-01.png). Ra anh/tam-concept/nen/nen-home-{trai,noi-phai}.webp, 590 x 941 và 730 x 941 (mảnh phải chờm 140 px lên tranh cũ), và rong/thu-*.jpg để soi."""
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
CHOM = 140      # mảnh phải chờm lên tranh cũ, vì ở đúng mép có sàn và lan can bị cắt giữa chừng
def cat(g, p):
    """Mảnh phải kèm phần chờm: đường cắt đi qua chỗ tranh GPT và tranh cũ giống nhau nhất (quy hoạch động), hai bên hòa 6 px. Tông kéo về tranh cũ dọc đường cắt."""
    a, b = p[:, W - CHOM:], g[:, W - R - CHOM:W - R]; b = b + np.median(a[:, :50] - b[:, :50], (0, 1)); c = gf(np.abs(a - b).mean(2), 1.2) ** 1.5; c[:, :8] = c[:, -4:] = 1e4; s = c.copy()
    for y in range(1, H): q = np.pad(s[y - 1], 2, constant_values=1e9); s[y] += np.min([q[i:i + CHOM] + abs(i - 2) * .6 for i in range(5)], 0)
    x = [int(s[-1].argmin())]
    for y in range(H - 2, -1, -1): k = range(max(0, x[-1] - 2), min(CHOM, x[-1] + 3)); x.append(min(k, key=lambda i: s[y, i] + abs(i - x[-1]) * .6))
    x = np.array(x[::-1]); print("đường cắt cách mép", CHOM - x.max(), "tới", CHOM - x.min(), "px, chênh trung bình", c[np.arange(H), x].mean().round(1)); X = np.arange(CHOM + RONG); m = np.concatenate([b, g[:, W - R:W - R + RONG]], 1)
    l = gf(np.array([(a[y, max(0, i - 6):i + 6] - b[y, max(0, i - 6):i + 6]).mean(0) for y, i in enumerate(x)]), (10, 0)); d = np.maximum(X[None] - x[:, None], 0); m = m + l[:, None] * np.exp(-d / 60)[..., None]; xa = np.clip((X - CHOM) / RONG, 0, 1)[None, :, None]
    return np.dstack([np.clip(m * (1 - .35 * xa ** 1.5), 0, 255), np.clip((X[None] - x[:, None]) / 6 + .5, 0, 1) * 255])
if __name__ == "__main__":
    p = mo(D / "nen-home.png"); f = cat(mo(D / "rong/phai-02.png"), p); t = noi(mo(D / "rong/trai-01.png")[:, ::-1], p[:, ::-1], "trái")[:, :RONG][:, ::-1]
    for ten, m in (("trai", t), ("noi-phai", f)): i = Image.fromarray(np.uint8(m)); i.save(RA / f"nen-home-{ten}.webp", quality=88, method=6); print(ten, i.size, (RA / f"nen-home-{ten}.webp").stat().st_size // 1024, "KB", round(i.width * i.height * 4 / 1e6, 1), "MB")
    o = Image.new("RGBA", (W + 2 * RONG, H)); [o.alpha_composite(Image.open(RA / f"nen-home{k}.webp").convert("RGBA"), (x, 0)) for k, x in (("-trai", 0), ("", RONG), ("-noi-phai", RONG + W - CHOM))]; o = o.convert("RGB")
    for w, h, k in ((962, 325, 2), (2560, 1080, 1)): rg = min(o.width, H * w / h); x = (o.width - rg) / 2; o.crop((round(x), 0, round(x + rg), H)).resize((w * k, h * k), Image.LANCZOS).save(D / f"rong/thu-{w}x{h}.jpg", quality=92)
