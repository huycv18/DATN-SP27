"""so-maro-than-duoi.png: bản cũ, A, B cạnh nhau cùng cỡ, kèm Việt, tô đen, cỡ thật. python -X utf8 -I ghep_than_duoi.py"""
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
BA = [("Bản cũ, 1,70 u", "maro-cai-trang-v2"), ("A: đai eo, quần phồng", "maro-than-a"), ("B: áo nhiều lớp mở giữa", "maro-than-b")]


def tach_giu_mat(f):
    """Da mặt gần màu nền nên kw.tach đục lỗ: trong khung đầu, chỉ bỏ nền thông ra mép khung (ảnh gen 1024x1536)."""
    goc = Image.open(O / "gen" / f"{f}-1.png").convert("RGBA")
    a = np.array(goc)
    mem = ndimage.median_filter(a[..., :3], size=(5, 5, 1)).astype(int)
    nen = np.abs(mem - np.median(mem[:8], axis=(0, 1))).max(-1) <= 9
    nhan, n = ndimage.label(nen)
    co = np.bincount(nhan.ravel())
    mep = set(np.unique(np.r_[nhan[0], nhan[-1], nhan[:, 0], nhan[:, -1]]))
    bo = np.isin(nhan, [i for i in range(1, n + 1) if i in mep or co[i] > 600])
    mat = np.zeros(bo.shape, bool)
    mat[260:545, 270:455] = True
    ngoai = np.isin(nhan, list(mep - {0}))
    bo[mat] = ngoai[mat]
    a[..., 3][bo] = 0
    hinh, _ = ndimage.label(a[..., 3] > 0)
    a[..., 3][np.bincount(hinh.ravel())[hinh] < 200] = 0
    im = Image.fromarray(a)
    return im.crop(im.getbbox(alpha_only=True))


ds = [(tach_giu_mat(f), "", 1.7) for _, f in BA] + [NGUOI["Việt"][0]]
nhan = [n for n, _ in BA] + [f"Việt, {NGUOI['Việt'][1]}"]
to, d = v2.to_moi("MARO cải trang, thân dưới", "Thêm eo, hông, đùi: chân mọc ra từ hông, không từ mép áo", MAU)
for i, (n, (x, _)) in enumerate(zip(nhan, hang(to, 320, 40, 1880, ds, 700))):
    d.text((x, 710), n, font=gx.font(20), fill=MAU if i < 3 else gx.CHU, anchor="ma")
d.text((40, 750), "Tô đen", font=gx.font(22), fill=gx.CHU)
d.text((1080, 750), "Cỡ thật trong game, 108 px một u", font=gx.font(22), fill=gx.CHU)
d.rectangle((1080, 790, 1880, 1046), fill=(92, 88, 122))
hang(to, 140, 40, 1040, ds, 1040, True)
hang(to, 108, 1120, 1840, ds, 1036)
d.text((1880, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
to.save(O / "so-maro-than-duoi.png")
