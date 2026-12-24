"""Ingrid bản 2: đặt mặt đã duyệt (thu nhỏ) lên đầu mới, vì máy vẽ cho cô cười. Chạy trong chinh/:
python -X utf8 ghep_mat_v2.py  (ra gen/v2-ingrid-b.png)
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

cu = Image.open("../gen/ingrid-xoay-e.png").convert("RGB")
moi = Image.open("gen/v2-ingrid-a-1.png").convert("RGB")
B = np.asarray(moi.convert("L"), float)
mat = cu.crop((197, 147, 253, 208))  # mắt tới cằm trên bản đã duyệt, góc trước
tot = None
for k in np.arange(1.0, 2.01, .04):
    m = mat.resize((round(mat.width * k), round(mat.height * k)), Image.LANCZOS)
    a = np.asarray(m.convert("L"), float)
    a = a - a.mean()
    h, w = a.shape
    for y in range(150, 250 - h // 2):
        for x in range(450, 575 - w):
            b = B[y:y + h, x:x + w]
            b = b - b.mean()
            c = (a * b).sum() / np.sqrt((a * a).sum() * (b * b).sum())
            if tot is None or c > tot[0]:
                tot = (c, k, x, y, m)
c, k, x, y, m = tot
print("khớp", round(c, 2), "phóng", round(k, 2), "tại", x, y, m.size)
assert c > .6, "không khớp được mặt"
ve = Image.new("L", m.size)
ImageDraw.Draw(ve).ellipse((4, 4, m.width - 4, m.height - 4), fill=255)
moi.paste(m, (x, y), ve.filter(ImageFilter.GaussianBlur(3)))
# Đầu ra khỏi máy vẽ cỡ 1/10, bảng quy tắc cần khoảng 1/12: thu đầu còn 0,85 quanh chân cổ
NEN = tuple(int(v) for v in np.median(np.asarray(moi)[:30].reshape(-1, 3), 0))
X0, Y0, X1, Y1, TAM, T = 440, 66, 588, 262, 512, .85
dau = moi.crop((X0, Y0, X1, Y1))
la_dau = Image.fromarray(((np.abs(np.asarray(dau, int) - NEN).max(2) > 14) * 255).astype("uint8"))
ve = ImageDraw.Draw(moi)
ve.rectangle((446, Y0, 570, 236), fill=NEN)
# lọn tóc cũ thòng xuống hai bên cổ, xóa tới ngay trên mép cờ lê
ve.rectangle((442, 236, 483, 259), fill=NEN)
ve.rectangle((543, 236, 570, 253), fill=NEN)
ve.line([(440, 262), (486, 258)], fill=(40, 40, 76), width=3)  # nối lại mép trên cờ lê
co = (round((X1 - X0) * T), round((Y1 - Y0) * T))
moi.paste(dau.resize(co, Image.LANCZOS), (round(TAM - (TAM - X0) * T), Y1 - co[1]), la_dau.resize(co, Image.LANCZOS))
moi.save("gen/v2-ingrid-b.png")
