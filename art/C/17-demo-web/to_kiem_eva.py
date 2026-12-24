"""ART-64 phần A: tờ kiểm hình trong Demo có đồ ngoài không gian. Cũ lấy từ git, mới đọc từ anh/. python -B -X utf8 to_kiem_eva.py"""
import io
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

D = Path(__file__).resolve().parent
GOC = D.parents[2]
ANH, CU = "projects/game-moi/greybox-web/anh/", "7b81098"
F = lambda n, b=False: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if b else "segoeui.ttf"), n)
MUC = (("tam-concept/nen/nen-mo-dau.webp", (640, 630, 1020, 890)), ("ui/tranh/toi-di-dem.webp", (20, 280, 480, 594)))


def mo(f, cu):
    n = io.BytesIO(subprocess.run(["git", "show", f"{CU}:{ANH}{f}"], capture_output=True, check=True, cwd=GOC).stdout) if cu else GOC / (ANH + f)
    return Image.open(n).convert("RGBA")


to = Image.new("RGBA", (1920, 1700), "#1B2050")
d = ImageDraw.Draw(to)
d.text((24, 10), "Đồ ngoài không gian trong Demo: trái cũ, phải mới", font=F(26, True), fill="#F3EFE6")
d.text((1896, 18), "Ảnh AI, concept, chỉ cho Demo web, chưa duyệt. Việt 1,0 u, Niamh 0,94 u", font=F(16), fill="#AAB6DC", anchor="ra")
y = 56
for f, o in MUC:
    for i in (0, 1):
        im, x = mo(f, not i), 24 + i * 944
        g = im.crop(o)
        g = g.resize((560, round(560 * g.height / g.width)), Image.LANCZOS)
        n = im.resize((360, round(360 * im.height / im.width)), Image.LANCZOS)
        to.paste(g, (x, y + 26))
        to.paste(n, (x + 568, y + 26))
        d.text((x, y), f"{Path(f).stem}, {'mới' if i else 'cũ'}", font=F(17, True), fill="#F3EFE6")
    y += g.height + 42
d.rounded_rectangle((24, y + 26, 1896, y + 720), 12, fill="#F3EFE6")
for i in (0, 1):
    x = 24 + i * 944
    d.text((x, y), f"dung-viet, dung-niamh, {'mới' if i else 'cũ'}", font=F(17, True), fill="#F3EFE6")
    for j, t in enumerate(("viet", "niamh")):
        to.alpha_composite(mo(f"ui/tranh/dung-{t}.webp", not i), (x + 160 + j * 340, y + 62))
    d.line((x + 130, y + 682, x + 740, y + 682), fill="#8C89AB", width=2)
to.crop((0, 0, 1920, y + 736)).convert("RGB").save(D / "to-kiem-do-ngoai-demo.png", optimize=True)
