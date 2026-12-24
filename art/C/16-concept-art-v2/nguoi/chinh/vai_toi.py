"""Đổi giáp vai Daskel sang tối, không sinh ảnh. python -X utf8 -I vai_toi.py  (ra gen/daskel-vai-toi.png)
Áp cho ảnh khác (turnaround, biểu cảm v3): thêm một mục vào VUNG với đa giác sáu lưỡi giáp của ảnh đó rồi gọi doi_mau."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

O = Path(__file__).resolve().parent
TOI, SANG, CHI, VIEN = (30, 32, 56), (58, 62, 92), (132, 137, 168), (207, 204, 194)


def _d(s):
    """Toạ độ khoanh trên bản phóng 2 lần."""
    return [tuple(int(v) / 2 for v in p.split(",")) for p in s.split()]


VUNG = {"daskel-a-v2-1": [_d(s) for s in (
    "268,8 400,95 520,200 640,300 760,380 880,430 945,424 995,450 1035,495 1055,540 1058,590 1046,630 1000,590 960,545 900,522 800,515 720,497 660,497 560,492 520,425 478,300 420,165 340,62",
    "290,455 380,455 500,478 640,493 780,503 900,518 962,558 992,590 1008,640 1005,682 960,642 900,592 830,576 740,592 680,604 620,604 610,650 550,665 500,600 400,492",
    "352,740 450,692 560,657 660,603 760,588 850,578 932,598 962,640 992,700 1012,775 962,722 900,692 830,692 760,712 690,732 640,732 585,870 520,792 420,728",
    "1860,22 1742,88 1620,198 1500,318 1380,418 1300,452 1230,472 1176,522 1212,552 1248,628 1278,628 1322,562 1400,537 1460,542 1532,547 1582,502 1642,352 1702,222 1782,92",
    "1770,452 1650,496 1580,522 1500,542 1400,532 1330,557 1292,590 1276,702 1330,662 1400,642 1470,642 1502,692 1542,712 1622,622 1702,507",
    "1682,762 1580,732 1500,688 1440,658 1380,643 1328,662 1288,740 1266,802 1330,762 1400,750 1440,777 1520,872 1585,808",
)]}


def doi_mau(ten, vung):
    a = np.array(Image.open(O / "gen" / f"{ten}.png").convert("RGB")).astype(float)
    lum = a.mean(-1)
    mem = ndimage.median_filter(a, size=(5, 5, 1))
    nhan, _ = ndimage.label(np.abs(mem - np.median(mem[:8], axis=(0, 1))).max(-1) <= 9)
    nen = np.isin(nhan, [i for i in np.unique(np.r_[nhan[0], nhan[:, 0], nhan[:, -1]]) if i])
    m = Image.new("L", a.shape[1::-1])
    d = ImageDraw.Draw(m)
    for p in vung:
        d.polygon(p, fill=1)
    luc = (a[..., 1] - a[..., 2] > 25)
    m = (np.array(m) == 1) & ~nen & ~luc & (lum > 62)  # nét mực và vạch lục giữ nguyên
    trung = ndimage.median_filter(lum, size=11)
    moi = np.where((trung > 196)[..., None], SANG, TOI) + np.clip(lum - trung, -10, 10)[..., None] * 0.6
    chi = ndimage.gaussian_filter(((trung - lum > 14) & (lum > 120) & (trung > 180)).astype(float), 0.7)[..., None]
    moi = moi * (1 - chi) + np.array(CHI) * chi  # đường chỉ
    # viền sáng mép trên: điểm mặt sáng nằm ngay dưới nét mực hoặc nền
    ngoai = nen | (lum < 100)
    gan = np.zeros_like(m)
    for k in range(1, 11):
        gan |= np.roll(ngoai, k, axis=0)
    vien = np.clip(ndimage.gaussian_filter((gan & (lum > 165)).astype(float), 0.8) * 1.2, 0, 1)[..., None]
    moi = moi * (1 - vien) + np.array(VIEN) * vien
    w = ndimage.gaussian_filter(m.astype(float), 0.6)[..., None] * (m | (lum > 62))[..., None]
    w = np.where(nen[..., None] | luc[..., None], 0, w)
    a = a * (1 - w) + moi * w
    Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(O / "gen/daskel-vai-toi.png" if ten == "daskel-a-v2-1" else O / "gen" / f"{ten}-vai-toi.png")


if __name__ == "__main__":
    doi_mau("daskel-a-v2-1", VUNG["daskel-a-v2-1"])
    print("xong")
