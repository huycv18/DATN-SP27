"""ART-82 vong 2: bon hang (hien tai, A, B, C). Chay: python -X utf8 -I ghep_mat_huong.py"""
from PIL import Image, ImageDraw, ImageFont
f = ImageFont.truetype("C:/Windows/Fonts/segoeuib.ttf", 34)
hang = [Image.open("gen/mat-huong-khung.png").convert("RGB").crop((0, 132, 1536, 636))]
hang += [Image.open(f"gen/mat-huong-{h}-1.png").convert("RGB") for h in "abc"]
hang = [g.resize((1600, round(g.height * 1600 / g.width)), Image.LANCZOS) for g in hang]
ten = ["Hiện tại (Việt, Niamh, Maro lộ mặt)", "Hướng A: nét mực tinh", "Hướng B: theo vẻ đẹp Niamh cũ", "Hướng C: khối mạnh"]
to = Image.new("RGB", (1620, sum(g.height + 60 for g in hang) + 30), (230, 230, 230))
d = ImageDraw.Draw(to)
y = 0
for t, g in zip(ten, hang):
    d.text((10, y + 8), t, font=f, fill=(40, 39, 61))
    to.paste(g, (10, y + 55))
    y += g.height + 60
d.text((1610, y + 5), "Ảnh AI, concept", font=ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 16), fill=(110, 112, 125), anchor="ra")
to.save("mat-ba-huong.png")
