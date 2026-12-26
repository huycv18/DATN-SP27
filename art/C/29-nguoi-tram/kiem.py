"""Cổng ART-83: đọc lại tờ người trạm. Chạy: python -B -X utf8 kiem.py xuat/ingrid-tram.webp [xuat/linh-tram.webp ...]"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

O, CX, CY = 288, 144, 270
CAO = {"ingrid": 205, "linh": 227}


def chong(duoi, tren, len_=0):
    """Độ đục khi thân trên nhấc len_ px rồi chồng lên thân dưới."""
    t = np.zeros_like(tren)
    t[:O - len_] = tren[len_:]
    return 1 - (1 - duoi) * (1 - t)


def ho(duoi, tren, len_):
    """Số điểm thủng khi nhấc: lúc nghỉ và lúc cả hình nhấc đều đặc mà chồng lại thì rỗng."""
    nghi = chong(duoi, tren)
    ca = np.zeros_like(nghi)
    ca[:O - len_] = nghi[len_:]
    return int(((nghi > .9) & (ca > .9) & (chong(duoi, tren, len_) < .7)).sum())


def kiem(f):
    f = Path(f)
    im = Image.open(f).convert("RGBA")
    loi = [] if im.size == (O * 5, O * 2) else [f"cỡ {im.size}"]
    a = np.asarray(im).astype(float)
    al = a[..., 3] / 255
    can = CAO[f.stem.split("-")[0]]
    for h, ten in enumerate(("3/4 trước", "3/4 sau")):
        o = [al[h * O:h * O + O, i * O:i * O + O] for i in range(5)]
        y = np.nonzero((o[0] > .5).any(1))[0].max() + 1  # mép dưới của hàng điểm cuối
        x = np.nonzero((o[0][y - 24:y] > .5).any(0))[0]  # hai bàn chân nằm trong 24 px cuối
        x = (x.min() + x.max() + 1) / 2
        dinh = np.nonzero((chong(o[0], o[1]) > .5).any(1))[0].min()
        mep = max(max(k[0].max(), k[:, 0].max(), k[:, -1].max(), k[-1].max()) for k in o)
        thung = [max(ho(o[0], t, n) for t in o[1:]) for n in (1, 2, 8)]
        print(f"{f.stem} {ten}: chân x {x:.1f} y {y}, cao {y - dinh}, thủng khi nhấc 1/2/8 px {thung}, đục nhất ở mép ô {mep:.2f}")
        loi += [f"{ten}: {n}" for n, sai in (("chân x", abs(x - CX) > 3), ("chân y", abs(y - CY) > 1), ("chiều cao", abs(y - dinh - can) > 2),
                                           ("hở thắt lưng", max(thung[:2]) > 0), ("lấn dưới 8 px", thung[2] > 6), ("chạm mép ô", mep > .05)) if sai]
    mo_ = (al > .1) & (al < .7)
    sang = int((a[..., :3].min(2)[mo_] > 190).sum())
    kb = f.stat().st_size / 1024
    print(f"{f.stem}: điểm mép sáng {sang} trên {int(mo_.sum())}, {kb:.0f} KB, mở ra {im.width * im.height * 4 / 1048576:.1f} MB")
    loi += ["viền sáng"] * int(sang > mo_.sum() * .02) + ["nặng quá 200 KB"] * (kb > 200)
    return loi


# tự kiểm: thân dưới không lấn lên thì phải bị bắt
_d, _t = np.zeros((O, O)), np.zeros((O, O))
_d[180:270, 100:190], _t[60:180, 100:190] = 1, 1
assert ho(_d, _t, 2) == 180
_d[172:] = _d[180:181]
assert ho(_d, _t, 2) == ho(_d, _t, 8) == 0

if __name__ == "__main__":
    loi = {f: kiem(f) for f in sys.argv[1:]}
    assert loi, "thiếu tên file"
    assert not any(loi.values()), loi
    print("ĐẠT")
