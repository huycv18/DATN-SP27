"""Tờ dáng Niamh cúi: dáng cũ, dáng mới, Việt, Ingrid v6, Linh mức 2 đúng u, tô đen, cỡ thật.
Chạy: python -X utf8 -I ghep_cui.py  (ra chinh-dau/niamh-cui-v1-1.png, dang-niamh.png)
"""
import sys
from pathlib import Path

from PIL import Image

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
import ghep_dang_chinh as g  # noqa: E402

# thu đầu còn khoảng 1/10: (tâm x, tâm y, hệ số, bán kính giữ nguyên, bán kính hết ảnh hưởng)
g.DAU["niamh-cui-v1-1"] = (240, 280, .82, 130, 240)
g.DAU["niamh-cui-v3-1"] = (235, 275, .82, 130, 240)

viet, niamh, _, linh = g.nguoi_cu()
ingrid = g.v4.cat_dang(Image.open(g.NGUOI / "gen/v6-a.png").convert("RGB"), "A")
truoc = g.moi("niamh", "niamh-cui-v1-1", 1.0)
moi = g.moi("niamh", "niamh-cui-v3-1", 1.0)
gx, v2 = g.gx, g.v2
hong = (214, 48, 155)
to, d = v2.to_moi("NIAMH", "Cúi từ hông, tay ngoài vén tóc, tay trong chống đùi, mặt nhìn thẳng, tóc thả, đầu khoảng 1/10. Chưa duyệt", hong)
cot = [("Dáng cũ, 0,80 u", "Cũ", niamh, 150), ("Bản cúi trước", "Trước", truoc, 440), ("Dáng mới", "Mới", moi, 730), ("Việt, 1,00 u", "Việt", viet, 1100),
       ("Ingrid v6, 0,70 u", "Ingrid", ingrid, 1460), ("Linh mức 2, 0,85 u", "Linh", linh, 1770)]
for nhan, _, (c, so, u), x in cot:
    x0, y0, k = v2.dat(to, c, u * 560, x, 700)
    d.text((x, 710), nhan, font=gx.font(20), fill=hong if nhan == "Dáng mới" else gx.CHU, anchor="ma")
    if so:
        gx.so_buong(to, so[0], *[(x0 + px * k, y0 + py * k) for px, py in so[1]])
d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
d.text((1080, 750), "Cỡ thật trong game, 108 px một u", font=gx.font(22), fill=gx.CHU)
d.rectangle((1080, 790, 1700, 1046), fill=(92, 88, 122))
for n, (_, ten, (c, _, u), _) in enumerate(cot):
    x = (110, 260, 420, 590, 780, 940)[n]
    v2.dat(to, c, u * 235, x, 1030, True)
    d.text((x, 1036), ten, font=gx.font(15, False), fill=gx.XAM, anchor="ma")
    v2.dat(to, c, u * 108, (1130, 1220, 1310, 1420, 1520, 1630)[n], 1010)
d.text((1890, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
to.save(O / "dang-niamh.png")
