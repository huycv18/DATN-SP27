"""Nối gốc đuôi bị hở của dáng bị bắt: vẽ đoạn đuôi thuôn nằm dưới thân."""
from PIL import Image, ImageDraw
from khung_b2 import muot

im = Image.open("b3-skitter-ray-v2-1.png").convert("RGBA")
S, k = 3, im.width / 1283  # tọa độ đo trên ảnh ngang 1283
duong = muot([(182, 362), (167, 415), (168, 480), (200, 560), (280, 660)])
lop = Image.new("RGBA", (im.width * S, im.height * S))
d = ImageDraw.Draw(lop)
for mau, them in (((36, 48, 92, 255), 5), ((113, 145, 198, 255), 0)):
    for i, (x, y) in enumerate(duong):
        r = (6 + 20 * i / len(duong) + them) * k * S
        d.ellipse((x * k * S - r, y * k * S - r, x * k * S + r, y * k * S + r), fill=mau)
lop = lop.resize(im.size, Image.LANCZOS)
Image.alpha_composite(lop, im).save("b3-skitter-ray-v2n-1.png")
