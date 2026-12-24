"""Việt cầm hai tay: tách từ hai dáng đã duyệt (16-concept-art-v2/nhan-vat/dang, chỉ đọc) thành thân đã bỏ món cũ và lớp găng đè lên món mới.
shortcut: chỗ thân lộ ra sau khi bỏ món cũ được tô màu trơn, chỉ dùng ở cỡ trong game 95 px, muốn to hơn thì phải vẽ thật."""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

DANG = Path(__file__).resolve().parents[1] / "16-concept-art-v2/nhan-vat/dang"
CAO = 487  # px mỗi u trên hình nguồn
NGA, NAVY = (236, 221, 211), (74, 76, 112)
TU = {
    "P": dict(ten="viet-cam-plasma-rifle", nam=(140, 300), xoa=[(200, 262), (228, 254), (443, 306), (443, 365), (395, 352), (300, 322), (306, 372), (264, 372), (262, 312), (228, 302), (228, 336), (183, 336), (178, 296)],
              lap=[([(74, 204), (150, 204), (232, 226), (236, 262), (205, 262), (176, 300), (140, 270), (76, 268)], NGA), ([(74, 204), (96, 204), (100, 268), (76, 268)], NAVY), ([(96, 236), (200, 250), (196, 266), (96, 254)], NAVY), ([(198, 214), (206, 214), (204, 262), (180, 300), (174, 296), (196, 258)], NAVY), ([(262, 262), (299, 262), (306, 318), (264, 318)], NAVY)],
              gang=[[(97, 274), (128, 262), (160, 266), (178, 300), (160, 324), (122, 324), (98, 304)], [(256, 300), (272, 298), (290, 306), (318, 314), (312, 352), (286, 356), (260, 332)]]),
    "D": dict(ten="viet-cam-mining-drill", nam=(140, 305), xoa=[(204, 214), (262, 214), (300, 236), (400, 330), (400, 356), (300, 356), (240, 350), (204, 326)],
              lap=[([(126, 206), (164, 190), (206, 190), (206, 330), (168, 336), (124, 290)], NGA), ([(124, 244), (204, 252), (204, 268), (124, 262)], NAVY), ([(110, 316), (160, 318), (160, 348), (112, 350)], NGA)],
              gang=[[(188, 186), (214, 178), (258, 180), (262, 206), (238, 228), (204, 228), (188, 214)], [(98, 276), (165, 284), (172, 322), (130, 334), (100, 308)]]),
}


def _mat(kho, *da):
    m = Image.new("L", kho)
    for p in da:
        ImageDraw.Draw(m).polygon(p, fill=255)
    return np.asarray(m) > 0


def tach(tu):
    """Trả (thân, găng, điểm nắm tay sau)."""
    t = TU[tu]
    a = np.array(Image.open(DANG / f"{t['ten']}.png").convert("RGBA"))
    kho = a.shape[1], a.shape[0]
    toi = (a[..., 3] > 0) & (a[..., 0] < 125) & (a[..., 2].astype(int) >= a[..., 0].astype(int) + 8)
    g = np.zeros(toi.shape, bool)
    for p in t["gang"]:
        n, _ = nd.label(toi & _mat(kho, p))
        g |= nd.binary_fill_holes(n == np.bincount(n.ravel())[1:].argmax() + 1)
    gang = a.copy()
    gang[~g] = 0
    than = a.copy()
    than[_mat(kho, t["xoa"])] = 0
    for p, mau in t["lap"]:
        m = _mat(kho, p) & (a[..., 3] > 0)
        than[m, :3], than[m, 3] = mau, 255
    return Image.fromarray(than), Image.fromarray(gang), t["nam"]


if __name__ == "__main__":
    o = Image.new("RGB", (1800, 1000), "#ddd")
    for i, tu in enumerate(TU):
        th, g, _ = tach(tu)
        for j, im in enumerate((th, g)):
            o.paste(im, (i * 900 + j * 440, 0), im)
        assert np.asarray(g)[..., 3].astype(bool).sum() > 3000, tu
    o.crop((0, 0, 1800, 500)).save(Path(__file__).resolve().parent / "gen" / "tay-xem.png")
