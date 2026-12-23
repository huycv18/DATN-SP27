"""Đưa các hình của một nhân vật về cùng màu nhấn và cùng màu vải trắng. Không đổi nét, da, tóc, navy, bóng xanh tím.
Chạy: python -X utf8 dong_mau.py  (đọc bảng HINH bên dưới)
"""
from multiprocessing import Pool

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from sua_mau import hsv, mem

CAM, TRANG = np.array([0xF2, 0x6B, 0x1D], float), np.array([0xF5, 0xEC, 0xE0], float)
# vào, ra, các ô phải chừa khi kéo màu vải (mặt và hai bàn tay Niamh nhạt gần bằng vải)
HINH = [("viet-ngoai-d5.png", "viet-ngoai-d5-mau.png", []),
        ("viet-trong-d5-nan.png", "viet-trong-d5-mau.png", []),
        ("niamh-trong-d6.png", "niamh-trong-d6-mau.png", [(400, 0, 640, 236), (214, 668, 266, 775), (586, 596, 652, 694)])]


def nguoi(im):
    """Mặt nạ người: loang nền xám từ bốn góc, để hạt giấy ở nền không bị kéo màu theo."""
    m = im.filter(ImageFilter.MedianFilter(3))
    for g in ((0, 0), (im.width - 1, 0), (0, im.height - 1), (im.width - 1, im.height - 1)):
        ImageDraw.floodfill(m, g, (255, 0, 255), thresh=42)
    return (np.asarray(m) != (255, 0, 255)).any(2)


def cam(a):
    h, s, v = hsv(a)
    return (h > 10) & (h < 34) & (s > 0.68) & (v > 0.4)


def vai_trang(a):
    """Vải trắng phần sáng. Da đậm màu hơn, kính đèn ngả vàng hơn nên không dính."""
    h, s, v = hsv(a)
    return (h > 8) & (h < 38) & (s > 0.04) & (s < 0.27) & (v > 0.8)


def keo(a, mat_na, dich):
    """Nhân theo kênh để giữ bóng, hạt giấy và nét, chỉ dời sắc."""
    goc = np.median(a[mat_na], 0)
    w = mem(mat_na)
    return a * (1 - w) + np.clip(a * dich / goc, 0, 255) * w


def mot_hinh(vao, ra, chua):
    im = Image.open(vao).convert("RGB")
    a, n = np.asarray(im, float), nguoi(im)
    vai = vai_trang(a) & n
    for x0, y0, x1, y1 in chua:
        vai[y0:y1, x0:x1] = False
    mau = [("trắng", vai, TRANG)] + ([("cam", cam(a) & n, CAM)] if "viet" in vao else [])
    b = a
    for _, m, dich in mau:
        b = keo(b, m, dich)
    Image.fromarray(b.round().astype("uint8")).save(ra)
    for ten, m, dich in mau:
        s = np.median(b[m], 0)
        print(ra, ten, np.median(a[m], 0).round(), "->", s.round())
        assert np.abs(s - dich).max() < 6, (ra, ten, s)
    assert np.abs(b - a)[~n].mean() < 0.2, "Nền bị đổi màu"


if __name__ == "__main__":
    with Pool(len(HINH)) as p:
        p.starmap(mot_hinh, HINH)
