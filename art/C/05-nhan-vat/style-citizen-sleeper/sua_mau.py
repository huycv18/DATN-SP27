"""Đưa màu nhấn của Niamh về #D6309B ở cả hai bộ, trả navy và nâu tóc cho bộ trong trạm. Không đổi nét.
Chạy: python -X utf8 sua_mau.py  (ra niamh-ngoai-v3-mau.png, niamh-trong-v3-mau.png)
"""
import numpy as np
from PIL import Image, ImageFilter

DICH = np.array([0xD6, 0x30, 0x9B], float)


def hsv(a):
    mx, mn = a.max(2), a.min(2)
    d = np.where(mx - mn == 0, 1, mx - mn)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    h = np.where(mx == r, (g - b) / d % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    return h, (mx - mn) / np.maximum(mx, 1), mx / 255


def mem(m):
    """Làm mềm mặt nạ 1 px để hạt giấy không thành đốm."""
    return np.asarray(Image.fromarray((m * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1)), float)[..., None] / 255


def nhan(a):
    h, s, v = hsv(a)
    m = (h > 295) & (h < 350) & (s > 0.42) & (v > 0.35)
    goc = np.median(a[m & (v > np.percentile(v[m], 40))], 0)
    # Nhân theo kênh: giữ nguyên bóng, hạt giấy và nét, chỉ dời sắc
    w = mem(m)
    return np.clip(a * (1 - w) + np.clip(a * DICH / goc, 0, 255) * w, 0, 255), goc


def navy_toc(a):
    h, s, v = hsv(a)
    y, x = np.mgrid[: a.shape[0], : a.shape[1]]
    vai = (s < 0.4) & (v > 0.16) & (v < 0.52) & ~((h > 8) & (h < 45) & (s > 0.12))
    toc = (h > 5) & (h < 42) & (s > 0.2) & (v > 0.12) & (v < 0.62) & (x < 600) & (y < 650)
    lum = a @ [0.3, 0.59, 0.11]
    w = mem(vai) * 0.85
    a = a * (1 - w) + np.clip(lum[..., None] * np.array([0.88, 0.96, 1.5]), 0, 255) * w
    w = mem(toc)
    return np.clip(a * (1 - w) + a * np.array([1.28, 1.2, 1.16]) * w, 0, 255)


if __name__ == "__main__":
    for vao, ra, them in (("niamh-ngoai-v2-1.png", "niamh-ngoai-v3-mau.png", False),
                          ("niamh-trong-v2-1.png", "niamh-trong-v3-mau.png", True)):
        a, truoc = nhan(np.asarray(Image.open(vao).convert("RGB"), float))
        if them:
            a = navy_toc(a)
        Image.fromarray(a.astype("uint8")).save(ra)
        sau = nhan(a)[1]
        assert np.abs(sau - DICH).max() < 14, (ra, sau)
        print(ra, "màu nhấn", truoc.round(), "->", sau.round())
