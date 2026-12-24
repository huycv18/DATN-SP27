"""Việt và Niamh mặc đồ ngoài không gian bản mới (ART-64), cắt từ nhan-vat/chinh/gen, chỉ đọc. nen.py và 18-ui/tranh_u2.py dùng chung."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

import nen

GEN = Path(__file__).resolve().parent.parent / "16-concept-art-v2" / "nhan-vat" / "chinh" / "gen"
CAO = {"viet": 1, "niamh": .94}  # u
DUNG = {"viet": ("viet-ngoai-xoay3-1.png", (450, 20, 860, 860)), "niamh": ("niamh-ngoai-xoay-v3-3.png", (420, 30, 710, 1010))}  # góc 3/4
# luồng khí đẩy tách từ dáng bay cũ: file, đa giác vùng khí, miệng vòi, độ lệch của luồng so với hướng xuống (dương là sang trái)
KHI = {
    "viet": ("viet-ngoai-v5.png", [(244, 640), (300, 640), (318, 760), (325, 960), (300, 990), (120, 990), (120, 820), (170, 740), (205, 690)], (270, 640), 9),
    "niamh": ("niamh-ngoai-bay-2.png", [(590, 560), (640, 560), (680, 660), (725, 740), (735, 850), (560, 850), (600, 780), (622, 710), (618, 640)], (612, 560), -10),
}
# dáng lao tới, nhan-vat/dang/<ai>-lao-ngoai-v2.png: px mỗi u (cho sải người bằng bản cũ), tâm đèn vai, miệng vòi khuất sau tay, hướng phụt lệch trái so với hướng xuống
LAO = {"viet": (530, (180, 125), (150, 270), 30), "niamh": (616, (260, 162), (215, 245), 42)}


def _tach(ten, o=None):
    a = np.asarray(Image.open(GEN / ten).convert("RGB").crop(o) if o else Image.open(GEN / ten).convert("RGB"), float)
    p = np.array(nen.tach_xam(a, seed=5, lon=16, giu_ruot=True))
    n, _ = nd.label(p[..., 3] > 60, np.ones((3, 3)))
    to = np.bincount(n.ravel())
    to[0] = 0
    p[..., 3][~nd.binary_dilation(n == to.argmax(), iterations=2)] = 0  # bụi giấy rời khỏi người
    return a, p


def dung(ai):
    """Góc 3/4, cắt sát người, cỡ gốc."""
    p = Image.fromarray(_tach(*DUNG[ai])[1])
    return p.crop(p.getchannel("A").point(lambda v: 255 * (v > 100)).getbbox())


def _khi(ai):
    """Lớp khí đẩy nền trong, cỡ gốc. Nền giấy còn lẫn ở chỗ tan, nên suy độ đục từ độ xanh rồi tô lại bằng xanh nhạt, không để nền xám theo ra trời tối."""
    ten, vung = KHI[ai][:2]
    a = np.asarray(Image.open(GEN / ten).convert("RGB"), float)
    khung = Image.new("L", (a.shape[1], a.shape[0]))
    ImageDraw.Draw(khung).polygon(vung, fill=255)
    trong = np.asarray(khung) > 0
    xanh = a[..., 2] - a[..., 0] - np.median(a[:4, :, 2] - a[:4, :, 0])
    la_khi = nd.binary_closing(trong & (a[..., 2] >= a[..., 0] - 3) & (a.mean(2) > 160), iterations=3) & trong
    d = np.clip(xanh / 22, 0, 1) * la_khi
    d = nd.grey_closing(nd.gaussian_filter(d, 2), 61) * nd.gaussian_filter(la_khi.astype(float), 1.2)
    mau = np.minimum(a * (1.02, 1.01, 1.0), 255) * d[..., None] + np.array((190, 226, 255.)) * (1 - d[..., None])
    return Image.fromarray(np.dstack([mau, np.where(la_khi, d * 235, 0)]).round().astype("uint8"))


def bay(ai, u, goc=0):
    """Dáng lao tới cỡ `u` px mỗi đơn vị, khí phụt ngược hướng bay, xoay thêm `goc` độ ngược chiều kim đồng hồ. Trả ảnh và vị trí đèn vai trong ảnh."""
    pxu, den, voi, huong = LAO[ai]
    _, _, mieng, lech = KHI[ai]
    p = Image.open(GEN.parents[1] / "dang" / f"{ai}-lao-ngoai-v2.png").convert("RGBA")
    a = np.array(p)
    a[..., 3] = np.minimum(a[..., 3], nd.minimum_filter(a[..., 3], 3))  # gọt 1 px mép sáng của bước tách nền
    p = Image.fromarray(a)
    r = int(np.hypot(*p.size)) + 400
    x0, y0 = (r - p.width) // 2, (r - p.height) // 2
    # đặt miệng luồng khí vào tâm khung rồi xoay quanh đó, sau mới dời về miệng vòi
    q = Image.new("RGBA", (r, r))
    q.paste(_khi(ai), (r // 2 - mieng[0], r // 2 - mieng[1]))
    q = q.convert("RGBa").rotate(lech - huong, Image.BICUBIC).convert("RGBA")
    to = Image.new("RGBA", (r, r))
    to.paste(q, (x0 + voi[0] - r // 2, y0 + voi[1] - r // 2))
    to.alpha_composite(p, (x0, y0))
    k = u / pxu
    to = to.convert("RGBa").rotate(goc, Image.BICUBIC).resize((round(r * k),) * 2, Image.LANCZOS).convert("RGBA")
    t = np.radians(goc)
    x, y = den[0] + x0 - r / 2, den[1] + y0 - r / 2
    den = np.array((x * np.cos(t) + y * np.sin(t), -x * np.sin(t) + y * np.cos(t))) * k + to.width / 2
    o = to.getbbox()
    return to.crop(o), (den[0] - o[0], den[1] - o[1])
