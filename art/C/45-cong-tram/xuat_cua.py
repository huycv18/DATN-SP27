"""Xuất hình tạm của cửa tròn và đèn dẫn (GD-208) từ hình phác, vào greybox-web/anh/cua. Art thay hình kỹ: đè đúng tên tệp, đổi pxPerU, anchorUp ở anh/khai-bao-cua.json.
python -B -X utf8 xuat_cua.py"""
import sys, json, pathlib
import numpy as np
from PIL import Image, ImageDraw
D = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(D.parent / "47-phim-mo-dau"))
from lop import vat
WEB = D.parents[2] / "projects/game-moi/greybox-web/anh"; (WEB / "cua").mkdir(exist_ok=True)
CX, CY, RX, RY, U = 803, 566, 202, 143, 116      # tâm, bán trục lòng giếng trên goc/tron-mo.png, px một u
G = Image.open(D / "goc/tron-mo.png").convert("RGBA"); images = {}
def mat(*e):
    s = 4; m = Image.new("L", (G.width * s, G.height * s))
    d = ImageDraw.Draw(m)
    for (rx, ry), v in e: d.ellipse(((CX - rx) * s, (CY - ry) * s, (CX + rx) * s, (CY + ry) * s), fill=v)
    return np.asarray(m.resize(G.size, Image.LANCZOS))
def luu(ten, a, hop, px, anchor):
    i = Image.fromarray(a.clip(0, 255).astype("uint8"), "RGBA").crop(hop); i.save(WEB / f"cua/{ten}.webp", quality=90, method=6)
    images[ten] = {"type": "sprite", "file": f"cua/{ten}.webp", "pxPerU": px, "anchorUp": anchor, "nguon": "hình tạm, art/C/45-cong-tram/xuat_cua.py"}
A = np.asarray(G).astype(float); y, x = np.mgrid[:G.height, :G.width]
den = (np.abs(np.hypot((x - CX) / 217, (y - CY) / 160) - .985) < .1) & (((A[..., 0] > 180) & (A[..., 2] < 150)) | ((A[..., 0] > 230) & (A[..., 1] > 200)))
a = A.copy(); a[..., 3] = mat(((RX, RY), 255)); luu("cua-long", a, (CX - RX, CY - RY, CX + RX, CY + RY), U, RY)
hop = (CX - 262, CY - 190, CX + 262, CY + 194)
a = A.copy(); a[..., 3] = mat(((262, 190), 255), ((RX - 2, RY - 2), 0)); a[den, :3] *= .45; luu("cua-vanh", a, hop, U, hop[3] - CY)
a = A.copy(); a[..., 3] = np.where(den, 255, 0); luu("cua-den", a, hop, U, hop[3] - CY)
HINH = vat(Image.open(D / "goc/den-dan.png"))      # bốn đèn, từ trái sang phải
for ten, i, rong in zip(("den-chim-sang", "den-chim-tat", "den-cap-sang", "den-cap-tat"), HINH, (.95, .95, 1.05, 1.05), strict=True):
    i = i.crop(i.getbbox()); w = round(rong * 160); i = i.resize((w, round(i.height * w / i.width)), Image.LANCZOS)
    i.save(WEB / f"cua/{ten}.webp", quality=90, method=6); images[ten] = {"type": "sprite", "file": f"cua/{ten}.webp", "pxPerU": 160, "anchorUp": round(i.height / 2), "nguon": "hình tạm, art/C/45-cong-tram/xuat_cua.py"}
# corridor:buoy: phao ở ngách cũng dùng đèn kẹp cáp, ENV-16 rời khỏi gói hình.
use = {"cua:long": ["cua-long"], "cua:vanh": ["cua-vanh"], "cua:den": ["cua-den"], "corridor:buoy": ["den-cap-sang"], **{f"den:{t}": [f"den-{t}"] for t in ("chim-sang", "chim-tat", "cap-sang", "cap-tat")}}
(WEB / "khai-bao-cua.json").write_text(json.dumps({"images": images, "use": use}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print({k: Image.open(WEB / v["file"]).size for k, v in images.items()})
