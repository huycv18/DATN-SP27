"""Dồn mọi lớp trong xuat/tau (chỗ hỏng, mảnh đã chữa, bốn tàu nghề) vào một tấm và một bảng (GD-183). Chạy hong.py và nghe.py trước.
python -B -X utf8 goi.py -> xuat/tau-hong.webp, xuat/tau-hong.json, tự ráp lại và so với hình gốc"""
import json, pathlib
import numpy as np
from PIL import Image
D = pathlib.Path(__file__).resolve().parent; T = json.loads((D / "xuat/tau/tau.json").read_text("utf8")); H = {f.stem: Image.open(f).convert("RGBA") for f in sorted((D / "xuat/tau").glob("*.webp"))}; W, LE = 1024, 2
o, x, y, cao = {}, 0, 0, 0
for k in sorted(H, key=lambda k: -(b := H[k].getchannel("A").point(lambda v: 255 if v > 3 else 0).getbbox())[3] + b[1]):
    b = H[k].getchannel("A").point(lambda v: 255 if v > 3 else 0).getbbox(); w, h = b[2] - b[0], b[3] - b[1]
    if x + w > W: x, y, cao = 0, y + cao + LE, 0
    o[k] = [x, y, w, h, b[0] - T["tauX"], b[1] - T["tauY"]]; x += w + LE; cao = max(cao, h)
t = Image.new("RGBA", (W, y + cao)); [t.paste(H[k].crop((dx + T["tauX"], dy + T["tauY"], dx + T["tauX"] + w, dy + T["tauY"] + h)), (a, b)) for k, (a, b, w, h, dx, dy) in o.items()]
t.save(D / "xuat/tau-hong.webp", quality=90, alpha_quality=100, method=6); (D / "xuat/tau-hong.json").write_text(json.dumps(dict(ghi_chu="GD-183. o: [x, y, rộng, cao trong tấm, dời x, dời y so với góc trên trái hình tàu PORT-TA01/TA02]. px của hình tàu. Tàu _doc: lật ngang. sau: lớp vẽ sau tàu.", file="tau-hong.webp", o=o, sau=[k for k in o if "-cap-" in k]), ensure_ascii=False) + "\n", "utf8", newline="\n")
r = Image.open(D / "xuat/tau-hong.webp").convert("RGBA")
for k, (a, b, w, h, dx, dy) in o.items():
    q = Image.new("RGBA", H[k].size); q.paste(r.crop((a, b, a + w, b + h)), (dx + T["tauX"], dy + T["tauY"])); p, g = (np.asarray(i.convert("RGBa"), "f4") for i in (q, H[k])); lech = np.abs(p - g).mean(); assert lech < 1.5, (k, lech)
print(len(o), "lớp,", t.size, (D / "xuat/tau-hong.webp").stat().st_size // 1024, "KB")
