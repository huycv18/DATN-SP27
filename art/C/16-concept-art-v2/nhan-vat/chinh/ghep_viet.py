"""Tờ dáng Việt vác thùng: dáng cũ, dáng mới, Niamh dáng mới, Ingrid v6, Linh mức 2 đúng u (tính tới đỉnh đầu, không tính thùng).
Chạy: python -X utf8 -I ghep_viet.py  (ra chinh-dau/viet-vac-v1-1.png, dang-viet.png)
"""
import sys
from pathlib import Path

from PIL import Image

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
import ghep_dang_chinh as g  # noqa: E402

g.DAU["viet-vac-v1-1"] = (460, 292, .91, 85, 112)
g.DAU["niamh-cui-v3-1"] = (235, 275, .82, 130, 240)
NIAMH = "niamh-cui-v3-1"

viet, _, _, linh = g.nguoi_cu()
ingrid = g.v4.cat_dang(Image.open(g.NGUOI / "gen/v6-a.png").convert("RGB"), "A")
moi = g.moi("viet", "viet-vac-v1-1", .86)  # .86: cỡ thân so với hình chốt, đo qua huy hiệu và chiều cao tới đỉnh tóc
niamh = g.moi("niamh", NIAMH, 1.0)
gx, v2 = g.gx, g.v2
cam = (242, 107, 29)
to, d = v2.to_moi("VIỆT", "Vác thùng vai trái, chân phải gác thùng, tay phải chỉ vào mình. Chưa duyệt", cam)
cot = [("Dáng cũ, 1,00 u", "Cũ", viet, 200), ("Dáng mới", "Mới", moi, 640), ("Niamh mới, 0,80 u", "Niamh", niamh, 1060),
       ("Ingrid v6, 0,70 u", "Ingrid", ingrid, 1430), ("Linh mức 2, 0,85 u", "Linh", linh, 1750)]
for nhan, _, (c, so, u), x in cot:
    x0, y0, k = v2.dat(to, c, u * 510, x, 700)
    d.text((x, 710), nhan, font=gx.font(20), fill=cam if nhan == "Dáng mới" else gx.CHU, anchor="ma")
    if so:
        gx.so_buong(to, so[0], *[(x0 + px * k, y0 + py * k) for px, py in so[1]])
d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
d.text((1080, 750), "Cỡ thật trong game, 108 px một u", font=gx.font(22), fill=gx.CHU)
d.rectangle((1080, 790, 1700, 1046), fill=(92, 88, 122))
for n, (_, ten, (c, _, u), _) in enumerate(cot):
    x = (140, 370, 590, 770, 940)[n]
    v2.dat(to, c, u * 215, x, 1030, True)
    d.text((x, 1036), ten, font=gx.font(15, False), fill=gx.XAM, anchor="ma")
    v2.dat(to, c, u * 108, (1150, 1280, 1400, 1500, 1610)[n], 1010)
d.text((1890, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
to.save(O / "dang-viet.png")
