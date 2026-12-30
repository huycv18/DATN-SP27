"""Phao hỏng để bắn thử (GD-209). goc.png: GPT vẽ. python -B -X utf8 xuat.py [ảnh ngoài trạm] -> xuat/phao-thuong.webp, phao-vo.webp, to-phao.png"""
import sys, pathlib
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, label, sum_labels, mean
D = pathlib.Path(__file__).resolve().parent; G = Image.open(D / "goc.png").convert("RGB"); M = G.width // 2
def lay(im):      # bỏ mọi mảng nền xanh kể cả lỗ hở, bỏ hạt lạc, khử viền xanh
    c = np.asarray(im, "f4"); q = gaussian_filter(np.abs(c - np.median(c[:16].reshape(-1, 3), 0)).sum(2), .8); v, n = label(q < 40); i = np.arange(1, n + 1); bo = np.isin(v, i[(sum_labels(np.ones_like(q), v, i) > 12) & (mean(q, v, i) < 27)]); v, n = label(~bo); i = np.arange(1, n + 1); bo |= np.isin(v, i[sum_labels(np.ones_like(q), v, i) < 300])
    g = c[..., 1]; ria = gaussian_filter(bo.astype("f4"), 2) > .04; c[..., 1] = np.where(ria, np.minimum(g, np.maximum(c[..., 0], c[..., 2]) + 2), g); a = np.clip(gaussian_filter((~bo).astype("f4"), 1.1) * 3 - 1.9, 0, 1); return Image.fromarray(np.dstack([c, a * 255]).astype("uint8"))
X = {}
for t, x, tx in (("phao-thuong", 0, 467), ("phao-vo", M, 412)):      # tx: tâm thân. Cùng một ô, cùng tâm thân ở giữa ô, đổi hình không nhảy chỗ
    i = lay(G.crop((x, 0, x + M, G.height))).crop((tx - 270, 491 - 360, tx + 270, 491 + 240)); b = i.getchannel("A").getbbox(); assert b[0] > 2 and b[1] > 2 and b[2] < 538 and b[3] < 598, (t, b); X[t] = i.convert("RGBa").resize((324, 360), Image.LANCZOS).convert("RGBA"); X[t].save(D / f"xuat/{t}.webp", quality=92, method=6); print(t, X[t].size, (D / f"xuat/{t}.webp").stat().st_size)
if len(sys.argv) > 1:
    o = Image.open(sys.argv[1]).convert("RGBA")
    for t, x in (("phao-thuong", 640), ("phao-vo", 1000)): j = X[t].resize((162, 180), Image.LANCZOS); o.alpha_composite(j, (x, 330))
    q = Image.new("RGB", (1300, 760)); q.paste(o.convert("RGB").crop((500, 200, 1300, 740)), (0, 0)); [q.paste(X[t], (830, y), X[t]) for t, y in (("phao-thuong", 10), ("phao-vo", 385))]; q.save(D / "to-phao.png")
