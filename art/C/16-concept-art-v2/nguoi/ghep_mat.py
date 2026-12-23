"""Cắt ba đầu của ảnh xoay ra phóng to để GPT sửa riêng mặt, rồi ghép lại đúng chỗ.
Chạy: python -X utf8 ghep_mat.py cat | dan
"""
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

GOC, CAT, SUA, RA = "gen/ingrid-xoay-c-1.png", "gen/ingrid-mat-goc.png", "gen/ingrid-mat-e.png", "gen/ingrid-xoay-e.png"
O, Y, W, H = (134, 572, 1002), 55, 177, 266
# vùng mặt và cổ được thay, theo tọa độ ảnh gốc: dưới kính, trên cổ áo
MAT = ([(172, 142), (272, 142), (276, 190), (258, 222), (222, 232), (186, 222), (168, 190)],
       [(612, 150), (640, 146), (722, 138), (728, 200), (712, 228), (680, 234), (640, 222), (616, 200)],
       [(1070, 146), (1160, 142), (1166, 200), (1150, 226), (1120, 232), (1086, 214), (1070, 190)])


def thay(cu, moi, m):
    """Thay vùng m của ảnh cu bằng ảnh moi, tự căn lệch tối đa 6 px theo phần quanh vùng đó."""
    cu, moi = np.asarray(cu, float), np.asarray(moi, float)
    m = np.asarray(m.filter(ImageFilter.GaussianBlur(1.5)), float) / 255
    ngoai = (m < .02)[8:180, 8:-8]
    loi = {(dy, dx): np.abs(np.roll(moi, (dy, dx), (0, 1)) - cu)[8:180, 8:-8][ngoai].mean() for dy in range(-6, 7) for dx in range(-6, 7)}
    dy, dx = min(loi, key=loi.get)
    print("dời", (dy, dx), "lệch quanh vùng thay", round(loi[dy, dx], 1))
    ra = cu * (1 - m[..., None]) + ndimage.shift(moi, (dy, dx, 0), order=0, mode="nearest") * m[..., None]
    return Image.fromarray(ra.round().astype("uint8"))


def main(viec):
    g = Image.open(GOC).convert("RGB")
    if viec == "cat":
        to = Image.new("RGB", (W * 10, H * 10 // 3))
        for i, x in enumerate(O):
            to.paste(g.crop((x, Y, x + W, Y + H)).resize((W * 10 // 3, H * 10 // 3), Image.LANCZOS), (i * W * 10 // 3, 0))
        to.save(CAT)
        return
    s = Image.open(SUA).convert("RGB").resize((W * 3, H), Image.LANCZOS)
    for i, (x, da) in enumerate(zip(O, MAT)):
        m = Image.new("L", (W, H))
        ImageDraw.Draw(m).polygon([(a - x, b - Y) for a, b in da], fill=255)
        g.paste(thay(g.crop((x, Y, x + W, Y + H)), s.crop((i * W, 0, i * W + W, H)), m), (x, Y))
    g.save(RA)


if __name__ == "__main__":
    main(sys.argv[1])
