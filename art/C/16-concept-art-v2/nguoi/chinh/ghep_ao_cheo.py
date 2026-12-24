"""so-daskel-ao-cheo.png. python -X utf8 -I ghep_ao_cheo.py"""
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
BA = [("daskel-trong-c-1", 2.0, "C: áo chéo cấp cao"), ("daskel-trong-d-1", 2.0, "D: C thêm giáp lưỡi dao"),
      ("maro-lm-nhe-3", 1.8, "Maro nhẹ, 1,80 u"), ("daskel-trong-b-1", 2.0, "B cũ: giáp lễ")]
ds = [(tach_sat(Image.open(O / "gen" / f"{f}.png")), "", u) for f, u, _ in BA] + [NGUOI["Việt"][0]]
nhan = [n for *_, n in BA] + ["Việt, " + NGUOI["Việt"][1]]
to, d = v2.to_moi("DASKEL, áo cài chéo cấp cao nhất", "Cùng kiểu áo Maro, hơn ở viền lục chạy suốt, cổ hai lớp, đai tấm, tà bốn mũi", MAU)
for i, (n, (x, _)) in enumerate(zip(nhan, hang(to, 262, 20, 1500, ds, 700))):
    d.text((x, 710), n, font=gx.font(19), fill=MAU if i < 2 else gx.CHU, anchor="ma")
# ô cổ tới gối
for i, (f, ten) in enumerate((("daskel-trong-c-1", "C: cổ tới gối"), ("daskel-trong-d-1", "D: cổ tới gối"))):
    o = Image.open(O / "gen" / f"{f}.png").convert("RGB").resize((1024, 1536)).crop((290, 160, 730, 1110))
    o = o.resize((200, 432), Image.LANCZOS)
    x = 1500 + 208 * i
    to.paste(o, (x, 250))
    d.text((x + 100, 690), ten, font=gx.font(19), fill=MAU, anchor="ma")
d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
hang(to, 122, 40, 660, ds, 1040, True)
for x0, nen, ten in ((700, (92, 88, 122), "Nền tím trạm, 100 px một u"), (1300, (18, 20, 42), "Nền trời đêm, 100 px một u")):
    d.text((x0, 750), ten, font=gx.font(22), fill=gx.CHU)
    d.rectangle((x0, 794, x0 + 580, 1046), fill=nen)
    hang(to, 100, x0 + 10, x0 + 570, ds, 1038)
d.text((1880, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
to.save(O / "so-daskel-ao-cheo.png")
