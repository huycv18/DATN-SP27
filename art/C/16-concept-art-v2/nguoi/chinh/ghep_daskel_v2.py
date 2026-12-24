"""dang-daskel-v2.png: v1, hướng A, hướng B cạnh nhau cùng tỉ lệ, Việt đứng cạnh, kèm tô đen. python -X utf8 -I ghep_daskel_v2.py"""
import sys
from pathlib import Path

from PIL import Image

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
import khung_wardens as kw  # noqa: E402

g = kw.nap()
gx, v2, hang, NGUOI = g["gx"], g["v2"], g["hang"], g["NGUOI"]
MAU = (70, 150, 40)
BA = [("v1, 2,00 u", "daskel-v2"), ("A: ban ơn đáng sợ", "daskel-a-v2"), ("B: bao trùm", "daskel-b-v3")]
ds = [(kw.tach(Image.open(O / "gen" / f"{f}-1.png")), "", 2.0) for _, f in BA] + [NGUOI["Việt"][0]]
nhan = [n for n, _ in BA] + [f"Việt, {NGUOI['Việt'][1]}"]
to, d = v2.to_moi("DASKEL, đáng sợ hơn", "Lạnh và sạch: giáp xếp lớp như lưỡi dao, mặt trong áo choàng tối, vòng gai, khe lục", MAU)
for i, (n, (x, _)) in enumerate(zip(nhan, hang(to, 275, 40, 1880, ds, 700))):
    d.text((x, 710), n, font=gx.font(20), fill=MAU if i < 3 else gx.CHU, anchor="ma")
d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
d.text((1080, 750), "Cỡ thật trong game, 108 px một u", font=gx.font(22), fill=gx.CHU)
d.rectangle((1080, 790, 1880, 1046), fill=(92, 88, 122))
hang(to, 118, 40, 1040, ds, 1040, True)
hang(to, 108, 1120, 1840, ds, 1036)
d.text((1880, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
to.save(O / "dang-daskel-v2.png")
