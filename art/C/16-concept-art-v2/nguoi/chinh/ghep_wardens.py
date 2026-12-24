"""Hai tờ dáng 1920x1080: dang-daskel-v3.png (hướng A) và dang-maro-v2.png (cải trang cạnh lộ mặt). python -X utf8 -I ghep_wardens.py"""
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


def moi(ten, u, v="v1"):
    return kw.tach(Image.open(O / "gen" / f"{ten}-{v}-1.png")), "", u


TO = {
    "daskel-v3": ("DASKEL", "First Warden: tay vuốt chìa xuống như sắp bóp, giáp vai lưỡi dao, mặt nạ nhẵn", [("Daskel, 2,00 u", moi("daskel-a", 2.0, "v2"))]),
    "maro-v2": ("MARO", "Cải trang: khom, chìa hàng mời chào, lưng gù. Lộ mặt: buông mũ trùm cũ, soi mói",
             [("Maro cải trang, 1,70 u", moi("maro-mau", 1.7, "c")), ("Maro lộ mặt, 2,00 u", moi("maro-lo-mat", 2.0))]),
}
for file, (ten, ta, chinh) in TO.items():
    if file == "daskel":
        continue  # dang-daskel-v1.png giữ nguyên
    to, d = v2.to_moi(ten, ta, MAU)
    ds = [x for _, x in chinh] + [NGUOI[t][0] for t in NGUOI]
    nhan = [n for n, _ in chinh] + [f"{t}, {NGUOI[t][1]}" for t in NGUOI]
    cao = 275  # px một u: người cao nhất 2 u vừa khung trên
    for i, (n, (x, _)) in enumerate(zip(nhan, hang(to, cao, 40, 1880, ds, 700))):
        d.text((x, 710), n, font=gx.font(20), fill=MAU if i < len(chinh) else gx.CHU, anchor="ma")
    d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
    d.text((1080, 750), "Cỡ thật trong game, 108 px một u", font=gx.font(22), fill=gx.CHU)
    d.rectangle((1080, 790, 1880, 1046), fill=(92, 88, 122))
    hang(to, 125, 40, 1040, ds, 1040, True)
    hang(to, 108, 1120, 1840, ds, 1036)
    d.text((1880, 1056), "Ảnh AI, concept, " + ("chưa duyệt" if "maro" in file else "duyệt 2026-12-24"), font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    to.save(O / f"dang-{file}.png")
print("xong")
