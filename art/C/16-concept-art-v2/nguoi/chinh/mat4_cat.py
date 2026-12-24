from PIL import Image
exec(open("mat4_chung.py", encoding="utf-8").read())
from scipy import ndimage
import numpy as np
luoi = Image.new("RGB", (1536, 1024), "white")
for i, (n, (p, (x, y, c))) in enumerate(THAN.items()):
    o = Image.open(p).convert("RGB").crop((x, y, x + c, y + c)).resize((1024, 1024), Image.LANCZOS)
    o.save(f"gen/mat4-than-{n}.png")
    luoi.paste(o.resize((512, 512)), (512 * (i % 3), 512 * (i // 3)))
    # o mat moi, vuong
    q, k = MAT[n]
    a = np.array(Image.open(q).convert("RGB"))[:798]
    m = ndimage.binary_opening(np.abs(a.astype(int) - a[5, 5].astype(int)).max(2) > 9)
    lo, sl = ndimage.label(m)
    to = sorted(range(1, sl + 1), key=lambda j: -(lo == j).sum())[:3]
    s = sorted((ndimage.find_objects((lo == j).astype(int))[0] for j in to), key=lambda s: s[1].start)[k]
    h = Image.fromarray(a[s])
    v = Image.new("RGB", (max(h.size) + 40,) * 2, tuple(a[5, 5]))
    v.paste(h, ((v.width - h.width) // 2, (v.height - h.height) // 2))
    v.resize((1024, 1024), Image.LANCZOS).save(f"gen/mat4-mat-{n}.png")
luoi.save("gen/mat4-than-luoi.png")
