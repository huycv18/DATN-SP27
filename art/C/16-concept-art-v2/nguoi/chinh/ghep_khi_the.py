"""so-maro-khi-the.png. python -X utf8 -I ghep_khi_the.py"""
import sys
from pathlib import Path

from PIL import Image

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
import khung_wardens as kw  # noqa: E402
from ghep_cuoi import tach_sat  # noqa: E402

g = kw.nap()
gx, v2, hang, NGUOI = g["gx"], g["v2"], g["hang"], g["NGUOI"]
MAU = (70, 150, 40)
BA = [("maro-do-moi-a-1", 2.0, "Mới A cũ, 2,00 u"), ("maro-lm-nhe-2", 1.8, "1. Nhẹ, 1,80 u"), ("maro-lm-manh-2", 1.8, "2. Mạnh, 1,80 u")]
ds = [(tach_sat(Image.open(O / "gen" / f"{f}.png")), "", u) for f, u, _ in BA]
ds += [(tach_sat(Image.open(O / "gen/daskel-v6-1.png")), "", 2.0), NGUOI["Việt"][0]]
nhan = [n for *_, n in BA] + ["Daskel, 2,00 u", "Việt, " + NGUOI["Việt"][1]]
CAO, DAY = 265, 700
to, d = v2.to_moi("MARO lộ mặt, giảm khí thế", "Bỏ khuy, vai xuôi, lục chỉ ở cổ và huy hiệu, tà không loang trắng", MAU)
dinh = DAY - 2 * CAO
for x0 in range(40, 1880, 24):
    d.line((x0, dinh, x0 + 12, dinh), fill=(140, 142, 156), width=2)
d.text((40, dinh - 22), "Đỉnh đầu Daskel, 2,00 u", font=gx.font(16, False), fill=gx.CHU)
for i, (n, (x, _)) in enumerate(zip(nhan, hang(to, CAO, 40, 1880, ds, DAY))):
    d.text((x, 710), n, font=gx.font(20), fill=MAU if i in (1, 2) else gx.CHU, anchor="ma")
d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
hang(to, 122, 40, 660, ds, 1040, True)
for x0, nen, ten in ((700, (92, 88, 122), "Nền tím trạm, 100 px một u"), (1300, (18, 20, 42), "Nền trời đêm, 100 px một u")):
    d.text((x0, 750), ten, font=gx.font(22), fill=gx.CHU)
    d.rectangle((x0, 794, x0 + 580, 1046), fill=nen)
    hang(to, 100, x0 + 10, x0 + 570, ds, 1038)
d.text((1880, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
to.save(O / "so-maro-khi-the.png")
