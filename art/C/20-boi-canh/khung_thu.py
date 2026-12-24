"""Dựng ba khung thử của một vùng, thêm màu phụ của VG2, VG4, VG7 mà chung.py chưa khai. python -B -X utf8 khung_thu.py VG2 <thư mục ra>"""
import json, sys
import chung
import dat_vung as V
from pathlib import Path
from PIL import Image

for k, v in {"VG2": ("#8A4A45", .15), "VG4": ("#4A6A8F", .15), "VG7": ("#6E8FB0", .15)}.items():
    chung.VUNG.setdefault(k, v)
ma, ra = sys.argv[1], Path(sys.argv[2])
to = Image.new("RGB", (1440, 1230))
for i, (cx, cz, nx, nz) in enumerate(json.loads(V.BANGD.read_text("utf8"))[ma]["khung"]):
    im = V.khung(ma, cx, cz, nx, nz, f"{ma.lower()}-k{i + 1}").convert("RGB")
    im.save(ra / f"{ma.lower()}-k{i + 1}.png")
    to.paste(im.resize((715, 402), Image.LANCZOS), ((i % 2) * 722, i // 2 * 410))
to.save(ra / f"{ma.lower()}k.png")
