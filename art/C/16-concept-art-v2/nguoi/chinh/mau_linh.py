"""Đo và kéo màu da, tóc tờ biểu cảm Linh về khớp dáng đã duyệt và tờ bốn góc."""
import numpy as np
from PIL import Image
from scipy import ndimage


def mat_na(a):
    """Da và tóc theo sắc: trả hai mặt nạ."""
    hsv = np.asarray(Image.fromarray(a).convert("HSV"), float)
    h, s, v = hsv[..., 0] * 360 / 255, hsv[..., 1] / 255, hsv[..., 2] / 255
    da = (h > 8) & (h < 40) & (s > .18) & (s < .7) & (v > .7)
    toc = ((h < 45) | (h > 340)) & (s > .08) & (s < .65) & (v > .16) & (v < .5)
    return da, toc


def do(a, o):
    c = a[o[1]:o[3], o[0]:o[2]]
    return [np.median(c[m], axis=0) for m in mat_na(c)]


def keo(anh, dich):
    """Nhân từng kênh để trung vị da và tóc của ảnh khớp đích (đích = [da, tóc])."""
    a = np.asarray(anh.convert("RGB"))
    ra = a.astype(float)
    for m, d in zip(mat_na(a), dich):
        nguon = np.median(a[m], axis=0)
        w = ndimage.gaussian_filter(m.astype(float), .8)[..., None]
        ra = ra * (1 - w) + np.clip(ra * (d / nguon), 0, 255) * w
    return Image.fromarray(ra.round().astype("uint8"))
