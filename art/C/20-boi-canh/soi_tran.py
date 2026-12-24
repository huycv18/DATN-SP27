"""Đứng ở một điểm, hình của vùng nào đang lọt vào khung. python -B -X utf8 soi_tran.py <x> <z> ..."""
import sys, collections
from dat_vung import *
A = GOC / "projects/game-moi/greybox-web/anh"; b = json.loads((A / "bang-anh.json").read_text("utf8"))["images"]; so = [float(v) for v in sys.argv[1:]]
for x, z in zip(so[::2], so[1::2]):
    c = np.array(man(x, z)); r = collections.Counter()
    for k, v in b.items():
        if v.get("lop") not in TROI or "tam" not in v: continue
        w, h = Image.open(A / v["file"]).size; s = v["pxPerU"]; t = np.array(man(*v["tam"])); q = np.array(man(*v["at"])) + (np.array((w, h)) / 2 - v["anchor"]) / s; d = (q - t) - TROI[v["lop"]] * (c - t)
        if abs(d[0]) < 10.1 + w / s / 2 - 1 and abs(d[1]) < 5.7 + h / s / 2 - 1: r[(v["room"], v["lop"], v["file"].split("/")[-1].rsplit("-", 1)[0])] += 1
    print((x, z), *[f"\n   {' '.join(k)} x{n}" for k, n in sorted(r.items())])
