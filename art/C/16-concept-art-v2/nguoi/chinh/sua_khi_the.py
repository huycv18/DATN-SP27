"""Trả áo mặc về xanh tím của mới A, giữ áo cầm tay mận chín. python -I sua_khi_the.py"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

G = Path(__file__).resolve().parent / "gen"
for ten in ("nhe", "manh"):
    a = np.array(Image.open(G / f"maro-lm-{ten}-1.png").convert("RGB")).astype(float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    man = (r - g > 12) & (b - g > 8) & (r >= b - 8) & (a.mean(-1) > 30) & (a.mean(-1) < 150)
    man[:214 if ten == "nhe" else 262] = False  # cổ trần giữ nguyên
    if ten == "nhe":
        man[385:, 660:] = False  # áo cầm tay: dưới bàn tay, bên phải
        man[:, 745:] = False
    else:
        # áo vắt trên tay tách khỏi áo mặc bằng nét mực: bỏ các mảng có tâm trong khung áo vắt
        nhan, n = ndimage.label(man)
        for i, s in enumerate(ndimage.find_objects(nhan), 1):
            ys, xs = np.nonzero(nhan[s] == i)
            x, y = xs.mean() + s[1].start, ys.mean() + s[0].start
            trong = 500 < x < 700 and 505 < y < 815 and s[0].stop < 830
            if trong:
                man[s][nhan[s] == i] = False
        print("mảng", n)
    mem = ndimage.binary_dilation(man) & (r - g > 6) & (a.mean(-1) > 22) & (a.mean(-1) < 150)
    lum = a.mean(-1)
    t = ((lum - 62) / (90 - 62))[..., None]
    moi = np.array((68, 72, 106)) + t * (np.array((110, 116, 152)) - np.array((68, 72, 106)))
    a[mem] = moi.clip(0, 255)[mem]
    Image.fromarray(a.astype(np.uint8)).save(G / f"maro-lm-{ten}-2.png")

# đốm sáng trên cổ trần do đổi màu: lấy lại điểm ảnh gốc ở chỗ bị sáng lên
for ten, (x0, y0, x1, y1) in (("nhe", (460, 195, 515, 217)), ("nhe", (478, 217, 502, 229)), ("manh", (565, 245, 615, 266))):
    g1 = np.array(Image.open(G / f"maro-lm-{ten}-1.png").convert("RGB"))
    g2 = np.array(Image.open(G / f"maro-lm-{ten}-2.png").convert("RGB"))
    cu, moi = g1[y0:y1, x0:x1], g2[y0:y1, x0:x1]
    sang = moi.astype(int).mean(-1) - cu.astype(int).mean(-1) > 12
    moi[sang] = cu[sang]
    Image.fromarray(g2).save(G / f"maro-lm-{ten}-2.png")
