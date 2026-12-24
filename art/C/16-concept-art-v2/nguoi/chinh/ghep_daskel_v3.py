"""Hai tờ Daskel hướng A: bốn góc và năm biểu cảm (tên theo hồ sơ 2b.4). python -X utf8 -I ghep_daskel_v3.py"""
import sys
from pathlib import Path

from PIL import Image

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
import khung_wardens as kw  # noqa: E402

g = kw.nap()
gx, v2 = g["gx"], g["v2"]
MAU = (70, 150, 40)


def khung(chu):
    to = Image.new("RGB", (1920, 1080), gx.NEN)
    d = v2.ImageDraw.Draw(to)
    d.text((40, 28), "DASKEL", font=gx.font(46), fill=MAU)
    for i, t in enumerate(chu):
        d.text((40, 92 + 34 * i), t, font=gx.font(24), fill=gx.CHU)
    d.text((1890, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    return to, d


def cat_hinh(ten, cot):
    goc = Image.open(O / "gen" / f"{ten}-v3-1.png")
    return [kw.tach(goc.crop((a, 0, b, goc.height))) for a, b in zip(cot, cot[1:])]


# bốn góc
hinh = cat_hinh("goc-daskel", (0, 468, 935, 1265, 1774))
CAO, Y0 = 560, 180
k = CAO / max(h.height for h in hinh)
to, d = khung(("First Warden", "Cao 2,00 u"))
for t, y in (("Đỉnh vòng", Y0), ("Đường chân", Y0 + CAO)):
    d.line((150, y, 1890, y), fill=(196, 198, 206))
    d.text((40, y - 11), t, font=gx.font(15, False), fill=gx.XAM)
d.text((40, 800), "Tô đen", font=gx.font(24), fill=gx.CHU)
for h, x, t in zip(hinh, (420, 845, 1245, 1665), ("Trước", "3/4", "Nghiêng", "Sau")):
    c = h.resize((round(h.width * k), round(h.height * k)), Image.LANCZOS)
    to.paste(c, (x - c.width // 2, Y0 + CAO - c.height), c)
    d.text((x, Y0 + CAO + 8), t, font=gx.font(24), fill=MAU, anchor="ma")
    n = c.getchannel("A").resize((round(c.width * .38), round(c.height * .38)), Image.LANCZOS)
    to.paste(gx.CHU, (x - n.width // 2, 810 + round(CAO * .38) - n.height), n)
to.save(O / "turnaround-daskel-v3.png")

# biểu cảm
hinh = cat_hinh("cam-daskel", (0, 414, 857, 1337, 1751, 2172))
ten = ("Bình thản", "Khinh miệt nhẹ", "Cuồng tín, mặt nạ nứt", "Thương hại giả", "Giận lạnh")
k = min(1860 / (sum(h.width for h in hinh) + 40), 760 / max(h.height for h in hinh))
to, d = khung(("Biểu cảm",))
d.text((1890, 40), "Mặt nạ không đổi hình: cảm xúc ở độ nghiêng đầu, khe lục, vai, bàn tay", font=gx.font(20), fill=gx.CHU, anchor="ra")
rong = [round(h.width * k) for h in hinh]
khe = (1920 - sum(rong)) / 6
x = khe
for h, w, t in zip(hinh, rong, ten):
    c = h.resize((w, round(h.height * k)), Image.LANCZOS)
    to.paste(c, (round(x), 930 - c.height), c)
    d.text((round(x + w / 2), 945), t, font=gx.font(24), fill=MAU, anchor="ma")
    x += w + khe
to.save(O / "bieu-cam-daskel-v3.png")
print("cao nguồn", [h.height for h in hinh], "xong")
