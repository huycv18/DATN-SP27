"""Tờ dáng nằm trong buồng ngủ đông, dùng chung cho Ingrid và Linh. Chạy: python -X utf8 ghep_buong.py  (ra nam-buong-ingrid-linh.png)"""
from PIL import Image, ImageDraw

from ghep_xoay import HANG, font

s = Image.open("gen/nam-buong-a-1.png").convert("RGB")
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
