"""Tờ hình Tikko vẽ, hiện trong Sổ tay (GD-166). python -X utf8 ve_tikko.py <tờ GPT nền xanh> -> greybox-web/anh/ui/tranh/ve-tikko.webp, 960 x 720, nền trong"""
import sys, pathlib
import numpy as np
from PIL import Image
from scipy.ndimage import binary_fill_holes, gaussian_filter
c = np.asarray(Image.open(sys.argv[1]).convert("RGB"), "f4"); nen = np.median(c[:6].reshape(-1, 3), 0); a = binary_fill_holes(np.abs(c - nen).sum(2) > 60)      # chỉ bỏ xanh ngoài mép giấy
a = np.clip(gaussian_filter(a.astype("f4"), 1) * 2.4 - 1.3, 0, 1); i = Image.fromarray(np.dstack([c, a * 255]).astype("uint8")); i = i.crop(i.getchannel("A").getbbox()); i.thumbnail((948, 708), Image.LANCZOS); o = Image.new("RGBA", (960, 720)); o.paste(i, ((960 - i.width) // 2, (720 - i.height) // 2))
f = pathlib.Path(__file__).resolve().parents[3] / "projects/game-moi/greybox-web/anh/ui/tranh/ve-tikko.webp"; o.save(f, quality=85, method=6); print(i.size, f.stat().st_size // 1024, "KB")
