import numpy as np
from PIL import Image
for tep in ("gen/viet-xoay2-1.png", "gen/viet-vac-v6.png", "gen/viet-ngoai-xoay3-1.png", "gen/viet-ngoai-v3-1.png"):
    a = np.array(Image.open(tep).convert("RGB")).astype(int)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    for ten, m in (("cam", (r > 180) & (r - b > 130)), ("toi", (b - r > 15) & (r + g + b > 150) & (r + g + b < 330)),
                   ("trang", (r > 225) & (g > 215) & (abs(r - b) < 25) & (abs(a - a[5, 5]).sum(2) > 8))):
        print(tep[4:], ten, np.median(a[m], 0))
