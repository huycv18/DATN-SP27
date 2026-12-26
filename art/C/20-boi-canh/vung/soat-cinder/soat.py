"""Ghép khung 1920x1080 trong Cinder từ hình đang dùng của game, không cần Edge. Cùng luật hiện vách và xếp lớp với phong.mjs, hinh.mjs. Không có lớp tối và đèn chiếu.
python soat.py <thư mục ra> TEN:x,z[:cửa đóng, ví dụ D1D3] ..."""
import json, sys; from pathlib import Path; import numpy as np; from PIL import Image
D = Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "c6-vach/cong-cu")); import ghep_ as g
A = D.parents[4] / "projects/game-moi/greybox-web/anh"; R = 2 ** -.5; b = json.loads((A / "bang-anh.json").read_text("utf8")); IM, USE = b["images"], b["use"]; g.GOC = A
PHONG = {"C1": (-1, 8, 0, 12), "C2": (8, 40, 0, 12), "C3": (8, 25, 12, 25), "C5": (25, 40, 12, 25), "C6": (40, 56, 0, 12), "C7": (56, 65, 0, 25)}; SAU = {"D1": ["C5"], "D2": ["C6", "C7"], "D3": ["C7"]}
def ve(tam, dong=(), W=1920, H=1080, ppu=94.7368):
    o = next(k for k, (a, b_, c, d) in PHONG.items() if a <= tam[0] < b_ and c <= tam[1] < d); an = {p for d in dong for p in SAU[d]}; s = ppu / 108; w, h = round(W / s), round(H / s); L, T = round((tam[0] - tam[1]) * R * 108 - w / 2), round(-(tam[0] + tam[1]) * 54 - h / 2)
    lop = [IM[t] | {"ten": t} for p in PHONG for t in USE[f"room:{p}"]]; lop = [v for v in lop if v["room"] not in an and (not v.get("door") or v["door"] in dong) and (not v.get("show") or (v["room"] == o or v["shared"] in an if v["show"] == "own" else v["shared"] != o))]
    to = Image.new("RGB", (w, h), (10, 7, 18)); thu = [IM[t] | {"ten": t} for t in USE.get("canh:cinder", [])] + [v for v in lop if v["lop"] == "ngoai"] + [v for v in lop if v["lop"] == "san"] + [v for _, v in g.xep([(v["ten"], v) for v in lop if v["lop"] == "L1"])] + [v for v in lop if v["lop"] == "sang"]
    for v in thu:
        k = 108 / v["pxPerU"]; at = v.get("at", [0, 0]); x, y = round((at[0] - at[1]) * R * 108 - v["anchor"][0] * k) - L, round(-(at[0] + at[1]) * 54 - v["anchor"][1] * k) - T; im = Image.open(A / v["file"]); r, c = round(im.width * k), round(im.height * k)
        if x > w or y > h or x + r < 0 or y + c < 0: continue
        im = im.convert("RGBA"); im = im if k == 1 else im.resize((r, c), Image.LANCZOS)
        if v["lop"] != "sang": to.paste(im, (x, y), im); continue
        q = np.asarray(im, np.float32); n = np.asarray(to.crop((x, y, x + r, y + c)), np.float32); to.paste(Image.fromarray(np.uint8(np.clip(n + q[..., :3] * q[..., 3:] / 255, 0, 255))), (x, y))
    return to.resize((W, H), Image.LANCZOS)
if __name__ == "__main__":
    for t in sys.argv[2:]:
        ten, xz, *d = t.split(":"); ve(tuple(map(float, xz.split(","))), [d[0][i:i + 2] for i in range(0, len(d[0]), 2)] if d else ()).save(Path(sys.argv[1]) / f"{ten}.jpg", quality=88); print(ten)
