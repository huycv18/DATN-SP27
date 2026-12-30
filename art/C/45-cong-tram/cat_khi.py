"""Đồ trong Cửa khí lúc ra vào (GD-208, Lead duyệt 2026-12-31). python -B -X utf8 cat_khi.py -> xuat/khi-*.webp, khi.json. 108 px bằng 1 u, neo theo điểm (0; 0) như lớp KH02.
Nắp trần là vành cửa thu nhỏ, lòng 0,88 u, treo cao 2,47 u ngay trên vạch tròn của sàn (3,9; 3,8), hai dầm nối vào đỉnh vách sau. sau, truoc: hai nửa vành, người bay lọt vào giữa. den: bóng sáng, cộng. cam: ánh cam phủ phòng, cộng."""
import json, pathlib
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter
D = pathlib.Path(__file__).resolve().parent; X = D / "xuat"; A = D.parents[2] / "projects/game-moi/greybox-web/anh"; J = json.loads((X / "tron.json").read_text("utf8")); K, TX, TY = .5, 7, -615; W, H, OX, OY = 760, 760, 380, 900      # khung vẽ, điểm (0; 0) nằm ở (OX; OY)
kq = {"pxPerU": 108, "san": [3.9, 3.8], "tran": [TX, TY], "canh": dict(file="tron-canh.webp", co=K), "lop": {}}
def lay(t): m = J["lop"][t]; i = Image.open(X / m["file"]).convert("RGBA"); w, h = round(i.width * K), round(i.height * K); q = Image.new("RGBA", (W, H)); q.paste(i.convert("RGBa").resize((w, h), Image.LANCZOS).convert("RGBA"), (round(OX + TX - m["anchor"][0] * K), round(OY + TY - m["anchor"][1] * K))); return q
def dam(dx):      # dầm hộp chạy theo trục x hay z, từ mép vành tới đỉnh vách
    s = 4; o = Image.new("RGBA", (W * s, H * s)); d = ImageDraw.Draw(o); P = lambda t, n, y: ((OX + TX + dx * t * 76.4 - dx * n * 76.4) * s, (OY + TY - t * 54 - n * 54 + y) * s); a, b, r, c = .95, 2.12, .11, 15
    d.polygon([P(a, -r, 0), P(b, -r, 0), P(b, r, 0), P(a, r, 0)], "#8F8592", "#1D1A3A", 6); d.polygon([P(a, -r, 0), P(b, -r, 0), P(b, -r, c), P(a, -r, c)], "#5F5670", "#1D1A3A", 6)
    for t in (1.45, 1.6): d.polygon([P(t, -r, 3), P(t + .09, -r, 3), P(t + .09, -r, c - 3), P(t, -r, c - 3)], "#D9762E")
    return o.resize((W, H), Image.LANCZOS)
def ghi(t, i, **them): b = i.getchannel("A").point(lambda p: 255 * (p > 2)).getbbox(); i.crop(b).save(X / f"khi-{t}.webp", quality=92, method=6); kq["lop"][t] = dict(file=f"khi-{t}.webp", anchor=[OX - b[0], OY - b[1]], co=[b[2] - b[0], b[3] - b[1]], **them)
sau = Image.new("RGBA", (W, H)); [sau.alpha_composite(q) for q in (dam(1), dam(-1), lay("vanh"))]; truoc = sau.copy(); m = np.asarray(sau).copy(); Y = OY + TY; tr = m.copy(); m[Y:, :, 3] = 0; tr[:Y, :, 3] = 0; ghi("sau", Image.fromarray(m)); ghi("truoc", Image.fromarray(tr))
f = lambda i: np.asarray(i).astype(float)
def cong(s): m = s.max(2); return Image.fromarray(np.dstack([np.where(m[..., None] > 0, s / np.maximum(m, 1)[..., None] * 255, 0), m]).clip(0, 255).astype("u1"))
s = sum(f(q)[..., :3] * f(q)[..., 3:] / 255 for q in (lay(f"den-{k + 1}") for k in range(7))); ghi("den", cong(s), cong=True)
B = json.loads((A / "canh/KH02-da-sua.json").read_text("utf8"))["images"]; n = next(v for k, v in B.items() if k.endswith("KH02 nền")); i = Image.open(A / n["file"]).convert("RGBA"); q = Image.new("RGBA", (W, H)); q.paste(i, (round(OX - n["anchor"][0]), round(OY - n["anchor"][1]))); a = f(q)
y, x = np.mgrid[:H, :W] + .5; lum = a[..., :3].mean(2) / 255; lum = .65 * lum + .35 * gaussian_filter(lum, 14); e = np.hypot((x - OX - TX) / 250, (y - OY + 415) / 215); g = np.exp(-e ** 2 * 1.1) * .95 + .3; ghi("cam", cong((np.array([255, 138, 36.]) * (lum * g * 1.5)[..., None] * a[..., 3:] / 255).clip(0, 255)), cong=True)
# Hơi xì: ba hình thay nhau, tia nhọn ở dưới, phụt thẳng lên. Cùng họ với khí của vòi hãm (49-bo-neo). Nở từ 0,4 tới 1 lần cỡ rồi tan
import sys; sys.path.insert(0, str(D.parent / "47-phim-mo-dau")); from lop import lay as tach
g = tach(Image.open(D.parent / "49-bo-neo/goc/voi.png"))
for n, b in enumerate(((60, 800, 484, 866), (550, 764, 956, 894), (1036, 750, 1486, 912)), 1):
    i = g.crop(b).rotate(90, expand=True); k = (.95 + .1 * n) * 108 / i.height; i = i.convert("RGBa").resize((round(i.width * k), round(i.height * k)), Image.LANCZOS).convert("RGBA"); a = f(i); y = np.arange(i.height)[:, None] / i.height; a[..., 3] = gaussian_filter(a[..., 3], 1.2) * np.clip(y * 3.2, 0, 1) * .85; u = Image.fromarray(a.clip(0, 255).astype("u1")); u.save(X / f"khi-hoi-{n}.webp", quality=92, method=6)
    dam_ = np.flatnonzero(a[-6:, :, 3].max(0) > 40); kq["lop"][f"hoi-{n}"] = dict(file=f"khi-hoi-{n}.webp", anchor=[round(float(dam_.mean()) if len(dam_) else i.width / 2, 1), i.height - 1], co=list(i.size))
(X / "khi.json").write_text(json.dumps(kq, ensure_ascii=False, indent=1), "utf8"); print(kq["lop"])
