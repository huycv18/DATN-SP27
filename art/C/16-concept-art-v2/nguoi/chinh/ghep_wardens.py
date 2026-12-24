"""Hai tờ dáng 1920x1080: dang-daskel-v4.png và dang-maro-v3.png (cải trang cạnh lộ mặt). python -X utf8 -I ghep_wardens.py"""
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


def moi(f, u):
    """Trắng xương ở gấu áo gần màu nền: tách chặt để không đục lỗ."""
    return tach_sat(Image.open(O / "gen" / f"{f}.png")), "", u


TO = {
    "daskel-v4": ("DASKEL", "First Warden: tay vuốt chìa xuống như sắp bóp, giáp vai lưỡi dao, mặt nạ nhẵn", [("Daskel, 2,00 u", moi("daskel-v6-1", 2.0))]),
    "maro-v3": ("MARO", "Cải trang: khom, chìa hàng mời chào, lưng gù. Lộ mặt: buông mũ trùm cũ, soi mói",
             [("Maro cải trang, 1,70 u", moi("maro-mau-c-1", 1.7)), ("Maro lộ mặt, 2,00 u", moi("maro-lo-mat-toi-1", 2.0))]),
}
for file, (ten, ta, chinh) in TO.items():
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
    d.text((1880, 1056), "Ảnh AI, concept, " + ("chưa duyệt"), font=gx.font(16, False), fill=gx.CHU, anchor="ra")
    to.save(O / f"dang-{file}.png")
print("xong")
