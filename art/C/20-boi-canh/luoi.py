"""Phóng khung phòng kèm lưới 50 px để khai đa giác. python -X utf8 luoi.py <ra.jpg> KH04:700:200:1300:780 ..."""
import sys; from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype("arial.ttf", 15); Z = 1.75; hs = []
for a in sys.argv[2:]:
    m, x0, y0, x1, y1 = a.split(":"); x0, y0, x1, y1 = map(int, (x0, y0, x1, y1)); i = Image.open(f"{m}-kin.png").convert("RGB").crop((x0, y0, x1, y1)); i = i.resize((round(i.width * Z), round(i.height * Z)), Image.LANCZOS); d = ImageDraw.Draw(i, "RGBA")
    for x in range(-(-x0 // 50) * 50, x1, 50): d.line(((x - x0) * Z, 0, (x - x0) * Z, i.height), fill=(120, 255, 120, 70)); d.text(((x - x0) * Z + 2, 1), str(x), fill=(255, 255, 90), font=F)
    for y in range(-(-y0 // 50) * 50, y1, 50): d.line((0, (y - y0) * Z, i.width, (y - y0) * Z), fill=(120, 255, 120, 70)); d.text((2, (y - y0) * Z + 1), str(y), fill=(255, 255, 90), font=F)
    hs.append(i)
o = Image.new("RGB", (sum(h.width for h in hs) + 8 * len(hs), max(h.height for h in hs))); x = 0
for h in hs: o.paste(h, (x, 0)); x += h.width + 8
o.save(sys.argv[1], quality=90); print(o.size)
