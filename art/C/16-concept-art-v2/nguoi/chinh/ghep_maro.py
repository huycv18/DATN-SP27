"""Ba tờ Maro 1920x1080 theo bố cục tờ Ingrid: hai tờ bốn góc, một tờ biểu cảm. python -X utf8 -I ghep_maro.py"""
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
TAM, GOC, CAO, Y0 = (330, 735, 1095, 1455), ("Trước", "3/4", "Nghiêng", "Sau"), 560, 180


def khung(chu):
    to = Image.new("RGB", (1920, 1080), gx.NEN)
    d = v2.ImageDraw.Draw(to)
    d.text((40, 28), "MARO", font=gx.font(46), fill=MAU)
    for i, t in enumerate(chu):
        d.text((40, 92 + 34 * i), t, font=gx.font(24), fill=gx.CHU)
    d.text((1890, 1056), "Ảnh AI, concept, duyệt 2026-12-24", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    return to, d


def xoay(ten, cat, chu, ra):
    goc = Image.open(O / "gen" / f"{ten}-v2-1.png")
    hinh = [kw.tach(goc.crop((a, 0, b, goc.height))) for a, b in zip(cat, cat[1:])]
    k = CAO / max(h.height for h in hinh)
    to, d = khung(chu)
    for t, y in (("Đỉnh đầu", Y0), ("Đường chân", Y0 + CAO)):
        d.line((150, y, 1890, y), fill=(196, 198, 206))
        d.text((40, y - 11), t, font=gx.font(15, False), fill=gx.XAM)
    d.text((40, 800), "Tô đen", font=gx.font(24), fill=gx.CHU)
    for h, x, goc_ten in zip(hinh, TAM, GOC):
        c = h.resize((round(h.width * k), round(h.height * k)), Image.LANCZOS)
        to.paste(c, (x - c.width // 2, Y0 + CAO - c.height), c)
        d.text((x, Y0 + CAO + 8), goc_ten, font=gx.font(24), fill=MAU, anchor="ma")
        n = c.getchannel("A").resize((round(c.width * .38), round(c.height * .38)), Image.LANCZOS)
        to.paste(gx.CHU, (x - n.width // 2, 810 + round(CAO * .38) - n.height), n)
    to.save(O / ra)


def bieu_cam():
    goc = Image.open(O / "gen/bieu-cam-v2-1.png")
    to, d = khung(("Biểu cảm",))
    ten = ("Vồn vã", "Hào phóng", "Dò hỏi", "Thoáng lạnh khi bị quay lưng", "Phẳng lặng", "Soi mói", "Khinh", "Ra lệnh")
    cot = (0, 445, 907, 1363, 1774)
    for i, t in enumerate(ten):
        hang, c = divmod(i, 4)
        h = kw.tach(goc.crop((cot[c], (0, 450)[hang], cot[c + 1], (450, 887)[hang])))
        x = 255 + 470 * c
        y = (132, 585)[hang]
        to.paste(h, (x - h.width // 2, y + 420 - h.height), h)
        d.text((x, y + 428), t, font=gx.font(24), fill=MAU, anchor="ma")
    d.text((1890, 40), "Hàng trên: cải trang. Hàng dưới: lộ mặt", font=gx.font(20), fill=gx.CHU, anchor="ra")
    to.save(O / "bieu-cam-maro-v2.png")


xoay("goc-cai-trang", (0, 412, 874, 1302, 1774), ("Cải trang, thương nhân rong", "Cao 1,70 u, khom"), "turnaround-maro-cai-trang-v2.png")
xoay("goc-lo-mat", (0, 490, 870, 1260, 1774), ("Lộ mặt, gián điệp", "Cao 2,00 u"), "turnaround-maro-lo-mat-v2.png")
bieu_cam()
print("xong")
