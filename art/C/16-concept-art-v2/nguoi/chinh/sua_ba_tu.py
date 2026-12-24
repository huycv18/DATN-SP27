"""Góc 3/4: đặt đầu vẽ lại (hai mắt thấy rõ) vào hình gen/v4-batu-a-1.png.
Chạy trong chinh/: python -X utf8 sua_ba_tu.py   (ra gen/v4-batu-c.png)
"""
from PIL import Image, ImageDraw, ImageFilter

HOP = (330, 180, 670, 520)  # ô đầu đã cắt đem vẽ lại
im = Image.open("gen/v4-batu-a-1.png").convert("RGB")
dau = Image.open("gen/v4-batu-dau-1.png").convert("RGB").resize((340, 340), Image.LANCZOS)
mn = Image.new("L", (340, 340), 0)
# đa giác quanh đầu và cổ (toạ độ trong ô), mép dừng ở nền hoặc ngay dưới cằm
ImageDraw.Draw(mn).polygon([(70, 70), (150, 10), (305, 10), (310, 150), (290, 240), (245, 275), (150, 285), (85, 250), (70, 180)], fill=255)
im.paste(dau, HOP[:2], mn.filter(ImageFilter.GaussianBlur(4)))
im.save("gen/v4-batu-c.png")
