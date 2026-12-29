"""Ghép tờ bốn góc có nhãn và thước. python -X utf8 to_goc.py <ảnh 2x2> <px mỗi u> <tên pha> <đích> [ảnh góc game]..."""
import sys
from PIL import Image, ImageDraw, ImageFont
anh, px, pha, dich, *them = sys.argv[1:]
F = lambda n, d=False: ImageFont.truetype("C:/Windows/Fonts/segoeui%s.ttf" % ("b" if d else ""), n)
a = Image.open(anh).convert("RGB"); W, H = a.size; o = Image.new("RGB", (W, H + 90 + (520 if them else 0)), "#E8E6E0"); o.paste(a, (0, 90)); d = ImageDraw.Draw(o); px = float(px) * W / 1536
d.text((24, 14), f"Scrapmaw, {pha}: bốn góc để dựng 3D", "#1B1F4A", F(34, True)); d.text((24, 56), "Ảnh AI tô theo khối thô của so-do. Nhìn thẳng, không phối cảnh. Bốn góc cùng tỉ lệ.", "#6A6780", F(20))
for i, t in enumerate(("Trước", "Nghiêng (từ phải màn)", "Sau", "Trên")):
    x, y = (i % 2) * W // 2 + 20, 90 + (i // 2) * H // 2 + 12; d.text((x, y), t, "#1B1F4A", F(24, True))
    x1, y1 = x + W // 2 - 60, y + H // 2 - 34; d.line([(x1 - px, y1), (x1, y1)], "#1B1F4A", 4); [d.line([(k, y1 - 7), (k, y1 + 7)], "#1B1F4A", 4) for k in (x1 - px, x1)]; d.text((x1 - px / 2, y1 - 8), "1 u", "#1B1F4A", F(20, True), anchor="mb")
x = 24
for p in them: h = Image.open(p).convert("RGB"); h.thumbnail((700, 490)); o.paste(h, (x, H + 105)); x += h.width + 24
o.save(dich)
