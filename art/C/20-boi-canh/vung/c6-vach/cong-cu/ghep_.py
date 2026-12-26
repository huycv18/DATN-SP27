"""Ghép lớp đã xuất của C6 và C7 thành khung 1920x1080 như game (không đèn tối), không cần Edge.
python ghep.py <thư mục canh> <ra.png> x,z [mo] [px mỗi u]"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
R = .7071067811865476
def khung(v):
    if "hop" not in v:
        im = v.get("im") or Image.open(GOC / v["file"]); v["hop"] = (-v["anchor"][0], -v["anchor"][1], -v["anchor"][0] + im.width, -v["anchor"][1] + im.height)
    return v["hop"]
def cham(a, b): a, b = khung(a), khung(b); return a[0] < b[2] and b[0] < a[2] and a[1] < b[3] and b[1] < a[3]
def truoc(a, b):      # hinh.mjs order(): 1 là a gần hơn
    A, B = [[(min(p[i] for p in q["foot"]), max(p[i] for p in q["foot"])) for i in (0, 1)] for q in (a, b)]
    for i in (0, 1):
        if B[i][0] >= A[i][1] - .02: return 1
        if A[i][0] >= B[i][1] - .02: return -1
    return 0
def xep(ds):      # hinh.mjs sortScene()
    ds = sorted(ds, key=lambda q: -sum(map(sum, q[1]["foot"])) / len(q[1]["foot"])); n = len(ds); sau = [[] for _ in ds]; cho = [0] * n; ra = []; xong = [False] * n
    for i in range(n):
        for j in range(i + 1, n):
            if not cham(ds[i][1], ds[j][1]): continue
            if truoc(ds[i][1], ds[j][1]) > 0: sau[j].append(i); cho[i] += 1
            else: sau[i].append(j); cho[j] += 1
    while len(ra) < n:
        k = next((i for i in range(n) if not xong[i] and not cho[i]), next(i for i in range(n) if not xong[i])); xong[k] = True; ra.append(ds[k])
        for j in sau[k]: cho[j] -= 1
    return ra
def ghep(goc, tam, mo, W=1920, H=1080, ppu=94.7368, phong=("C6", "C7"), o="C6", thay=None):
    global GOC; goc = Path(goc); GOC = goc.parent; s = ppu / 108; X = (tam[0] - tam[1]) * R * 108; Y = -(tam[0] + tam[1]) / 2 * 108; w, h = round(W / s), round(H / s); L, T = round(X - w / 2), round(Y - h / 2)
    to = Image.new("RGB", (w, h), (20, 14, 30)); lop = {"ngoai": [], "san": [], "L1": [], "sang": []}
    for m in phong:
        d = thay if thay and m == "C6" else json.loads((goc / f"{m}.json").read_text("utf8"))
        for t in d["use"][f"room:{m}"]:
            v = d["images"][t]
            if v.get("door") and mo: continue
            if v.get("show") == "own" and v["room"] != o: continue
            if v.get("show") == "unless-shared" and v.get("shared") == o: continue
            lop[v["lop"]].append((t, v))
    lop["L1"] = xep(lop["L1"])
    for k in ("ngoai", "san", "L1", "sang"):
        for t, v in lop[k]:
            x, y = round(-v["anchor"][0]) - L, round(-v["anchor"][1]) - T; im = v.get("im") or Image.open(goc.parent / v["file"]).convert("RGBA")
            if x > w or y > h or x + im.width < 0 or y + im.height < 0: continue
            if k != "sang": to.paste(im, (x, y), im); continue
            q = np.asarray(im, np.float32); a = np.asarray(to.crop((x, y, x + im.width, y + im.height)), np.float32); to.paste(Image.fromarray(np.uint8(np.clip(a + q[..., :3] * q[..., 3:] / 255, 0, 255))), (x, y))
    return to.resize((W, H), Image.LANCZOS)
if __name__ == "__main__":
    ghep(sys.argv[1], tuple(map(float, sys.argv[3].split(","))), "mo" in sys.argv, ppu=float(sys.argv[5]) if len(sys.argv) > 5 else 94.7368).save(sys.argv[2])
