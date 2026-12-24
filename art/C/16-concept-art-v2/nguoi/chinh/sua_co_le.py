"""Cờ lê rời về thép xám đúng dáng A trên tờ duyệt: xóa chỉ may, mũi tên ở thân, vẽ lại vài vết xước.
Chạy trong chinh/: python -X utf8 sua_co_le.py   (ra gen/co-le-v4-thep.png)
"""
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

a = np.asarray(Image.open("gen/co-le-v4.png").convert("RGBA"), float)
rgb, alpha = a[..., :3].copy(), a[..., 3]

# ---- thân: đóng hình thái xóa mọi nét tối mảnh, chỉ trong lòng thân (chừa viền và gờ)
trong = np.zeros(alpha.shape)
trong[212:776, 89:154] = 1
trong = ndimage.gaussian_filter(trong, 1.5)[..., None]
sach = np.stack([ndimage.grey_closing(rgb[..., i], size=(11, 11)) for i in range(3)], -1)
sach = ndimage.median_filter(sach, size=(5, 5, 1))
hat = ndimage.gaussian_filter(np.random.default_rng(3).normal(0, 17, alpha.shape), 1)[..., None]
rgb = rgb * (1 - trong) + (sach - 4 + hat) * trong

# ---- vết xước như đầu cờ lê
S = 4
xuoc = Image.new("L", (alpha.shape[1] * S, alpha.shape[0] * S), 0)
d = ImageDraw.Draw(xuoc)
# cụm xước đặt tay, lệch góc và độ đậm, giống cách rải trên đầu cờ lê
for x, y, dai, cao, dam in ((97, 250, 24, 19, 255), (106, 256, 14, 11, 200), (132, 318, 11, 12, 170), (93, 372, 17, 9, 220),
                            (122, 436, 26, 22, 255), (133, 446, 12, 10, 210), (99, 517, 9, 10, 180), (110, 566, 21, 13, 240),
                            (116, 575, 13, 8, 180), (131, 648, 16, 18, 220), (95, 694, 27, 17, 255), (104, 706, 10, 6, 190), (124, 748, 15, 14, 230)):
    d.line((x * S, (y + cao) * S, (x + dai) * S, y * S), fill=dam, width=6)
x = np.asarray(xuoc.resize(alpha.shape[::-1], Image.LANCZOS), float)[..., None] / 255 * .85
rgb = rgb * (1 - x) + np.array((112, 110, 128), float) * x

# ---- màu: cùng phép kéo "vải" của tờ duyệt (gx.dong), thép be thành thép xám
rgb *= np.array((222, 222, 220), float) / np.array((236, 219, 209), float)
Image.fromarray(np.dstack((rgb.clip(0, 255), alpha)).astype("uint8"), "RGBA").save("gen/co-le-v4-thep.png")
