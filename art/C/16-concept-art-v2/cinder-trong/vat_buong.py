"""Hai buồng ngủ đông của C5, dựng lại từ hình đã duyệt ở C3 (gen/c3-buong-v2-a-1.png): buồng chạy đổi đèn sang hổ phách và thấy Linh mờ sau sương, buồng tắt giữ nguyên.
Hình Linh nằm lấy ở ../nguoi/nam-buong-ingrid-linh.png (GDM duyệt). python -X utf8 vat_buong.py ra.png để xem thử"""
import sys
from pathlib import Path
import numpy as np
from scipy.ndimage import gaussian_filter
from PIL import Image, ImageDraw, ImageFilter

C = Path(__file__).resolve().parent
PXU = 331                                                    # px mỗi u trên ảnh vẽ riêng (1672 px)
CHAN = {"linh": (420, 540), "tat": (1256, 540)}              # tâm chân buồng trên ảnh đó
KINH = [(206, 455), (232, 418), (440, 270), (480, 252), (530, 246), (600, 268), (616, 300), (612, 330), (590, 352), (375, 505), (335, 528), (300, 530), (255, 505), (212, 480)]
BANG = [(486, 262), (530, 226), (612, 278), (612, 292), (578, 320), (488, 270)]            # bảng nhịp tim nằm trên kính


def linh(im):
    a = np.asarray(im).astype(float); r, g, b = np.moveaxis(a, 2, 0)
    # Linh: ba điểm chân, đầu, vai phải trên tờ dáng nằm về ba điểm tương ứng trong lòng kính
    ng = Image.open(C.parent / "nguoi/nam-buong-ingrid-linh.png").convert("RGB")
    tu = np.array([(1240, 745), (1452, 440), (1240 + 150, 745 + 40)], float); toi = np.array([(280, 484), (496, 331), (280 + 100, 484 + 71)], float)
    A = np.linalg.solve(np.c_[toi, np.ones(3)], tu).T.ravel(); w = np.asarray(ng.transform(im.size, Image.AFFINE, tuple(A), Image.BICUBIC)).astype(float)
    m = Image.new("L", im.size); d = ImageDraw.Draw(m); d.polygon(KINH, fill=255); d.polygon(BANG, fill=0); m = np.asarray(m.filter(ImageFilter.GaussianBlur(2))) / 255
    # sương: chỗ sáng của kính cũ đè lên người
    L = a.mean(2); suong = np.clip((L - gaussian_filter(L, 30) - 4) / 26, 0, 1); lop = .74 * (1 - .85 * suong) * m
    a = a * (1 - lop[..., None]) + w * lop[..., None]
    # đèn, nhịp tim, ánh xanh ngọc trên kính sang hổ phách
    r, g, b = np.moveaxis(a, 2, 0); t = np.clip((g - r - 18) / 30, 0, 1) * np.clip((g - b + 14) / 16, 0, 1); sang = np.maximum(g, b)
    o = np.zeros_like(t); o[176:262, 520:645] = 1; t = np.maximum(t, o * np.clip((g - r - 4) / 14, 0, 1))          # vành tối quanh đèn đầu buồng
    ho = np.stack([np.minimum(255, sang * 1.04), sang * .78, sang * .42], 2); a = a * (1 - t[..., None]) + ho * t[..., None]
    am = gaussian_filter(m, 6) * .16; a = a * (1 - am[..., None]) + np.array([255, 190, 96]) * am[..., None]                # ánh ấm trong lòng buồng
    return Image.fromarray(a.clip(0, 255).astype("uint8"))


def buong(ten, U):
    """Hình RGBA ở U px mỗi u và điểm chân (tâm đáy) trong hình."""
    im = Image.open(C / "gen/c3-buong-v2-a-1.png").convert("RGB"); nen = im.copy()
    for p in ((5, 5), (836, 470)): ImageDraw.floodfill(nen, p, (255, 0, 255), thresh=42)
    m = Image.fromarray((np.any(np.asarray(nen) != (255, 0, 255), 2) * 255).astype("uint8")).filter(ImageFilter.MedianFilter(5))
    if ten == "linh": im = linh(im)
    x, y = CHAN[ten]; o = (x - 320, 130, x + 340, 780); q = im.crop(o).convert("RGBA"); q.putalpha(m.crop(o)); f = U / PXU
    return q.resize((round(q.width * f), round(q.height * f)), Image.LANCZOS), ((x - o[0]) * f, (y - o[1]) * f)


if __name__ == "__main__":
    to = Image.new("RGB", (1340, 660), (100, 90, 122))
    for i, t in enumerate(("linh", "tat")): h, _ = buong(t, PXU); to.paste(h, (i * 670, 0), h)
    h, _ = buong("linh", 108); to.paste(h, (560, 440), h); to.save(sys.argv[1])
