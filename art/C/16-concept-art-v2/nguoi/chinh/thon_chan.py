"""Vuốt thuôn chân Linh trên hình đã tách nền: đùi giữ nguyên, cổ chân bằng 2,3% chiều cao (số đo dáng đã duyệt), giày nhỏ lại.
Chạy trong chinh/: python -X utf8 thon_chan.py   (tự kiểm)
"""
import numpy as np
from PIL import Image
from scipy import ndimage

CO, GIAY = .023, .78  # bề ngang cổ chân trên chiều cao, hệ số giày


def khoang(dong):
    """Các khoảng liền [a, b) của một hàng."""
    x = np.flatnonzero(np.diff(np.r_[0, dong.astype(np.int8), 0]))
    return list(zip(x[::2], x[1::2]))


def thon(rgba):
    a = np.asarray(rgba, float)
    cao, rong = a.shape[:2]
    dac = a[..., 3] > 128
    y_gau, y_co, y_giay = round(.66 * cao), round(.915 * cao), round(.945 * cao)
    mau = [b - c for y in range(y_co - 6, y_co + 6) for c, b in khoang(dac[y]) if b - c > 4]
    f_co = min(1.0, CO * cao / np.median(mau))
    tam_co = [(c + b) / 2 for c, b in khoang(dac[y_co]) if b - c > 4]
    ra = a.copy()
    for y in range(y_gau, cao):
        if y >= y_giay:
            f = GIAY
        elif y >= y_co:
            f = f_co + (GIAY - f_co) * (y - y_co) / (y_giay - y_co)
        else:
            f = 1 + (f_co - 1) * (y - y_gau) / (y_co - y_gau)
        moi = np.zeros((rong, 4))
        x = np.arange(rong)
        for c, b in khoang(a[y, :, 3] > 20):
            if b - c > .16 * cao:  # gấu áo: giữ nguyên
                moi[c:b] = a[y, c:b]
                continue
            tam = (c + b - 1) / 2
            if y > y_co and tam_co:  # giày thu quanh trục cổ chân
                tam = min(tam_co, key=lambda t: abs(t - tam))
            nguon = tam + (x - tam) / f
            o = (nguon >= c - .5) & (nguon <= b - .5)
            for k in range(4):
                moi[o, k] = np.interp(nguon[o], np.arange(c, b), a[y, c:b, k])
        ra[y] = moi
    ra[y_gau:] = ndimage.gaussian_filter1d(ra[y_gau:], .6, axis=0)  # hết răng cưa giữa các hàng
    return Image.fromarray(ra.round().astype("uint8"), "RGBA")


if __name__ == "__main__":
    t = np.zeros((1000, 300, 4), "uint8")
    t[650:, 100:140] = 255  # một chân thẳng rộng 40
    r = np.asarray(thon(Image.fromarray(t, "RGBA")))[..., 3] > 128
    assert 38 <= r[665].sum() <= 40 and 22 <= r[915].sum() <= 24, (r[665].sum(), r[915].sum())
    print("ok")
