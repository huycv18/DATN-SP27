"""ART-76: hai tàu thương nhân cắt từ gpt/CANG/ta0x-01.png, cùng khổ và chân đế với hình đang dùng. python -B -X utf8 tau_cang.py -> gpt/CANG/tau/"""
import numpy as np
from pathlib import Path
from PIL import Image, ImageFilter
from scipy import ndimage as nd
D = Path(__file__).resolve().parent; A = D.parents[2] / "projects/game-moi/greybox-web/anh/tam-concept/E/45"; RA = D / "gpt/CANG/tau"
def cat(ta):
    a = np.asarray(Image.open(D / f"gpt/CANG/{ta.lower()}-01.png").convert("RGB"), np.float32); xanh = a[..., 1] - np.maximum(a[..., 0], a[..., 2]); m = nd.binary_opening(xanh < 60, iterations=2); l, _ = nd.label(m); o = sorted(((np.bincount(l.ravel())[i + 1], s, i + 1) for i, s in enumerate(nd.find_objects(l))), key=lambda v: -v[0])[:2]; o.sort(key=lambda v: v[1][1].start); assert len(o) == 2
    for (_, s, i), duoi in zip(o, ("", "_doc")):
        z = tuple(slice(max(0, v.start - 3), v.stop + 3) for v in s); v = nd.binary_erosion(nd.binary_fill_holes(l[z] == i), iterations=1); c = a[z].copy(); g = np.maximum(c[..., 0], c[..., 2]); vien = nd.binary_dilation(~v, iterations=5); c[..., 1] = np.where(vien, np.minimum(c[..., 1], g), np.where(xanh[z] > 40, g, c[..., 1]))      # khử ánh xanh ở mép và khe
        im = Image.fromarray(np.uint8(np.dstack([c, nd.gaussian_filter(v.astype(np.float32), .8) * 255]))); im = im.crop(im.getbbox()); f = RA / f"cu-PORT-{ta}{duoi}.webp"; f.exists() or f.write_bytes((A / f"PORT-{ta}{duoi}.webp").read_bytes()); cu = Image.open(f).convert("RGBA"); x0, y0, x1, y1 = cu.getbbox(); k = (x1 - x0) / im.width; r = im.resize((x1 - x0, round(im.height * k)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1, 60, 2)); to = Image.new("RGBA", cu.size); assert r.height <= y1, (ta, r.size, cu.size); to.paste(r, (x0, y1 - r.height)); to.save(RA / f"PORT-{ta}{duoi}.webp", quality=92, method=6); print(ta + duoi, cu.size, (x0, y0, x1, y1), r.size)
if __name__ == "__main__": RA.mkdir(exist_ok=True); cat("TA01"); cat("TA02")
