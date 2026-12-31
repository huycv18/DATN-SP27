"""Hình bơm Oxy cho GD-211, bản sơn lại theo phòng 12-31 (Lead duyệt 12-31). python -B -X utf8 cat_bom.py -> xuat/bom-tram.webp, bom-kinh.webp, bom.json. 216 px bằng 1 u, chân x 3,5 tới 5,4, z 2,1 tới 2,7."""
import json, pathlib, sys
import numpy as np
from PIL import Image
from scipy.ndimage import label
D = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "47-phim-mo-dau")); from lop import lay
g = Image.open(D / "goc/bom-tram-2.png").convert("RGB"); i = lay(g); a = np.asarray(i)[..., 3] > 128; y, x = np.nonzero(a); c = np.asarray(g).astype(int)
v, _ = label((np.abs(c - (33, 38, 69)).sum(2) < 26)); v = v == np.bincount(v[v > 0]).argmax(); ky, kx = np.nonzero(v)      # lòng kính là mảng xanh đen lớn nhất
rong = (1.9 + .6) * 216 / 2 ** .5; s = rong / (x.max() - x.min()); day = y.max(); trai = x.min(); hop = (x.min(), y.min(), x.max() + 1, y.max() + 1); P = lambda im: im.crop(hop).resize((round((hop[2] - hop[0]) * s), round((hop[3] - hop[1]) * s)), Image.LANCZOS)
trang = np.zeros(a.shape, bool); trang[ky.min():ky.max(), kx.min():kx.max()] = c[ky.min():ky.max(), kx.min():kx.max()].min(2) > 90; trang &= (np.arange(a.shape[0])[:, None] > ky.min() + 24) & (np.arange(a.shape[0])[:, None] < ky.max() - 24)
kinh = np.dstack([c, np.where(trang, np.clip((c.min(2) - 40) * 1.4, 0, 255), 0)]).astype("u1"); tram = P(i); tram = Image.merge("RGBA", [*(b.point(lambda v, t=t: min(255, round(v * t))) for b, t in zip(tram.split()[:3], (1.06, 1.02, 1.2))), tram.getchannel("A")]); tram.save(D / "xuat/bom-tram.webp", quality=92, method=6); P(Image.fromarray(kinh)).save(D / "xuat/bom-kinh.webp", quality=92, method=6)
goc = x[y == day].mean(); q = lambda vx, vy: [round((vx - hop[0]) * s, 1), round((vy - hop[1]) * s, 1)]; mep = lambda c0: ky[np.abs(kx - c0) < 3]; giua = (kx.min() + kx.max()) / 2      # cong: mép giữa so với mép bên
ra = dict(pxPerU=216, co=list(tram.size), neo=q(goc, day), neoSan=[3.5, 2.1], cot=dict(tam=q(giua, 0)[0], rx=round((kx.max() - kx.min()) / 2 * s, 1), ry=round((mep(giua).max() - mep(kx.min() + 6).max()) * s, 1), day=q(0, mep(kx.min() + 6).max())[1], tren=q(0, mep(kx.min() + 6).min())[1])); ra["cot"]["tren"] = round(ra["cot"]["tren"] + ra["cot"]["ry"], 1)      # đầy: mặt nước vừa chạm dưới vành cam
(D / "xuat/bom.json").write_text(json.dumps(ra, ensure_ascii=False), "utf8"); print(ra)
