"""../../so-co-chung.png: mọi người và bốn quái cùng tỉ lệ. python -X utf8 -I ghep_co_chung.py

Cỡ quái: cạnh dài ở 108 px mỗi u lấy từ driftlife/dung.py và C/15 quai/dung.py (Driftmoth 58, Skitter Ray 112,
Sting Krill 56, Arc Eel 112 px). Người: chiều cao u ghi trên tờ đã chốt."""
import sys
from pathlib import Path

from PIL import Image

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
import khung_wardens as kw  # noqa: E402
from ghep_cuoi import tach_sat  # noqa: E402

g = kw.nap()
gx, v2, NGUOI = g["gx"], g["v2"], g["NGUOI"]
MAU = (70, 150, 40)
PX = 262  # px mỗi u trên tờ này
QUAI = [("driftmoth", "Driftmoth", 58, "sải cánh 0,5 u"), ("sting-krill", "Sting Krill", 56, "thân 0,4 u"),
        ("skitter-ray", "Skitter Ray", 112, "sải cánh 0,9 u"), ("arc-eel", "Arc Eel", 112, "thân 2 u, đang cuộn")]


def doc(f):
    return tach_sat(Image.open(O / "gen" / f"{f}.png"))


def theo_cao(im, u):
    return im.resize((round(im.width * u * PX / im.height), round(u * PX)), Image.LANCZOS)


nguoi = [(theo_cao(NGUOI[t][0][0], NGUOI[t][0][2]), f"{t}, {NGUOI[t][1]}") for t in ("Việt", "Niamh", "Ingrid", "Linh")]
nguoi += [(theo_cao(doc("daskel-chot-1"), 2.0), "Daskel, 2,00 u"), (theo_cao(doc("maro-mau-c-1"), 1.7), "Maro cải trang, 1,70 u"),
          (theo_cao(doc("maro-lm-nhe-4"), 1.8), "Maro lộ mặt, 1,80 u")]
quai = [(nguoi[0][0], "Việt làm mốc")]
for f, ten, canh, chu in QUAI:
    im = Image.open(O.parents[1] / "driftlife/chinh/v2" / f"{f}-thuong.png").convert("RGBA")
    k = canh / 108 * PX / max(im.size)
    quai.append((im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS), f"{ten}, {chu}"))

to, d = v2.to_moi("CỠ CHUNG", "Người và quái cùng một tỉ lệ, chung đường chân", MAU)
for ds, chan in ((nguoi, 700), (quai, 1020)):
    khe = (1840 - sum(im.width for im, _ in ds)) / len(ds)
    assert khe > 0, khe
    x = 40 + khe / 2
    d.line((40, chan, 1880, chan), fill=(196, 198, 206), width=2)
    for im, ten in ds:
        to.paste(im, (round(x), chan - im.height), im)
        d.text((round(x + im.width / 2), chan + 8), ten, font=gx.font(19), fill=gx.CHU, anchor="ma")
        x += im.width + khe
d.text((1880, 1056), "Ảnh AI, concept", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
to.save(O.parents[1] / "so-co-chung.png")
