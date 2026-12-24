"""Nối gốc đuôi bị hở của dáng bị bắt: xóa chóp đuôi cũ rồi vẽ một đoạn liền từ thân đuôi vào dưới thân."""
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
from khung_b2 import muot

im = Image.open("b3-skitter-ray-v2-1.png").convert("RGBA")
S, k = 3, im.width / 1283  # tọa độ đo trên ảnh ngang 1283


def net(diem, rong):
    m = Image.new("L", im.size)
    ImageDraw.Draw(m).line([(x * k, y * k) for x, y in diem], fill=255, width=round(rong * k), joint="curve")
    return np.array(m) > 0


a = np.array(im)
a[net(muot([(150, 425), (172, 385), (200, 338), (245, 282), (262, 266), (296, 238)]), 62), 3] = 0  # chóp đuôi cũ
duong = muot([(330, 216), (296, 238), (262, 265), (214, 316), (178, 374), (165, 440), (172, 500), (205, 572), (280, 665)], n=40)
lop = Image.new("RGBA", (im.width * S, im.height * S))
d = ImageDraw.Draw(lop)
for mau, them in (((36, 48, 92, 255), 5), ((113, 145, 198, 255), 0)):
    for i, (x, y) in enumerate(duong):
        r = (5.5 + 22 * i / len(duong) + them) * k * S
        d.ellipse((x * k * S - r, y * k * S - r, x * k * S + r, y * k * S + r), fill=mau)
ra = Image.alpha_composite(lop.resize(im.size, Image.LANCZOS), Image.fromarray(a))
ra.save("b3-skitter-ray-v2n-1.png")
