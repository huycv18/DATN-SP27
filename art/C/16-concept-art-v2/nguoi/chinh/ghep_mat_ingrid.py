"""Đặt mặt đã duyệt (ingrid-xoay-e) lên bản sửa kính và đai: máy vẽ làm mặt trẻ ra. Chạy trong chinh/:
python -X utf8 ghep_mat_ingrid.py  (ra gen/xoay-ingrid-b.png)
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

cu = Image.open("../gen/ingrid-xoay-e.png").convert("RGB")
moi = Image.open("gen/xoay-ingrid-a-1.png").convert("RGB")
assert cu.size == moi.size
A, B = np.asarray(cu, float), np.asarray(moi, float)
# vùng mắt tới cằm trên bản đã duyệt: trước, 3/4, nghiêng (không chạm kính)
MAT = [(197, 147, 252, 207), (657, 146, 715, 207), (1112, 147, 1158, 207)]
for x0, y0, x1, y1 in MAT:
    o = A[y0:y1, x0:x1]
    lech = {(dx, dy): np.abs(B[y0 + dy:y1 + dy, x0 + dx:x1 + dx] - o).mean() for dx in range(-14, 15) for dy in range(-14, 15)}
    dx, dy = min(lech, key=lech.get)
    print("lệch", dx, dy, "sai khác", round(lech[dx, dy], 1))
    assert abs(dx) < 14 and abs(dy) < 14, "không khớp được mặt"
    m = Image.new("L", (x1 - x0, y1 - y0))
    ImageDraw.Draw(m).ellipse((3, 3, x1 - x0 - 3, y1 - y0 - 3), fill=255)
    moi.paste(cu.crop((x0, y0, x1, y1)), (x0 + dx, y0 + dy), m.filter(ImageFilter.GaussianBlur(2.5)))
# Góc sau: lượt sửa đảo bên hai túi. Lật gương hai túi qua trục thân, cờ lê về phía phải tờ (hông phải cô ấy)
TRUC = 1534.5  # giữa cuộn đồ sau lưng
# bám sát đầu dụng cụ để không đè mép cánh tay
TRAI = [(208, 150), (290, 122), (390, 150), (400, 240), (448, 250), (448, 345), (494, 480), (458, 805), (420, 825), (150, 778), (112, 705), (128, 390), (150, 345), (215, 335), (208, 250)]
PHAI = [(1103, 200), (1125, 155), (1180, 120), (1250, 112), (1318, 134), (1374, 190), (1396, 252), (1386, 284), (1345, 284), (1322, 300), (1338, 345), (1402, 362), (1430, 395), (1448, 745), (1392, 802), (1130, 825), (1096, 785), (1063, 480), (1108, 350), (1108, 240)]
k, x0, y0, x1, y1 = 4, 1350, 390, 1453, 610  # toạ độ trên lấy từ ảnh phóng 4 lần, gốc (1340, 390)
m = Image.new("L", ((x1 - x0) * k, (y1 - y0) * k))
ve = ImageDraw.Draw(m)
for p in (TRAI, [(2 * (TRUC - 1340) * k - x, y) for x, y in PHAI]):
    ve.polygon([(x - (x0 - 1340) * k, y) for x, y in p], fill=255)
m = m.filter(ImageFilter.MaxFilter(17)).resize((x1 - x0, y1 - y0), Image.LANCZOS)  # nới 2 px để không sót nét cũ
ben_trai, ben_phai = (x0, y0, x1, y1), (round(2 * TRUC) - x1, y0, round(2 * TRUC) - x0, y1)
lat = Image.Transpose.FLIP_LEFT_RIGHT
trai, phai = moi.crop(ben_trai), moi.crop(ben_phai)
moi.paste(phai.transpose(lat), ben_trai[:2], m)
moi.paste(trai.transpose(lat), ben_phai[:2], m.transpose(lat))
moi.save("gen/xoay-ingrid-b.png")
