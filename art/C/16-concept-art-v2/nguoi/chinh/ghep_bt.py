"""so-daskel-bong-toi.png. python -X utf8 -I ghep_bt.py"""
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


TEN = ["Mốc: giáp vai tối", "1. Mặt chìm", "2. Áo tan", "3. Sáng từ dưới", "4. Bớt lục", "5. Gộp 1 + 2 + 4", "6. Gộp cả bốn"]
hinh = [tach_sat(f) for f in ["daskel-vai-toi"] + [f"daskel-bt-{i}" for i in range(1, 7)]]
to = Image.new("RGB", (1920, 1990), gx.NEN)
d = v2.ImageDraw.Draw(to)
d.text((40, 24), "DASKEL, các cách làm bóng tối", font=gx.font(42), fill=MAU)
CAO = 640
for i, (h, t) in enumerate(zip(hinh, TEN)):
    c = h.resize((round(h.width * CAO / h.height), CAO), Image.LANCZOS)
    x, y = (250 + 473 * i, 100) if i < 4 else (486 + 473 * (i - 4), 800)
    to.paste(c, (x - c.width // 2, y), c)
    d.text((x, y + CAO + 8), t, font=gx.font(24), fill=MAU if i else gx.CHU, anchor="ma")
for y0, mau, ten in ((1510, (92, 88, 122), "Nền tím trạm, 100 px một u"), (1735, (18, 20, 42), "Nền trời đêm, 100 px một u")):
    d.text((40, y0), ten, font=gx.font(20), fill=gx.CHU)
    d.rectangle((40, y0 + 28, 1880, y0 + 200), fill=mau)
    for i, h in enumerate(hinh):
        c = h.resize((round(h.width * 165 / h.height), 165), Image.LANCZOS)
        x = 170 + 263 * i
        to.paste(c, (x - c.width // 2, y0 + 32), c)
        d.text((x + 80, y0 + 170), str(i) if i else "Mốc", font=gx.font(18), fill=(235, 235, 235), anchor="ls")
d.text((1890, 1976), "Ảnh AI, concept, chưa duyệt", font=gx.font(16, False), fill=gx.CHU, anchor="rs")
to.save(O / "so-daskel-bong-toi.png")
