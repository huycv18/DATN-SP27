"""so-maro-lo-mat.png. python -X utf8 -I ghep_lo_mat.py"""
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
def tach_sat(f, lo=600):
    """Trắng sứ chỉ lệch nền ~9 nên kw.tach đục lỗ: chỉ bỏ vùng lệch nền tối đa 4 và đúng màu trung tính."""
    a = np.array(Image.open(O / "gen" / f"{f}.png").convert("RGBA"))
    mem = ndimage.median_filter(a[..., :3], size=(5, 5, 1)).astype(int)
    lech = mem - np.median(mem[:8], axis=(0, 1)).astype(int)
    nhan, n = ndimage.label((np.abs(lech).max(-1) <= 5) & (lech.max(-1) - lech.min(-1) <= 4))
    co = np.bincount(nhan.ravel())
    mep = set(np.unique(np.r_[nhan[0], nhan[-1], nhan[:, 0], nhan[:, -1]]))
    a[..., 3][np.isin(nhan, [i for i in range(1, n + 1) if i in mep or co[i] > lo])] = 0
    hinh, _ = ndimage.label(a[..., 3] > 0)
    a[..., 3][np.bincount(hinh.ravel())[hinh] < 200] = 0
    im = Image.fromarray(a)
    return im.crop(im.getbbox(alpha_only=True))


TA = ("Việt",)
ds = [(tach_sat("maro-lo-mat-v1-1"), "", 2.0), (tach_sat("maro-lo-mat-toi-1"), "", 2.0),
      (tach_sat("daskel-v6-1", 3000), "", 2.0), (tach_sat("maro-mau-c-1"), "", 1.7), NGUOI["Việt"][0]]
nhan = ["Maro lộ mặt, bản trắng cũ", "Maro lộ mặt, bản tối, 2,00 u", "Daskel v6 mức 1, 2,00 u", "Maro cải trang, 1,70 u", "Việt, " + NGUOI["Việt"][1]]
to, d = v2.to_moi("MARO lộ mặt, trang phục tối", "Cùng họ màu Daskel, ít đường lục hơn. Áo khoác cải trang vừa cởi cầm ở tay", MAU)
for i, (n, (x, _)) in enumerate(zip(nhan, hang(to, 275, 40, 1880, ds, 700))):
    d.text((x, 710), n, font=gx.font(20), fill=MAU if i == 1 else gx.CHU, anchor="ma")
d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
hang(to, 125, 40, 660, ds, 1040, True)
for x0, nen, ten in ((700, (92, 88, 122), "Nền tím trạm, 100 px một u"), (1300, (18, 20, 42), "Nền trời đêm, 100 px một u")):
    d.text((x0, 750), ten, font=gx.font(22), fill=gx.CHU)
    d.rectangle((x0, 790, x0 + 580, 1046), fill=nen)
    hang(to, 100, x0 + 10, x0 + 570, ds, 1036)
d.text((1880, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
to.save(O / "so-maro-lo-mat.png")
