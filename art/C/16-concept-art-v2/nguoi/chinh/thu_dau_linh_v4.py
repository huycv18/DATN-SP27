"""Linh bản 4: thu cả khối đầu (mặt, tóc, tai nghe, micro) hai mức, thân bù chiều cao. Một phép warp nên không có đường ghép.
Chạy trong chinh/: python -X utf8 thu_dau_linh_v4.py   (ra khung/linh-v4-m1.png, khung/linh-v4-m2.png)
"""
import numpy as np
from PIL import Image
from scipy import ndimage

# mốc trên bản 3 (khung/linh-v3b.png): đỉnh tai nghe, đỉnh tóc, cằm, cổ áo, gót, trục cổ
TOP, DINH, CAM, CO, GOT, CX = 344, 362, 484, 515, 1470, 455
MUC = {"m1": 11, "m2": 12.5}  # đầu so với chiều cao


def he_so(n):
    """s: thu khối đầu, k: giãn dọc phần dưới cổ áo để đỉnh tai nghe và gót đứng yên."""
    s = (GOT - TOP) / (n * (CAM - DINH) + (CO - TOP) - (CO - DINH))
    return s, (GOT - TOP - (CO - TOP) * s) / (GOT - CO)


def ra_y(y, s, k):
    """Toạ độ y mới của một điểm y trên bản 3."""
    co = GOT - (GOT - CO) * k
    return co - (CO - y) * s if y <= CO else co + (y - CO) * k


def thu(a, s, k):
    h, w = a.shape[:2]
    co = GOT - (GOT - CO) * k
    oy, ox = np.mgrid[0:h, 0:w].astype(float)
    sy = np.where(oy <= co, CO - (co - oy) / s, CO + (oy - co) / k)
    sy = np.where(oy > ra_y(GOT, s, k), oy, sy)
    # bề ngang: s từ cằm trở lên, chuyển dần về 1 ở dưới cổ áo, chỉ quanh trục cổ để khăn và tay không méo
    t = np.clip((sy - CAM) / (560 - CAM), 0, 1)
    f = s + (1 - s) * t * t * (3 - 2 * t)
    gan = np.where(sy <= 500, 1.0, np.clip((95 - np.abs(ox - CX)) / 45, 0, 1))
    f = 1 + (f - 1) * gan
    sx = CX + (ox - CX) / f
    ra = np.stack([ndimage.map_coordinates(a[..., i], [sy, sx], order=3, mode="nearest") for i in range(3)], -1)
    return ra.clip(0, 255)


def to_net(ra, nen, s, duoi):
    """Thu nhỏ làm nét viền đầu mảnh đi: nở nét tối ở sát nền cho bằng nét thân."""
    bg = np.abs(ra - nen).max(2) < 10
    vien = ndimage.binary_dilation(bg, iterations=4) & ~bg
    vien[duoi:] = False
    vien = ndimage.binary_dilation(vien, iterations=1)
    dam = np.stack([ndimage.grey_erosion(ra[..., i], size=3) for i in range(3)], -1)
    w = (vien & (dam.mean(2) < 110))[..., None] * min(1.0, (1 - s) * 2.2)
    return ra * (1 - w) + dam * w


def main():
    a = np.asarray(Image.open("khung/linh-v3b.png").convert("RGB"), float)
    nen = np.median(a[:40].reshape(-1, 3), 0)
    for ten, n in MUC.items():
        s, k = he_so(n)
        ra = to_net(thu(a, s, k), nen, s, int(ra_y(CAM, s, k)) + 4)
        Image.fromarray(ra.round().astype("uint8")).save(f"khung/linh-v4-{ten}.png")
        cao = GOT - ra_y(DINH, s, k)
        dau = ra_y(CAM, s, k) - ra_y(DINH, s, k)
        assert abs(cao / dau - n) < .05, cao / dau
        print(ten, "s", round(s, 3), "k", round(k, 3), "đầu 1/", round(cao / dau, 2), "tai nghe", round(180 * s))


if __name__ == "__main__":
    main()
