"""Khung tóc đảo chiều: xóa mái tóc cũ dưới vai, vẽ khối tóc theo đường cong mới phía sau người."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
from scipy.interpolate import PchipInterpolator

O = Path(__file__).resolve().parent
a = np.asarray(Image.open(O / "gen/niamh-v8-1.png").convert("RGB"), int).copy()
r, g, b = a[..., 0], a[..., 1], a[..., 2]
toc = (r - b > 14) & (r < 185) & (g < 150) & (r >= g)
toc[:300] = False
toc[:, 450:] = False
toc = ndimage.binary_dilation(toc, iterations=4)
nen = a[60, 60].copy()
a[toc] = nen
trong = np.abs(a - nen).sum(2) < 10  # chỉ vẽ tóc mới lên chỗ trống, tức là nằm sau người

y = [230, 360, 540, 700, 850, 1000, 1120, 1200]  # xa người nhất ở giữa đùi, đuôi lượn vào lại
trai = PchipInterpolator(y, [325, 300, 325, 280, 230, 242, 275, 295])(np.arange(230, 1201))
rong = PchipInterpolator(y, [70, 100, 75, 110, 140, 122, 85, 30])(np.arange(230, 1201))
hinh = Image.new("L", (a.shape[1], a.shape[0]), 0)
d = ImageDraw.Draw(hinh)
for i, yy in enumerate(range(230, 1201)):
    d.line((trai[i], yy, trai[i] + rong[i], yy), fill=255)
a[(np.asarray(hinh) > 0) & trong] = (110, 82, 70)
Image.fromarray(a.astype("uint8")).save(O / "khung/niamh-toc-nguoc.png")
