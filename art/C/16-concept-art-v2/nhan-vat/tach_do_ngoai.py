"""Cắt phần đồ ngoài không gian từ hai tờ bốn góc cũ. Đồ trong trạm đã có bản mới ở chinh/. python -X utf8 tach_do_ngoai.py"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
O = Path(__file__).parent
for ten in ("viet", "niamh"):
    g = Image.open(O / f"turnaround-{ten}.png").convert("RGB")
    to = Image.new("RGB", (1920, 580), g.getpixel((5, 5)))
    to.paste(g.crop((0, 0, 1920, 526)), (0, 0))
    to.paste(g.crop((330, 1028, 1920, 1080)), (330, 526))
    d = ImageDraw.Draw(to)
    d.rectangle((36, 274, 205, 344), fill=g.getpixel((5, 5)))
    d.text((40, 276), {"viet": "Cao 1,0 u", "niamh": "Cao 0,94 u"}[ten], font=ImageFont.truetype("segoeuib.ttf", 24), fill={"viet": "#F26B1D", "niamh": "#D6309B"}[ten])
    to.save(O / f"do-ngoai-{ten}.png")
