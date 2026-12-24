"""Khung dáng bản 3 của Skitter Ray: uốn chính ảnh đã duyệt (TPS) nên giữ hình gốc."""
import numpy as np
from PIL import Image
from scipy import ndimage
from scipy.interpolate import RBFInterpolator

# điểm trên v2/skitter-ray-thuong.png: chót đầu, hai sừng, mắt, giữa thân, mép phải, mũi cánh trái, phải,
# mép trước trái, lưng, gốc đuôi, khe phải, ba điểm dọc đuôi, mũi đuôi
GOC = [(180, 1150), (75, 990), (420, 1015), (295, 935), (450, 790), (640, 910), (18, 500), (1128, 555),
       (130, 660), (450, 570), (690, 500), (750, 665), (790, 320), (920, 195), (1060, 95), (1210, 8)]
CUNG = GOC[:6]  # đầu và thân đứng yên
DANG = {  # chỗ mới của GOC[6:]
    "te-liet": [(40, 880), (940, 930), (110, 650), (450, 510), (690, 500), (750, 680), (840, 350), (990, 300), (1110, 420), (1070, 640)],
    "bi-bat": [(230, 620), (800, 700), (220, 660), (470, 520), (690, 500), (740, 640), (850, 370), (990, 530), (980, 760), (840, 920)],
    "chet": [(60, 740), (1070, 790), (140, 690), (450, 570), (690, 500), (760, 680), (820, 340), (990, 300), (1100, 390), (1150, 590)],
}


def uon(im, dich):
    a = np.array(im).astype(float)
    a[..., :3] *= a[..., 3:] / 255
    f = RBFInterpolator(np.array(CUNG + dich, float), np.array(GOC, float), kernel="thin_plate_spline", smoothing=1)
    yy, xx = np.mgrid[0:1500:2, 0:1300:2]
    src = f(np.stack([xx.ravel(), yy.ravel()], 1)).reshape(*xx.shape, 2)
    src = np.stack([ndimage.zoom(src[..., i], 2, order=1) for i in (0, 1)], -1)
    ra = np.stack([ndimage.map_coordinates(a[..., i], [src[..., 1], src[..., 0]], order=1) for i in range(4)], -1)
    ra[..., :3] = ra[..., :3] * 255 / np.maximum(ra[..., 3:], 1)
    ra = Image.fromarray(ra.clip(0, 255).astype(np.uint8))
    return ra.crop(ra.getchannel("A").point(lambda v: 255 if v > 20 else 0).getbbox())


if __name__ == "__main__":
    goc = Image.open("v2/skitter-ray-thuong.png").convert("RGBA")
    khung = Image.new("RGBA", (1536, 1024), (128, 128, 128, 255))
    for i, ten in enumerate(("te-liet", "bi-bat", "chet")):
        p = uon(goc, DANG[ten])
        p.thumbnail((490, 700), Image.LANCZOS)
        khung.alpha_composite(p, (i * 512 + (512 - p.width) // 2, 512 - p.height // 2))
    khung.convert("RGB").save("khung-b3-skitter-ray.png")
