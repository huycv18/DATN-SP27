"""Tờ dáng nằm trong buồng ngủ đông, dùng chung cho Ingrid và Linh. Chạy: python -X utf8 ghep_buong.py  (ra nam-buong-ingrid-linh.png)"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from ghep_xoay import HANG, font


def den_ngoc(im):
    """Ba dải đèn trong lòng mỗi buồng từ hổ phách sang xanh ngọc của buồng Ingrid ở C3: buồng còn chạy luôn đèn xanh ngọc (GDM 2026-12-24)."""
    vung = [[(560, 290), (600, 240), (800, 235), (835, 262), (820, 305), (600, 425), (560, 410)], [(1080, 290), (1130, 280), (1262, 375), (1262, 475), (1200, 470), (1082, 372)], [(235, 700), (430, 470), (480, 470), (480, 540), (350, 720), (290, 770), (225, 770)]]
    m = Image.new("L", im.size); d = ImageDraw.Draw(m)
    for dx, dy in ((330, 230), BUONG2):
        for v in vung: d.polygon([((x - 38 * (dx > 1000 and 1070 < x < 1090)) / 3.75 + dx, y / 3.75 + dy) for x, y in v], fill=255)          # dải phải ở buồng thứ hai dài hơn
    a = np.asarray(im).astype(float); r, g, b = np.moveaxis(a, 2, 0); t = np.clip((r - b - 14) / 34, 0, 1) * np.asarray(m.filter(ImageFilter.GaussianBlur(3))) / 255; s, trang = np.maximum(r, g), np.clip((b - 110) / 120, 0, 1)
    a += (np.stack([s * (.4 + .3 * trang), s * .98, s * .95], 2) - a) * t[..., None]; return Image.fromarray(a.clip(0, 255).astype("uint8"))


BUONG2 = (1147, 230)                                        # góc của vùng cùng hình ở buồng thứ hai trên ảnh sinh
s = den_ngoc(Image.open("gen/nam-buong-a-1.png").convert("RGB"))
to = Image.new("RGB", (1920, 1080), s.getpixel((5, 5)))
to.paste(s, (73, 96))
d = ImageDraw.Draw(to)
d.text((32, 20), "Dáng nằm trong buồng ngủ đông", font=font(32), fill=(243, 239, 230))
d.text((32, 64), "Một dáng cho cả hai người, nhìn từ trên xiên 45 độ", font=font(18, False), fill=(170, 168, 200))
d.text((1888, 32), "Ảnh AI, concept, GDM duyệt 2026-12-24", font=font(16, False), fill=(170, 168, 200), anchor="ra")
for ma, x in (("ingrid", 520), ("linh", 1335)):
    d.text((x, 985), HANG[ma][0].title(), font=font(28), fill=HANG[ma][3], anchor="ma")
    d.text((x, 1024), HANG[ma][2], font=font(18, False), fill=(200, 198, 220), anchor="ma")
to.save("nam-buong-ingrid-linh.png")
