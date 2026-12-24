import numpy as np
from PIL import Image
for ten, tep in (("trong", "gen/niamh-xoay3-1.png"), ("ngoai", "gen/niamh-ngoai-xoay3-1.png")):
    a = np.array(Image.open(tep).convert("RGB")).astype(int)
    print(ten, a.shape)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    hong = (r - g > 60) & (b - g > 20)
    than = (r - g < 30) & (abs(b - g) < 30) & (a.sum(2) / 3 > 50) & (a.sum(2) / 3 < 140)
    print(" hong", np.median(a[hong], 0), "than", np.median(a[than], 0))
    for x in (190, 545):  # truoc, 3/4
        for y0, y1, nhan in ((340, 440, "eo"), (640, 730, "goi")):
            hang = than[y0:y1, x - 60:x + 60].sum(1)
            ys = np.where(hang > hang.max() * .5)[0] + y0
            print(" ", x, nhan, ys.min(), ys.max(), (ys.min() + ys.max()) / 2)
        chan = np.where((abs(a[:, x - 100:x + 100] - a[0, 0]).sum(2) > 30).sum(1) > 3)[0]
        print("  dinh/chan", chan.min(), chan.max())
