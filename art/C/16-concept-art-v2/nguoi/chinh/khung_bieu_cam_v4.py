"""Khung tờ biểu cảm: năm lần cùng một bán thân cắt từ dáng B (nền sạch, cùng ảnh đã duyệt), ba trên hai dưới.
Chạy trong chinh/: python -X utf8 khung_bieu_cam_v4.py   (ra khung/bieu-cam-v4.png)
"""
from PIL import Image, ImageDraw

goc = Image.open("gen/v4-ingrid-ab-1.png").convert("RGB")
NEN = goc.getpixel((5, 5))
ban_than = goc.crop((1010, 180, 1250, 430))
ImageDraw.Draw(ban_than).rectangle((225, 0, 239, 249), fill=NEN)  # mép vai dính cờ lê
o = ban_than.resize((461, 480), Image.LANCZOS)
to = Image.new("RGB", (1536, 1024), NEN)
for x, y in ((25, 16), (537, 16), (1049, 16), (281, 528), (793, 528)):
    to.paste(o, (x, y))
to.save("khung/bieu-cam-v4.png")
