"""so-daskel-toi.png: bản đã chốt, bản tối, Việt, Niamh, Linh, tô đen, cỡ thật trên nền tím trạm và trời đêm. python -X utf8 -I ghep_daskel_toi.py"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

sys.dont_write_bytecode = True
O = Path(__file__).resolve().parent
sys.path.insert(0, str(O))
import khung_wardens as kw  # noqa: E402

g = kw.nap()
gx, v2, hang, NGUOI = g["gx"], g["v2"], g["hang"], g["NGUOI"]
MAU = (70, 150, 40)
BA = [("Bản đã chốt, 2,00 u", "daskel-a-v2"), ("Nửa tối", "daskel-a-toi"), ("Lục đen", "daskel-a-den")]
TA = ("Việt", "Niamh", "Linh")


def tach_sat(f):
    """Trắng sứ chỉ lệch nền ~9 nên kw.tach đục lỗ: chỉ bỏ vùng lệch nền tối đa 4 và đúng màu trung tính."""
    a = np.array(Image.open(O / "gen" / f"{f}-1.png").convert("RGBA"))
    mem = ndimage.median_filter(a[..., :3], size=(5, 5, 1)).astype(int)
    lech = mem - np.median(mem[:8], axis=(0, 1)).astype(int)
    nhan, n = ndimage.label((np.abs(lech).max(-1) <= 5) & (lech.max(-1) - lech.min(-1) <= 4))
    co = np.bincount(nhan.ravel())
    mep = set(np.unique(np.r_[nhan[0], nhan[-1], nhan[:, 0], nhan[:, -1]]))
    a[..., 3][np.isin(nhan, [i for i in range(1, n + 1) if i in mep or co[i] > 600])] = 0
    hinh, _ = ndimage.label(a[..., 3] > 0)
    a[..., 3][np.bincount(hinh.ravel())[hinh] < 200] = 0
    im = Image.fromarray(a)
    return im.crop(im.getbbox(alpha_only=True))


ds = [(tach_sat(f), "", 2.0) for _, f in BA] + [NGUOI[t][0] for t in TA]
nhan = [n for n, _ in BA] + [f"{t}, {NGUOI[t][1]}" for t in TA]
to, d = v2.to_moi("DASKEL, thử màu tối", "Bản đã chốt, nửa tối, lục đen: để khác đồ trắng của phe mình", MAU)
for i, (n, (x, _)) in enumerate(zip(nhan, hang(to, 250, 40, 1880, ds, 700))):
    d.text((x, 710), n, font=gx.font(20), fill=MAU if i < 3 else gx.CHU, anchor="ma")
d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
hang(to, 92, 40, 570, ds, 1040, True)
for x0, mau, ten in ((590, (92, 88, 122), "Nền tím trạm"), (1245, (18, 20, 42), "Nền trời đêm")):
    d.text((x0, 750), f"{ten}, 100 px một u", font=gx.font(22), fill=gx.CHU)
    d.rectangle((x0, 790, x0 + 635, 1046), fill=mau)
    hang(to, 100, x0 + 8, x0 + 628, ds, 1036)
d.text((1880, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
to.save(O / "so-daskel-toi.png")
