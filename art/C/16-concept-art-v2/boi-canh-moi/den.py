"""Vùng sáng ôm nhân vật và vòng chỗ đứng. python -X utf8 -I den.py <vào> <ra> <x y tâm người> <x y dưới chân> [bán trục vòng]
Không ghi tọa độ: sáng giữa khung, không vòng. Tọa độ tính trên khung 1920 x 1080."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageOps

W, H = 1920, 1080


def dung(vao, ra, x=960, y=540, cx=None, cy=None, r=46, ria=.18):
    v = np.asarray(ImageOps.fit(Image.open(vao).convert("RGB"), (W, H), Image.LANCZOS)).astype(float)
    yy, xx = np.mgrid[:H, :W]
    d = np.hypot((xx - x) / 1150, (yy - y) / 760)  # bầu dục theo khung ngang
    k = np.clip((d - .16) / .84, 0, 1)
    k = k * k * (3 - 2 * k)
    sang = (1.16 - (1.16 - ria) * k)[..., None]
    am = np.array((1.05, 1.0, .94)) * (1 - k[..., None]) + np.array((.86, .92, 1.12)) * k[..., None]  # gần ấm, xa lạnh
    v = v * sang * am
    if cx is None:  # map không có người thì chỉ phủ sáng
        return Image.fromarray(np.clip(v, 0, 255).astype(np.uint8)).save(ra)
    to = 4  # vẽ vòng ở cỡ lớn rồi thu lại cho nét mảnh mịn
    m = Image.new("L", (W * to, H * to))
    b = r * .71  # camera nghiêng 45 độ nên vòng tròn dẹt còn sin 45
    ImageDraw.Draw(m).ellipse([(cx - r) * to, (cy - b) * to, (cx + r) * to, (cy + b) * to], outline=255, width=round(2.6 * to))
    m = np.asarray(m.resize((W, H), Image.LANCZOS)).astype(float)[..., None] / 255 * .92
    v = v * (1 - m) + np.array((255, 158, 46)) * m
    Image.fromarray(np.clip(v, 0, 255).astype(np.uint8)).save(ra)


if __name__ == "__main__":
    dung(sys.argv[1], sys.argv[2], *map(float, sys.argv[3:]))
