"""Tờ so hình cũ và mới của Việt, Niamh cho bên main duyệt, cùng tỉ lệ u. Chạy: python -X utf8 -I ghep_so_cu_moi.py"""
import sys
from pathlib import Path

from PIL import Image

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
import ghep_dang_chinh as g  # noqa: E402

v2 = g.v2
cu_viet, cu_niamh = v2.nguoi()[:2]
xoay = Image.open(O / "gen/viet-xoay2-1.png").convert("RGB")
truoc = v2.cat(xoay.crop((0, 0, xoay.width // 4 + 20, xoay.height)))
CAM, HONG = (242, 107, 29), (214, 45, 150)
DS = [  # nhãn, lời tả, hình, màu
    ("Việt cũ, 1,00 u", "Bản bên main đang dùng", cu_viet[0], 1.0, CAM),
    ("Việt mới, đứng chuẩn, 1,00 u", "Bỏ túi đùi và găng. Chưa chốt", truoc[0], 1.0, CAM),
    ("Việt mới, dáng thêm", "Vác thùng, gác chân. Đã chốt", *[g.moi("viet", "viet-vac-v6", .87)[i] for i in (0, 2)], CAM),
    ("Niamh cũ, 0,80 u", "Tóc đuôi ngựa", cu_niamh[0], .80, HONG),
    ("Niamh mới, 0,94 u", "Tóc thả, hông ngực đầy hơn. Đã chốt", *[g.moi("niamh", "niamh-v10-1", .80 / .94)[i] for i in (0, 2)], HONG),
]
to, d = v2.to_moi("VIỆT VÀ NIAMH, CŨ VÀ MỚI", "Cùng tỉ lệ. Áo, màu và ký hiệu trên ngực giữ nguyên", g.gx.CHU)
d.rectangle((0, v2.DAT - 2, 1920, v2.DAT + 2), fill=g.gx.NEN)
CHAN, CAO = 900, 640
for i, (nhan, ta, c, u, mau) in enumerate(DS):
    x = (190, 560, 960, 1330, 1680)[i]
    v2.dat(to, c, u * CAO, x, CHAN)
    d.text((x, CHAN + 24), nhan, font=g.gx.font(22), fill=mau, anchor="ma")
    d.text((x, CHAN + 58), ta, font=g.gx.font(18), fill=g.gx.CHU, anchor="ma")
d.line((40, CHAN, 1880, CHAN), fill=(196, 198, 206))
d.text((1880, 1046), "Ảnh AI, concept, chờ bên main duyệt", font=g.gx.font(16), fill=g.gx.CHU, anchor="ra")
to.save(O / "so-cu-moi-viet-niamh.png")
