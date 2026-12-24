"""Ba tờ Maro 1920x1080 theo bố cục tờ Ingrid: hai tờ bốn góc, một tờ biểu cảm. python -X utf8 -I ghep_maro_v3.py"""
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
    d.text((1890, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    return to, d


def xoay(ten, cat, chu, ra):
    goc = Image.open(O / "gen" / f"{ten}-1.png")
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
    """Hàng trên: cải trang mận chín (v3). Hàng dưới: lộ mặt giữ hình đã chốt (v2)."""
    tren = Image.open(O / "gen/maro-cam-v3-1.png")
    duoi = Image.open(O / "gen/bieu-cam-v2-1.png")
    hinh = [kw.tach(tren.crop((a, 0, b, tren.height))) for a, b in zip((0, 535, 1108, 1657), (535, 1108, 1657, 2172))]
    k = 420 / max(h.height for h in hinh)
    print("cao nguồn", [h.height for h in hinh])
    hinh = [h.resize((round(h.width * k), round(h.height * k)), Image.LANCZOS) for h in hinh]
    cot = (0, 445, 907, 1363, 1774)
    hinh += [kw.tach(duoi.crop((cot[c], 450, cot[c + 1], 887))) for c in range(4)]
    to, d = khung(("Biểu cảm",))
    ten = ("Vồn vã", "Hào phóng", "Dò hỏi", "Thoáng lạnh khi bị quay lưng", "Phẳng lặng", "Soi mói", "Khinh", "Ra lệnh")
    for i, (h, t) in enumerate(zip(hinh, ten)):
        hang, c = divmod(i, 4)
        x, y = 255 + 470 * c, (132, 585)[hang]
        to.paste(h, (x - h.width // 2, y + 420 - h.height), h)
        d.text((x, y + 428), t, font=gx.font(24), fill=MAU, anchor="ma")
    d.text((1890, 40), "Hàng trên: cải trang. Hàng dưới: lộ mặt", font=gx.font(20), fill=gx.CHU, anchor="ra")
    to.save(O / "bieu-cam-maro-v3.png")


xoay("maro-goc-v3", (0, 588, 1059, 1576, 2172), ("Cải trang, thương nhân rong", "Cao 1,70 u, lưng gù"), "turnaround-maro-cai-trang-v3.png")
bieu_cam()
print("xong")
