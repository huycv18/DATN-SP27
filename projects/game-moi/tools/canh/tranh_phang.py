"""Đưa một tranh phẳng của Art thẳng vào game khi file cảnh PhotoCraft chưa tách lớp xong (GD-113). Xong lớp thì xóa anh/canh/<mã>.json và thư mục của nó.
    cd projects/game-moi && python -X utf8 tools/canh/tranh_phang.py BEN-TRANH ../../art/C/20-boi-canh/canh-ben/canh-kin.png 94.7368 4.02 35.98 LM-AIRLOCK,station-hull
Tham số: mã, tranh, px mỗi u trên màn, tọa độ map của tâm tranh, mã vật của game mà tranh đã vẽ thay."""
import hashlib, io, json, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd

ma, tranh, pxu, x, z, thay = sys.argv[1:7]; ra = Path("greybox-web/anh/canh"); MO = 420      # MO: px, dải mép tan dần vào nền trời
a = Image.open(tranh).convert("RGB"); w, h = a.size; Y, X = np.mgrid[0:h:4, 0:w:4].astype("float32")
mep = np.minimum.reduce([X, Y, w - X, h - Y]); r = np.random.default_rng(3)
nhieu = sum(nd.gaussian_filter(r.standard_normal(X.shape), s) * s for s in (40, 16, 7)); nhieu = nhieu / np.abs(nhieu).max()      # mép tan không đều, để không thấy khung chữ nhật
t = np.clip((mep + nhieu * MO * .45) / MO, 0, 1) * np.clip(mep / 60, 0, 1); al = Image.fromarray((t * t * (3 - 2 * t) * 255).astype("uint8")).resize((w, h), Image.BICUBIC)
a.putalpha(al); b = io.BytesIO(); a.save(b, "WEBP", quality=80, method=5); b = b.getvalue(); ten = hashlib.sha256(b).hexdigest()[:12] + ".webp"
(ra / ma).mkdir(parents=True, exist_ok=True); [p.unlink() for p in (ra / ma).glob("*.webp")]; (ra / ma / ten).write_bytes(b)
e = {"type": "room", "file": f"canh/{ma}/{ten}", "pxPerU": float(pxu), "at": [float(x), float(z)], "anchor": [w / 2, h / 2], "room": ma, "lop": "san", "thay": thay.split(",")}
(ra / f"{ma}.json").write_text(json.dumps({"images": {f"{ma}|san|000|tranh": e}, "use": {"canh:wake": [f"{ma}|san|000|tranh"]}}, indent=1) + "\n", "utf8"); print(f"{ma}: {w} x {h}, {len(b) / 1e6:.2f} MB")
