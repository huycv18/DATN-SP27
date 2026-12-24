"""Nền ngà + nền trong + tờ so mẫu từ sáu hình gen. Dùng lại cách tách của psd/tach_canh.py. python -X utf8 -I gen/tach.py"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

O = Path(__file__).resolve().parents[1]
nguon = (O.parent / "psd/tach_canh.py").read_text(encoding="utf-8")
# lấy phần tính alpha, dừng trước bước chia ô theo tờ
ma = nguon[:nguon.index("    # chia ô theo tâm")] + "    return al, f\n"
g = {"__file__": str(O.parent / "psd/tach_canh.py")}
exec(compile(ma, "tach_canh", "exec"), g)

# lòng cổng vòm (toạ độ hình 1278 px): hành tinh và mây sáng gần bằng nền, phải giữ đặc
VOM = [(273, 1000), (273, 426), (383, 298), (554, 239), (639, 288), (767, 373), (895, 532), (933, 660), (920, 788), (863, 905), (800, 1000)]
# lòng thác trắng gần bằng nền
THAC = [(598, 450), (696, 450), (707, 723), (815, 860), (940, 870), (940, 945), (320, 945), (320, 870), (415, 860), (608, 723)]
TEN = sorted(p.name[:-6] for p in (O / "gen").glob("[1-6]-*-1.png"))
assert len(TEN) == 6, TEN
hang = []
for ten in TEN:
    goc = Image.open(O / "gen" / f"{ten}-1.png").convert("RGB")
    goc.save(O / f"{ten}.png")
    al, f = g["tach"](O / "gen" / f"{ten}-1.png", {"1": VOM, "6": THAC}.get(ten[0], [(0, 0), (1, 0), (1, 1)]))
    al[al < .03] = 0
    ra = Image.fromarray(np.dstack([f, al * 255]).round().astype("uint8"), "RGBA")
    ra = ra.resize(goc.size, Image.LANCZOS)
    ra.save(O / f"{ten}-trong.png")
    mau = Image.open(O / "mau" / f"{ten}.png").convert("RGB")
    o = Image.new("RGB", (2400, 800), (24, 22, 36))
    nen = Image.new("RGB", goc.size, (24, 22, 36))
    nen.paste(ra, (0, 0), ra)
    for i, a in enumerate((mau, goc, nen)):
        a.thumbnail((780, 780))
        o.paste(a, (i * 800 + (800 - a.width) // 2, (800 - a.height) // 2))
    hang.append(o)
to = Image.new("RGB", (2400, 800 * 6), (24, 22, 36))
for i, o in enumerate(hang):
    to.paste(o, (0, i * 800))
ImageDraw.Draw(to).text((10, 10), "mau | ban moi | tach nen", fill=(255, 255, 255))
to.save(O / "so-mau.png")
