"""so-maro-mau.png. python -X utf8 -I ghep_mau.py"""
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
def tach_sat(f):
    """Trắng sứ chỉ lệch nền ~9 nên kw.tach đục lỗ: chỉ bỏ vùng lệch nền tối đa 4 và đúng màu trung tính."""
    a = np.array(Image.open(O / "gen" / f"{f}.png").convert("RGBA"))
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


BA = [("Bản xám cũ", "maro-gu-1"), ("A. Chàm bụi", "maro-mau-a-1"), ("B. Nâu đất", "maro-mau-b-1"), ("C. Mận chín", "maro-mau-c-1")]
TA = ("Việt", "Niamh", "Linh")
ds = [(tach_sat(f), "", 1.7) for _, f in BA] + [NGUOI[t][0] for t in TA]
nhan = [n for n, _ in BA] + [f"{t}, {NGUOI[t][1]}" for t in TA]
to, d = v2.to_moi("MARO cải trang, đầu nhỏ và màu áo", "Đầu còn khoảng 80 phần trăm, cổ quạt giữ cỡ. Cao 1,70 u", MAU)
for i, (n, (x, _)) in enumerate(zip(nhan, hang(to, 320, 40, 1880, ds, 700))):
    d.text((x, 710), n, font=gx.font(20), fill=MAU if i < 4 else gx.CHU, anchor="ma")
d.text((40, 750), "Tô đen, đầu nhỏ", font=gx.font(22), fill=gx.CHU)
hang(to, 140, 40, 320, ds[1:2], 1040, True)
d.text((360, 750), "Cỡ thật trên nền tím trạm, 108 px một u", font=gx.font(22), fill=gx.CHU)
d.rectangle((360, 790, 1880, 1046), fill=(92, 88, 122))
hang(to, 108, 400, 1840, ds, 1036)
d.text((1880, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
to.save(O / "so-maro-mau.png")
