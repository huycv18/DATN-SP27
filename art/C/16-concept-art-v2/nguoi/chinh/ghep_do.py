"""so-maro-do.png. python -X utf8 -I ghep_do.py"""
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
# bề ngang đầu / bề ngang ngực, đo tay trên ảnh 1024x1536 (px)
BA = [("Bản hiện tại", "maro-lo-mat-toi-1", 132, 156), ("1. Sửa: áo dài", "maro-do-sua-2", 94, 208),
      ("2. Mới A: áo cài chéo", "maro-do-moi-a-1", 94, 216), ("3. Mới B: giáp nhẹ", "maro-do-moi-b-1", 94, 204)]
ds = [(tach_sat(Image.open(O / "gen" / f"{f}.png")), "", 2.0) for _, f, *_ in BA]
ds += [(tach_sat(Image.open(O / "gen/daskel-v6-1.png")), "", 2.0), NGUOI["Việt"][0]]
nhan = [n for n, *_ in BA] + ["Daskel, 2,00 u", "Việt, " + NGUOI["Việt"][1]]
to, d = v2.to_moi("MARO lộ mặt, ba bộ đồ", "Đầu nhỏ lại, ngực và vai nở nhẹ. Cao 2,00 u", MAU)
for i, (n, (x, _)) in enumerate(zip(nhan, hang(to, 265, 40, 1880, ds, 700))):
    d.text((x, 708), n, font=gx.font(20), fill=MAU if 0 < i < 4 else gx.CHU, anchor="ma")
    if i < 4:
        dau, nguc = BA[i][2:]
        d.text((x, 734), f"đầu / ngực {dau / nguc:.2f}".replace(".", ","), font=gx.font(17, False), fill=gx.CHU, anchor="ma")
d.text((40, 760), "Tô đen", font=gx.font(22), fill=gx.CHU)
hang(to, 122, 40, 660, ds, 1040, True)
for x0, nen, ten in ((700, (92, 88, 122), "Nền tím trạm, 100 px một u"), (1300, (18, 20, 42), "Nền trời đêm, 100 px một u")):
    d.text((x0, 760), ten, font=gx.font(22), fill=gx.CHU)
    d.rectangle((x0, 794, x0 + 580, 1046), fill=nen)
    hang(to, 100, x0 + 10, x0 + 570, ds, 1038)
d.text((1880, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
to.save(O / "so-maro-do.png")
