"""../tram/01-ember-v1-1.png -> ../tram/01-ember-v2.png: rút ngắn tay cập phía đông và phía bắc của khoang Cảng để nằm gọn trong x <= -6. Bản v1 giữ nguyên.
python -X utf8 vo_ember_v2.py"""
from math import sqrt
from pathlib import Path
import numpy as np
from PIL import Image
T = Path(__file__).resolve().parent.parent / "tram"
# Khối gốc dựng ở 29 px mỗi u, tâm (700, 530). GPT vẽ to hơn và lệch: khớp bóng khối với bóng ảnh (IoU 0,93) ra các số này
U, OX, OY = 33.2, 656.7, 493.0
MEP = (-6 + 25.4) * sqrt(2)                  # s + t lớn nhất, với s ngang màn, t dọc màn, gốc ở tâm trạm

if __name__ == "__main__":
    a = np.asarray(Image.open(T / "01-ember-v1-1.png").convert("RGB")).copy(); g = a.copy()
    a[420:535, 1481:1507] = g[420:535, 1557:1583]; a[420:535, 1507:1583] = g[420:535, 1587:1663]     # cặp phía đông: kéo đầu kẹp vào 76 px
    for x0, x1 in ((1230, 1280), (1306, 1356)):                                                       # cặp phía bắc: kéo xuống 11 px
        a[314:361, x0:x1] = g[303:350, x0:x1]; a[300:314, x0:x1] = g[280:294, x0:x1]
    m = np.abs(a.astype(int) - np.median(a[:40, :40], (0, 1))).max(2) > 40
    dong = np.where(m[420:535, 1482:].any(0))[0].max() + 1483; bac = np.where(m[250:340, 1230:1356].any(1))[0].min() + 250
    dau = {"đông": (dong - OX) / U + 1.75, "bắc": 20.95 + 6.85 - (bac - 306) / (U * sqrt(.5))}      # góc ngoài cùng của đầu kẹp, s + t
    print({k: f"x = {v / sqrt(2) - 25.4:.2f}" for k, v in dau.items()}); assert max(dau.values()) <= MEP
    Image.fromarray(a).save(T / "01-ember-v2.png")
