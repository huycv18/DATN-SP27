"""Ghép sáu khối Station Cinder đúng chỗ đứng trên map để soi. python -B -X utf8 cinder_ghep.py <ra.png> [thư mục hình thay, 99 px mỗi u]"""
import json, sys
from pathlib import Path
from PIL import Image
A = Path(__file__).resolve().parents[3] / "projects/game-moi/greybox-web/anh"; K = 60; C = 2 ** -.5
kb = json.loads((A / "bang-anh.json").read_text("utf8"))["images"]
O = {"ENV-18_v2": (100, 68.75), "ENV-18_v1": (82, 70.5), "ENV-18_v3": (118, 71), "ENV-18_v5": (91.5, 64.2), "ENV-18_v6": (108.5, 64.2), "ENV-18_v4": (100, 60.5)}
W = Image.new("RGB", (2100, 1450), (52, 48, 84))
for t, (x, z) in sorted(O.items(), key=lambda v: -sum(v[1])):
    e = kb[t]; f = A / e["file"]; k = K / e["pxPerU"]; neo = e["anchorUp"] * k
    if len(sys.argv) > 2 and (g := Path(sys.argv[2]) / f"{t}.webp").exists(): f = g; k = K / 99
    im = Image.open(f).convert("RGBA"); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    X = 1050 + ((x - 100) - (z - 66)) * C * K; Y = 760 - ((x - 100) + (z - 66)) * .5 * K; W.paste(im, (round(X - im.width / 2), round(Y + neo - im.height)), im)
W.save(sys.argv[1])
