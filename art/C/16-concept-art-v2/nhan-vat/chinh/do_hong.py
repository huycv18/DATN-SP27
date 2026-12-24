import numpy as np
from PIL import Image
for tep, y0, y1 in (("gen/niamh-v10-1.png", 560, 860), ("gen/niamh-ngoai-v5.png", 560, 860), ("gen/niamh-ngoai-v4.png", 500, 800)):
    a = np.array(Image.open(tep).convert("RGB")).astype(int)
    m = np.abs(a - a[5, 5]).max(2) > 10
    cao = np.where(m.sum(1) > 0)[0]
    cao = cao.max() - cao.min()
    rong = []
    for y in range(y0, y1):
        x = np.where(m[y])[0]
        # doan lien dai nhat: bo qua day cap va toc tach roi
        nhom = np.split(x, np.where(np.diff(x) > 3)[0] + 1)
        rong.append(max(len(g) for g in nhom))
    print(tep, max(rong), cao, round(max(rong) / cao, 3))
