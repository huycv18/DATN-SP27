"""Đèn dẫn về trạm, thay phao ENV-16 (GD-208, Lead duyệt 2026-12-31). python -B -X utf8 cat_den.py -> xuat/den-*.webp, den.json. 216 px bằng 1 u.
chim: đèn chìm trong sàn, rộng 0,95 u. kep: đèn kẹp cáp, thân rộng 0,62 u, bỏ hai mẩu cáp vì cáp vẽ bằng code, xoay cho khớp hướng cáp chạy dọc trục z."""
import json, math, pathlib, sys
import numpy as np
from PIL import Image
D = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "47-phim-mo-dau")); from lop import vat
V = vat(Image.open(D / "goc/den-dan.png")); assert len(V) == 4; kq = {"pxPerU": 216, "lop": {}}; NGHIENG = math.degrees(math.atan2(54, 76.3675))
def ghi(ten, i, w, neo):
    k = w * 216 / i.width; i = i.convert("RGBa").resize((round(i.width * k), round(i.height * k)), Image.LANCZOS).convert("RGBA"); i.save(D / f"xuat/den-{ten}.webp", quality=92, method=6); kq["lop"][ten] = dict(file=f"den-{ten}.webp", co=list(i.size), anchor=[round(float(neo[0] * i.width), 1), round(float(neo[1] * i.height), 1)])
for t, i in (("chim-sang", V[0]), ("chim-tat", V[1])): ghi(t, i, .95, (.5, .5))
for t, i in (("kep-sang", V[2]), ("kep-tat", V[3])):
    a = np.asarray(i).astype(float).copy(); h, w = a.shape[:2]; y, x = np.mgrid[:h, :w] + .5; g = math.atan2(h - 76, w - 76); u = (x - w / 2) * math.cos(g) + (y - h / 2) * math.sin(g)      # dọc cáp, 0 ở giữa kẹp
    a[..., 3] *= np.clip(113 - np.abs(u + 2), 0, 1); i = Image.fromarray(a.astype("u1")).convert("RGBa").rotate(math.degrees(g) - NGHIENG, Image.BICUBIC, expand=True).convert("RGBA"); c = np.array(i.size) / 2; b = i.getchannel("A").point(lambda p: 255 * (p > 8)).getbbox(); i = i.crop(b); ghi(t, i, .62, ((c[0] - b[0]) / i.width, (c[1] - b[1]) / i.height))
(D / "xuat/den.json").write_text(json.dumps(kq, ensure_ascii=False, indent=1), "utf8"); print(kq)
