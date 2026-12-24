"""Linh bản 2: thu đầu (kèm tai nghe) còn 0,86 và nghiêng 7 độ quanh cổ, cho đúng bảng tỉ lệ và dáng nghiêng đầu.
Chạy trong chinh/: python -X utf8 ghep_dau_linh.py  (ra gen/v2-linh-b.png)
"""
import numpy as np
from PIL import Image, ImageDraw

im = Image.open("gen/v2-linh-a-1.png").convert("RGB")
NEN = tuple(int(v) for v in np.median(np.asarray(im)[:30].reshape(-1, 3), 0))
T, DO, CHAN_CAM = .86, 7, 168  # DO dương: đỉnh đầu ngả sang phải người xem
for cx, cy in ((262, 176), (752, 176), (1242, 175)):  # chân cổ của ba dáng
    hop = (cx - 110, 30, cx + 90, cy)
    dau = im.crop(hop)
    a = (np.abs(np.asarray(dau, int) - NEN).max(2) > 14) * 255
    a[CHAN_CAM - hop[1]:, :cx - 16 - hop[0]] = 0  # dưới cằm chỉ lấy cổ, không lấy vai và dây
    a[CHAN_CAM - hop[1]:, cx + 16 - hop[0]:] = 0
    lop = Image.new("RGBA", im.size)
    lop.paste(dau, hop[:2])
    mat_na = Image.new("L", im.size)
    mat_na.paste(Image.fromarray(a.astype("uint8")), hop[:2])
    lop.putalpha(mat_na)
    lop = lop.rotate(-DO, Image.BICUBIC, center=(cx, cy))
    lop = lop.transform(im.size, Image.AFFINE, (1 / T, 0, cx - cx / T, 0, 1 / T, cy - cy / T), Image.BICUBIC)
    ImageDraw.Draw(im).rectangle((hop[0], hop[1], hop[2], CHAN_CAM), fill=NEN)
    # đuôi tóc cũ thòng dưới mép xóa, hai bên cổ (dáng 2 có dây tai nghe ở cx-55 nên chừa)
    trai = cx - (46 if cx == 752 else 68)
    ImageDraw.Draw(im).rectangle((trai, CHAN_CAM - 2, cx - 15, 180), fill=NEN)
    ImageDraw.Draw(im).rectangle((cx + 15, CHAN_CAM - 2, cx + 46, 178), fill=NEN)
    im.paste(lop, (0, 0), lop)
# vẽ lại cổ chỗ bị xóa và nối dây tai nghe của dáng 2 vào chụp tai (đã dời lên theo đầu)
NET, k = (44, 40, 76), 4
to = im.resize((im.width * k, im.height * k), Image.LANCZOS)
d = ImageDraw.Draw(to)
for trai, phai in ((244, 268), (737, 766), (1228, 1254)):
    da = im.getpixel(((trai + phai) // 2, 184))
    d.polygon([(x * k, y * k) for x, y in ((trai, 166), (phai, 166), (phai, 183), (trai, 183))], fill=da)
    for x in (trai, phai):
        d.line((x * k, 165 * k, x * k, 186 * k), fill=NET, width=2 * k)
d.rectangle((694 * k, 162 * k, 720 * k, 172 * k), fill=NEN)
for a0, b0 in (((701, 152), (691, 178)), ((706, 154), (697, 178))):
    d.line([(v[0] * k, v[1] * k) for v in (a0, b0)], fill=NET, width=round(1.6 * k))
moi = to.resize(im.size, Image.LANCZOS)
for hop in ((225, 155, 290, 190), (680, 145, 785, 190), (1205, 155, 1275, 190)):  # chỉ lấy vùng vừa sửa
    im.paste(moi.crop(hop), hop[:2])
im.save("gen/v2-linh-b.png")
