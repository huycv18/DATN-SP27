"""Bốn tờ bộ chốt: Daskel bản C, Maro áo mới. python -X utf8 -I ghep_chot.py"""
import sys
from pathlib import Path

from PIL import Image

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
import ghep_cuoi as c  # noqa: E402

kw, gx, v2, MAU, thu, tach_sat = c.kw, c.gx, c.v2, c.MAU, c.thu, c.tach_sat


def khung(ten, chu):
    to = Image.new("RGB", (1920, 1080), gx.NEN)
    d = v2.ImageDraw.Draw(to)
    d.text((40, 28), ten, font=gx.font(46), fill=MAU)
    for i, t in enumerate(chu):
        d.text((40, 92 + 34 * i), t, font=gx.font(24), fill=gx.CHU)
    d.text((1890, 1056), "Ảnh AI, concept", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    return to, d


c.khung = khung
c.xoay("DASKEL", "daskel-goc-v5-1", ("First Warden", "Cao 2,00 u"), (420, 845, 1245, 1665), "Đỉnh vòng", "turnaround-daskel-v5.png")
c.xoay("MARO", "maro-goc-lm-v4-1", ("Lộ mặt, gián điệp", "Cao 1,80 u"), (330, 735, 1095, 1455), "Đỉnh đầu", "turnaround-maro-lo-mat-v4.png")

hinh = c.cat_hinh("daskel-cam-v5-1", 5)
print("Daskel, cao nguồn", [h.height for h in hinh])
ten = ("Bình thản", "Khinh miệt nhẹ", "Cuồng tín, mặt nạ nứt", "Thương hại giả", "Giận lạnh")
k = min(1860 / (sum(h.width for h in hinh) + 40), 760 / max(h.height for h in hinh))
to, d = khung("DASKEL", ("Biểu cảm",))
d.text((1890, 40), "Mặt nạ không đổi hình: cảm xúc ở độ nghiêng đầu, vai, bàn tay", font=gx.font(20), fill=gx.CHU, anchor="ra")
nho = [thu(h, k) for h in hinh]
khe = (1920 - sum(h.width for h in nho)) / 6
x = khe
for h, t in zip(nho, ten):
    to.paste(h, (round(x), 930 - h.height), h)
    d.text((round(x + h.width / 2), 945), t, font=gx.font(24), fill=MAU, anchor="ma")
    x += h.width + khe
to.save(O / "bieu-cam-daskel-v5.png")

tren = Image.open(O / "gen/maro-cam-v3-1.png")
hinh = [kw.tach(tren.crop((a, 0, b, tren.height))) for a, b in zip((0, 535, 1108, 1657), (535, 1108, 1657, 2172))]
k = 420 / max(h.height for h in hinh)
tren_ = [thu(h, k) for h in hinh]
duoi = Image.open(O / "gen/maro-cam-lm-v5-1.png")
duoi_ = [tach_sat(duoi.crop((a, 0, b, duoi.height))) for a, b in zip((0, 541, 1083, 1624), (541, 1083, 1624, duoi.width))]
print("Maro lộ mặt, cao nguồn", [h.height for h in duoi_])
k = 398 / max(h.height for h in duoi_)
to, d = khung("MARO", ("Biểu cảm",))
ten = ("Vồn vã", "Hào phóng", "Dò hỏi", "Thoáng lạnh khi bị quay lưng", "Phẳng lặng", "Soi mói", "Khinh", "Ra lệnh")
for i, (h, t) in enumerate(zip(tren_ + [thu(h, k) for h in duoi_], ten)):
    hang, cot = divmod(i, 4)
    x, y = 255 + 470 * cot, (132, 585)[hang]
    to.paste(h, (x - h.width // 2, y + 420 - h.height), h)
    d.text((x, y + 428), t, font=gx.font(24), fill=MAU, anchor="ma")
d.text((1890, 40), "Hàng trên: cải trang. Hàng dưới: lộ mặt", font=gx.font(20), fill=gx.CHU, anchor="ra")
to.save(O / "bieu-cam-maro-v5.png")
print("xong")
