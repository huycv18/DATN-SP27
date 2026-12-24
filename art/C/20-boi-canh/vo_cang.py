"""Vỏ nam của Cảng trong tranh Trung tâm: thay mảng phẳng dựng bằng code bằng đoạn vẽ tay ở tranh Khoang liên lạc. Chạy sau khi tach_phong.nap dựng noi-kho.png mới. python -B -X utf8 vo_cang.py"""
import numpy as np, tach_phong as P
from PIL import Image
G, _, _ = P.nap("HUB"); S, _, _ = P.nap("KH06"); f = P.D / "gpt/HUB/noi-kho.png"
X0, X1, Y0, Y1 = 1772, 2340, 734, 966      # đoạn vẽ tay ở KH06: từ mép trên bờ nóc tới chân vỏ
v = S[Y0:Y1, X0:X1]; y0 = 300 + 684; x0 = 2000 + 728; n = G.shape[1] - x0
dai = np.concatenate([v, v[:, ::-1]] * 3, 1)[:, :n]; h, w = dai.shape[:2]
m = np.ones((h, w), np.float32); m[:, :14] *= np.linspace(0, 1, 14)[None]; m[-3:] *= .5
goc = G[y0:y0 + h, x0:x0 + w]
G[y0:y0 + h, x0:x0 + w] = goc * (1 - m[..., None]) + dai * m[..., None]
Image.fromarray(np.uint8(np.clip(G, 0, 255))).save(f)
