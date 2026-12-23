"""Ghép tờ so sánh 1920x1080: ảnh mốc bên trái, 4 hình mới bên phải, cùng đường chân, giữ chênh lệch cỡ người.
Chạy: python -X utf8 -I ghep_to.py viet-ngoai.png niamh-ngoai.png viet-trong.png niamh-trong.png ra.png
"""
import sys
from functools import lru_cache
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy import ndimage

O = Path(__file__).resolve().parent
MOC = O.parents[1] / "14-dot-12-10" / "to-he-thong-nhan-vat-npc-sua-tay.png"
NEN, CHU, CAM, HONG = (230, 230, 230), (28, 33, 66), (242, 107, 29), (214, 48, 155)
CHAN = 960  # y của gót chân
# Chiều cao thân trên tờ (px). Tỉ lệ 610:490 đo từ ảnh mốc, bộ ngoài cộng thêm phần mũ kính.
CAO = {"vn": 730, "nn": 610, "vt": 690, "nt": 554}


def font(co, dam=True):
    return ImageFont.truetype("C:/Windows/Fonts/" + ("segoeuib.ttf" if dam else "segoeui.ttf"), co)


@lru_cache(None)
def cat_nen(p):
    """Tô loang nền từ 4 góc, khoét cả mảng nền bị viền bao kín (khe tay và eo), rồi cắt sát hình."""
    im = Image.open(p).convert("RGB")
    m = np.asarray(im.filter(ImageFilter.MedianFilter(3))).copy()
    h, w = m.shape[:2]
    loang = np.zeros((h + 2, w + 2), "uint8")
    for g in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)):
        cv2.floodFill(m, loang, g, 0, (14,) * 3, (14,) * 3, cv2.FLOODFILL_MASK_ONLY | cv2.FLOODFILL_FIXED_RANGE | (255 << 8))
    a = 255 - loang[1:-1, 1:-1]
    nen = np.median(m[20:80, 50:400], axis=(0, 1))
    xam = np.abs(np.asarray(im, int) - nen).max(2) < 9
    mang, n = ndimage.label(ndimage.binary_opening(xam & (a > 0), iterations=2))
    lon = np.bincount(mang.ravel(), minlength=n + 1) > 250
    lon[0] = False
    a[ndimage.binary_dilation(lon[mang], iterations=2) & xam] = 0
    # mép mềm: độ đục theo độ đậm của nét mực so với nền, rồi lọc màu nền ra khỏi mép để không viền sáng trên cảnh tối
    goc = np.asarray(im, float)
    duc = np.clip((np.abs(goc - nen).max(2) - 10) / 170, 0, 1)
    duc[ndimage.binary_erosion(a > 0, iterations=3)] = 1
    duc[~ndimage.binary_dilation(a > 0)] = 0
    mau = np.clip((goc - nen * (1 - duc[..., None])) / np.maximum(duc, .05)[..., None], 0, 255)
    im = Image.fromarray(mau.astype("uint8"))
    a = Image.fromarray((duc * 255).round().astype("uint8"))
    im.putalpha(a)
    kin = a.point(lambda v: 255 if v > 128 else 0).getbbox()
    assert kin and kin[3] - kin[1] > im.height * 0.7, f"Tách nền hỏng: {p}"
    return im.crop(kin)


def main(files, ra):
    to = Image.new("RGB", (1920, 1080), NEN)
    d = ImageDraw.Draw(to)
    moc = Image.open(MOC).convert("RGB").crop((100, 225, 860, 940))
    d.rectangle((0, 0, 470, 1080), fill=(22, 28, 60))
    r = 450 / moc.width
    moc = moc.resize((450, round(moc.height * r)), Image.LANCZOS)
    to.paste(moc, (10, 330))
    d.text((28, 40), "Ảnh mốc", font=font(30), fill="white")
    d.text((28, 82), "Đợt 12-10, style màu sạch", font=font(19, False), fill=(190, 200, 225))
    cot = [("vn", 690, "Việt", CAM), ("nn", 1040, "Niamh", HONG), ("vt", 1412, "Việt", CAM), ("nt", 1752, "Niamh", HONG)]
    for f, (k, x, ten, mau) in zip(files, cot):
        im = cat_nen(f)
        s = CAO[k] / im.height
        im = im.resize((round(im.width * s), CAO[k]), Image.LANCZOS)
        to.paste(im, (x - im.width // 2, CHAN - CAO[k]), im)
        w = d.textlength(ten, font=font(26))
        d.text((x - w / 2, 985), ten, font=font(26), fill=mau)
    d.text((510, 40), "Bộ 1: ngoài không gian, đồng phục chung", font=font(30), fill=CHU)
    d.text((1215, 40), "Bộ 2: trong trạm, theo tính cách", font=font(30), fill=CHU)
    d.line((1190, 40, 1190, 1040), fill=(190, 192, 200), width=2)
    d.text((510, 1045), "Ảnh AI, bản concept, chưa duyệt", font=font(16, False), fill=(110, 112, 125))
    to.save(ra)


if __name__ == "__main__":
    main(sys.argv[1:5], sys.argv[5])
