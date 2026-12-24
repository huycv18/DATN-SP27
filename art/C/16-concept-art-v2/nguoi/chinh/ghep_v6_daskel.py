"""so-daskel-v6.png. python -X utf8 -I ghep_v6_daskel.py"""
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


BA = [("v5, 2,00 u", "daskel-v5-1"), ("Mức 1", "daskel-v6-1"), ("Mức 2", "daskel-v6-2")]
TA = ("Việt",)
ds = [(tach_sat(f), "", 2.0) for _, f in BA] + [NGUOI[t][0] for t in TA]
nhan = [n for n, _ in BA] + [f"{t}, {NGUOI[t][1]}" for t in TA]
to, d = v2.to_moi("DASKEL v6, áo trong sáng hơn nữa", "Ngực, vạt, tay áo và ống quần nâng sáng. Mọi phần khác giữ nguyên", MAU)
for i, (n, (x, _)) in enumerate(zip(nhan, hang(to, 260, 40, 1410, ds, 700))):
    d.text((x, 710), n, font=gx.font(20), fill=MAU if i < 3 else gx.CHU, anchor="ma")
# ô phóng to phần vai
phong = Image.open(O / "gen/daskel-v6-2.png").convert("RGB").crop((232, 260, 612, 640)).resize((320, 320), Image.LANCZOS)
cu = Image.open(O / "gen/daskel-v6-1.png").convert("RGB").crop((232, 260, 612, 640)).resize((320, 320), Image.LANCZOS)
for y, anh, ten in ((130, cu, "Mức 1: ngực, tay áo"), (475, phong, "Mức 2: ngực, tay áo")):
    to.paste(anh, (1440, y))
    d.text((1630, y + 322), ten, font=gx.font(18), fill=gx.CHU, anchor="ma")
for x0, mau, ten in ((40, (92, 88, 122), "Nền tím trạm"), (975, (18, 20, 42), "Nền trời đêm")):
    d.text((x0, 810), f"{ten}, 100 px một u", font=gx.font(20), fill=gx.CHU)
    d.rectangle((x0, 840, x0 + 905, 1048), fill=mau)
    hang(to, 100, x0 + 30, x0 + 875, ds, 1042)
d.text((1890, 1056), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="ra")
to.save(O / "so-daskel-v6.png")
