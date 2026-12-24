"""ART-61 nhóm 3: tờ kiểm các tranh có Việt và Niamh, cũ lấy từ git a74034c, mới đọc từ anh/. python -B -X utf8 to_kiem_nguoi.py"""
import io
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

D = Path(__file__).resolve().parent
GOC = D.parents[2]
ANH, CU = "projects/game-moi/greybox-web/anh/", "a74034c"
F = lambda n, b=False: ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if b else "segoeui.ttf"), n)
NEN = "#1B2050"
# file, vùng phóng gần
MUC = (("tam-concept/nen/nen-ket-chuong.webp", (720, 680, 1160, 980)), ("tam-concept/nen/nen-mo-dau.webp", (640, 590, 1260, 892)), ("ui/tranh/toi-di-dem.webp", (30, 270, 500, 590)))


def mo(f, cu):
    n = io.BytesIO(subprocess.run(["git", "show", f"{CU}:{ANH}{f}"], capture_output=True, check=True, cwd=GOC).stdout) if cu else GOC / (ANH + f)
    return Image.open(n).convert("RGBA")


to = Image.new("RGBA", (1920, 2200), NEN)
d = ImageDraw.Draw(to)
d.text((24, 10), "Tranh có Việt và Niamh: trái cũ, phải mới", font=F(26, True), fill="#F3EFE6")
d.text((1896, 18), "Ảnh AI, concept, chỉ cho Demo web, chưa duyệt. Việt 1,0 u, Niamh 0,80 u thành 0,94 u", font=F(16), fill="#AAB6DC", anchor="ra")
y = 56
for f, o in MUC:
    for i in (0, 1):
        im, x = mo(f, not i), 24 + i * 944
        gan = im.crop(o)
        gan = gan.resize((600, round(600 * gan.height / gan.width)), Image.LANCZOS)
        nho = im.resize((320, round(320 * im.height / im.width)), Image.LANCZOS)
        to.paste(gan, (x, y + 26))
        to.paste(nho, (x + 608, y + 26))
        d.text((x, y), f"{Path(f).stem}, {'mới' if i else 'cũ'}", font=F(17, True), fill="#F3EFE6")
    y += gan.height + 44
d.rounded_rectangle((24, y + 26, 1896, y + 26 + 690), 12, fill="#F3EFE6")
for i in (0, 1):
    x = 24 + i * 944
    d.text((x, y), f"dung-viet, dung-niamh, {'mới' if i else 'cũ'}. Khung 620 px, cùng đường chân", font=F(17, True), fill="#F3EFE6")
    for j, t in enumerate(("viet", "niamh")):
        im = mo(f"ui/tranh/dung-{t}.webp", not i)
        to.alpha_composite(im, (x + 160 + j * 340, y + 60))
to = to.crop((0, 0, 1920, y + 736))
to.convert("RGB").save(D / "to-kiem-tranh-nguoi.png", optimize=True)
